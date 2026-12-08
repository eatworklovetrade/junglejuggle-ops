#!/usr/bin/env python3
"""Offline tests for scripts/radar.py (no network, no token): python3 scripts/test_radar.py"""
import json
import os
import sys
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import radar  # noqa: E402

NOW = datetime(2026, 12, 8, 20, 13, tzinfo=timezone.utc)


def post(pid, hours_ago, likes, comments, ptype="REELS", mtype="VIDEO", **kw):
    t = (NOW - timedelta(hours=hours_ago)).strftime("%Y-%m-%dT%H:%M:%S+0000")
    return {"id": pid, "timestamp": t, "like_count": likes, "comments_count": comments,
            "media_product_type": ptype, "media_type": mtype, "permalink": f"https://www.instagram.com/p/{pid}/", **kw}


class FakeAPI:
    user = "1"
    name = "fake"

    def __init__(self, data):
        self.data = data
        self.calls = []

    def get(self, path, params):
        name = params["fields"].split("username(")[1].split(")")[0]
        self.calls.append(name)
        v = self.data[name]
        if isinstance(v, Exception):
            raise v
        return {"business_discovery": {"followers_count": 1000, "media_count": len(v), "media": {"data": [dict(p) for p in v]}}}


class Curve(unittest.TestCase):
    def test_monotone_and_bounds(self):
        vals = [radar.f_age(h) for h in (0.5, 1, 2, 3, 6, 12, 24, 48, 72, 120, 168, 500)]
        self.assertEqual(vals, sorted(vals))
        self.assertEqual(radar.f_age(500), 1.0)
        self.assertGreater(radar.f_age(0), 0)
        self.assertAlmostEqual(radar.f_age(24), 0.80)

    def test_format(self):
        self.assertEqual(radar.post_format({"media_product_type": "REELS", "media_type": "VIDEO"}), "릴스")
        self.assertEqual(radar.post_format({"media_type": "CAROUSEL_ALBUM", "slides": 7}), "캐러셀 7장")
        self.assertEqual(radar.post_format({"media_type": "IMAGE"}), "이미지")


class XEarly(unittest.TestCase):
    def test_hot_post(self):
        old = [post(f"o{i}", 100 + i * 24, 100, 10) for i in range(20)]  # E=130, f≈0.97-1 -> B≈130
        new = [post("hot", 6, 120, 30), post("meh", 6, 40, 5)]  # E=210 vs 130*0.52=67.6 -> 3.1x
        base, n, rows = radar.score_posts(old + new, NOW)
        self.assertEqual(n, 20)
        by = {r["id"]: r for r in rows}
        self.assertEqual(set(by), {"hot", "meh"})
        self.assertTrue(by["hot"]["hot"])
        self.assertGreaterEqual(by["hot"]["x_early"], 3)
        self.assertFalse(by["meh"]["hot"])
        self.assertEqual(rows[0]["id"], "hot")

    def test_no_baseline(self):
        base, n, rows = radar.score_posts([post("a", 2, 10, 1)], NOW)
        self.assertIsNone(base)
        self.assertIsNone(rows[0]["x_early"])
        self.assertTrue(rows[0]["low_confidence"])

    def test_real_daily_file(self):
        """Replay a stored daily benchmark snapshot (already skeletonised) through the scorer."""
        files = sorted(Path(radar.ROOT, "data/benchmark/daily").glob("2026-12-0*.json"))
        files = [f for f in files if "radar" not in f.name]
        if not files:
            self.skipTest("no daily file")
        d = json.loads(files[-1].read_text(encoding="utf-8"))
        now = radar.ts(d["collected_at"])
        total = 0
        for name, acc in d["accounts"].items():
            base, n, rows = radar.score_posts(acc["posts"], now)
            for r in rows:
                self.assertLessEqual(r["age_h"], 48)
                self.assertIn(r["format"], ("릴스", "이미지", "동영상", "캐러셀") + tuple(f"캐러셀 {i}장" for i in range(1, 21)))
                if r["x_early"] is not None:
                    self.assertGreaterEqual(r["x_early"], 0)
            total += len(rows)
            print(f"  {name}: base={base and round(base)} n={n} new={len(rows)} "
                  + ", ".join(f"{r['format']} {r['age_h']}h x{r['x_early']}" for r in rows[:3]))
        self.assertGreater(total, 0)


class RunInstagram(unittest.TestCase):
    def test_failure_isolation_and_output(self):
        old = [post(f"o{i}", 100 + i * 24, 100, 10, caption="원문 캡션 첫 줄\n두번째 줄 #해시") for i in range(10)]
        new = post("n1", 5, 150, 40, ptype="FEED", mtype="CAROUSEL_ALBUM",
                   caption="🔥 AI가 다 해 줌\n- 항목 하나\n댓글에 '자료' 남기면 보내드려요?\n#클로드 #AI",
                   media_url="http://x/y.jpg", children={"data": [{"media_type": "IMAGE"}] * 6})
        api = FakeAPI({"ok.acc": old + [new], "bad.acc": RuntimeError("GET failed (400): Invalid user id [OAuthException (110)]")})
        with tempfile.TemporaryDirectory() as tmp:
            radar.OUT = Path(tmp)
            import bench_features
            bench_features.FEAT_DIR = Path(tmp) / "features"
            code = radar.run_instagram("coogle", ["bad.acc", "ok.acc"], api=api, now=NOW, ocr=False)
            self.assertEqual(code, 0)
            self.assertEqual(api.calls, ["bad.acc", "ok.acc"])  # one call per account
            out = json.loads(next(Path(tmp, "coogle").glob("*.json")).read_text(encoding="utf-8"))
        self.assertEqual(out["skipped"]["bad.acc"]["reason"], "not_found_or_not_business")
        self.assertEqual(len(out["posts"]), 1)
        p = out["posts"][0]
        self.assertEqual(p["format"], "캐러셀 6장")
        self.assertTrue(p["hot"])
        self.assertIn("skeleton", p)
        dumped = json.dumps(out, ensure_ascii=False)
        self.assertNotIn("두번째 줄", dumped)           # old captions never stored
        self.assertNotIn("항목 하나", dumped)          # only skeleton (first line / last question / structure)
        self.assertNotIn("http://x/y.jpg", dumped)      # no image URLs
        print("  sample:", json.dumps(p, ensure_ascii=False)[:400])

    def test_all_fail_exit_1(self):
        api = FakeAPI({"a": RuntimeError("(4) Application request limit reached")})
        with tempfile.TemporaryDirectory() as tmp:
            radar.OUT = Path(tmp)
            self.assertEqual(radar.run_instagram("payday", ["a"], api=api, now=NOW, ocr=False), 1)

    def test_no_token_skips(self):
        env = {k: os.environ.pop(k) for k in ("IG_ACCESS_TOKEN", "IG_USER_ID", "IG_LOGIN_TOKEN") if k in os.environ}
        try:
            self.assertEqual(radar.run_instagram("coogle", ["x"]), 0)
        finally:
            os.environ.update(env)


class News(unittest.TestCase):
    RSS = b"""<?xml version="1.0"?><rss version="2.0"><channel><title>t</title>
      <item><title>New model launch</title><link>https://ex.com/a</link><pubDate>Tue, 08 Dec 2026 10:00:00 GMT</pubDate>
        <description><![CDATA[<p>We are launching a model today. It is great. More text here.</p>]]></description></item>
      <item><title>Old post</title><link>https://ex.com/b</link><pubDate>Mon, 01 Dec 2026 10:00:00 GMT</pubDate></item>
    </channel></rss>"""
    SITEMAP = b"""<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url><loc>https://www.anthropic.com/news/claude-new-thing</loc><lastmod>2026-12-08T03:00:00.000Z</lastmod></url>
      <url><loc>https://www.anthropic.com/news</loc></url><url><loc>https://www.anthropic.com/news/models</loc></url>
      <url><loc>https://www.anthropic.com/careers</loc><lastmod>2026-12-08T03:00:00.000Z</lastmod></url></urlset>"""

    def test_parse_and_seen(self):
        def fetch(url, accept="*/*"):
            if "sitemap" in url:
                return self.SITEMAP
            if "openai" in url:
                return self.RSS
            raise OSError("blocked")
        with tempfile.TemporaryDirectory() as tmp:
            radar.OUT = Path(tmp)
            self.assertEqual(radar.run_news(now=NOW, fetch=fetch), 0)
            out = json.loads(next(Path(tmp, "news").glob("2026-*.json")).read_text(encoding="utf-8"))
            titles = [i["title"] for i in out["items"]]
            self.assertEqual(titles, ["claude new thing", "New model launch"])
            self.assertEqual(out["items"][1]["summary"], "We are launching a model today.")
            self.assertFalse(out["sources"]["Google AI"]["ok"])
            # second run an hour later: nothing new from the sitemap, RSS item still within 48h
            radar.run_news(now=NOW + timedelta(hours=1), fetch=fetch)
            out2 = json.loads(sorted(Path(tmp, "news").glob("2026-*.json"))[-1].read_text(encoding="utf-8"))
            self.assertEqual([i["title"] for i in out2["items"]], ["New model launch"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
