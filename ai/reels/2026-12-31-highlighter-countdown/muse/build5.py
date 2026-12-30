# 하드 컷 편집(샷별 crop 가능) + 처음 3초 제목 + 러다이트 소리 + 배경음. 사용: python3 build5.py (cut.json)
import json,subprocess
C=json.load(open('cut.json')); FPS=30; SR=48000; sh=C['shots']
L=[s['ee']-s['ss'] for s in sh]; D=sum(L); n=len(sh)
def run(a): subprocess.run(a,check=True)
inp=[];fc=[]
for i,s in enumerate(sh):
    inp+=['-ss',str(s['ss']),'-t',str(L[i]),'-i',s['f']]
    cr=(f"crop={s['crop']}," if s.get('crop') else '')
    fc.append(f"[{i}:v]{cr}scale=1080:1920:flags=lanczos,fps={FPS},format=yuv420p,setsar=1,setpts=PTS-STARTPTS[v{i}]")
fc.append(''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0[cv]')
inp+=['-loop','1','-t',f'{D:.3f}','-i','title.png']
t1=C.get('title_end',3.0)
fc.append(f"[{n}:v]format=rgba,fade=t=out:st={t1-0.4}:d=0.4:alpha=1[tt]");fc.append("[cv][tt]overlay=0:0:shortest=1,format=yuv420p[v]")
run(['ffmpeg','-nostdin','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[v]','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-t',f'{D:.3f}','vtmp.mp4'])
inp=[];fc=[]
for i,s in enumerate(sh):
    inp+=['-ss',str(s['ss']),'-t',str(L[i]),'-i',s['f']]
    fc.append(f"[{i}:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,volume={s.get('vol',1.0)},apad,atrim=0:{L[i]:.3f},afade=t=in:d=0.03,afade=t=out:st={L[i]-0.04:.3f}:d=0.04,asetpts=PTS-STARTPTS[a{i}]")
fc.append(''.join(f'[a{i}]' for i in range(n))+f'concat=n={n}:v=0:a=1,loudnorm=I=-22:TP=-3:LRA=9,aresample={SR}[fx0]')
inp+=['-i',C['bgm']]
fc.append(f"[{n}:a]atrim=start={C.get('bgm_start',0)},asetpts=PTS-STARTPTS,atrim=0:{D:.3f},aresample={SR},aformat=channel_layouts=stereo,loudnorm=I=-20:TP=-3:LRA=7,aresample={SR},afade=t=in:d=0.2,afade=t=out:st={D-1.2:.3f}:d=1.2[b]")
fc.append(f"[fx0]volume={C.get('fx_vol',0.85)}[fx];[fx][b]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample={SR},apad,atrim=0:{D:.3f},asetpts=N/SR/TB[a]")
run(['ffmpeg','-nostdin','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[a]','-c:a','pcm_s16le','atmp.wav'])
run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','vtmp.mp4','-i','atmp.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-t',f'{D:.3f}','-movflags','+faststart','reel.mp4'])
print('ok D',round(D,2))
