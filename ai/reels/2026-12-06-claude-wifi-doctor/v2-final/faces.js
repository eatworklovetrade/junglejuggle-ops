// 흑백 카툰 와이파이 사용자 자리표시자(실존 인물 아님) — 러다이트 클립 자리
const charSVG = (kind) => {
  const eyes = kind === 'A' ? '<path d="M114 120 q12 8 24 0 M162 120 q12 8 24 0" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>' : kind === 'D' ? '<circle cx="126" cy="118" r="7" fill="#111"/><path d="M164 118 q10 -7 20 0" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>' : '<circle cx="126" cy="118" r="7" fill="#111"/><circle cx="174" cy="118" r="7" fill="#111"/>';
  const glasses = '<circle cx="126" cy="118" r="20" fill="none" stroke="#111" stroke-width="7"/><circle cx="174" cy="118" r="20" fill="none" stroke="#111" stroke-width="7"/><path d="M146 118 h8" stroke="#111" stroke-width="7"/>';
  const mouth = kind === 'A' ? '<path d="M132 162 Q150 150 168 162" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>' : '<path d="M126 150 Q150 178 174 150" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>';
  const tie = '<path d="M120 236 Q150 262 180 236" fill="none" stroke="#111" stroke-width="7"/><path d="M138 250 v40 M162 250 v40" stroke="#111" stroke-width="5"/>';
  const laptop = '<rect x="186" y="230" width="104" height="70" rx="8" fill="#fff" stroke="#111" stroke-width="7"/><path d="M176 304 H300" stroke="#111" stroke-width="9" stroke-linecap="round"/>';
  let extra = laptop;
  if (kind === 'A') extra += '<rect x="8" y="250" width="86" height="40" rx="10" fill="#fff" stroke="#111" stroke-width="6"/><path d="M24 250 L18 196 M78 250 L84 196" stroke="#111" stroke-width="6" stroke-linecap="round"/><path d="M30 186 q21 -18 42 0 M38 200 q13 -10 26 0" stroke="#111" stroke-width="5" fill="none"/><path d="M94 280 Q120 300 110 250" stroke="#111" stroke-width="5" fill="none"/>';
  if (kind === 'C') extra += '<path d="M96 262 Q150 250 200 268" stroke="#111" stroke-width="12" fill="none" stroke-linecap="round"/>';
  if (kind === 'D') extra += '<rect x="56" y="176" width="44" height="40" rx="12" fill="#fff" stroke="#111" stroke-width="7"/><path d="M70 176 L70 146 Q82 138 86 156 L86 176" fill="#fff" stroke="#111" stroke-width="7" stroke-linejoin="round"/>';
  return `<svg viewBox="0 0 300 330" width="100%" height="100%"><path d="M70 334 L76 240 Q150 200 224 240 L230 334Z" fill="#fff" stroke="#111" stroke-width="8"/>${tie}<circle cx="150" cy="120" r="62" fill="#fff" stroke="#111" stroke-width="8"/><path d="M88 104 Q96 52 150 52 Q206 52 212 104 Q190 86 150 88 Q110 86 88 104Z" fill="#111"/>${eyes}${glasses}${mouth}${extra}</svg>`;
};
