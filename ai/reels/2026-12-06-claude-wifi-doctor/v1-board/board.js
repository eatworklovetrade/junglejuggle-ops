const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const L = JSON.parse(fs.readFileSync('board_lines.json', 'utf8'));
(async () => {
  const cell = L.map(([t, l], i) => `<div class="c"><img src="file://${path.resolve('shots/s' + String(i + 1).padStart(2, '0') + '.png')}"><div class="l"><b>${i + 1}</b> · ${t.toFixed(1)}s<br>${l}</div></div>`).join('');
  const html = `<style>body{margin:0;background:#fff;font-family:'Noto Sans CJK KR';padding:20px;width:1900px}.g{display:grid;grid-template-columns:repeat(5,360px);gap:24px}.c img{width:360px;height:640px;border:3px solid #111;display:block}.l{font-size:19px;line-height:1.3;margin-top:6px;height:76px;font-weight:600}.l b{background:#111;color:#fff;padding:0 8px;border-radius:5px}h1{font-size:30px;margin:0 0 14px}</style><h1>Coogle · 12/6 와이파이 느릴 때 클로드로 원인 진단 · 스토리보드 v1.1 (녹음 전 가정 타이밍 약 31초, 러다이트 클립은 자리표시자)</h1><div class="g">${cell}</div>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1940, height: 800 } });
  fs.writeFileSync('board.html', html); await p.goto('file://' + path.resolve('board.html')); await p.waitForTimeout(800);
  await p.screenshot({ path: 'storyboard.png', fullPage: true }); await b.close();
})();
