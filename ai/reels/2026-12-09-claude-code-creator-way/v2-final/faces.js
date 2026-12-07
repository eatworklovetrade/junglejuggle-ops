// 흑백 카툰 직장인 자리표시자(실존 인물 아님) — 러다이트 클립 자리. A 놀람 · B 타이핑 · C 폰 인증 · D 엄지척 윙크
const charSVG = (kind) => {
  const eyes = kind === 'A' ? '<circle cx="126" cy="122" r="13" fill="#fff" stroke="#111" stroke-width="6"/><circle cx="174" cy="122" r="13" fill="#fff" stroke="#111" stroke-width="6"/><circle cx="126" cy="122" r="5" fill="#111"/><circle cx="174" cy="122" r="5" fill="#111"/>'
    : kind === 'D' ? '<circle cx="126" cy="122" r="7" fill="#111"/><path d="M164 122 q10 -7 20 0" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>'
    : '<circle cx="126" cy="122" r="7" fill="#111"/><circle cx="174" cy="122" r="7" fill="#111"/>';
  const mouth = kind === 'A' ? '<ellipse cx="150" cy="160" rx="12" ry="15" fill="#111"/>' : '<path d="M126 152 Q150 178 174 152" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>';
  const hair = '<path d="M84 140 Q80 50 150 48 Q220 50 216 140 L204 140 Q206 96 180 86 Q150 100 110 92 Q94 104 96 140Z" fill="#111"/>';
  const laptop = '<rect x="186" y="232" width="104" height="70" rx="8" fill="#fff" stroke="#111" stroke-width="7"/><path d="M176 306 H300" stroke="#111" stroke-width="9" stroke-linecap="round"/>';
  let extra = laptop;
  if (kind === 'A') extra += '<path d="M60 220 Q70 180 96 170" stroke="#111" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="10" y="272" width="80" height="46" rx="8" fill="#fff" stroke="#111" stroke-width="6"/><path d="M10 288 H90" stroke="#111" stroke-width="5"/>';
  if (kind === 'B') extra += '<path d="M100 266 Q150 256 200 272" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/>';
  if (kind === 'C') extra += '<rect x="40" y="170" width="54" height="92" rx="10" fill="#fff" stroke="#111" stroke-width="7"/><path d="M56 186 H78" stroke="#111" stroke-width="5"/>';
  if (kind === 'D') extra += '<rect x="56" y="176" width="44" height="40" rx="12" fill="#fff" stroke="#111" stroke-width="7"/><path d="M70 176 L70 146 Q82 138 86 156 L86 176" fill="#fff" stroke="#111" stroke-width="7" stroke-linejoin="round"/>';
  return `<svg viewBox="0 0 300 330" width="100%" height="100%"><path d="M70 334 L76 240 Q150 200 224 240 L230 334Z" fill="#fff" stroke="#111" stroke-width="8"/><path d="M118 236 L150 290 L182 236" fill="#111"/><circle cx="150" cy="122" r="62" fill="#fff" stroke="#111" stroke-width="8"/>${hair}${eyes}${mouth}${extra}</svg>`;
};
