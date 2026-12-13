const { chromium } = require('playwright');
(async()=>{const srv=await require('./srv.js')(__dirname);const port=srv.address().port;
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.goto(`http://127.0.0.1:${port}/cover.html`);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
await p.screenshot({path:'cover.png'});await br.close();srv.close();})();
