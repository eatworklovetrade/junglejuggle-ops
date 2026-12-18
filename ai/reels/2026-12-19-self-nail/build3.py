# 쿠글·냥 실사 릴스 조립: 컷별(러다이트가 만든 대사 소리 포함) 말하는 구간만 잘라 붙이고, 자막·제목·CTA 타이밍을 대사에 맞춘다.
# 사용: python3 build3.py plan   → timeline.json + cfg.json 작성
#       python3 build3.py video  → vtmp.mp4(영상+오버레이), voice.wav
#       python3 build3.py mix    → reel.mp4
import json, subprocess, sys, re, os, wave
import numpy as np
FPS=30; SR=48000; XF=12  # 컷 전환 디졸브 0.4초
SH=json.load(open('shots.json')); SH['shots']=[x for x in SH['shots'] if os.path.exists(x['f'])]
def run(a,**k): return subprocess.run(a,check=True,capture_output=True,text=True,**k)
def dur(f): return float(run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).stdout)
def speech(f,d):
    # 가장 조용한 구간을 무음으로 보고 말소리 처음~끝을 찾는다
    r=subprocess.run(['ffmpeg','-nostdin','-i',f,'-af','highpass=f=180,silencedetect=noise=-33dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
    sil=list(zip(st,en+[d]*(len(st)-len(en))))
    a=0.0; b=d
    for s,e in sil:
        if s<=0.05: a=e
        if e>=d-0.05: b=s
    return round(a,2),round(b,2),sil
def plan():
    t=0; TL=[]
    for s in SH['shots']:
        f=s['f']; d=dur(f); a,b,sil=speech(f,d)
        a=s.get('sa',a); b=s.get('sb',b)
        ss=max(0,a-s.get('pre',0.35)); ee=min(d,b+s.get('post',0.45))
        if 'ss' in s: ss=s['ss']
        if 'ee' in s: ee=s['ee']
        n=round((ee-ss)*FPS); L=n/FPS
        TL.append({'id':s['id'],'f':f,'ss':round(ss,3),'vend':s.get('vend'),'len':L,'t0':round(t,3),'sp0':round(t+a-ss,2),'sp1':round(t+b-ss,2),'who':s['who'],'sil':sil,'d':d})
        t+=L
    D=round(t,3)
    by={x['id']:x for x in TL}
    subs=[]
    for s,x in zip(SH['shots'],TL):
        parts=s['subs']; n=len(parts); span=x['sp1']-x['sp0']
        w=[len(re.sub('<[^>]+>','',p)) for p in parts]; tot=sum(w); c=x['sp0']
        for i,p in enumerate(parts):
            dd=span*w[i]/tot
            if s.get('st'): c=x['t0']+s['st'][i][0]-x['ss']; dd=s['st'][i][1]-s['st'][i][0]
            o={'who':s['who'],'html':p,'t0':round(c-0.05,2),'dur':round(dd-0.02 if i<n-1 else dd+0.3,2)}
            if s.get('subTop'): o['top']=s['subTop']
            subs.append(o); c+=dd
    C=SH['cfg']; g=lambda k:by.get(k,TL[-1])
    cfg={'title':C['title'],'titleEnd':g(C['titleEndShot'])['t0']+g(C['titleEndShot'])['len'],
         'chips':[{**c,'t0':round(g(c['shot'])['t0']+c.get('dt',0.3),2),'t1':round(g(c['shot'])['t0']+g(c['shot'])['len'],2)} for c in C['chips']],
         'prompt':({**C['prompt'],'t0':round(g(C['prompt']['shot'])['sp0']-0.1,2),'t1':round(g(C['prompt']['shot'])['t0']+g(C['prompt']['shot'])['len'],2)} if C.get('prompt') else None),
         'cta':({**C['cta'],'t0':999,'sulkT':999} if C['cta'].get('off') else {**C['cta'],'t0':round(g(C['cta']['shot'])['t0']+0.15,2),'sulkT':round(subs[-1]['t0']+C['cta'].get('sulkDt',0),2)}),'subs':subs}
    if C.get('titleEnd'): cfg['titleEnd']=C['titleEnd']
    json.dump({'t1':cfg},open('cfg.json','w'),ensure_ascii=False,indent=1)
    json.dump({'D':D,'tl':TL},open('timeline.json','w'),ensure_ascii=False,indent=1)
    for x in TL: print(x['id'],x['who'],'src',x['ss'],'len',round(x['len'],2),'t0',x['t0'],'speech',x['sp0'],x['sp1'],'sil',x['sil'])
    print('D',D)
def video():
    # 메모리 절약: 컷별로 먼저 렌더 → 경계마다 0.3초 디졸브 조각 → 이어 붙이기 → 오버레이
    T=json.load(open('timeline.json')); TL=T['tl']; D=T['D']; m=len(TL); os.makedirs('seg',exist_ok=True)
    enc=['-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-r',str(FPS)]
    la=[]; ains=[]; afc=[]; N=[]
    for k,x in enumerate(TL):
        n=round(x['len']*FPS); N.append(n); nx=n+(XF if k<m-1 else 0)
        vd=(x['vend']-x['ss']) if x.get('vend') else x['len']+1
        vf=f"fps={FPS},trim=start={x['ss']}:duration={vd},setpts=PTS-STARTPTS,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,unsharp=5:5:0.5,setsar=1,tpad=stop_mode=clone:stop_duration=2,trim=end_frame={nx},format=yuv420p"
        run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',x['f'],'-vf',vf,'-an']+enc+[f'seg/s{k}.mp4'])
        ad=(x['vend']-x['ss']) if x.get('vend') else x['len']
        eq="highpass=f=200,equalizer=f=3500:t=q:w=1.2:g=-3,highshelf=f=6500:g=-5,lowpass=f=11000" if x['who']=='h' else "highpass=f=110,highshelf=f=8000:g=-2"
        ains+=['-i',x['f']]
        VI=SH.get('voice_lufs',-18)
        afc.append(f"[{k}:a]aresample={SR},aformat=channel_layouts=mono,atrim=start={x['ss']}:duration={min(ad,x['len'])},asetpts=PTS-STARTPTS,{eq},loudnorm=I={VI}:TP=-3:LRA=11,aresample={SR},afade=t=in:d=0.04,afade=t=out:st={min(ad,x['len'])-0.25}:d=0.25,apad=whole_dur={x['len']},atrim=0:{x['len']}[a{k}]")
        la.append(f"[a{k}]")
    afc.append(''.join(la)+f"concat=n={m}:v=0:a=1[voice]")
    run(['ffmpeg','-nostdin','-y','-loglevel','error']+ains+['-filter_complex',';'.join(afc),'-map','[voice]','-ar',str(SR),'-t',str(D),'voice.wav'])
    parts=[]
    for k in range(m):
        st=XF if k>0 else 0
        if k>0:
            run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'seg/s{k-1}.mp4','-i',f'seg/s{k}.mp4','-filter_complex',
                 f"[0:v]trim=start_frame={N[k-1]}:end_frame={N[k-1]+XF},setpts=PTS-STARTPTS[p];[1:v]trim=end_frame={XF},setpts=PTS-STARTPTS[q];[p][q]xfade=transition=fade:duration={XF/FPS:.4f}:offset=0,trim=end_frame={XF}"]+enc+[f'seg/t{k}.mp4'])
            parts.append(f'seg/t{k}.mp4')
        run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'seg/s{k}.mp4','-vf',f"trim=start_frame={st}:end_frame={N[k]},setpts=PTS-STARTPTS"]+enc+[f'seg/b{k}.mp4'])
        parts.append(f'seg/b{k}.mp4')
    open('seg/list.txt','w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
    run(['ffmpeg','-nostdin','-y','-loglevel','error','-f','concat','-safe','0','-i','seg/list.txt','-c','copy','seg/bg.mp4'])
    run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','seg/bg.mp4','-framerate',str(FPS),'-i','fr/f%05d.png','-filter_complex',
         "[1:v]format=rgba[ov];[0:v][ov]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]",'-map','[v]','-c:v','libx264','-preset','medium','-crf','19','-maxrate','8M','-bufsize','16M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-t',str(D),'vtmp.mp4'])
    print('video ok',D,sum(N))
def sfx():
    T=json.load(open('timeline.json')); TL=T['tl']; D=T['D']; rng=np.random.default_rng(3); y=np.zeros(int(SR*(D+1)))
    def add(t,s,g):
        i=int(t*SR); n=min(len(s),len(y)-i)
        if i>=0 and n>0: y[i:i+n]+=s[:n]*g
    def pop():
        n=int(SR*.12); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(900*np.exp(-t*30)+300)/SR)*np.exp(-t*35)
    def boing():
        n=int(SR*.35); t=np.arange(n)/SR; return np.sin(2*np.pi*np.cumsum(180+120*np.sin(t*40)*np.exp(-t*6))/SR)*np.exp(-t*9)*.9
    def ding(f=1568,d=.6):
        n=int(SR*d); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*np.exp(-t*6)*.5
    def swish():
        n=int(SR*.28); t=np.arange(n)/SR; w=rng.standard_normal(n); f=np.fft.rfft(w); fr=np.fft.rfftfreq(n,1/SR); f[(fr<900)|(fr>6000)]=0
        return np.fft.irfft(f,n)*np.sin(np.pi*t/t[-1])**2*1.4
    for x in TL[1:]: add(x['t0']-0.1,swish(),.3)
    c=json.load(open('cfg.json'))['t1']
    for ch in c['chips']: add(ch['t0'],pop(),.45)
    if c['cta']['t0']<900: add(c['cta']['t0'],pop(),.45); add(c['cta']['t0']+0.55,ding(1568,.5),.28); add(c['cta']['sulkT'],boing(),.4)
    y=np.clip(y,-1,1); w=wave.open('sfx.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y[:int(SR*D)]*32767*.8).astype(np.int16).tobytes()); w.close()
def mix():
    D=json.load(open('timeline.json'))['D']; sfx()
    BI=SH.get('bgm_lufs',-26)
    bgm=SH.get('bgm','src/bgm_animals.m4a'); b0=SH.get('bgm_start',0)
    A=(f"[1:a]aformat=channel_layouts=stereo,apad=whole_dur={D},asplit=2[nar][key];"
    f"[2:a]atrim=start={b0},asetpts=PTS-STARTPTS,atrim=0:{D},aresample={SR},aformat=channel_layouts=stereo,loudnorm=I={BI}:TP=-2:LRA=7,aresample={SR},afade=t=in:d=0.15,afade=t=out:st={D-1.0}:d=1.0[b0a];"
    "[b0a]anull[bgm];[key]anullsink;"
    "[3:a]aformat=channel_layouts=stereo,volume=0.4[sfx];"
    f"[nar][bgm][sfx]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample={SR},apad,atrim=0:{D},asetpts=N/SR/TB[a]")
    run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','vtmp.mp4','-i','voice.wav','-i',bgm,'-i','sfx.wav','-filter_complex',A,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','reel.mp4'])
    print('ok',os.path.getsize('reel.mp4'),D)
{'plan':plan,'video':video,'mix':mix}[sys.argv[1]]()
