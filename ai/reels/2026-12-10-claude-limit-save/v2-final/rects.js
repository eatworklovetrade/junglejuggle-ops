const { chromium } = require('playwright');
(async()=>{const srv=await require('./srv.js')(__dirname);const port=srv.address().port;
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});
await p.goto(`http://127.0.0.1:${port}/index.html?still`);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
const sc={s1:1,s2:8,s3:15,sv:28};const out={};
for(const [s,t] of Object.entries(sc)){await p.evaluate(x=>window.__render(x),t);
 out[s]=await p.evaluate(()=>[...document.querySelectorAll('[id^=c]')].filter(e=>/^c\d$/.test(e.id)).map(e=>{const r=e.getBoundingClientRect();return [e.id,Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),getComputedStyle(e).opacity, e.closest('.scene')?getComputedStyle(e.closest('.scene')).opacity:'-']}).filter(a=>a[3]>0));}
console.log(JSON.stringify(out));await br.close();srv.close();})();
