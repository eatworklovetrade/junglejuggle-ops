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
 [0, '클로드 코드 <b>만든 사람</b>은요,'],
 [1.84, '클로드를 한 번에 <b>열 개씩</b> 돌려요.'],
 [4.15, '본인이 쓰는 법을 <b>직접 공개</b>했는데요,'],
 [6.5, '핵심은 <b>딱 세 개</b>예요.'],
 [8.14, '첫 번째, 바로 <b>시키지 않아요</b>.'],
 [10.06, '<b>계획 모드</b>에서 계획부터 주고받고요,'],
 [12.53, '마음에 들 때 <b>그때 맡겨요</b>.'],
 [14.48, '두 번째, 실수는 <b>파일에 적어 둬요</b>.'],
 [16.89, '<b>클로드.md</b>라는 파일인데요,'],
 [19.17, '저도 이렇게 쓰는데 <b>같은 실수</b>를 진짜 안 해요.'],
 [22.32, '세 번째, <b>스스로 검사</b>하게 해요.'],
 [24.48, '<b>테스트</b>까지 돌리게 하면 결과가 확 달라져요.'],
 [27.38, '저장해 두고 <b>오늘 바로</b> 써 보세요.'],
 [29.55, "팔로우하고 댓글에 <b>'고수'</b> 남기면"],
 [31.73, '<b>설정법</b> 보내 드려요.']
];
const SC = [['s1', 0], ['s2', 4.15], ['s3', 6.5], ['s5', 8.14], ['s6', 12.53], ['s8', 14.48], ['s9', 19.17], ['s10', 22.32], ['sv', 27.38], ['s12', 29.55], ['s13', 31.73]];
const DUR = 33.7;
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still')) document.documentElement.classList.add('still');
const CLIPSC = { s1: '#c1', s6: '#c6', s9: '#c9', sv: '#c12' };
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
 s2(t) { head('s2', t); winIn($('#w2'), t, 0.1); },
 s3(t) { head('s3', t); pop($('#three'), t, 0.05, 'rotate(-3deg)', 0.5); },
 s4(t) { head('s4', t); winIn($('#w4'), t, 0.05); css($('#q4'), { opacity: t > 0.35 ? 1 : 0 }); },
 s5(t) { head('s5', t); winIn($('#w5'), t, 0.05); ['#l5p','#l5a','#l5b','#l5c','#l5d'].forEach((s,k)=>css($(s),{opacity: t > 0.9 + k*0.35 ? 1 : 0})); },
 s6(t) { head('s6', t); css($('#ok6'), { transform: `scale(${t > 0.9 && t < 1.1 ? 0.92 : 1})` }); },
 s7(t) { head('s7', t); },
 s8(t) { head('s8', t); winIn($('#w8'), t, 0.05); ['#l8a','#l8b','#l8c','#l8d'].forEach((s,k)=>css($(s),{opacity: t > 0.3 + k*0.5 ? 1 : 0})); },
 s9(t) { head('s9', t); },
 s10(t) { head('s10', t); winIn($('#w10'), t, 0.05); ['#l10a','#l10b','#l10c','#l10d'].forEach((s,k)=>css($(s),{opacity: t > 0.3 + k*0.45 ? 1 : 0})); pop($('#pass10'), t, 2.2, 'translateX(-50%) rotate(-2deg)', 0.4); },
 s11(t) { head('s11', t); },
 sv(t) { head('sv', t); },
 s12(t) { head('s12', t); const f = t > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.45, 0.7)) : 1})` }); winIn($('#cbox'), t, 0.5); $('#typed').textContent = '고수'.slice(0, Math.floor(seg(t, 0.8, 1.3) * 2.001)); },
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
 const pg = { s5: 0, s6: 0, s8: 1, s9: 1, s10: 2 }[id] ?? -1; $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
