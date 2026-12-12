// 스토리보드 시안: 장면 자리는 샷 설명 글(회색 배경), 오버레이는 실제 렌더
const { chromium } = require('playwright');
const D = {
 a1:'주황 로봇은 내 앨범 품고 끄덕\n민트 로봇은 얼굴에 소용돌이, 땀 뻘뻘 으쓱',
 a2:'다크서클 주인공이 플립차트 넘기며 자기소개\n빈 종이가 발밑에 산처럼',
 b1:'손가락 딱 → 주황 로봇 머리에서\n황금 기억 구슬이 떠올라 손에 쏙',
 b2:'민트 로봇 가슴 우편함에 카드 넣기\n→ 프린터처럼 덜덜',
 b2b:'(B2 이어서) 입에서 황금 카드 리본 줄줄\n주인공이 한 덩어리로 감음',
 c1:'황금 덩어리를 주황 로봇 배 서랍에 쏙\n눈이 초승달·하트',
 c2:'덩어리를 던지자 라벤더 로봇이\n잠자리채로 점프 캐치, 안테나 반짝',
 d1:'질문하려는데 주황 로봇이 먼저\n주인공 책상 홀로그램을 띄움',
 d2:'민트 로봇이 황금 카드를 과자처럼 꿀꺽\n머리 위 전구 팟, 엄지척',
 e:'로봇 3대 + 주인공 하이파이브\n가운데 황금 구슬 → 색종이',
 f:'소파에 발 올리고 웃는 주인공\n같은 구슬 든 로봇 3대가 손 흔듦',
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
