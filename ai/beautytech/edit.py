# 상황극 편집: 영상 조각 + 말풍선 자막(말하는 사람별 색) + 첫 제목 + 정보 카드 + 배경음. 사용: python3 edit.py e01
import sys,json,os,subprocess,asyncio
from playwright.async_api import async_playwright
os.chdir(sys.argv[1]); C=json.load(open('edit.json')); S=C['shots']; FPS=30; L=[(s['ee']-s['ss'])/s.get('sp',1) for s in S]; D=sum(L)
F='/home/claude/weceleb/public/fonts/pretendard/pretendardvariable-dynamic-subset.min.css'
hl=lambda s:''.join(f'<b>{x}</b>' if i%2 else x for i,x in enumerate(s.split('*'))).replace('\n','<br>')
CSS=f'''<meta charset=utf-8><link rel=stylesheet href="file://{F}"><style>*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;position:relative;font-family:"Pretendard Variable";word-break:keep-all;letter-spacing:-2px}}
.t,.c{{position:absolute;left:50px;right:50px;text-align:center;font-weight:900;paint-order:stroke fill;color:#fff}}
.t{{top:165px;font-size:104px;line-height:1.13;-webkit-text-stroke:22px #1b1917}}.t b{{color:#ffe14d}}
.c{{top:1330px;font-size:74px;line-height:1.24;-webkit-text-stroke:15px #1b1917}}.c b{{color:#ffe14d}}.c.d{{color:#a9dcff;font-size:66px}}
.k{{position:absolute;left:70px;right:70px;top:170px;background:#fff;border-radius:30px;padding:20px 30px 24px;color:#1b1917;text-align:center;box-shadow:0 14px 40px #0005}}.k i{{font-style:normal;font-weight:700;font-size:38px;color:#6b655f;display:block;margin-bottom:4px}}.k p{{font-weight:900;font-size:58px;line-height:1.25}}.k b{{color:#d9301a}}</style>'''
O=[(x['a'],x['b'],f'<div class="{"t" if x["k"]=="title" else "c d" if x["k"]=="d" else "c"}">{hl(x["text"])}</div>' if x['k']!='card' else f'<div class=k><i>{x["head"]}</i><p>{hl(x["text"])}</p></div>') for x in C['over']]
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':1080,'height':1920})
        for i,(_,_,h) in enumerate(O):
            open('_o.html','w').write(CSS+h); await g.goto('file://'+os.path.abspath('_o.html')); await g.wait_for_timeout(350); await g.screenshot(path=f'_o{i}.png',omit_background=True)
        await b.close()
asyncio.run(go()); os.remove('_o.html')
R=lambda a:subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*a],check=True)
I=[];fc=[];n=len(S)
for i,s in enumerate(S):
    I+=['-ss',str(s['ss']),'-t',f"{s['ee']-s['ss']:.3f}",'-i',s['f']]; z=s.get('z',1); cx,cy=s.get('c',[.5,.5])
    fc.append(f"[{i}:v]setpts=(PTS-STARTPTS)/{s.get('sp',1)},scale={int(1080*z)//2*2}:{int(1920*z)//2*2}:flags=lanczos,crop=1080:1920:(iw-1080)*{cx}:(ih-1920)*{cy},unsharp=5:5:.4,fps={FPS},setsar=1,format=yuv420p,setpts=PTS-STARTPTS[v{i}]")
fc.append(''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0[b0]')
for i,(a,b,_) in enumerate(O): I+=['-i',f'_o{i}.png']; fc.append(f"[b{i}][{n+i}:v]overlay=0:0:enable='between(t,{a},{b-.001})'[b{i+1}]")
R([*I,'-filter_complex',';'.join(fc),'-map',f'[b{len(O)}]','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','_v.mp4'])
I=[];fc=[]
for i,s in enumerate(S):
    I+=['-ss',str(s['ss']),'-t',f"{s['ee']-s['ss']:.3f}",'-i',s['f']]; fc.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,highpass=f=90,atempo={s.get('sp',1)},volume={s.get('vol',1)},apad,atrim=0:{L[i]:.3f},afade=t=in:d=0.02,afade=t=out:st={L[i]-.03:.3f}:d=0.03,asetpts=PTS-STARTPTS[a{i}]")
fc.append(''.join(f'[a{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000[v]')
if C.get('bgm'): I+=['-ss',str(C.get('bgm_ss',0)),'-i',C['bgm']]; fc.append(f"[{n}:a]atrim=0:{D:.3f},aresample=48000,aformat=channel_layouts=stereo,loudnorm=I={C.get('bgm_lufs',-29)}:TP=-6,aresample=48000,afade=t=out:st={D-.8:.3f}:d=0.8[m];[v][m]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,atrim=0:{D:.3f}[a]")
else: fc.append('[v]anull[a]')
R([*I,'-filter_complex',';'.join(fc),'-map','[a]','-c:a','pcm_s16le','_a.wav'])
R(['-i','_v.mp4','-i','_a.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',f'{D:.3f}','reel.mp4'])
for f in ['_v.mp4','_a.wav']+[f'_o{i}.png' for i in range(len(O))]: os.remove(f)
print('길이',round(D,2))
