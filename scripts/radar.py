#!/usr/bin/env python3
"""Competitor new-post radar + AI news radar (runs in GitHub Actions; scoring/Notion is done by Claude scheduled tasks).

  python scripts/radar.py coogle   -> data/radar/coogle/<KST YYYY-MM-DD-HHMM>.json  (AI tips accounts, 05:13 + 14:13 KST)
  python scripts/radar.py payday   -> data/radar/payday/<KST YYYY-MM-DD-HHMM>.json  (economy accounts, once a day)
  python scripts/radar.py news     -> data/radar/news/<KST YYYY-MM-DD-HHMM>.json    (AI news candidates, every morning)

Instagram: official Graph API business_discovery only (no scraping), ONE call per account (media.limit(50)),
retried once smaller only when Meta answers "reduce the amount of data". A failing account is recorded and skipped.
Stored per new post (<= 48 h old): id, permalink, time, format (릴스/캐러셀 N장/이미지), likes/comments,
x_early, hot flag, cover OCR keywords (bench_features, image deleted right away) and the caption skeleton
(bench_features.skeleton). Caption text and images are never stored. Older posts only feed the baseline.

x_early = E / (B * f(age))           E = likes + 3 * comments (same as the weekly AI benchmark x)
  B = median of E_i / f(age_i) over this account's latest 50 posts that are >= 24 h old
  f(age) = share of the final reaction reached at that age. 24 h+ points are measured from
  data/benchmark/daily snapshots (2026-11-09..12-08: 12-24 h 0.75, 24-48 h 0.85, 48-72 h 0.89, 72-120 h 0.96);
  the < 12 h points are an assumption (no snapshots that young yet) -> posts under 3 h are flagged low_confidence.
  hot = x_early >= 3 ("터지는 중").

News: public official feeds only (RSS / sitemap / GitHub search API). Stored per item: source, title, link, date,
one summary line (<= 120 chars). Full articles are never stored. data/radar/news/seen.json keeps first-seen dates
so only new items are flagged.

Without IG_ACCESS_TOKEN + IG_USER_ID the Instagram modes print "skipped" and exit 0.
"""
import json
import os
import re
import statistics
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
OUT = ROOT / "data" / "radar"
KST = timezone(timedelta(hours=9))

# 15 AI tips accounts (same list as the weekly AI benchmark, research/ai-tools-2026-11 bench_content.py).
# oaiwan.kr removed 2026-12-08: HTTP 400 for 4 weeks (handle probably changed) and no new handle could be confirmed.
COOGLE_ACCOUNTS = ["gpt_haterz", "adu.aihub", "lazy_owen", "sebia.ai", "trenddalkak.ai", "grappt_", "ai_newpd",
                   "ai.trend.kr", "pickit_.official", "joshproductletter", "prompt_what", "roy.branding", "mart_eting",
                   "theaigeekk"]
# 2026-12-17: payday.lab -> 꼬꼬와 냥냥(@kkokko.nyangnyang, cute chick & cat reels). Economy list retired;
# benchmark = the 9 cute-animal accounts the user named (hi.tosiggy.tosoonie first).
PAYDAY_ACCOUNTS = ["hi.tosiggy.tosoonie", "miiru.kim", "eeepydog", "ttokhee_talkee", "dalbong_otter",
                   "cat_vlog365", "deans.and.beans", "funny_and_danny", "hamster.family__room"]

NEW_HOURS = 48
HOT_X = 3.0
MATURE_HOURS = 24
LOW_CONF_HOURS = 3
# (age h, share of final reaction); linear in between, 1.0 after the last point
CURVE = [(0, 0.0), (1, 0.18), (3, 0.38), (6, 0.52), (12, 0.66), (18, 0.75), (24, 0.80), (36, 0.85),
         (48, 0.88), (72, 0.92), (120, 0.97), (168, 1.0)]
FIELDS = ("id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count,"
          "media_url,thumbnail_url")


# ---------------------------------------------------------------- pure helpers (unit-tested in scripts/test_radar.py)
def ts(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00").replace("+0000", "+00:00"))


def f_age(hours):
    if hours <= 0:
        return CURVE[1][1]  # clock skew: treat as 1 h
    for (h0, v0), (h1, v1) in zip(CURVE, CURVE[1:]):
        if hours <= h1:
            return max(v0 + (v1 - v0) * (hours - h0) / (h1 - h0), CURVE[1][1])
    return 1.0


def engagement(p):
    return (p.get("like_count") or 0) + 3 * (p.get("comments_count") or 0)


def post_format(p):
    if p.get("media_product_type") == "REELS":
        return "릴스"
    t = p.get("media_type")
    if t == "CAROUSEL_ALBUM":
        n = p.get("slides")
        return f"캐러셀 {n}장" if n else "캐러셀"
    if t == "VIDEO":
        return "동영상"
    return "이미지"


def baseline(posts, now):
    """Median age-adjusted reaction of the account's posts that are at least MATURE_HOURS old."""
    for min_age in (MATURE_HOURS, 6):  # very busy accounts (eyesmag ~15 posts/day) may have few 24h+ posts in 50
        vals = [engagement(p) / f_age(a) for p in posts
                if (a := (now - ts(p["timestamp"])).total_seconds() / 3600) >= min_age]
        if len(vals) >= 5:
            break
    return (statistics.median(vals), len(vals)) if vals else (None, 0)


def score_posts(posts, now):
    """-> (baseline, n_baseline, [new post rows without skeleton/OCR]) for posts <= NEW_HOURS old."""
    base, n_base = baseline(posts, now)
    rows = []
    for p in posts:
        age = (now - ts(p["timestamp"])).total_seconds() / 3600
        if age > NEW_HOURS:
            continue
        e = engagement(p)
        x = round(e / (base * f_age(age)), 2) if base else None
        rows.append({
            "id": p.get("id"), "permalink": p.get("permalink"),
            "posted_kst": ts(p["timestamp"]).astimezone(KST).strftime("%Y-%m-%d %H:%M"),
            "age_h": round(age, 1), "format": post_format(p), "slides": p.get("slides"),
            "likes": p.get("like_count"), "comments": p.get("comments_count"), "E": e,
            "x_early": x, "hot": bool(x is not None and x >= HOT_X),
            "low_confidence": age < LOW_CONF_HOURS or n_base < 5,
        })
    rows.sort(key=lambda r: -(r["x_early"] or 0))
    return base, n_base, rows


# ---------------------------------------------------------------- Instagram
def _discover(api, name, limit, with_children):
    fields = FIELDS + (",children{media_type}" if with_children else "")
    q = f"business_discovery.username({name}){{followers_count,media_count,media.limit({limit}){{{fields}}}}}"
    return api.get(api.user, {"fields": q})["business_discovery"]


def fetch_account(api, name):
    """One business_discovery call; a single smaller retry only when Meta asks to reduce the data."""
    try:
        bd = _discover(api, name, 50, True)
    except Exception as exc:  # noqa: BLE001 — any failure must not stop the other accounts
        if "reduce the amount" not in str(exc).lower() and "children" not in str(exc).lower():
            raise
        bd = _discover(api, name, 25, False)
    posts = bd.get("media", {}).get("data", [])
    for p in posts:
        kids = p.pop("children", None)
        if kids:
            p["slides"] = len(kids.get("data", []))
    return {"followers": bd.get("followers_count"), "media_count": bd.get("media_count")}, posts


def classify_error(msg):
    m = msg.lower()
    if "cannot be found" in m or "invalid user id" in m or "(110)" in m or "2207013" in m:
        return "not_found_or_not_business"  # handle changed, deleted, private or a personal (non pro) account
    if "(4)" in m or "(17)" in m or "(32)" in m or "(613)" in m or "rate limit" in m or "request limit" in m:
        return "rate_limited"
    if "(190)" in m or "access token" in m:
        return "token"
    return "error"


def enrich_new(account, rows, posts_by_id, ocr=True):
    """Caption -> skeleton, cover -> OCR keywords, for new posts only. Shares the bench_features cache."""
    import bench_features
    cache = bench_features.load_cache(account)
    new_cache = []
    for r in rows:
        p = posts_by_id[r["id"]]
        r["skeleton"] = bench_features.skeleton(p.get("caption") or "")
        url = (p.get("media_url") if p.get("media_type") == "IMAGE" else None) or p.get("thumbnail_url") or p.get("media_url")
        vis = cache.get(r["id"], {}).get("visual")
        if vis is None and ocr and url:
            try:
                vis = bench_features._image_features(url)
            except Exception as exc:  # noqa: BLE001 (tesseract missing, image gone, ...)
                vis = {"error": str(exc)[:120]}
            if "error" not in vis:
                new_cache.append({"id": r["id"], "visual": vis})
        if vis:
            r["cover_text"] = vis.get("cover_text", "")
            r["cover_keywords"] = re.findall(r"[가-힣]{2,}|[A-Za-z]{3,}|\d[\d,.]*[%조억만원배위]*", vis.get("cover_text", ""))[:8]
            r["visual"] = vis.get("visual")
            r["face"] = vis.get("face")
            if "error" in vis:
                r["ocr_error"] = vis["error"]
    if new_cache:
        bench_features.FEAT_DIR.mkdir(parents=True, exist_ok=True)
        with (bench_features.FEAT_DIR / f"{account}.jsonl").open("a", encoding="utf-8") as f:
            for row in new_cache:
                f.write(json.dumps(row, ensure_ascii=False) + "\n")
    for p in posts_by_id.values():  # make sure nothing raw can leak into the output
        p.pop("caption", None), p.pop("media_url", None), p.pop("thumbnail_url", None)


def run_instagram(mode, accounts, api=None, now=None, ocr=True):
    if api is None:
        if not (os.environ.get("IG_ACCESS_TOKEN") and os.environ.get("IG_USER_ID")) and \
                not os.environ.get("IG_LOGIN_TOKEN", "").startswith("EAA"):
            print(f"radar {mode}: no IG_ACCESS_TOKEN + IG_USER_ID (business_discovery needs the Facebook Login token). Skipped.")
            return 0
        import ig_api
        api = ig_api.facebook_backend()
        if api is None:
            print(f"radar {mode}: no Facebook Login backend. Skipped.")
            return 0
    now = now or datetime.now(timezone.utc)
    out = {"mode": mode, "collected_at": now.isoformat(timespec="seconds"),
           "collected_kst": now.astimezone(KST).strftime("%Y-%m-%d %H:%M"),
           "method": "x_early = (likes+3*comments) / (median age-adjusted E of posts >= 24h) / f(age); hot = x_early >= 3",
           "accounts": {}, "skipped": {}, "posts": []}
    for name in accounts:
        try:
            info, posts = fetch_account(api, name)
        except Exception as exc:  # noqa: BLE001
            msg = str(exc)[:300]
            out["skipped"][name] = {"reason": classify_error(msg), "error": msg}
            print(f"{name}: skipped ({classify_error(msg)}) {msg[:160]}", file=sys.stderr)
            continue
        base, n_base, rows = score_posts(posts, now)
        enrich_new(name, rows, {p["id"]: p for p in posts}, ocr=ocr)
        for r in rows:
            r["account"] = name
        out["accounts"][name] = {**info, "baseline_E": round(base, 1) if base else None, "baseline_n": n_base,
                                 "n_posts": len(posts), "n_new": len(rows), "n_hot": sum(r["hot"] for r in rows)}
        out["posts"] += rows
        print(f"{name}: {len(posts)} posts, {len(rows)} new, {sum(r['hot'] for r in rows)} hot")
    out["posts"].sort(key=lambda r: -(r["x_early"] or 0))
    path = OUT / mode / f"{now.astimezone(KST):%Y-%m-%d-%H%M}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"saved {len(out['posts'])} new posts ({sum(r['hot'] for r in out['posts'])} hot) -> {path}")
    return 1 if accounts and not out["accounts"] else 0


# ---------------------------------------------------------------- AI news
NEWS_SOURCES = [  # (name, kind, url). Checked 2026-12-08: all public, no login.
    ("Anthropic", "sitemap", "https://www.anthropic.com/sitemap.xml"),  # no RSS; /news/ URLs of the official sitemap
    ("OpenAI", "rss", "https://openai.com/news/rss.xml"),
    ("Google AI", "rss", "https://blog.google/technology/ai/rss/"),
    ("Gemini", "rss", "https://blog.google/products/gemini/rss/"),
    ("Google DeepMind", "rss", "https://deepmind.google/blog/rss.xml"),
    ("Hugging Face", "rss", "https://huggingface.co/blog/feed.xml"),
    ("GitHub 인기 신규", "github", "https://api.github.com/search/repositories"),
]
AI_WORDS = re.compile(r"\b(ai|llm|gpt|claude|gemini|agent|agents|mcp|rag|diffusion|whisper|copilot|prompt|chatbot|openai|anthropic|ollama|transformer)\b", re.I)


def _http(url, accept="*/*"):
    headers = {"User-Agent": "coogle-radar/1.0 (+GitHub Actions)", "Accept": accept}
    if "api.github.com" in url and os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
        return r.read()


def one_line(text, n=120):
    t = re.sub(r"<[^>]+>", " ", text or "")
    t = re.sub(r"&[a-z#0-9]+;", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    first = re.split(r"(?<=[.!?。])\s", t, maxsplit=1)[0]
    return first[:n - 1] + "…" if len(first) > n else first


def parse_rss(xml_bytes):
    root = ET.fromstring(xml_bytes)
    items = []
    for it in root.iter():
        tag = it.tag.split("}")[-1]
        if tag not in ("item", "entry"):
            continue
        get = {c.tag.split("}")[-1]: c for c in it}
        link = get.get("link")
        href = (link.get("href") or link.text) if link is not None else ""
        date_txt = next((get[k].text for k in ("pubDate", "published", "updated", "date") if k in get and get[k].text), "")
        try:
            d = parsedate_to_datetime(date_txt) if "," in date_txt else ts(date_txt)
        except Exception:  # noqa: BLE001
            d = None
        desc = next((get[k].text for k in ("description", "summary") if k in get and get[k].text), "")
        items.append({"title": (get["title"].text or "").strip() if "title" in get else "", "link": (href or "").strip(),
                      "date": d.astimezone(timezone.utc).isoformat(timespec="minutes") if d else None,
                      "summary": one_line(desc)})
    return items


def parse_sitemap(xml_bytes, path_prefix="/news/"):
    root = ET.fromstring(xml_bytes)
    items = []
    for u in root:
        get = {c.tag.split("}")[-1]: (c.text or "").strip() for c in u}
        loc = get.get("loc", "")
        if path_prefix not in loc or loc.rstrip("/").endswith(path_prefix.rstrip("/")):
            continue
        slug = loc.rstrip("/").rsplit("/", 1)[-1]
        if slug in ("features", "models"):
            continue
        items.append({"title": slug.replace("-", " "), "link": loc, "date": get.get("lastmod") or None,
                      "summary": "(제목은 주소에서 만든 것 — 원문 확인 필요)"})
    return items


def github_new_repos(now):
    since = (now - timedelta(days=7)).strftime("%Y-%m-%d")
    q = urllib.parse.urlencode({"q": f"created:>={since} stars:>=50", "sort": "stars", "order": "desc", "per_page": 50})
    data = json.loads(_http(f"https://api.github.com/search/repositories?{q}", "application/vnd.github+json"))
    items = []
    for r in data.get("items", []):
        text = " ".join([r.get("name") or "", r.get("description") or "", " ".join(r.get("topics") or [])])
        if not AI_WORDS.search(text):
            continue
        items.append({"title": r["full_name"], "link": r["html_url"], "date": r.get("created_at"),
                      "summary": one_line(r.get("description") or "", 120), "stars": r.get("stargazers_count")})
    return items[:15]


def run_news(now=None, fetch=None):
    now = now or datetime.now(timezone.utc)
    fetch = fetch or _http
    seen_path = OUT / "news" / "seen.json"
    seen = json.loads(seen_path.read_text(encoding="utf-8")) if seen_path.exists() else {}
    first_run = not seen
    out = {"collected_at": now.isoformat(timespec="seconds"), "collected_kst": now.astimezone(KST).strftime("%Y-%m-%d %H:%M"),
           "sources": {}, "items": []}
    for name, kind, url in NEWS_SOURCES:
        try:
            if kind == "rss":
                items = parse_rss(fetch(url))
            elif kind == "sitemap":
                items = parse_sitemap(fetch(url))
            else:
                items = github_new_repos(now) if fetch is _http else []
        except Exception as exc:  # noqa: BLE001 — a blocked source must not stop the others
            out["sources"][name] = {"ok": False, "error": str(exc)[:200]}
            print(f"{name}: failed {str(exc)[:120]}", file=sys.stderr)
            continue
        new = 0
        for it in items:
            if not it["link"]:
                continue
            d = ts(it["date"]) if it.get("date") else None
            recent = d is not None and now - d <= timedelta(hours=NEW_HOURS)
            unseen = it["link"] not in seen
            if unseen:
                seen[it["link"]] = now.strftime("%Y-%m-%d")
            # first run: only recent ones count as new; afterwards anything not seen before (sitemaps lack publish dates)
            is_new = recent if first_run or kind != "sitemap" else unseen and (d is None or now - d <= timedelta(days=7))
            if kind == "rss" and not recent:
                is_new = False
            if kind == "github":
                is_new = unseen
            if is_new:
                out["items"].append({"source": name, **it})
                new += 1
        out["sources"][name] = {"ok": True, "n": len(items), "new": new}
        print(f"{name}: {len(items)} items, {new} new")
    # keep seen.json small: drop entries older than 60 days
    cutoff = (now - timedelta(days=60)).strftime("%Y-%m-%d")
    seen = {k: v for k, v in seen.items() if v >= cutoff}
    seen_path.parent.mkdir(parents=True, exist_ok=True)
    seen_path.write_text(json.dumps(seen, ensure_ascii=False, indent=0, sort_keys=True), encoding="utf-8")
    path = OUT / "news" / f"{now.astimezone(KST):%Y-%m-%d-%H%M}.json"
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"saved {len(out['items'])} new items -> {path}")
    return 0 if any(s.get("ok") for s in out["sources"].values()) else 1


# ---------------------------------------------------------------- one-off deep benchmark (2026-12-17)
LANG_RX = {"ko": r"[\uac00-\ud7a3]", "ja": r"[\u3040-\u30ff]", "zh": r"[\u4e00-\u9fff]",
           "es": r"\b(el|la|los|las|que|con|para|una|muy|gato|pollito)\b|[ñ¿¡]",
           "pt": r"\b(você|não|muito|gatinho|pintinho|com|uma|isso)\b|[ãõç]",
           "en": r"\b(the|and|you|is|this|my|so|cute|cat|when)\b"}


def caption_shape(c):
    """Derived numbers only — the caption text itself is never stored."""
    c = c or ""
    lines = [l for l in c.split("\n") if l.strip()]
    tags = re.findall(r"#\w+", c)
    langs = [k for k, rx in LANG_RX.items() if re.search(rx, c, re.I)]
    emoji = len(re.findall(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", c))
    return {"chars": len(c), "lines": len(lines), "first_line_chars": len(lines[0]) if lines else 0,
            "hashtags": len(tags), "mentions": len(re.findall(r"@\w", c)), "emoji": emoji, "langs": langs}


def run_animalbench(accounts):
    import ig_api
    api = ig_api.facebook_backend()
    if api is None:
        print("animalbench: no Facebook Login backend"); return 1
    now = datetime.now(timezone.utc)
    out = {"mode": "animalbench", "collected_kst": now.astimezone(KST).strftime("%Y-%m-%d %H:%M"),
           "note": "derived numbers only; captions/media not stored", "accounts": {}}
    for name in accounts:
        try:
            info, posts = fetch_account(api, name)
        except Exception as exc:  # noqa: BLE001
            out["accounts"][name] = {"error": str(exc)[:200]}; continue
        rows = []
        for p in posts:
            t = ts(p["timestamp"])
            rows.append({"permalink": p.get("permalink"), "posted_kst": t.astimezone(KST).strftime("%Y-%m-%d %H:%M"),
                         "weekday": t.astimezone(KST).strftime("%a"), "hour_kst": t.astimezone(KST).hour,
                         "format": post_format(p), "likes": p.get("like_count"), "comments": p.get("comments_count"),
                         "age_h": round((now - t).total_seconds() / 3600, 1), **caption_shape(p.get("caption"))})
        out["accounts"][name] = {**info, "posts": rows}
        print(f"{name}: {len(rows)} posts")
    path = OUT / "animalbench" / f"{now.astimezone(KST):%Y-%m-%d-%H%M}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"saved -> {path}")
    return 0


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    if mode == "coogle":
        sys.exit(run_instagram("coogle", COOGLE_ACCOUNTS))
    if mode == "payday":
        sys.exit(run_instagram("payday", PAYDAY_ACCOUNTS))
    if mode == "news":
        sys.exit(run_news())
    if mode == "animalbench":
        sys.exit(run_animalbench(PAYDAY_ACCOUNTS))
    sys.exit("usage: radar.py coogle|payday|news")
