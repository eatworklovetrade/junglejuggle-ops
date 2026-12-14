import subprocess, json, sys, os
t=sys.argv[1]; D=16.8; FPS=30
SEG=json.load(open('segs.json'))[t]
ins=[]; fc=[]; lab=[]
for k,s in enumerate(SEG):
    n=round(s['t1']*FPS)-round(s['t0']*FPS); sp=s.get('sp',1); dur=n/FPS
    ins+=['-i',s['f']]
    ch=(f"[{k}:v]fps={FPS},trim=start={s['ss']}:duration={dur*sp+0.2},setpts=(PTS-STARTPTS)/{sp},fps={FPS},trim=end_frame={n},setpts=PTS-STARTPTS,"
        f"scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1")
    if s.get('z'): ch+=f",scale={int(1080*s['z'])//2*2}:{int(1920*s['z'])//2*2}:flags=lanczos,crop=1080:1920:'max(0,min(iw-1080,(iw-1080)/2+({s.get('dx',0)})))':'max(0,min(ih-1920,(ih-1920)/2-({s.get('dy',0)})))'"
    ch+=f",unsharp=5:5:0.5,setsar=1,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={n},format=yuv420p[s{k}]"
    fc.append(ch); lab.append(f"[s{k}]")
m=len(SEG)
fc.append(''.join(lab)+f"concat=n={m}:v=1:a=0[bg]")
ins+=['-framerate',str(FPS),'-i',f'fr_{t}/f%05d.png']
fc.append(f"[{m}:v]format=rgba[ov];[bg][ov]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error']+ins+['-filter_complex',';'.join(fc),'-map','[v]','-c:v','libx264','-preset','medium','-crf','19','-maxrate','8M','-bufsize','16M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-t',str(D),f'vtmp_{t}.mp4'],check=True)
bgm='../../../brand/coogle/music/bgmPop.wav'
A=(f"[1:a]aformat=channel_layouts=stereo,apad=whole_dur={D},asplit=2[nar][key];"
f"[2:a]atrim=start=20,asetpts=PTS-STARTPTS,atrim=0:{D},aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-26:TP=-2:LRA=7,aresample=48000,afade=t=in:d=0.15,afade=t=out:st={D-1.0}:d=1.0[b0a];"
"[b0a][key]sidechaincompress=threshold=0.05:ratio=2:attack=20:release=300[bgm];"
"[3:a]aformat=channel_layouts=stereo,volume=0.45[sfx];"
f"[nar][bgm][sfx]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad,atrim=0:{D},asetpts=N/SR/TB[a]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'vtmp_{t}.mp4','-i','voice_fit.wav','-i',bgm,'-i','sfx.wav','-filter_complex',A,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart',f'sample_{t}.mp4'],check=True)
print('ok',t,os.path.getsize(f'sample_{t}.mp4'))
