const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - k, 3);
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const wob = (t, f = 1.3, a = 1.5) => Math.sin(t * f * 6.283) * a;
const pop = (e, t, a, base = '', d = 0.38) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };

// 대본 v1.1 (녹음 전 가정 타이밍 → 녹음 후 무음 구간 실측 시작점으로 교체)
const CAPS = [
 [0, '국장 공시, 이제 <b>직접 안 찾아도</b> 돼요.'],
 [2.93, '<b>무료 스킬 세 개</b>면 돼요.'],
 [4.36, '깃허브에서 <b>별 8천 개</b> 넘게 받은 한국인용 스킬 모음에 들어 있거든요.'],
 [8.85, '첫 번째는 <b>공시 스킬</b>이고요, 다트 공시를 말로 물어보면 찾아 줘요.'],
 [13.11, '두 번째는 <b>리포트 스킬</b>이에요. 대신증권 리포트를 바로 찾아 줘요.'],
 [17.22, '세 번째는 <b>기업 분석 스킬</b>이에요. 공시랑 실적을 맞춰 보고 여섯 항목으로 정리해 줘요.'],
 [22.66, '클로드 코드에서 <b>명령어 두 줄</b>이면 다 깔려요.'],
 [25.59, '공시 쪽만 <b>무료 인증키</b>가 하나 필요해요.'],
 [28.06, '아, 종목을 <b>찍어 주진 않아요</b>. 자료 찾아 주는 거예요.'],
 [31.57, "팔로우하고 댓글에 <b>'국장'</b>"],
 [33.2, '남기면 <b>설치 두 줄</b> 보내 드려요.'],
];
const SC = [['s1', 0], ['s2', 2.88], ['s3', 4.31], ['s4', 8.8], ['s5', 13.06], ['s6', 17.17], ['s7', 22.61], ['s8', 25.54], ['s9', 28.01], ['s10', 31.52], ['s11', 33.15]];
const DUR = 36.9;
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still')) document.documentElement.classList.add('still');
const CLIPSC = { s1: '#c1', s4: '#c4', s7: '#c7', s11: '#c11' };
function holeOf(sel) { const r = $(sel).getBoundingClientRect(); const x = Math.round(r.left), y = Math.round(r.top), w = Math.round(r.width), h = Math.round(r.height); return `path(evenodd, 'M0 0H1080V1920H0Z M${x} ${y}H${x + w}V${y + h}H${x}Z')`; }

const DOO = [['star', 70, 1590, '#111111'], ['spark', 930, 1600, '#FFFFFF'], ['squig', 900, 470, '#111111'], ['circ', 40, 520, '#FFFFFF'], ['spark', 980, 1270, '#111111'], ['star', 30, 1420, '#FFFFFF']];
const shp = { star: 'M45,5 L56,33 L86,34 L62,53 L71,83 L45,66 L19,83 L28,53 L4,34 L34,33 Z', spark: 'M45,5 Q50,40 85,45 Q50,50 45,85 Q40,50 5,45 Q40,40 45,5 Z', squig: 'M5,45 Q20,15 35,45 T65,45 T95,45', circ: 'M45,10 A35,35 0 1 1 44.9,10 Z' };
$('#doos').innerHTML = DOO.map(([k, x, y, c], i) => `<svg class="doo" id="d${i}" viewBox="0 0 90 90" style="left:${x}px;top:${y}px"><path d="${shp[k]}" fill="${k === 'squig' ? 'none' : c}" stroke="${k === 'squig' ? c : '#141414'}" stroke-width="${k === 'squig' ? 9 : 5}" stroke-linejoin="round" stroke-linecap="round"/></svg>`).join('');
document.querySelectorAll('[data-ph]').forEach((e) => (e.innerHTML = charSVG(e.dataset.ph)));

function winIn(e, t, a = 0) { const base = e.dataset.rb ?? (e.dataset.rb = e.style.transform || ''); const k = bo(seg(t, a, a + 0.45), 1.5); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} translateY(${(1 - eo(seg(t, a, a + 0.35))) * 140}px) scale(${lerp(0.7, 1, k)})` }); }
function head(S, t) { const k = $(`#${S} .kick`), ti = $(`#${S} .title`); if (k) pop(k, t, 0.0, '', 0.3); if (ti) pop(ti, t, 0.05, '', 0.42); }
const typeIn = (sel, s, t, a, b) => { $(sel).textContent = s.slice(0, Math.floor(seg(t, a, b) * s.length)); };
const B4 = '관심 있는 회사 최근 공시랑 재무제표 찾아 줘';
const U = {
 s1(t) { css($('#c1'), { opacity: 1, transform: `scale(${lerp(0.96, 1, eo(seg(t, 0, 0.4)))})` }); },
 s2(t) { head('s2', t); pop($('#three'), t, 0.05, 'rotate(-3deg)', 0.5); },
 s3(t) { head('s3', t); winIn($('#w3'), t, 0.1); const k = bo(seg(t, 0.8, 1.2), 2.2); $('#star').style.transform = `scale(${lerp(1, 1.15, k)}) rotate(-3deg)`; },
 s4(t) { head('s4', t); winIn($('#w4'), t, 0.05); typeIn('#b4', B4, t, 0.3, 1.4); ['#r4a', '#r4b', '#r4c'].forEach((s, i) => css($(s), { opacity: t > 1.6 + i * 0.3 ? 1 : 0 })); },
 s5(t) { head('s5', t); winIn($('#w5'), t, 0.05); ['#r5a', '#r5b', '#r5c'].forEach((s, i) => css($(s), { opacity: t > 0.5 + i * 0.3 ? 1 : 0 })); },
 s6(t) { head('s6', t); },
 s7(t) { head('s7', t); winIn($('#w7'), t, 0.05); typeIn('#t7a', '> /plugin marketplace add NomaDamas/k-skill', t, 0.3, 1.3); typeIn('#t7b', '> /plugin install k-skill@k-skill', t, 1.4, 2.2); typeIn('#t7c', '✓ 설치 완료', t, 2.4, 2.7); },
 s8(t) { head('s8', t); winIn($('#k8'), t, 0.1); pop($('#z8'), t, 1.0, 'rotate(-3deg)', 0.45); },
 s9(t) { head('s9', t); },
 s10(t) { head('s10', t); const f = t > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.45, 0.7)) : 1})` }); winIn($('#cbox'), t, 0.5); $('#typed').textContent = '국장'.slice(0, Math.floor(seg(t, 0.8, 1.3) * 2.001)); },
 s11(t) { head('s11', t); const k = bo(seg(t, 0.1, 0.45), 2.0); css($('#dm'), { opacity: t >= 0.1 ? 1 : 0, transform: `translateY(${(1 - k) * -120}px) rotate(${lerp(3, -1, k)}deg)` }); },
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
 const pg = { s4: 0, s5: 1, s6: 2 }[id] ?? -1; $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
