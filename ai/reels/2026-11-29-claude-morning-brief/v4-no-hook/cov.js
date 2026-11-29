const { chromium } = require('playwright');
(async()=>{const srv=await require('./srv.js')(__dirname);const port=srv.address().port;
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.goto(`http://127.0.0.1:${port}/index.html?cover`);await p.waitForFunction(()=>window.__ready);await p.evaluate(()=>window.__timelines.main.seek(0.5));await p.waitForTimeout(500);
await p.screenshot({path:'cover.png'});await br.close();srv.close();})();
