const $ = (s) => document.querySelector(s);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eo = (k) => 1 - Math.pow(1 - k, 3);
const bo = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const css = (e, o) => { for (const k in o) e.style[k] = o[k]; };
const pop = (e, t, a, base = '', d = 0.38) => { const k = bo(seg(t, a, a + d)); css(e, { opacity: t >= a ? 1 : 0, transform: `${base} scale(${k})` }); };
const wob = (t, f = 1.3, a = 1.5) => Math.sin(t * f * 6.283) * a;

// 녹음(ElevenLabs 11/29 09:40, 쉼 0.28 압축 + 1.1배) 실측 시작점 + 앞 5초 반전 훅(대사 없음)
const CAPS = [
 [0, ''],
 [5.0, '블로그 글 하나 쓰느라 <b>밤새고</b> 계셨다면요,'], [7.6, '클로드한테 <b>스킬</b> 하나만 만들어 두세요'],
 [9.89, '글감부터 초안, 검토,'], [12.0, '제목이랑 태그까지'], [13.16, '<b>통째로</b> 맡길 수 있거든요'],
 [14.69, '스킬은 쉽게 말해 내 <b>업무 설명서</b>예요'], [17.35, '한 번 넣어 두면,'], [18.27, '블로그 얘기만 꺼내도 <b>그 순서대로</b> 해 줘요'],
 [20.7, '주제만 던지면 <b>글감 다섯 개</b>를 뽑아 주고요,'], [23.29, '하나 고르면 <b>내 말투</b>로 초안을 써 줘요'],
 [25.66, '어색한 문장이랑 <b>확인할 사실</b>도 표시해 주고,'], [28.39, '<b>제목 후보</b>랑 태그까지 정리해 줘요'],
 [30.5, '<b>무료 플랜</b>에서도 되는데요,'], [32.05, '설정에서 <b>코드 실행</b>만 켜 두면 돼요'],
 [34.23, '따라 해 보게 <b>저장</b>해 두시고요,'], [35.96, '팔로우하고 댓글에'], [37.44, "<b>'블로그'</b>라고 남겨 주시면"], [39.16, '<b>스킬 파일</b> 바로 보내 드릴게요'],
];
const SW = 5.0;
const SC = [['intro', 0], ['hook', 4.8], ['pipe', 9.89], ['skill', 14.69], ['inst', 17.35], ['s1', 20.7], ['s2', 23.29], ['s3', 25.66], ['s4', 28.39], ['free', 30.5], ['save', 34.23], ['cta', 35.96]];
const DUR = 37.0; const OFF = 4.8; // 12/2 14:51 사용자 지시: 앞 5초 훅 삭제 → 내부 시간 4.8초부터 시작
const TR = location.href.includes('tr');
if (TR) document.documentElement.classList.add('tr');
if (location.href.includes('still') || location.href.includes('cover')) document.documentElement.classList.add('still');
const HOLE = "path(evenodd, 'M0 0H1080V1920H0Z M230 630H850V1250H230Z')";
const CLIPSC = { hook: 1, pipe: 1, inst: 1, save: 1 };
function wipe(sel, t, a) { const w = $(sel + ' .wipe'); if (!w) return; w.style.transform = a < 0 ? 'translateY(-101%)' : `translateY(${-eo(seg(t, a, a + 0.38)) * 101}%)`; }
const DOO = [['star', 70, 1590, '#111111'], ['spark', 930, 1600, '#FFFFFF'], ['squig', 900, 470, '#111111'], ['circ', 60, 540, '#FFFFFF'], ['spark', 980, 1250, '#111111'], ['star', 40, 1300, '#FFFFFF']];
const shp = { star: 'M45,5 L56,33 L86,34 L62,53 L71,83 L45,66 L19,83 L28,53 L4,34 L34,33 Z', spark: 'M45,5 Q50,40 85,45 Q50,50 45,85 Q40,50 5,45 Q40,40 45,5 Z', squig: 'M5,45 Q20,15 35,45 T65,45 T95,45', circ: 'M45,10 A35,35 0 1 1 44.9,10 Z' };
$('#doos').innerHTML = DOO.map(([k, x, y, c], i) => `<svg class="doo" id="d${i}" viewBox="0 0 90 90" style="left:${x}px;top:${y}px"><path d="${shp[k]}" fill="${k === 'squig' ? 'none' : c}" stroke="${k === 'squig' ? c : '#141414'}" stroke-width="${k === 'squig' ? 9 : 5}" stroke-linejoin="round" stroke-linecap="round"/></svg>`).join('');

function winIn(e, t, a = 0) { const k = bo(seg(t, a, a + 0.45), 1.5); css(e, { opacity: t >= a ? 1 : 0, transform: `translateY(${(1 - eo(seg(t, a, a + 0.35))) * 140}px) rotate(${lerp(-4, -1, k) + wob(t, 0.25, 0.4)}deg) scale(${lerp(0.7, 1, k)})` }); }
function head(S, t) { const k = $(`#${S} .kick`), ti = $(`#${S} .title`); if (k) pop(k, t, 0.0, '', 0.3); if (ti) pop(ti, t, 0.05, '', 0.42); }
const nm = (e, t, a) => pop(e, t, a, `translateX(-50%) rotate(${wob(t + a, 0.5, 2)}deg)`);
const chipC = (e, t, a) => pop(e, t, a, 'translateX(-50%)');
const Q1 = 'AI 한 팀 활용법, 자료 조사해 줘';
const U = {
 intro(t) {},
 hook(t) { pop($('#hA'), t, -1, '', 0.3); pop($('#hB'), t, -1, `rotate(${-1.5 + wob(t, 0.5, 0.5)}deg)`, 0.42); wipe('#ccA', t, -1); },
 pipe(t, T) { head('pipe', t); wipe('#ccB', t, 0.02); [[0, 9.95], [1, 10.55], [2, 11.2], [3, 12.0]].forEach(([i, a]) => { const e = $('#p' + i); pop(e, T, a, 'translateX(-50%)', 0.32); e.classList.toggle('on', T >= a && T < a + 0.6 || T >= 13.16); });
  const k = seg(T, 13.16, 13.36); css($('#all'), { opacity: T >= 13.16 ? 1 : 0, transform: `rotate(8deg) scale(${lerp(2.4, 1, eo(k))})` }); },
 skill(t) { head('skill', t); winIn($('#wS'), t, 0.05); for (let i = 0; i < 6; i++) css($('#m' + i), { opacity: t >= 0.35 + i * 0.28 ? 1 : 0 }); },
 inst(t) { head('inst', t); wipe('#ccC', t, 0.02); },
 s1(t) { head('s1', t); winIn($('#w1'), t, 0.05); pop($('#u1'), t, 0.3, '', 0.3); for (let i = 0; i < 5; i++) pop($('#g' + i), t, 0.9 + i * 0.22, '', 0.3); },
 s2(t) { head('s2', t); winIn($('#w2'), t, 0.05); for (let i = 0; i < 4; i++) { const a = 0.4 + i * 0.35; css($('#D' + i), { transformOrigin: '0 50%', transform: `scaleX(${eo(seg(t, a, a + 0.35))})`, background: t >= a + 0.35 ? '#111' : '#E6E6E6' }); } chipC($('#tone'), t, 1.0); },
 s3(t) { head('s3', t); winIn($('#w3'), t, 0.05); const a0 = t >= 0.5, a1 = t >= 1.4;
  css($('#e0'), { textDecoration: a0 ? 'underline wavy #FF4B3E 5px' : 'none', textUnderlineOffset: '8px' }); css($('#f0'), { opacity: t >= 0.75 ? 1 : 0 });
  css($('#e1'), { boxShadow: a1 ? `0 0 0 ${lerp(14, 5, eo(seg(t, 1.4, 1.65)))}px #FF4B3E` : 'none', opacity: 1 }); css($('#f1'), { opacity: t >= 1.65 ? 1 : 0 }); chipC($('#nofake'), t, 1.9); },
 s4(t) { head('s4', t); winIn($('#w4'), t, 0.05); [0, 1, 2].forEach((i) => pop($('#t' + i), t, 0.35 + i * 0.25, '', 0.3)); pop($('#tags'), t, 1.3, '', 0.35); },
 free(t, T) { head('free', t); winIn($('#wF'), t, 0.05); const on = T >= 32.4; const k = eo(seg(T, 32.4, 32.6)); css($('#knob'), { left: `${lerp(6, 60, k)}px`, background: on ? '#fff' : 'var(--ink)' }); css($('#sw'), { background: on ? 'var(--ink)' : '#fff' }); },
 save(t) { head('save', t); wipe('#ccD', t, 0.02); const k = bo(seg(t, 0.25, 0.65), 2.2); css($('#bm'), { opacity: t >= 0.25 ? 1 : 0, transform: `scale(${k}, ${lerp(0.6, 1, k)}) rotate(${12 + wob(t, 1.2, 4)}deg)` }); },
 cta(t) { head('cta', t); const f = t > 0.5; const fe = $('#fol'); fe.textContent = f ? '팔로잉 ✓' : '팔로우'; css(fe, { opacity: 1, background: f ? '#fff' : 'var(--ink)', color: f ? 'var(--ink)' : '#fff', transform: `translateX(-50%) scale(${f ? bo(seg(t, 0.5, 0.75)) : 1})` }); winIn($('#cbox'), t, 0.8); $('#typed').textContent = t > 1.85 ? '블로그' : t > 1.7 ? '블로' : (t > 1.55 ? '블' : ''); $('#caret2').style.opacity = Math.floor(t * 4) % 2 ? 0.2 : 1; const b = eo(seg(t, 3.3, 3.75)); css($('#dm'), { opacity: b > 0 ? 1 : 0, transform: `translateX(${(1 - b) * 900}px) rotate(${lerp(8, 1.5, b)}deg)` }); },
};

function render(t) {
 let i = 0; for (let k = 0; k < SC.length; k++) if (t >= SC[k][1]) i = k;
 const [id, t0] = SC[i];
 document.querySelectorAll('.S').forEach((e) => (e.style.display = e.id === id ? 'block' : 'none'));
 U[id](t - t0, t);
 const IN = id === 'intro'; ['#logo', '#cap', '#doos', '#bg'].forEach((q) => ($(q).style.visibility = IN ? 'hidden' : 'visible'));
 $('#bg').style.clipPath = (TR && CLIPSC[id]) ? HOLE : 'none';
 $('#flash').style.opacity = 0;
 const lb = t - t0; const bk = seg(lb, 0, 0.35); css($('#burst'), { opacity: i > 1 && bk < 1 ? (1 - bk) * 0.28 : 0, transform: `scale(${1 + eo(bk) * 34})` });
 let c = 0; for (let k = 0; k < CAPS.length; k++) if (t >= CAPS[k][0]) c = k;
 const ce = $('#capIn'); if (ce.dataset.k != c) { ce.innerHTML = CAPS[c][1]; ce.dataset.k = c; }
 $('#cap').style.visibility = IN || !CAPS[c][1] ? 'hidden' : 'visible';
 const ck = bo(seg(t, CAPS[c][0], CAPS[c][0] + 0.22), 1.6); ce.style.transform = `scale(${lerp(0.85, 1, ck)}) rotate(${c % 2 ? 0.8 : -0.8}deg)`;
 const pg = ['s1', 's2', 's3', 's4'].indexOf(id); $('#prog').style.display = pg >= 0 ? 'flex' : 'none'; document.querySelectorAll('.pd').forEach((e, k) => e.classList.toggle('on', k === pg));
 DOO.forEach((d, k) => css($('#d' + k), { transform: `translateY(${Math.sin(t * 1.3 + k) * 12}px) rotate(${Math.sin(t * 0.9 + k * 2) * 14}deg)` }));
}
window.__scenes = SC; window.__dur = DUR;
window.__timelines = { main: { seek: async (t) => { render(t + OFF); }, duration: () => DUR } };
if (location.href.includes('cover')) { window.__cover = () => { render(7.0); $('#cap').style.display = 'none'; $('#flash').style.display = 'none'; $('#hA').textContent = '글감 → 초안 → 검토 → 제목·태그'; css($('#hA'), { top: '250px', fontSize: '46px', color: '#333' }); $('#hB').innerHTML = '블로그 운영<br>클로드 스킬로 <v>통째로</v>'; css($('#hB'), { top: '318px', fontSize: '96px', transform: 'rotate(-1.5deg)' }); css($('#ccA'), { top: '600px' });
 $('#hook').insertAdjacentHTML('beforeend', '<div class="card" style="left:70px;top:1300px;width:940px;padding:22px 26px;background:#fff;transform:rotate(-1deg);display:flex;align-items:center;justify-content:center;gap:14px;font-size:40px;font-weight:900;white-space:nowrap">주제만 던지면 <span style="background:var(--ink);color:#fff;padding:0 12px;border-radius:10px">글감 5개</span> + 초안</div><div class="chip vi" style="left:600px;top:1440px;font-size:38px;transform:rotate(4deg)">스킬 파일 전문 DM</div><div class="ex" style="left:0;right:0;top:1560px;text-align:center;font-size:30px">무료 플랜부터 · 코드 실행 켜기</div>'); }; }
document.fonts.ready.then(() => { if (window.__cover) window.__cover(); else render(OFF); window.__ready = true; });
