// 흑백 카툰 '사진 속 얼굴' (실존 인물 아님). f: 0 원본 → 3 딴사람, bg: 0 방 · 1~2 살짝 변형 · 3 바닷가
function faceSVG(f, bg) {
  const F = [
    { jaw: 'M70 150 Q70 250 150 262 Q230 250 230 150', er: 10, eh: 10, ey: 160, nose: 'M150 172 Q140 200 154 204', mouth: 'M122 222 Q150 238 178 222', hair: 'M64 150 Q60 70 150 64 Q240 70 236 150 Q214 104 150 108 Q96 104 64 150Z', brow: 6, lash: 0 },
    { jaw: 'M72 150 Q74 246 150 258 Q226 246 228 150', er: 13, eh: 13, ey: 160, nose: 'M150 174 Q142 198 152 200', mouth: 'M120 222 Q150 242 180 222', hair: 'M64 150 Q60 66 150 62 Q240 66 236 150 Q216 100 150 104 Q94 100 64 150Z', brow: 5, lash: 0 },
    { jaw: 'M76 150 Q84 240 150 262 Q216 240 224 150', er: 16, eh: 17, ey: 156, nose: 'M150 176 L146 196 L154 196', mouth: 'M126 220 Q150 236 174 220', hair: 'M62 160 Q56 60 150 56 Q244 60 238 160 Q220 96 150 98 Q90 96 62 160Z', brow: 4, lash: 1 },
    { jaw: 'M80 146 Q96 236 150 272 Q204 236 220 146', er: 20, eh: 23, ey: 152, nose: 'M150 180 L148 194', mouth: 'M132 220 Q150 230 168 220', hair: 'M58 190 Q40 50 150 48 Q262 50 242 190 Q236 92 150 92 Q70 92 58 190Z', brow: 3, lash: 1 },
  ][f];
  const B = [
    '<rect x="20" y="40" width="70" height="90" rx="6" fill="#fff" stroke="#111" stroke-width="5"/><path d="M20 85 H90 M55 40 V130" stroke="#111" stroke-width="4"/><circle cx="262" cy="64" r="16" fill="#111"/>',
    '<rect x="20" y="40" width="70" height="90" rx="6" fill="#EBEBEB" stroke="#111" stroke-width="5"/><circle cx="262" cy="64" r="16" fill="#111"/>',
    '<rect x="18" y="36" width="76" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="5"/><circle cx="262" cy="60" r="20" fill="#fff" stroke="#111" stroke-width="5"/>',
    '<circle cx="250" cy="66" r="30" fill="#fff" stroke="#111" stroke-width="6"/><path d="M250 20 V8 M250 124 V112 M204 66 H192 M308 66 H296" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M0 300 Q40 284 80 300 T160 300 T240 300 T320 300" fill="none" stroke="#111" stroke-width="6"/><path d="M36 300 Q30 190 50 120" fill="none" stroke="#111" stroke-width="8"/><path d="M50 120 q-40 -6 -50 20 M50 120 q36 -14 54 10 M50 120 q-10 -34 -40 -40" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>',
  ][bg];
  const eye = (x) => `<ellipse cx="${x}" cy="${F.ey}" rx="${F.er}" ry="${F.eh}" fill="#111"/><circle cx="${x + F.er * 0.35}" cy="${F.ey - F.eh * 0.35}" r="${Math.max(3, F.er * 0.3)}" fill="#fff"/>` + (F.lash ? `<path d="M${x - F.er} ${F.ey - F.eh} l-8 -8 M${x + F.er} ${F.ey - F.eh} l8 -8" stroke="#111" stroke-width="4" stroke-linecap="round"/>` : '');
  return `<svg viewBox="0 0 300 330" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;background:#fff">${B}
  <path d="M96 330 Q100 280 150 278 Q200 280 204 330Z" fill="#111"/>
  <path d="${F.jaw} Q232 60 150 58 Q68 60 70 150" fill="#fff" stroke="#111" stroke-width="7" stroke-linejoin="round"/>
  <path d="${F.hair}" fill="#111"/>
  <path d="M${116 - F.er} ${F.ey - F.eh - 12} q16 -${F.brow} 32 0 M${184 - F.er} ${F.ey - F.eh - 12} q16 -${F.brow} 32 0" stroke="#111" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${eye(118)}${eye(182)}
  <path d="${F.nose}" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>
  <path d="${F.mouth}" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/></svg>`;
}
// 러다이트 클립 자리표시자: 흑백 카툰 보정사(후드티, 폰, 스타일러스)
const charSVG = (kind) => {
  const eyes = kind === 'A' ? '<circle cx="126" cy="120" r="13" fill="#fff" stroke="#111" stroke-width="6"/><circle cx="174" cy="120" r="13" fill="#fff" stroke="#111" stroke-width="6"/><circle cx="126" cy="120" r="5" fill="#111"/><circle cx="174" cy="120" r="5" fill="#111"/>' : kind === 'D' ? '<circle cx="126" cy="118" r="8" fill="#111"/><path d="M162 118 q12 -8 24 0" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>' : '<circle cx="126" cy="118" r="8" fill="#111"/><circle cx="174" cy="118" r="8" fill="#111"/>';
  const mouth = kind === 'A' ? '<ellipse cx="150" cy="162" rx="14" ry="18" fill="#111"/>' : '<path d="M126 150 Q150 178 174 150" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>';
  const phone = '<rect x="200" y="170" width="70" height="120" rx="14" fill="#fff" stroke="#111" stroke-width="7"/><path d="M204 262 Q186 250 190 230" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/>';
  let extra = phone;
  if (kind === 'B') extra += '<path d="M96 262 Q70 236 120 214" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M120 214 L228 200" stroke="#111" stroke-width="8" stroke-linecap="round"/>';
  if (kind === 'C') extra += '<path d="M96 262 Q60 230 80 200" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M60 60 l14 14 M60 74 l14 -14 M250 70 l12 12 M250 82 l12 -12" stroke="#111" stroke-width="6"/>';
  if (kind === 'D') extra += '<path d="M96 262 Q66 250 76 210" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="56" y="176" width="44" height="40" rx="12" fill="#fff" stroke="#111" stroke-width="7"/><path d="M70 176 L70 146 Q82 138 86 156 L86 176" fill="#fff" stroke="#111" stroke-width="7" stroke-linejoin="round"/>';
  if (kind === 'A') extra += '<path d="M96 262 Q66 230 96 200" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M60 40 L70 70 M240 36 L232 66" stroke="#111" stroke-width="7" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 300 330" width="100%" height="100%"><path d="M70 334 L76 240 Q150 200 224 240 L230 334Z" fill="#fff" stroke="#111" stroke-width="8"/><circle cx="150" cy="120" r="62" fill="#fff" stroke="#111" stroke-width="8"/><path d="M88 104 Q96 52 150 52 Q206 52 212 104 Q190 80 150 82 Q110 80 88 104Z" fill="#111"/>${eyes}${mouth}${extra}</svg>`;
};
