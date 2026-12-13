// 스토리보드 시안: 장면 자리는 샷 설명 글(회색 배경), 오버레이는 실제 렌더
const { chromium } = require('playwright');
const D = {
 a1:'거대한 노란 폴더가 펑 → 사진 눈사태\n주인공이 목까지 파묻혀 허우적',
 a2:'천장까지 쌓인 사진 산에 거미줄·먼지\n거미가 내려와 손 흔듦, 주인공 한숨',
 b1:'주황 로봇 눈이 돋보기로 변해 사진 스캔\n바다·라면·영수증 상자로 휙휙',
 b2:'폴더에서 나온 빛나는 케이블을\n로봇 등에 딸깍, 로봇 온몸 반짝',
 c1:'로봇이 사진을 저글링하듯\n세 상자로 초고속 분배',
 c2:'빈 청사진 촤르륵 → 높이 다른 사진 더미 3개\n주인공이 돋보기로 확인, OK 도장 쾅',
 d:'회색 상자 열리자 영수증 사진이 반듯\n주인공이 상자 껴안고 볼 비빔',
 e1:'거대한 사진 더미를 케이크 칼로 썰어\n작은 묶음으로 로봇에게',
 e2:'로봇이 흐린 사진 버리려다 멈칫\n애원하는 눈으로 돌아봄, 주인공 엄지척',
 f:'깔끔한 세 상자 옆 바닥에 대자로 누운 주인공\n로봇이 부채질',
 s12:'(F 장면 흐리게 깔고)\n팔로우 → 댓글',
 s13:'(흐린 배경) DM 도착'
};
(async()=>{const srv=await require('./srv.js')(__dirname);const port=srv.address().port;
const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto(`http://127.0.0.1:${port}/index.html?still`);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
await p.evaluate(()=>{const d=document.createElement('div');d.id='ph';d.style.cssText='position:absolute;left:60px;right:60px;top:880px;text-align:center;font:900 46px Pretendard,sans-serif;color:#fff;white-space:pre-line;opacity:.92;line-height:1.35';document.body.insertBefore(d,document.body.firstChild);});
const sc=await p.evaluate(()=>window.__scenes);const DU=await p.evaluate(()=>window.__dur);
require('fs').mkdirSync('st',{recursive:true});
for(let i=0;i<sc.length;i++){const a=sc[i][1],b=i+1<sc.length?sc[i+1][1]:DU;await p.evaluate(([x,t])=>{window.__render(x);document.getElementById('ph').textContent=t;},[b-0.1,`[${sc[i][0].toUpperCase()}] ${a.toFixed(1)}s\n`+D[sc[i][0]]]);await p.screenshot({path:`st/${String(i).padStart(2,'0')}.png`});}
await br.close();srv.close();})();
