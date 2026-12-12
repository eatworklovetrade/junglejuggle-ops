const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const CAPS = [
 [0, '면접은 예상 질문 말고 <b>꼬리 질문</b>에서 떨어져요.'],
 [3.27, '<b>"그래서 그게 왜요?"</b> 한마디에 말이 막히거든요.'],
 [6.12, '그래서 저는 클로드를 <b>면접관 세 명</b>으로 앉혀요.'],
 [8.99, '<b>채용 공고</b>랑 제 답변 메모부터 붙여 넣고요,'],
 [11.69, '친절한 인사, 깐깐한 팀장, <b>압박 면접관</b>으로 나눠요.'],
 [15.12, '제가 답하면 한 명씩 <b>꼬리 질문</b>을 세 번 더 파요.'],
 [18.16, '저도 처음엔 <b>두 번째 꼬리</b>에서 말이 꽉 막혔어요.'],
 [21.07, '끝나면 질문마다 <b>점수</b>랑 고칠 문장까지 줘요.'],
 [24.22, '아, <b>무료</b> 클로드도 되고요, 음성 모드면 말로 연습돼요.'],
 [27.41, '면접 잡히면 <b>저장</b>해 두고 돌려 보세요.'],
 [29.62, "팔로우하고 댓글에 <b>'면접'</b> 남기면"],
 [32.16, '면접관 세 명 부르는 <b>문장 그대로</b> 보내 드려요.']
];
// 샷: [id, 시작, 제목, 킥, 칩, 칩 등장(샷 기준 초), 진행표시]  (시간은 녹음 전 추정)
const SH = [
 ['a1', 0, 't_a1', null, 'ch_a1', 0.6, -1],
 ['a2', 3.27, 't_a1', null, 'ch_a2', 0.3, -1],
 ['b1', 6.12, 't_b1', null, 'ch_b1', 0.8, -1],
 ['b2', 8.99, 't_b2', null, 'ch_b2', 0.6, 0],
 ['c1', 11.69, 't_c', null, 'ch_c1', 0.6, 1],
 ['c2', 15.12, 't_c2', null, 'ch_c2', 0.6, 1],
 ['d1', 18.16, 't_c2', null, 'ch_d1', 0.6, 1],
 ['d2', 21.07, 't_d', null, 'ch_d2', 0.8, 2],
 ['e', 24.22, 't_e', 'k_e', null, 0, -1],
 ['f', 27.41, 't_sv', null, null, 0, -1],
 ['s12', 29.62, 't_f', 'k_f', null, 0, -1],
 ['s13', 32.16, 't_g', 'k_g', null, 0, -1]
];
const DUR = 35.1;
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
 if (id === 's12') { const f = lt > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', borderColor: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(lt, 0.45, 0.7)) : 1})` }); const cb = $('#cbox'); const k = bo(seg(lt, 0.5, 0.9), 1.5); css(cb, { opacity: lt >= 0.5 ? 1 : 0, transform: `translateY(${(1 - k) * 120}px)` }); $('#typed').textContent = '면접'.slice(0, Math.floor(seg(lt, 0.9, 1.4) * 2.001)); }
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
