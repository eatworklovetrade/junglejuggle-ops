const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?still'); await p.waitForFunction(() => window.__ready); await p.waitForTimeout(400);
  await p.evaluate(() => window.__render(0)); await p.waitForTimeout(100); await p.screenshot({ path: 'shots/frame0.png' });
  const sc = await p.evaluate(() => window.__scenes); const ts = sc.map((s, i) => (i + 1 < sc.length ? Math.min(sc[i + 1][1] - 0.15, s[1] + 2.0) : s[1] + 2.0));
  for (let i = 0; i < ts.length; i++) { await p.evaluate((t) => window.__render(t), ts[i]); await p.waitForTimeout(80); await p.screenshot({ path: `shots/s${String(i + 1).padStart(2, '0')}.png` }); }
  await b.close();
})();
