const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const CAPS = [
 [0, '사진 정리하느라 <b>주말</b> 날리지 마세요.'],
 [2.5, '폰에서 옮긴 사진, <b>몇 년째</b> 그대로 쌓여 있잖아요.'],
 [5.6, '근데 클로드한테 폴더째 맡기면 <b>직접 보고</b> 나눠 줘요.'],
 [8.8, '데스크톱 앱에서 <b>사진 폴더</b>만 연결하고요,'],
 [11.3, "<b>'여행, 음식, 서류로 나눠 줘'</b> 하면 돼요."],
 [13.9, '아, 옮기기 전에 <b>계획부터</b> 보여 달라고 하세요.'],
 [16.5, '폴더 이름이랑 <b>몇 장씩</b>인지 먼저 보이거든요.'],
 [19.0, '저는 <b>영수증 사진만</b> 따로 모인 게 제일 좋더라고요.'],
 [21.8, '사진이 많으면 <b>몇백 장씩</b> 나눠서 맡기고요,'],
 [24.3, '<b>유료 요금제</b>에서 되고, 지우기 전엔 허락받아요.'],
 [27.0, '주말 대청소 전에 <b>저장</b>해 두세요.'],
 [28.9, "팔로우하고 댓글에 <b>'앨범'</b> 남기면"],
 [30.8, '정리 부탁 문장이랑 <b>연결 순서</b> 보내 드려요.']
];
// 샷: [id, 시작, 제목, 킥, 칩, 칩 등장(샷 기준 초), 진행표시]  (시간은 녹음 전 추정)
const SH = [
 ['a1', 0, 't_a1', 'k_a', 'ch_a1', 0.6, -1],
 ['a2', 2.5, 't_a1', 'k_a', 'ch_a2', 0.3, -1],
 ['b1', 5.6, 't_b1', null, 'ch_b1', 0.6, -1],
 ['b2', 8.8, 't_b2', null, 'ch_b2', 0.6, 0],
 ['c1', 11.3, 't_c', null, 'ch_c1', 0.6, 1],
 ['c2', 13.9, 't_c2', null, 'ch_c2', 0.6, 2],
 ['d', 19.0, 't_d', null, 'ch_d', 0.6, -1],
 ['e1', 21.8, 't_e1', null, 'ch_e1', 0.6, -1],
 ['e2', 24.3, 't_e2', null, 'ch_e2', 0.6, -1],
 ['f', 27.0, 't_sv', null, null, 0, -1],
 ['s12', 28.9, 't_f', 'k_f', null, 0, -1],
 ['s13', 30.8, 't_g', 'k_g', null, 0, -1]
];
const DUR = 33.5;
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
 if (id === 's12') { const f = lt > 0.45; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { background: f ? '#fff' : '#111', color: f ? '#111' : '#fff', borderColor: f ? '#111' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(lt, 0.45, 0.7)) : 1})` }); const cb = $('#cbox'); const k = bo(seg(lt, 0.5, 0.9), 1.5); css(cb, { opacity: lt >= 0.5 ? 1 : 0, transform: `translateY(${(1 - k) * 120}px)` }); $('#typed').textContent = '앨범'.slice(0, Math.floor(seg(lt, 0.9, 1.4) * 2.001)); }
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
