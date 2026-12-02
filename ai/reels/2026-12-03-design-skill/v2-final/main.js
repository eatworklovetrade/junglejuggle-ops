const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - k, 3);
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const wob = (t, f = 1.3, a = 1.5) => Math.sin(t * f * 6.283) * a;
const pop = (e, t, a, base = '', d = 0.38) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };

// 대본 14줄 (녹음 전: 줄당 2.4초 가정 → 녹음 후 실측 시작점으로 교체)
const CAPT = [
 [0, '클로드로 만든 화면, <b>1초</b>면 티 나요.'],
 [3.19, '보라색 <b>그라데이션</b>에, 다 똑같은 <b>글꼴</b>이거든요.'],
 [6.31, '이거 앤트로픽이 <b>직접 이유</b>를 밝혔는데요,'],
 [8.88, '제일 <b>무난한 디자인</b> 쪽으로 자꾸 쏠린대요.'],
 [11.54, '그래서 앤트로픽이 <b>공식 디자인 스킬</b>을 만들어 뒀어요.'],
 [14.87, '벌써 <b>6만 번</b> 넘게 설치됐고요.'],
 [16.87, '이걸 넣어 두면요, 화면 만들기 전에 <b>분위기</b>부터 정해요.'],
 [20.38, '흔한 글꼴 대신 <b>개성 있는 글꼴</b>을 고르고요,'],
 [23.17, '단색 배경 대신 <b>질감이랑 깊이</b>를 넣어요.'],
 [26.05, '화면 뜰 때 <b>움직임</b>도 착착 나타나게 해 주고요.'],
 [29.3, '똑같이 부탁했는데 결과가 <b>완전 달라지거든요</b>.'],
 [32.48, '<b>무료 플랜</b>에서도 되는데요,'], [34.08, '설정에서 <b>코드 실행</b>만 켜 두면 돼요.'],
 [36.25, "팔로우하고 댓글에 <b>'디자인'</b>이라고 남겨 주시면"],
 [39.49, '넣는 방법이랑'], [40.16, '<b>바로 쓰는 프롬프트</b> 보내 드릴게요.'],
];
const CAPS = CAPT.map(([t, h]) => [t, h]);
const SC = [['s1', 0], ['s2', 3.14], ['s3', 6.26], ['s4', 8.83], ['s5', 11.49], ['s6', 14.82], ['s7', 16.82], ['s8', 20.33], ['s9', 23.12], ['s10', 26.0], ['s11', 29.25], ['s12', 32.43], ['s13', 36.2], ['s14', 39.44]];
const DUR = 43.2;
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still')) document.documentElement.classList.add('still');
const CLIPSC = { s1: '#c1', s5: '#c5', s10: '#c10', s14: '#c14' };
function holeOf(sel) { const r = $(sel).getBoundingClientRect(); const x = Math.round(r.left), y = Math.round(r.top), w = Math.round(r.width), h = Math.round(r.height); return `path(evenodd, 'M0 0H1080V1920H0Z M${x} ${y}H${x + w}V${y + h}H${x}Z')`; }

const DOO = [['star', 70, 1590, '#111111'], ['spark', 930, 1600, '#FFFFFF'], ['squig', 900, 470, '#111111'], ['circ', 60, 540, '#FFFFFF'], ['spark', 980, 1250, '#111111'], ['star', 40, 1300, '#FFFFFF']];
const shp = { star: 'M45,5 L56,33 L86,34 L62,53 L71,83 L45,66 L19,83 L28,53 L4,34 L34,33 Z', spark: 'M45,5 Q50,40 85,45 Q50,50 45,85 Q40,50 5,45 Q40,40 45,5 Z', squig: 'M5,45 Q20,15 35,45 T65,45 T95,45', circ: 'M45,10 A35,35 0 1 1 44.9,10 Z' };
$('#doos').innerHTML = DOO.map(([k, x, y, c], i) => `<svg class="doo" id="d${i}" viewBox="0 0 90 90" style="left:${x}px;top:${y}px"><path d="${shp[k]}" fill="${k === 'squig' ? 'none' : c}" stroke="${k === 'squig' ? c : '#141414'}" stroke-width="${k === 'squig' ? 9 : 5}" stroke-linejoin="round" stroke-linecap="round"/></svg>`).join('');

// 목업·자리표시자 주입
document.querySelectorAll('[data-mock]').forEach((e) => (e.innerHTML = e.dataset.mock === 'B' ? mockBefore() : mockAfter()));
document.querySelectorAll('[data-ph]').forEach((e) => (e.innerHTML = charSVG(e.dataset.ph)));
const st = document.createElement('style'); st.textContent = `.gr{background-image:${GRAIN};opacity:.55;mix-blend-mode:multiply}`; document.head.appendChild(st);
// 종 곡선 점 무리
const rng = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const DOTS = []; for (let i = 0; i < 70; i++) { const u = (rng() + rng() + rng() - 1.5) / 1.5; const x = 470 + u * 330; const y0 = 560; DOTS.push([x, y0 - 18 - rng() * 14, i]); }
// 쌓기: x 근처 점수에 따라 높이
DOTS.sort((a, b) => a[0] - b[0]);
const stack = {}; DOTS.forEach((d) => { const k = Math.round(d[0] / 26); stack[k] = (stack[k] || 0) + 1; d[1] = 540 - (stack[k] - 1) * 24; });
$('#dots').innerHTML = DOTS.map((d, i) => `<circle class="dt" cx="${d[0]}" cy="${d[1]}" r="11" fill="${i % 7 == 0 ? '#fff' : '#111'}" stroke="#111" stroke-width="4"/>`).join('');

function winIn(e, t, a = 0) { const k = bo(seg(t, a, a + 0.45), 1.5); css(e, { opacity: t >= a ? 1 : 0, transform: `translateY(${(1 - eo(seg(t, a, a + 0.35))) * 140}px) rotate(${lerp(-4, -1, k) + wob(t, 0.25, 0.4)}deg) scale(${lerp(0.7, 1, k)})` }); }
function head(S, t) { const k = $(`#${S} .kick`), ti = $(`#${S} .title`); if (k) pop(k, t, 0.0, '', 0.3); if (ti) pop(ti, t, 0.05, '', 0.42); }
const U = {
 s1(t) { winIn($('#w1'), Math.max(t, 0.6), 0); $('#w1').style.opacity = 1; css($('#w1'), { transform: `rotate(-2deg)` }); },
 s2(t) { winIn($('#w2'), t, 0.05); },
 s3(t) { winIn($('#w3'), t, 0.05); $('#qt').style.backgroundSize = `${eo(seg(t, 0.9, 1.5)) * 100}% 100%`; $('#qt').style.color = t > 1.2 ? '#fff' : '#111'; },
 s4(t) { document.querySelectorAll('#dots .dt').forEach((c, i) => { const a = 0.1 + i * 0.012; css(c, { opacity: t >= a ? 1 : 0 }); }); $('#curve').style.opacity = 1; css($('#arr'), { opacity: t > 0.9 ? 1 : 0 }); },
 s5(t) { winIn($('#w5'), t, 0.05); },
 s6(t) { pop($('#big'), t, 0.1, 'rotate(-3deg)', 0.5); },
 s7(t) { [0, 1, 2].forEach((i) => { const e = $('#m' + i); const sel = t >= 1.3; const me = i === 0; pop(e, t, 0.15 + i * 0.12, `rotate(${[-2, 1, 2][i]}deg)`, 0.35); if (sel) { e.style.opacity = me ? 1 : 0.35; e.style.boxShadow = me ? '0 0 0 8px #111, 16px 16px 0 8px #111' : ''; e.style.transform = me ? 'rotate(0deg) scale(1.06)' : e.style.transform; } }); css($('#cur'), { opacity: t > 0.6 ? 1 : 0, left: `${lerp(700, 200, eo(seg(t, 0.6, 1.3)))}px`, top: `${lerp(1000, 880, eo(seg(t, 0.6, 1.3)))}px` }); pop($('#pick'), t, 1.4, 'translateX(-50%)'); },
 s8(t) { head('s8', t); winIn($('#r8'), t, 0.8); css($('#x8'), { opacity: t > 0.5 ? 1 : 0 }); },
 s9(t) { head('s9', t); winIn($('#r9'), t, 0.8); css($('#x9'), { opacity: t > 0.5 ? 1 : 0 }); },
 s10(t) { head('s10', t); winIn($('#w10'), t, 0.05); [0, 1, 2, 3].forEach((i) => { const a = 0.35 + i * 0.3; const k = eo(seg(t, a, a + 0.3)); css($('#g' + i), { opacity: t >= a ? 1 : 0, transform: `translateY(${(1 - k) * 60}px)` }); }); },
 s11(t) { winIn($('#wb'), t, 0.0); pop($('#vs'), t, 0.6, 'translateX(-50%) rotate(-2deg)'); winIn($('#wa'), t, 1.0); },
 s12(t, T) { head('s12', t); winIn($('#w12'), t, 0.05); const on = t >= 1.9; const k = eo(seg(t, 1.9, 2.1)); css($('#knob'), { left: `${lerp(6, 60, k)}px`, background: on ? '#fff' : '#111' }); css($('#sw'), { background: on ? '#111' : '#fff' }); },
 s13(t) { head('s13', t); const f = t > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.45, 0.7)) : 1})` }); winIn($('#cbox'), t, 0.5); const n = Math.floor(seg(t, 1.1, 2.0) * 3.001); $('#typed').textContent = '디자인'.slice(0, n); },
 s14(t) { head('s14', t); const k = bo(seg(t, 0.1, 0.45), 2.0); css($('#dm'), { opacity: t >= 0.1 ? 1 : 0, transform: `translateY(${(1 - k) * -120}px) rotate(${lerp(3, -1, k)}deg)` }); },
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
 const pg = ['s8', 's9', 's10'].indexOf(id); $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 const nologo = id === 'sX'; $('#logo').style.visibility = nologo ? 'hidden' : 'visible';
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
