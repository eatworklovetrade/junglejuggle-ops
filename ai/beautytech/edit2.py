# 연구소 해설 편집: 해설 음성 기준으로 장면 길이를 맞추고, 장면 소리(작게)·배경음·자막·이름표·카드를 얹는다. 사용: python3 edit2.py s01
import sys,json,os,subprocess,asyncio
import numpy as np, soundfile as sf
from playwright.async_api import async_playwright
os.chdir(sys.argv[1]); C=json.load(open('edit.json')); FPS=30; SR=48000
R=lambda a:subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*a],check=True)
# 1) 해설: 앞뒤 무음 자르고 at 시각에 놓기
def line(n):
    R(['-i',n['f'],'-af',f"silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=stop_periods=-1:stop_duration=0.24:stop_threshold=-40dB:stop_silence=0.16,atempo={n.get('sp',1)},aresample={SR}",'-ac','1','_l.wav']); return sf.read('_l.wav')[0]
t=C.get('lead',.05); N=[]; 
for n in C['voice']:
    y=line(n); N.append((t,y)); n['a']=round(t,2); n['b']=round(t+len(y)/SR,2); t+=len(y)/SR+n.get('gap',.18)
D=C.get('dur') or round(t+C.get('tail',.5),2)
print([(n['a'],n['b']) for n in C['voice']],'길이',D)
v=np.zeros(int(D*SR)+SR)
for a,y in N: i=int(a*SR); v[i:i+len(y)]+=y
sf.write('_n.wav',v[:int(D*SR)],SR)
if '--plan' in sys.argv: sys.exit()
# 2) 글자
F='/home/claude/weceleb/public/fonts/pretendard/pretendardvariable-dynamic-subset.min.css'
hl=lambda s:''.join(f'<b>{x}</b>' if i%2 else x for i,x in enumerate(s.split('*'))).replace('\n','<br>')
CSS=f'''<meta charset=utf-8><link rel=stylesheet href="file://{F}"><style>*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;position:relative;font-family:"Pretendard Variable";word-break:keep-all;letter-spacing:-2px;color:#fff}}
.t,.c{{position:absolute;left:44px;right:44px;text-align:center;font-weight:900}}.t{{top:190px;font-size:104px;line-height:1.24}}.c{{top:1310px;font-size:80px;line-height:1.36}}
.t,.c{{text-shadow:0 0 2px #050b26,0 4px 0 #050b26,0 0 26px #050b26,0 0 50px #050b26cc}}
.t b,.c b{{background:#2b45ff;border-radius:16px;padding:0 12px 4px;text-shadow:none;-webkit-box-decoration-break:clone;box-decoration-break:clone}}
.p{{position:absolute;font-weight:800;font-size:50px;padding:12px 30px 14px;border-radius:99px;background:#fff;color:#0b1b5c;box-shadow:0 8px 30px #0006;transform:translateX(-50%);white-space:nowrap;letter-spacing:-1px}}.p.s{{background:#0b1b5ccc;color:#fff;border:3px solid #9fb4ff}}
.n{{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;top:1555px;font-size:32px;font-weight:600;color:#eef2ff;letter-spacing:-.5px;background:#0b1b5cb0;border-radius:99px;padding:8px 24px}}
.k{{position:absolute;left:80px;right:80px;top:180px;background:#fffffff2;border-radius:36px;padding:30px 44px 34px;color:#0b1b5c;box-shadow:0 20px 60px #0008}}.k i{{font-style:normal;font-weight:800;font-size:44px;color:#4a5a99;display:block;margin-bottom:10px}}
.k p{{font-weight:900;font-size:62px;line-height:1.2;padding:12px 0;display:flex;align-items:center;gap:24px}}.k p s{{text-decoration:none;flex:none;width:58px;height:58px;border-radius:50%;background:#2b45ff;color:#fff;font-size:38px;display:flex;align-items:center;justify-content:center}}.k p.o{{opacity:.16}}.k p small{{font-size:36px;font-weight:700;color:#4a5a99}}</style>'''
def H(x):
    k=x['k']
    if k=='title': return f'<div class=t>{hl(x["text"])}</div>'
    if k=='sub': return f'<div class=c>{hl(x["text"])}</div>'
    if k=='tag': return ''.join(f'<div class="p {g[3] if len(g)>3 else ""}" style="left:{g[1]}px;top:{g[2]}px">{g[0]}</div>' for g in x['tags'])
    if k=='note': return f'<div class=n>{x["text"]}</div>'
    return f'<div class=k><i>{x["head"]}</i>'+''.join(f'<p class={"n1" if i<x["on"] else "o"}><s>{i+1}</s><span>{q}</span></p>' for i,q in enumerate(x['items']))+'</div>'
O=[(x['a'],x['b'],H(x)) for x in C['over']]
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':1080,'height':1920})
        for i,(_,_,h) in enumerate(O):
            open('_o.html','w').write(CSS+h); await g.goto('file://'+os.path.abspath('_o.html')); await g.wait_for_timeout(350); await g.screenshot(path=f'_o{i}.png',omit_background=True)
        await b.close()
asyncio.run(go()); os.remove('_o.html')
# 3) 장면: 각 장면은 다음 장면 시작(at)까지. sp 로 속도
S=C['shots']; n=len(S); I=[];fc=[];A=[]
for i,s in enumerate(S):
    L=round(((S[i+1]['at'] if i+1<n else D)-s['at'])*FPS)/FPS; sp=s.get('sp',1); A.append(L); z=s.get('z',1.0); cx,cy=s.get('c',[.5,.5])
    I+=['-ss',str(s['ss']),'-t',f'{L*sp+.1:.3f}','-i',s['f']]
    fc.append(f"[{i}:v]setpts=(PTS-STARTPTS)/{sp},scale={int(1080*z)//2*2}:{int(1920*z)//2*2}:flags=lanczos,crop=1080:1920:(iw-1080)*{cx}:(ih-1920)*{cy},unsharp=5:5:.5,fps={FPS},tpad=stop_mode=clone:stop_duration=2,trim=0:{L:.4f},setsar=1,format=yuv420p,setpts=PTS-STARTPTS[v{i}]")
fc.append(''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0[b0]')
for i,(a,b,_) in enumerate(O): I+=['-i',f'_o{i}.png']; fc.append(f"[b{i}][{n+i}:v]overlay=0:0:enable='between(t,{a},{b-.001})'[b{i+1}]")
R([*I,'-filter_complex',';'.join(fc),'-map',f'[b{len(O)}]','-c:v','libx264','-preset','medium','-crf','21','-maxrate','14M','-bufsize','20M','-pix_fmt','yuv420p','_v.mp4'])
# 4) 소리
I=[];fc=[]
for i,s in enumerate(S):
    sp=s.get('sp',1); I+=['-ss',str(s['ss']),'-t',f'{A[i]*sp+.1:.3f}','-i',s['f']]; tp=''; q=sp
    while q>2: tp+='atempo=2,'; q/=2
    fc.append(f"[{i}:a]aresample={SR},aformat=channel_layouts=stereo,{tp}atempo={q},volume={s.get('vol',1)},apad,atrim=0:{A[i]:.4f},afade=t=in:d=0.02,afade=t=out:st={A[i]-.05:.3f}:d=0.05,asetpts=PTS-STARTPTS[a{i}]")
fc.append(''.join(f'[a{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1[fx]')
I+=['-i','_n.wav','-ss',str(C.get('bgm_ss',0)),'-i',C['bgm']]
fc+=[f'[{n}:a]highpass=f=80,equalizer=f=3000:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-2:LRA=7,aresample={SR},aformat=channel_layouts=stereo,apad,atrim=0:{D},asplit[n1][n2]',
 f"[{n+1}:a]aresample={SR},aformat=channel_layouts=stereo,atrim=0:{D},loudnorm=I={C.get('bgm_lufs',-27)}:TP=-6,aresample={SR},afade=t=out:st={D-.6:.3f}:d=0.6[m]",
 '[fx][n2]sidechaincompress=threshold=0.03:ratio=3:attack=10:release=200[f2]','[n1][f2][m]amix=inputs=3:normalize=0,'+f'loudnorm=I=-14:TP=-1.5:LRA=11,aresample={SR},atrim=0:{D}[a]']
R([*I,'-filter_complex',';'.join(fc),'-map','[a]','-c:a','pcm_s16le','_a.wav'])
R(['-i','_v.mp4','-i','_a.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',f'{D}','reel.mp4'])
for f in ['_v.mp4','_a.wav','_n.wav','_l.wav']+[f'_o{i}.png' for i in range(len(O))]: os.remove(f)
