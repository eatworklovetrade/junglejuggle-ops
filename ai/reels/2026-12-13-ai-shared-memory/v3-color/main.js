const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const CAPS = [
 [0, '클로드한테 한 말, <b>챗GPT는 하나도</b> 몰라요.'],
 [3.08, '그래서 AI 바꿀 때마다 <b>소개부터</b> 다시 했거든요.'],
 [6.12, '근데 이제 <b>기억을 통째로</b> 옮길 수 있어요.'],
 [8.53, '클로드 가져오기 화면의 <b>문장</b>을 챗GPT에 넣으면요,'],
 [11.69, '저에 대해 아는 걸 <b>한 덩어리</b>로 뽑아 줘요.'],
 [13.98, '그걸 클로드 <b>메모리 가져오기</b> 칸에 붙여 넣고요,'],
 [16.67, '<b>제미나이</b>도 설정에 메모리 가져오기가 있어요.'],
 [19.26, '저도 해 보니까 <b>첫 질문부터</b> 제가 하는 일을 알더라고요.'],
 [22.51, "반대로 챗GPT엔 <b>'이거 기억해 줘'</b> 하고 붙이면 돼요."],
 [25.76, '아, 셋 다 <b>무료 계정</b>으로 되고요.'],
 [27.68, 'AI 갈아탈 때 <b>저장</b>해 두고 따라 하세요.'],
 [30.05, "팔로우하고 댓글에 <b>'기억'</b> 남기면"],
 [32.4, '기억 옮기는 문장이랑 <b>메뉴 위치</b> 그대로 보내 드려요.']
];
// 샷: [id, 시작, 제목, 킥, 칩, 칩 등장(샷 기준 초), 진행표시]  (시간은 녹음 전 추정)
const SH = [
 ['a1', 0, 't_a1', 'k_a', 'ch_a1', 0.6, -1],
 ['a2', 3.08, 't_a1', 'k_a', 'ch_a2', 0.3, -1],
 ['b1', 6.12, 't_b1', null, 'ch_b1', 0.6, -1],
 ['b2', 8.53, 't_b2', null, 'ch_b2', 0.6, 0],
 ['b2b', 11.69, 't_b2', null, 'ch_b2b', 0.3, 0],
 ['c1', 13.98, 't_c', null, 'ch_c1', 0.6, 1],
 ['c2', 16.67, 't_c2', null, 'ch_c2', 0.6, 2],
 ['d1', 19.26, 't_d1', null, 'ch_d1', 0.6, -1],
 ['d2', 22.51, 't_d2', null, 'ch_d2', 0.6, -1],
 ['e', 25.76, 't_e', 'k_e', null, 0, -1],
 ['f', 27.68, 't_sv', null, null, 0, -1],
 ['s12', 30.05, 't_f', 'k_f', null, 0, -1],
 ['s13', 32.4, 't_g', 'k_g', null, 0, -1]
];
const DUR = 35.6;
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
 if (id === 's12') { const f = lt > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', borderColor: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(lt, 0.45, 0.7)) : 1})` }); const cb = $('#cbox'); const k = bo(seg(lt, 0.5, 0.9), 1.5); css(cb, { opacity: lt >= 0.5 ? 1 : 0, transform: `translateY(${(1 - k) * 120}px)` }); $('#typed').textContent = '기억'.slice(0, Math.floor(seg(lt, 0.9, 1.4) * 2.001)); }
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
