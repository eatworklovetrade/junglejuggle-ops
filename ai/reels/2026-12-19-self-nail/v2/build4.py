# 쿠글·냥 v2 형식: 연속 샷 3개 + 0.4초 디졸브 + 처음 3초 제목만. 사용: python3 build4.py (v2/에서)
import json,subprocess,sys
C=json.load(open('cut.json')); X=0.4; FPS=30; SR=48000
sh=C['shots']; L=[s['ee']-s['ss'] for s in sh]
def run(a): subprocess.run(a,check=True)
# 1) 비디오
inp=[];fc=[]
for i,s in enumerate(sh):
    inp+=['-ss',str(s['ss']),'-t',str(L[i]),'-i',s['f']]
    fc.append(f"[{i}:v]scale=1080:1920:flags=lanczos,fps={FPS},format=yuv420p,setsar=1,settb=AVTB[v{i}]")
off=0;prev='v0'
for i in range(1,len(sh)):
    off+=L[i-1]-X; fc.append(f"[{prev}][v{i}]xfade=transition=fade:duration={X}:offset={off:.3f}[x{i}]"); prev=f'x{i}'
D=sum(L)-X*(len(sh)-1)
n=len(sh); inp+=['-loop','1','-t',str(D),'-i','title.png']
t1=C.get('title_end',3.0)
fc.append(f"[{n}:v]format=rgba,fade=t=out:st={t1-0.4}:d=0.4:alpha=1[tt]"); fc.append(f"[{prev}][tt]overlay=0:0:shortest=1,format=yuv420p[v]")
run(['ffmpeg','-nostdin','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[v]','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-t',f'{D:.3f}','vtmp.mp4'])
# 2) 오디오: 클립 소리 이어 붙이기(0.4초 크로스페이드) + 배경음
inp=[];fc=[]
for i,s in enumerate(sh):
    inp+=['-ss',str(s['ss']),'-t',str(L[i]),'-i',s['f']]
    fc.append(f"[{i}:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=120,loudnorm=I=-22:TP=-3:LRA=9,aresample={SR}[a{i}]")
prev='a0'
for i in range(1,len(sh)):
    fc.append(f"[{prev}][a{i}]acrossfade=d={X}[c{i}]"); prev=f'c{i}'
inp+=['-i',C['bgm']]
fc.append(f"[{n}:a]atrim=start={C.get('bgm_start',0)},asetpts=PTS-STARTPTS,atrim=0:{D:.3f},aresample={SR},aformat=channel_layouts=stereo,loudnorm=I=-20:TP=-3:LRA=7,aresample={SR},afade=t=in:d=0.2,afade=t=out:st={D-1.2:.3f}:d=1.2[b]")
fc.append(f"[{prev}]volume={C.get('fx_vol',0.85)}[fx];[fx][b]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample={SR},apad,atrim=0:{D:.3f},asetpts=N/SR/TB[a]")
run(['ffmpeg','-nostdin','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[a]','-c:a','pcm_s16le','atmp.wav'])
run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','vtmp.mp4','-i','atmp.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-t',f'{D:.3f}','-movflags','+faststart','reel.mp4'])
print('ok D',round(D,2))
