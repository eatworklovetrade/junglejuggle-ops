// BEFORE / AFTER 목업 페이지 (900x1000 설계, 창 안에서 scale로 줄여 씀)
const GRAIN = "url(data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='300' height='300' filter='url(#n)'/></svg>") + ")";
function mockBefore() {
  return `<div class="mockB" style="width:900px;height:1000px;background:#fff;font-family:Inter,'Noto Sans CJK KR',sans-serif;color:#1f2937;position:relative;overflow:hidden">
  <div style="display:flex;align-items:center;padding:26px 44px;gap:34px;font-size:22px;font-weight:600"><span style="width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#6d28d9,#c084fc)"></span><b style="font-size:26px">Acme</b><span style="margin-left:auto;color:#6b7280">Product</span><span style="color:#6b7280">Pricing</span><span style="padding:10px 22px;border-radius:999px;background:#7c3aed;color:#fff">Sign up</span></div>
  <div style="margin:0 28px;border-radius:36px;padding:70px 56px 64px;background:linear-gradient(135deg,#5b21b6 0%,#8b5cf6 55%,#c4b5fd 100%);color:#fff;text-align:center">
   <div style="display:inline-block;padding:8px 20px;border-radius:999px;background:rgba(255,255,255,.2);font-size:20px;font-weight:600">New: AI-powered ✨</div>
   <div style="font-size:78px;font-weight:800;line-height:1.05;letter-spacing:-.03em;margin-top:26px">Build the future,<br>faster</div>
   <div style="font-size:26px;margin-top:22px;opacity:.9">The all-in-one platform for modern teams.</div>
   <div style="margin-top:38px;display:flex;gap:18px;justify-content:center"><span style="padding:18px 40px;border-radius:999px;background:#fff;color:#6d28d9;font-weight:700;font-size:24px">Get started</span><span style="padding:18px 40px;border-radius:999px;background:rgba(255,255,255,.22);font-weight:700;font-size:24px">Learn more</span></div></div>
  <div style="display:flex;gap:24px;padding:40px 28px">${['Fast', 'Secure', 'Scalable'].map((x) => `<div style="flex:1;border-radius:26px;padding:28px;background:#f5f3ff;box-shadow:0 8px 24px rgba(124,58,237,.12)"><div style="width:54px;height:54px;border-radius:16px;background:#ddd6fe;margin-bottom:18px"></div><b style="font-size:28px">${x}</b><div style="font-size:19px;color:#6b7280;margin-top:8px">Lorem ipsum dolor sit amet.</div></div>`).join('')}</div></div>`;
}
function mockAfter() {
  const serif = "Lora,'Noto Serif CJK KR',serif", sans = "Inter,'Noto Sans CJK KR',sans-serif", cream = '#F3EBDD', amber = '#E9B866';
  return `<div style="width:900px;height:1000px;position:relative;overflow:hidden;background:#0A1D18;color:${cream};font-family:${sans}">
  <div style="position:absolute;right:-190px;top:-200px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(233,184,102,.50),rgba(233,184,102,0) 66%)"></div>
  <div style="position:absolute;left:-260px;bottom:-260px;width:820px;height:820px;border-radius:50%;background:radial-gradient(circle,rgba(46,125,104,.62),rgba(46,125,104,0) 66%)"></div>
  <div style="position:absolute;inset:0;background:${GRAIN};opacity:.4;mix-blend-mode:multiply"></div>
  <div style="position:absolute;inset:20px;border:1px solid rgba(243,235,221,.16);border-radius:30px"></div>
  <div style="position:relative;display:flex;align-items:center;padding:60px 68px 0;gap:14px">
   <span style="width:34px;height:34px;border-radius:50%;border:3px solid ${cream};display:inline-flex;align-items:center;justify-content:center"><span style="width:12px;height:12px;border-radius:50%;background:${amber}"></span></span>
   <span style="font:600 33px ${serif};letter-spacing:-.02em">Acme</span>
   <span style="margin-left:auto;display:flex;gap:34px;font-size:20px;opacity:.72"><span>Work</span><span>Pricing</span><span>Journal</span></span>
   <span style="margin-left:30px;padding:12px 24px;border:1.5px solid rgba(243,235,221,.5);border-radius:999px;font-size:19px;font-weight:600">Book a demo</span>
  </div>
  <div style="position:relative;margin:70px 68px 0;display:flex;align-items:center;gap:14px;font-size:16px;font-weight:700;letter-spacing:.26em;color:${amber}"><span style="width:46px;height:2px;background:${amber}"></span>NOW SHIPPING · 2026</div>
  <div style="position:relative;margin:26px 68px 0;font:500 96px/1 ${serif};letter-spacing:-.04em">Build the future,<br><em style="color:${amber};font-weight:500">faster.</em></div>
  <div style="position:relative;margin:36px 68px 0;font-size:25px;line-height:1.5;opacity:.76;max-width:450px">The all-in-one platform for modern teams — calm, quick, and built with care.</div>
  <div style="position:relative;margin:42px 68px 0;display:flex;align-items:center;gap:30px">
   <span style="display:inline-flex;align-items:center;gap:16px;padding:12px 14px 12px 36px;border-radius:999px;background:${cream};color:#0A1D18;font-size:22px;font-weight:700">Get started<span style="width:46px;height:46px;border-radius:50%;background:#0A1D18;color:${cream};display:inline-flex;align-items:center;justify-content:center;font-size:24px">→</span></span>
   <span style="display:inline-flex;align-items:center;gap:12px;font-size:21px;font-weight:600;border-bottom:1.5px solid rgba(243,235,221,.5);padding-bottom:4px"><span style="font-size:15px">▶</span>Watch the film</span>
  </div>
  <div style="position:absolute;right:54px;top:544px;width:262px;height:196px;border-radius:26px;background:linear-gradient(160deg,rgba(243,235,221,.14),rgba(243,235,221,.05));border:1px solid rgba(243,235,221,.28);box-shadow:0 30px 60px rgba(0,0,0,.45);transform:rotate(3deg);padding:18px 22px">
   <div style="font-size:14px;letter-spacing:.2em;font-weight:700;opacity:.6">REVENUE · Q4</div>
   <div style="font:500 48px ${serif};letter-spacing:-.03em;margin-top:4px">$2.4M <span style="font:700 18px ${sans};color:${amber};letter-spacing:0">▲ 38%</span></div>
   <svg width="218" height="74" viewBox="0 0 244 84" style="margin-top:4px"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${amber}" stop-opacity=".45"/><stop offset="1" stop-color="${amber}" stop-opacity="0"/></linearGradient></defs><path d="M0 70 C30 66 40 52 66 54 S110 30 134 34 S190 14 244 6 V84 H0Z" fill="url(#ag)"/><path d="M0 70 C30 66 40 52 66 54 S110 30 134 34 S190 14 244 6" fill="none" stroke="${amber}" stroke-width="3.5" stroke-linecap="round"/><circle cx="244" cy="6" r="6" fill="${cream}"/></svg>
  </div>
  <div style="position:absolute;left:68px;right:68px;bottom:62px;display:flex;border-top:1px solid rgba(243,235,221,.22)">${[['01', 'Fast', 'Ships in days, not quarters.'], ['02', 'Secure', 'Built on a quiet foundation.'], ['03', 'Scalable', 'Grows as your team does.']].map(([n, x, d], i) => `<div style="flex:1;padding:24px 18px 0 ${i ? 26 : 0}px;${i ? 'border-left:1px solid rgba(243,235,221,.22);' : ''}"><div style="font-size:15px;font-weight:700;letter-spacing:.22em;color:${amber}">${n}</div><div style="font:italic 500 40px ${serif};letter-spacing:-.02em;margin-top:8px">${x}</div><div style="font-size:17px;line-height:1.4;opacity:.6;margin-top:8px">${d}</div></div>`).join('')}</div>
  </div>`;
}
const charSVG = (kind) => {
  const eyes = kind === 'A' ? '<path d="M112 108 L136 100 M188 108 L164 100" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="126" cy="122" r="7" fill="#111"/><circle cx="174" cy="122" r="7" fill="#111"/>' : '<circle cx="126" cy="118" r="8" fill="#111"/><circle cx="174" cy="118" r="8" fill="#111"/>';
  const mouth = kind === 'A' ? '<path d="M128 164 Q150 144 172 164" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><path d="M214 96 q10 18 0 26 q-10 -8 0 -26z" fill="#fff" stroke="#111" stroke-width="5"/>' : '<path d="M126 150 Q150 178 174 150" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>';
  let extra = '';
  if (kind === 'A') extra = '<path d="M96 262 Q70 220 108 170" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><path d="M204 262 Q236 230 214 190" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/>';
  if (kind === 'B') extra = '<path d="M30 330 L270 330 L246 268 L54 268Z" fill="#EBEBEB" stroke="#111" stroke-width="7" stroke-linejoin="round"/><rect x="92" y="212" width="116" height="80" rx="6" fill="#111" transform="rotate(-14 150 250)"/><path d="M96 262 Q70 250 92 240" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><path d="M204 262 Q236 250 214 240" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/>';
  if (kind === 'C') extra = '<path d="M96 262 Q70 240 90 214" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><path d="M204 262 Q250 250 246 196" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><path d="M246 196 L276 120" stroke="#111" stroke-width="10" stroke-linecap="round"/><path d="M270 138 L282 100 L292 106 L280 142Z" fill="#111"/><path d="M40 70 Q90 20 140 60 T250 40" fill="none" stroke="#111" stroke-width="14" stroke-linecap="round" opacity=".35"/>';
  if (kind === 'D') extra = '<path d="M96 262 Q70 240 90 214" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><path d="M204 262 Q246 262 246 214" fill="none" stroke="#111" stroke-width="12" stroke-linecap="round"/><rect x="226" y="176" width="46" height="44" rx="12" fill="#fff" stroke="#111" stroke-width="7"/><path d="M240 176 L240 140 Q252 132 256 150 L256 176" fill="#fff" stroke="#111" stroke-width="7" stroke-linejoin="round"/>';
  return `<svg viewBox="0 0 300 330" width="100%" height="100%"><rect x="70" y="214" width="160" height="120" rx="40" fill="#111"/><circle cx="150" cy="120" r="62" fill="#fff" stroke="#111" stroke-width="8"/><ellipse cx="146" cy="68" rx="76" ry="26" fill="#111" transform="rotate(-8 146 68)"/><circle cx="170" cy="40" r="9" fill="#111"/>${eyes}${mouth}${extra}</svg>`;
}
