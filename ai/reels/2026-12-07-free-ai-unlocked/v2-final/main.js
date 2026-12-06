const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - k, 3);
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const wob = (t, f = 1.3, a = 1.5) => Math.sin(t * f * 6.283) * a;
const pop = (e, t, a, base = '', d = 0.38) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };

// 대본 v1 (녹음 전 가정 타이밍 → 녹음 후 무음 구간 실측 시작점으로 교체)
const CAPS = [
 [0, '챗GPT, 클로드, 제미나이를 <b>EBS에서 공짜</b>로 써요.'],
 [3.87, "<b>'AI이솦'</b>이라는 사이트를 새로 열었거든요."],
 [6.37, 'AI <b>다섯 개</b>를 골라 쓰는데요,'],
 [8.24, '<b>국산 엑사원</b>이랑 <b>솔라</b>까지 있어요.'],
 [10.44, '카드 등록도, 구독도 없이 <b>무료</b>예요.'],
 [12.68, '<b>EBS 아이디</b>로 로그인하고요,'],
 [14.46, "위쪽 '실습'에서 <b>'AI 실습 시작하기'</b>를 누르고요,"],
 [17.8, '처음 한 번만 휴대폰으로 <b>본인 인증</b>하면 돼요.'],
 [20.43, '그림도 그리고, <b>PDF</b>도 물어볼 수 있어요.'],
 [22.79, '아, 하루 <b>사용량</b>은 정해져 있고요,'],
 [24.94, '다 쓰면 <b>내일</b> 다시 열려요.'],
 [26.61, '저장해 두고 <b>나중에</b> 써 보세요.'],
 [28.28, "팔로우하고 댓글에 <b>'공짜'</b> 남기면"],
 [30.61, '<b>바로가기</b> 보내 드려요.'],
];
const SC = [['s1', 0], ['s2', 3.87], ['s3', 6.37], ['s4', 8.24], ['s5', 10.44], ['s6', 12.68], ['s7', 14.46], ['s8', 17.8], ['s9', 20.43], ['s10', 22.79], ['sv', 26.61], ['s11', 28.28], ['s12', 30.61]];
const DUR = 32.6;
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still')) document.documentElement.classList.add('still');
const CLIPSC = { s1: '#c1', s2: '#c2', s8: '#c8', sv: '#c13' };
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
 s2(t) { head('s2', t); winIn($('#w2'), t, 0.05); },
 s3(t) { head('s3', t); pop($('#five'), t, 0.05, 'rotate(-3deg)', 0.5); },
 s4(t) { head('s4', t); },
 s5(t) { head('s5', t); },
 s6(t) { head('s6', t); winIn($('#w6'), t, 0.05); typeIn('#f6a', 'EBS 아이디', t, 0.4, 1.1); css($('#b6'), { transform: `scale(${t > 1.5 && t < 1.7 ? 0.94 : 1})` }); },
 s7(t) { head('s7', t); winIn($('#w7'), t, 0.05); css($('#dd7'), { opacity: t > 0.6 ? 1 : 0 }); },
 s8(t) { head('s8', t); },
 s9(t) { head('s9', t); winIn($('#w9'), t, 0.05); css($('#q9'), { opacity: t > 0.4 ? 1 : 0 }); pop($('#img9'), t, 1.0, '', 0.4); },
 s10(t) { head('s10', t); const k = eo(seg(t, 0.4, 1.6)) * 78; $('#m10').style.width = k + '%'; $('#p10').textContent = Math.round(k) + '%'; },
 sv(t) { head('sv', t); },
 s11(t) { head('s11', t); const f = t > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.45, 0.7)) : 1})` }); winIn($('#cbox'), t, 0.5); $('#typed').textContent = '공짜'.slice(0, Math.floor(seg(t, 0.8, 1.3) * 2.001)); },
 s12(t) { head('s12', t); const k = bo(seg(t, 0.1, 0.45), 2.0); css($('#dm'), { opacity: t >= 0.1 ? 1 : 0, transform: `translateY(${(1 - k) * -120}px) rotate(${lerp(3, -1, k)}deg)` }); },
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
 const pg = { s6: 0, s7: 1, s8: 2 }[id] ?? -1; $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
