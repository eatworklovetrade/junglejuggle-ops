const { chromium } = require('playwright');
(async()=>{const srv=await require('./srv.js')(__dirname);const port=srv.address().port;
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(`http://127.0.0.1:${port}/index.html?still`);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
const sc=await p.evaluate(()=>window.__scenes);const D=await p.evaluate(()=>window.__dur);
for(let i=0;i<sc.length;i++){const a=sc[i][1],b=i+1<sc.length?sc[i+1][1]:D;const t=Math.min(a+1.6,(a+b)/2+0.5,b-0.05);await p.evaluate(x=>window.__render(x),t);await p.screenshot({path:`st/${String(i).padStart(2,'0')}.png`});}
await br.close();srv.close();})();
