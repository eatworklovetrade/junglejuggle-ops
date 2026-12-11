// 스토리보드 시안: 장면 자리는 샷 설명 글(회색 배경), 오버레이는 실제 렌더
const { chromium } = require('playwright');
const D = {
 a1:'면접관 3명이 일제히 빨간 X 점수판 ↑\n주인공 의자가 함정문으로 쑥 꺼짐',
 a2:'외운 카드 뭉치 읽는데\n압박 면접관 손가락 하나 → 카드가 바람에 다 날아감',
 b1:'(집, 서 있음) 폰을 들자 빛과 함께\n손바닥만 한 면접관 3명이 튀어나와 착지',
 b2:'빈 종이 두 장을\n폰 화면 속으로 쏙쏙 밀어 넣음',
 c1:'면접관 3명 의자 돌려 포즈\n클립보드 미소 / 소매 걷기 / 팔짱+먹구름',
 c2:'팀장이 거대한 드릴로\n주인공 발밑을 점점 깊게 팜',
 d1:'대답하려다\n얼음 덩어리에 꽁꽁 갇힘',
 d2:'별 개수 다른 점수판 차례로 ↑\n빨간 펜 첨삭 카드를 건넴',
 e:'공원 걸으며 폰에 대고 말함\n어깨 위 작은 면접관 3명이 끄덕',
 f:'실전 면접: 초록 동그라미 점수판 + 압박 면접관도 박수\n주인공 주먹 불끈 + 색종이',
 s12:'(F 장면 이어서: 초록 동그라미 점수판 + 박수\n(흐리게 깔고 팔로우 → 댓글)',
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
