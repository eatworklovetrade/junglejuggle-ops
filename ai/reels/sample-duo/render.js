const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
(async()=>{const [type,out,a,b,step]=[process.argv[2],process.argv[3],+process.argv[4],+process.argv[5],+(process.argv[6]||1)];
fs.writeFileSync('timing.js','window.TIMING='+fs.readFileSync('timing.json','utf8'));fs.mkdirSync(out,{recursive:true});
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('file://'+path.resolve('overlay.html')+'?type='+type);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
for(let i=a;i<b;i+=step){await p.evaluate(x=>window.seek(x),i/30);await p.screenshot({path:`${out}/f${String(i).padStart(5,"0")}.png`,omitBackground:true});}
await br.close();})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
