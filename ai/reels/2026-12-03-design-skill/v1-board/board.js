const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const script = fs.readFileSync('../script.txt', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).reduce((o, l) => { if (o.length && o[o.length-1].endsWith('되는데요,')) o[o.length-1] += ' ' + l; else o.push(l); return o; }, []);
(async () => {
  const cell = script.map((l, i) => `<div class="c"><img src="file://${path.resolve('shots/s' + String(i + 1).padStart(2, '0') + '.png')}"><div class="l"><b>${i + 1}</b> · ${(i * 2.4).toFixed(1)}s<br>${l}</div></div>`).join('');
  const html = `<style>body{margin:0;background:#fff;font-family:'Noto Sans CJK KR';padding:20px;width:1900px}.g{display:grid;grid-template-columns:repeat(5,360px);gap:24px}.c img{width:360px;height:640px;border:3px solid #111;display:block}.l{font-size:19px;line-height:1.3;margin-top:6px;height:76px;font-weight:600}.l b{background:#111;color:#fff;padding:0 8px;border-radius:5px}h1{font-size:30px;margin:0 0 14px}</style><h1>Coogle · 12/3 디자인 스킬 · 스토리보드 v1 (줄당 2.4초 가정, 러다이트 클립은 자리표시자)</h1><div class="g">${cell}</div>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1940, height: 800 } });
  fs.writeFileSync('board.html', html); await p.goto('file://' + path.resolve('board.html')); await p.waitForTimeout(800);
  await p.screenshot({ path: 'storyboard.png', fullPage: true });
  await b.close();
})();
