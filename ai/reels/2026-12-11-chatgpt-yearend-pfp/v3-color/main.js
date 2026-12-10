const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const CAPS = [
 [0, '연말 프사, 이제 <b>사진관</b> 안 가도 돼요.'],
 [2.72, "근데 챗GPT한테 그냥 <b>'연말 느낌으로 바꿔 줘'</b> 하면요,"],
 [6.86, '얼굴이 <b>딴사람</b>이 돼서 나와요.'],
 [8.64, '그래서 <b>바꿀 것만</b> 딱 정해 주는 거예요.'],
 [11.05, '배경은 <b>트리 있는 따뜻한 거실</b>, 옷은 니트로요.'],
 [14.46, '그리고 <b>얼굴이랑 표정, 피부 톤</b>은 바꾸지 말라고 적어요.'],
 [17.98, '이 한 줄 붙였더니 얼굴이 <b>거의 그대로</b> 가더라고요.'],
 [21.06, '아, 다시 고칠 때도 <b>이 줄은 또</b> 붙이세요.'],
 [23.98, '안 그러면 얼굴이 <b>조금씩 밀리거든요</b>.'],
 [26.28, '<b>무료</b> 챗GPT에서도 돼요. 횟수만 좀 적어요.'],
 [29.07, "팔로우하고 댓글에 <b>'프사'</b> 남기면"],
 [31.42, '연말 프사 <b>문장 다섯 가지</b> 보내 드려요.']
];
// 샷: [id, 시작, 제목, 킥, 칩, 칩 등장(샷 기준 초), 진행표시]
const SH = [
 ['a1', 0, 't_a1', null, 'ch_a1', 0.6, -1],
 ['a2', 2.72, 't_a2', null, 'ch_a2', 0.3, -1],
 ['b1', 4.71, 't_a2', null, 'ch_b1', 2.2, -1],
 ['b2', 8.64, 't_b', null, 'ch_b2', 0.9, 0],
 ['c1', 11.05, 't_b', null, 'ch_c1', 0.6, 0],
 ['c2', 14.46, 't_c', null, 'ch_c2', 0.8, 1],
 ['d1', 17.98, 't_c', null, 'ch_d1', 1.4, 1],
 ['d2', 21.06, 't_d', null, 'ch_d2', 0.8, 2],
 ['d3', 23.98, 't_d', null, 'ch_d3', 0.6, 2],
 ['e', 26.28, 't_e', 'k_e', null, 0, -1],
 ['s12', 29.07, 't_f', 'k_f', null, 0, -1],
 ['s13', 31.42, 't_g', 'k_g', null, 0, -1]
];
const DUR = 34.0;
if (location.href.includes('still')) document.documentElement.classList.add('still');
const pop = (e, t, a, base = '', d = 0.36) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };
function render(t) {
 let i = 0; for (let k = 0; k < SH.length; k++) if (t >= SH[k][1]) i = k;
 const [id, t0, tid, kid, cid, ca, pg] = SH[i]; const lt = t - t0;
 const prevT = i > 0 ? SH[i - 1][2] : null;
 document.querySelectorAll('.T,.kick').forEach((e) => (e.style.display = 'none'));
 document.querySelectorAll('.chip[id^=ch_]').forEach((e) => (e.style.opacity = 0));
 const T = $('#' + tid); T.style.display = 'block';
 const tk = (prevT === tid || i === 0) ? 1 : bo(seg(lt, 0.0, 0.38), 2.2); T.style.transform = `scale(${lerp(0.6, 1, tk)})`;
 if (kid) { const K = $('#' + kid); K.style.display = 'block'; }
 if (cid) { const C = $('#' + cid); const base = C.dataset.b ?? (C.dataset.b = C.style.transform || ''); pop(C, lt, ca, base); }
 document.querySelectorAll('.S').forEach((e) => (e.style.display = e.id === id ? 'block' : 'none'));
 $('#dim').style.opacity = id === 's12' || id === 's13' ? 1 : 0;
 if (id === 's12') { const f = lt > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', borderColor: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(lt, 0.45, 0.7)) : 1})` }); const cb = $('#cbox'); const k = bo(seg(lt, 0.5, 0.9), 1.5); css(cb, { opacity: lt >= 0.5 ? 1 : 0, transform: `translateY(${(1 - k) * 120}px)` }); $('#typed').textContent = '프사'.slice(0, Math.floor(seg(lt, 0.9, 1.4) * 2.001)); }
 if (id === 's13') { const k = bo(seg(lt, 0.1, 0.45), 2.0); css($('#dm'), { opacity: lt >= 0.1 ? 1 : 0, transform: `translateY(${(1 - k) * -120}px) rotate(${lerp(3, -1, k)}deg)` }); }
 $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 $('#flash').style.opacity = i > 0 ? (1 - seg(lt, 0, 0.14)) * 0.85 : 0;
 let c = 0; for (let k = 0; k < CAPS.length; k++) if (t >= CAPS[k][0]) c = k;
 const ce = $('#capIn'); if (ce.dataset.k != c) { ce.innerHTML = CAPS[c][1]; ce.dataset.k = c; }
 const ck = bo(seg(t, CAPS[c][0], CAPS[c][0] + 0.22), 1.6); ce.style.transform = `scale(${lerp(0.85, 1, ck)}) rotate(${c % 2 ? 0.8 : -0.8}deg)`;
}
window.__scenes = SH.map((s) => [s[0], s[1]]); window.__dur = DUR; window.__render = render;
window.__timelines = { main: { seek: async (t) => { render(t); }, duration: () => DUR } };
document.fonts.ready.then(() => { render(0); window.__ready = true; });
