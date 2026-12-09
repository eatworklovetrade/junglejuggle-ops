const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - k, 3);
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const wob = (t, f = 1.3, a = 1.5) => Math.sin(t * f * 6.283) * a;
const pop = (e, t, a, base = '', d = 0.38) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };

const CAPS = [
 [0, '오후만 되면 <b>클로드 한도</b> 끝나시죠?'],
 [2.45, '많이 써서만이 아니라, <b>쓰는 방식</b>이 한도를 잡아먹어요.'],
 [6.25, '첫 번째, 질문을 <b>하나씩 따로</b> 보내지 마세요.'],
 [9.16, '관련된 건 <b>한 메시지에 몰아서</b> 보내면 왕복이 확 줄어요.'],
 [13.1, '두 번째, 자꾸 다시 올리는 파일은 <b>프로젝트</b>에 넣어 두세요.'],
 [16.64, '프로젝트에 넣은 자료는 다시 쓸 때 <b>한도를 덜</b> 써요.'],
 [19.97, '세 번째, <b>대화 하나</b>를 끝없이 늘리지 마세요.'],
 [22.9, '대화가 길수록 <b>한도를 더</b> 쓰거든요.'],
 [25.23, '주제가 바뀌면 <b>새 대화</b>로요.'],
 [27.05, '저장해 두고 <b>오늘부터</b> 바꿔 보세요.'],
 [29.26, "팔로우하고 댓글에 <b>'한도'</b> 남기면"],
 [31.61, '<b>줄이는 법</b> 정리본 보내 드려요.']
];
const SC = [['s1', 0], ['s2', 6.25], ['s3', 13.1], ['s4', 19.97], ['sv', 27.05], ['s12', 29.26], ['s13', 31.61]];
const DUR = 34.2;
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still')) document.documentElement.classList.add('still');
const CLIPSC = { s1: '#c1', s2: '#c2', s3: '#c3', sv: '#c5' };
function holeOf(sel) { const r = $(sel).getBoundingClientRect(); const x = Math.round(r.left), y = Math.round(r.top), w = Math.round(r.width), h = Math.round(r.height); return `path(evenodd, 'M0 0H1080V1920H0Z M${x} ${y}H${x + w}V${y + h}H${x}Z')`; }

const DOO = [['star', 70, 1590, '#111111'], ['spark', 930, 1600, '#FFFFFF'], ['squig', 900, 470, '#111111'], ['circ', 40, 520, '#FFFFFF'], ['spark', 980, 1270, '#111111'], ['star', 30, 1420, '#FFFFFF']];
const shp = { star: 'M45,5 L56,33 L86,34 L62,53 L71,83 L45,66 L19,83 L28,53 L4,34 L34,33 Z', spark: 'M45,5 Q50,40 85,45 Q50,50 45,85 Q40,50 5,45 Q40,40 45,5 Z', squig: 'M5,45 Q20,15 35,45 T65,45 T95,45', circ: 'M45,10 A35,35 0 1 1 44.9,10 Z' };
$('#doos').innerHTML = DOO.map(([k, x, y, c], i) => `<svg class="doo" id="d${i}" viewBox="0 0 90 90" style="left:${x}px;top:${y}px"><path d="${shp[k]}" fill="${k === 'squig' ? 'none' : c}" stroke="${k === 'squig' ? c : '#141414'}" stroke-width="${k === 'squig' ? 9 : 5}" stroke-linejoin="round" stroke-linecap="round"/></svg>`).join('');
document.querySelectorAll('[data-ph]').forEach((e) => (e.innerHTML = charSVG(e.dataset.ph)));

function winIn(e, t, a = 0) { const base = e.dataset.rb ?? (e.dataset.rb = e.style.transform || ''); const k = bo(seg(t, a, a + 0.45), 1.5); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} translateY(${(1 - eo(seg(t, a, a + 0.35))) * 140}px) scale(${lerp(0.7, 1, k)})` }); }
function head(S, t) { const k = $(`#${S} .kick`), ti = $(`#${S} .title`); if (k) pop(k, t, 0.0, '', 0.3); if (ti) pop(ti, t, 0.05, '', 0.42); }
const typeIn = (sel, s, t, a, b) => { $(sel).textContent = s.slice(0, Math.floor(seg(t, a, b) * s.length)); };
const U = {
 s1(t) { css($('#c1'), { opacity: 1, transform: `scale(${lerp(0.96, 1, eo(seg(t, 0, 0.4)))})` }); },
 s2(t) { head('s2', t); const m = t > 3.1; ['#q1','#q2','#q3'].forEach((s,k)=>{ const e=$(s); if (m) css(e,{opacity:0}); else pop(e, t, 0.2 + k*0.35, '', 0.3); }); pop($('#x3'), t, 1.3, 'rotate(2deg)', 0.3); if (m) { css($('#x3'),{opacity:0}); pop($('#q4'), t, 3.1, '', 0.4); pop($('#x1'), t, 3.5, 'rotate(-2deg)', 0.35); } else { css($('#q4'),{opacity:0}); css($('#x1'),{opacity:0}); } },
 s3(t) { head('s3', t); css($('#f1'), { opacity: t > 1.0 ? 1 : 0 }); css($('#f2'), { opacity: t > 1.4 ? 1 : 0 }); pop($('#cache3'), t, 3.6, 'rotate(-2deg)', 0.4); },
 s4(t) { head('s4', t); winIn($('#log4'), t, 0.1); const lg = $('#log4'); lg.scrollTop = 0; [...lg.children].forEach((c,k)=>css(c,{opacity: t > 0.3 + k*0.12 ? 1 : 0})); pop($('#len4'), t, 1.6, '', 0.4); pop($('#new4'), t, 5.3, '', 0.45); pop($('#topic4'), t, 5.1, 'rotate(-2deg)', 0.35); },
 sv(t) { head('sv', t); },
 s12(t) { head('s12', t); const f = t > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.45, 0.7)) : 1})` }); winIn($('#cbox'), t, 0.5); $('#typed').textContent = '한도'.slice(0, Math.floor(seg(t, 0.8, 1.3) * 2.001)); },
 s13(t) { head('s13', t); const k = bo(seg(t, 0.1, 0.45), 2.0); css($('#dm'), { opacity: t >= 0.1 ? 1 : 0, transform: `translateY(${(1 - k) * -120}px) rotate(${lerp(3, -1, k)}deg)` }); },
};

function render(t) {
 let i = 0; for (let k = 0; k < SC.length; k++) if (t >= SC[k][1]) i = k;
 const [id, t0] = SC[i]; const lt = t - t0;
 document.querySelectorAll('.S').forEach((e) => (e.style.display = e.id === id ? 'block' : 'none'));
 const S = $('#' + id);
 S.querySelectorAll('[data-a]').forEach((e) => { const a = +e.dataset.a; const base = e.dataset.b ?? (e.dataset.b = e.style.transform || ''); pop(e, lt, a, base, 0.38); });
 if (U[id]) U[id](lt, t);
 $('#bg').style.clipPath = TR && CLIPSC[id] ? holeOf(CLIPSC[id]) : 'none';
 let c = 0; for (let k = 0; k < CAPS.length; k++) if (t >= CAPS[k][0]) c = k;
 const ce = $('#capIn'); if (ce.dataset.k != c) { ce.innerHTML = CAPS[c][1]; ce.dataset.k = c; }
 const ck = bo(seg(t, CAPS[c][0], CAPS[c][0] + 0.22), 1.6); ce.style.transform = `scale(${lerp(0.85, 1, ck)}) rotate(${c % 2 ? 0.8 : -0.8}deg)`;
 const pg = { s2: 0, s3: 1, s4: 2 }[id] ?? -1; $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
