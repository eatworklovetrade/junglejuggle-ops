# 시안 합성: 장면 그림(또는 영상) + 음성 + 자막 + 핵심 문구. 사용: python3 compose.py e01 [bgm]
import sys,json,os,subprocess,asyncio,cv2,numpy as np
from playwright.async_api import async_playwright
E=sys.argv[1]; B=sys.argv[2] if len(sys.argv)>2 else None; os.chdir(E); C=json.load(open('cut.json'))
F='/home/claude/weceleb/public/fonts/pretendard/pretendardvariable-dynamic-subset.min.css'
M=json.load(open(C['marks'])); caps=[]
for (a,b,_),parts in zip(M,C['caps']):
    n=sum(len(p.replace('*','')) for p in parts); t=a
    for p in parts:
        d=(b-a)*len(p.replace('*',''))/n; caps.append((t,t+d,p)); t+=d
caps=[(s,(caps[i+1][0] if i+1<len(caps) else e+.5),p) for i,(s,e,p) in enumerate(caps)]
hl=lambda s:''.join(f'<b>{x}</b>' if i%2 else x for i,x in enumerate(s.split('*')))
CSS=f'''<meta charset=utf-8><link rel=stylesheet href="file://{F}"><style>*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;position:relative;font-family:"Pretendard Variable";word-break:keep-all}}
.t{{position:absolute;left:60px;right:60px;top:250px;text-align:center;font-weight:900;font-size:104px;line-height:1.16;letter-spacing:-3px;color:#fff;-webkit-text-stroke:20px #23201d;paint-order:stroke fill}}.t b{{color:#ffb3a4}}
.k{{position:absolute;left:0;right:0;top:300px;text-align:center}}.k span{{display:inline-block;background:#fff;border-radius:36px;padding:26px 44px;font-weight:800;font-size:62px;line-height:1.25;letter-spacing:-1.5px;color:#23201d;box-shadow:0 10px 34px #0003}}.k b{{color:#d63a26}}
.c{{position:absolute;left:0;right:0;top:1390px;text-align:center}}.c span{{display:inline-block;max-width:940px;background:#23201dE6;border-radius:28px;padding:20px 38px;font-weight:700;font-size:58px;line-height:1.3;letter-spacing:-1.5px;color:#fff}}.c b{{color:#ffc2b5;font-weight:800}}</style>'''
async def shots(hs):
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':1080,'height':1920}); r=[]
        for h in hs:
            open('_o.html','w').write(CSS+h); await g.goto('file://'+os.path.abspath('_o.html')); await g.wait_for_timeout(350)
            r.append(cv2.imdecode(np.frombuffer(await g.screenshot(omit_background=True),np.uint8),-1))
        await b.close(); return r
tops=C['tops']; H=[f'<div class=c><span>{hl(p)}</span></div>' for *_,p in caps]+[(f'<div class=t>{hl(x["text"])}</div>' if x.get('title') else f'<div class=k><span>{hl(x["text"])}</span></div>') for x in tops]
O=asyncio.run(shots(H)); os.remove('_o.html'); CI,TI=O[:len(caps)],O[len(caps):]
D=C['len']; fps=30; S=C['shots']; im=[cv2.imread(s['f']) for s in S]
def ov(f,o,a=1,dy=0):
    if dy: o=np.roll(o,dy,0)
    al=o[...,3:].astype(np.float32)/255*a; ys=np.where(al.max((1,2))>0)[0]
    if len(ys)==0: return
    y0,y1=ys[0],ys[-1]+1; f[y0:y1]=f[y0:y1]*(1-al[y0:y1])+o[y0:y1,:,:3]*al[y0:y1]
p=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 1080x1920 -r {fps} -i - -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p _v.mp4'.split(),stdin=subprocess.PIPE)
for i in range(int(D*fps)):
    t=i/fps; k=max(j for j,s in enumerate(S) if s['t']<=t); s=S[k]; e=S[k+1]['t'] if k+1<len(S) else D; u=(t-s['t'])/(e-s['t'])
    z0,z1=s.get('z',[1.04,1.14]); z=z0+(z1-z0)*u+.05*np.exp(-(t-s['t'])*9); h,w=im[k].shape[:2]; m=1080/w*z; cx,cy=s.get('c',[.5,.5])
    bob=7*np.sin(t*5.2); tx=min(max(cx*w*m-540,0),w*m-1080); ty=min(max(cy*h*m-960+bob,0),h*m-1920)
    f=cv2.warpAffine(im[k],np.float32([[m,0,-tx],[0,m,-ty]]),(1080,1920),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT); f=cv2.addWeighted(f,1.4,cv2.GaussianBlur(f,(0,0),2.4),-.4,0).astype(np.float32)
    for (a,b,_),o in zip(caps,CI):
        if a<=t<b: ov(f,o)
    for x,o in zip(tops,TI):
        if x['a']<=t<x['b']: q=min(1,(t-x['a'])/.16) if x['a']>0 else 1; ov(f,o,q,int(26*(1-q)))
    p.stdin.write(np.clip(f,0,255).astype(np.uint8).tobytes())
p.stdin.close(); p.wait()
fc=f"[1:a]aresample=48000,loudnorm=I=-15:TP=-1.5,aresample=48000,apad,atrim=0:{D}[v]"; I=['-i','_v.mp4','-i',C['voice']]
if B: I+=['-ss',str(C.get('bgm_ss',0)),'-i',B]; fc+=f";[2:a]aresample=48000,atrim=0:{D},loudnorm=I=-30:TP=-6,aresample=48000,afade=t=out:st={D-1}:d=1[m];[v][m]amix=inputs=2:normalize=0,alimiter=limit=.85[a]"
else: fc+=";[v]anull[a]"
subprocess.run(['ffmpeg','-v','error','-y',*I,'-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(D),'draft.mp4'],check=True); os.remove('_v.mp4')
