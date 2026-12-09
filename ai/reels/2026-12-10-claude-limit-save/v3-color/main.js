const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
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
// 샷: [id, 시작, 제목, 킥, 칩, 칩 등장(샷 기준 초), 진행표시]
const SH = [
 ['a1', 0, 't_a1', null, 'ch_a1', 0.5, -1],
 ['a2', 2.45, 't_a2', null, 'ch_a2', 1.2, -1],
 ['b1', 6.25, 't_b', null, 'ch_b1', 0.9, 0],
 ['b2', 9.16, 't_b', null, 'ch_b2', 0.8, 0],
 ['c1', 13.1, 't_c', null, 'ch_c1', 0.9, 1],
 ['c2', 16.64, 't_c', null, 'ch_c2', 0.7, 1],
 ['d1', 19.97, 't_d', null, 'ch_d1', 1.0, 2],
 ['d2', 22.9, 't_d', null, 'ch_d2', 2.4, 2],
 ['e', 27.05, 't_e', 'k_e', null, 0, -1],
 ['s12', 29.26, 't_f', 'k_f', null, 0, -1],
 ['s13', 31.61, 't_g', 'k_g', null, 0, -1]
];
const DUR = 34.2;
if (location.href.includes('still')) document.documentElement.classList.add('still');
const pop = (e, t, a, base = '', d = 0.36) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };
function render(t) {
 let i = 0; for (let k = 0; k < SH.length; k++) if (t >= SH[k][1]) i = k;
 const [id, t0, tid, kid, cid, ca, pg] = SH[i]; const lt = t - t0;
 const prevT = i > 0 ? SH[i - 1][2] : null;
 document.querySelectorAll('.T,.kick').forEach((e) => (e.style.display = 'none'));
 document.querySelectorAll('.chip[id^=ch_]').forEach((e) => (e.style.opacity = 0));
 const T = $('#' + tid); T.style.display = 'block';
 const tk = prevT === tid ? 1 : bo(seg(lt, 0.0, 0.38), 2.2); T.style.transform = `scale(${lerp(0.6, 1, tk)})`;
 if (kid) { const K = $('#' + kid); K.style.display = 'block'; }
 if (cid) { const C = $('#' + cid); const base = C.dataset.b ?? (C.dataset.b = C.style.transform || ''); pop(C, lt, ca, base); }
 document.querySelectorAll('.S').forEach((e) => (e.style.display = e.id === id ? 'block' : 'none'));
 $('#dim').style.opacity = id === 's12' || id === 's13' ? 1 : 0;
 if (id === 's12') { const f = lt > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', borderColor: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(lt, 0.45, 0.7)) : 1})` }); const cb = $('#cbox'); const k = bo(seg(lt, 0.5, 0.9), 1.5); css(cb, { opacity: lt >= 0.5 ? 1 : 0, transform: `translateY(${(1 - k) * 120}px)` }); $('#typed').textContent = '한도'.slice(0, Math.floor(seg(lt, 0.9, 1.4) * 2.001)); }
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
