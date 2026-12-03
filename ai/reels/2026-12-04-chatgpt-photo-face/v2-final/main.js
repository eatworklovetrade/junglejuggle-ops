const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - k, 3);
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const wob = (t, f = 1.3, a = 1.5) => Math.sin(t * f * 6.283) * a;
const pop = (e, t, a, base = '', d = 0.38) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };

// 대본 11줄 (녹음 전 가정 타이밍 → 녹음 후 실측 시작점으로 교체)
const CAPS = [
 [0, '챗GPT로 사진 보정하면, 고칠수록 얼굴이 <b>딴사람처럼</b> 변해요.'],
 [4.64, '근데 이 <b>한 줄</b>만 붙이면 얼굴이 거의 그대로 가요.'],
 [8.04, '<b>오픈AI 공식 가이드</b>에 나와 있는 방법이거든요.'],
 [10.76, '바꿀 건 <b>하나만</b> 말하고,'], [12.43, '지킬 건 <b>다 적어</b> 주는 거예요.'],
 [14.23, '얼굴이랑 이목구비, 피부 톤, 표정은 <b>바꾸지 말라고요</b>.'],
 [18.19, "그다음에 <b>'배경만 바꿔 줘'</b> 하고 붙이면 돼요."],
 [21.17, '아, 근데 고칠 때마다'], [23.31, '이 줄을 <b>또 붙여야</b> 돼요.'],
 [24.22, '안 그러면 얼굴이 <b>조금씩 밀리거든요</b>.'],
 [26.54, '<b>무료</b>로 쓰는 챗GPT에서도 똑같이 돼요.'],
 [28.99, "팔로우하고 댓글에 <b>'보정'</b> 남겨 주시면"],
 [31.78, '붙이는 문장 <b>바로</b> 보내 드릴게요.'],
];
const SC = [['s1', 0], ['s2', 4.59], ['s3', 7.99], ['s4', 10.71], ['s5', 12.38], ['s6', 14.18], ['s7', 18.14], ['s8', 21.12], ['s9', 23.26], ['s10', 24.17], ['s11', 26.49], ['s12', 28.94], ['s13', 31.73]];
const DUR = 34.6;
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still')) document.documentElement.classList.add('still');
const CLIPSC = { s1: '#c1', s5: '#c5', s10: '#c10', s13: '#c13' };
function holeOf(sel) { const r = $(sel).getBoundingClientRect(); const x = Math.round(r.left), y = Math.round(r.top), w = Math.round(r.width), h = Math.round(r.height); return `path(evenodd, 'M0 0H1080V1920H0Z M${x} ${y}H${x + w}V${y + h}H${x}Z')`; }

const DOO = [['star', 70, 1590, '#111111'], ['spark', 930, 1600, '#FFFFFF'], ['squig', 900, 470, '#111111'], ['circ', 40, 520, '#FFFFFF'], ['spark', 980, 1270, '#111111'], ['star', 30, 1420, '#FFFFFF']];
const shp = { star: 'M45,5 L56,33 L86,34 L62,53 L71,83 L45,66 L19,83 L28,53 L4,34 L34,33 Z', spark: 'M45,5 Q50,40 85,45 Q50,50 45,85 Q40,50 5,45 Q40,40 45,5 Z', squig: 'M5,45 Q20,15 35,45 T65,45 T95,45', circ: 'M45,10 A35,35 0 1 1 44.9,10 Z' };
$('#doos').innerHTML = DOO.map(([k, x, y, c], i) => `<svg class="doo" id="d${i}" viewBox="0 0 90 90" style="left:${x}px;top:${y}px"><path d="${shp[k]}" fill="${k === 'squig' ? 'none' : c}" stroke="${k === 'squig' ? c : '#141414'}" stroke-width="${k === 'squig' ? 9 : 5}" stroke-linejoin="round" stroke-linecap="round"/></svg>`).join('');
document.querySelectorAll('.fc').forEach((e) => { e.style.cssText = 'position:absolute;left:0;right:0;top:0;bottom:62px'; e.innerHTML = faceSVG(+e.dataset.f, +e.dataset.bg); });
document.querySelectorAll('.ph2').forEach((e) => { if (!e.querySelector('.lbl')) e.querySelector('.fc').style.bottom = '0'; });
document.querySelectorAll('[data-ph]').forEach((e) => (e.innerHTML = charSVG(e.dataset.ph)));

function winIn(e, t, a = 0) { const base = e.dataset.rb ?? (e.dataset.rb = e.style.transform || ''); const k = bo(seg(t, a, a + 0.45), 1.5); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} translateY(${(1 - eo(seg(t, a, a + 0.35))) * 140}px) scale(${lerp(0.7, 1, k)})` }); }
function head(S, t) { const k = $(`#${S} .kick`), ti = $(`#${S} .title`); if (k) pop(k, t, 0.0, '', 0.3); if (ti) pop(ti, t, 0.05, '', 0.42); }
const B7 = '배경을 바닷가로 바꿔 줘. 얼굴·이목구비·피부 톤·표정은 바꾸지 마.';
const U = {
 s1(t) { ['#p1a', '#p1b', '#p1c'].forEach((s, i) => { const e = $(s); const base = e.dataset.rb ?? (e.dataset.rb = e.style.transform); css(e, { opacity: 1, transform: `${base} scale(${i === 0 ? 1 : lerp(0.92, 1, bo(seg(t, 0.2 + i * 0.25, 0.6 + i * 0.25)))})` }); }); },
 s2(t) { head('s2', t); winIn($('#w2'), t, 0.1); winIn($('#p2a'), t, 0.6); winIn($('#p2b'), t, 1.1); },
 s3(t) { head('s3', t); winIn($('#w3'), t, 0.05); $('#qt').style.backgroundSize = `${eo(seg(t, 0.9, 1.6)) * 100}% 100%`; $('#qt').style.color = t > 1.25 ? '#fff' : '#111'; },
 s4(t) { head('s4', t); const k = bo(seg(t, 0.5, 0.9)); $('#o2').style.transform = `scale(${lerp(0.6, 1.15, k)}) rotate(-3deg)`; },
 s5(t) { head('s5', t); winIn($('#w5'), t, 0.1); document.querySelectorAll('#w5 .bx').forEach((b, i) => { const on = t > 0.6 + i * 0.35; b.classList.toggle('on', on); b.textContent = on ? '✓' : ''; }); },
 s6(t) { head('s6', t); },
 s7(t) { head('s7', t); winIn($('#w7'), t, 0.05); const n = Math.floor(seg(t, 0.4, 1.6) * B7.length); $('#b7').textContent = B7.slice(0, n) || '…'; winIn($('#p7'), t, 1.6); },
 s8(t) { head('s8', t); const k = bo(seg(t, 0.2, 0.5), 2.2); css($('#bang'), { transform: `scale(${k}) rotate(${wob(t, 2, 4)}deg)` }); },
 s9(t) { head('s9', t); ['#r1', '#r2', '#r3'].forEach((s, i) => winIn($(s), t, 0.1 + i * 0.22)); },
 s10(t) { head('s10', t); ['#q0', '#q1', '#q2'].forEach((s, i) => winIn($(s), t, 0.1 + i * 0.3)); },
 s11(t) { pop($('#zero'), t, 0.1, 'rotate(-3deg)', 0.5); },
 s12(t) { head('s12', t); const f = t > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.45, 0.7)) : 1})` }); winIn($('#cbox'), t, 0.5); const n = Math.floor(seg(t, 0.8, 1.6) * 2.001); $('#typed').textContent = '보정'.slice(0, n); },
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
 const pg = { s4: 0, s5: 1, s6: 1, s7: 1, s8: 2, s9: 2, s10: 2 }[id] ?? -1; $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 const nologo = id === 'sX'; $('#logo').style.visibility = nologo ? 'hidden' : 'visible';
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
