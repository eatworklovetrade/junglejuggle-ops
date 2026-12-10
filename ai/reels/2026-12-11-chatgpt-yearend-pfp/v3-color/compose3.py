import subprocess, json, sys, os
D=34.0; FPS=30
SEG=json.load(open('segs.json'))   # [{"f","ss","t0","t1","sp"(opt),"blur"(opt)}]
ins=[]; fc=[]; lab=[]
for k,s in enumerate(SEG):
    n=round(s['t1']*FPS)-round(s['t0']*FPS); sp=s.get('sp',1); dur=n/FPS
    ins+=['-i',s['f']]
    ch=(f"[{k}:v]fps={FPS},trim=start={s['ss']}:duration={dur*sp+0.2},setpts=(PTS-STARTPTS)/{sp},fps={FPS},trim=end_frame={n},setpts=PTS-STARTPTS,"
        f"scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1")
    if s.get('z'): ch+=f",scale={int(1080*s['z'])//2*2}:{int(1920*s['z'])//2*2}:flags=lanczos,crop=1080:1920:'max(0,min(iw-1080,(iw-1080)/2+({s.get('dx',0)})))':'max(0,min(ih-1920,(ih-1920)/2-({s.get('dy',0)})))'"
    if s.get('down'): ch+=f",split[m{k}a][m{k}b];[m{k}a]crop=1080:4:0:0,scale=1080:{int(s['down'])//2*2},setsar=1[m{k}t];[m{k}t][m{k}b]vstack,crop=1080:1920:0:0"
    if s.get('zoom'): ch+=f",scale=w='trunc(1080*(1+{s['zoom']}*n/{n})/2)*2':h='trunc(1920*(1+{s['zoom']}*n/{n})/2)*2':eval=frame,crop=1080:1920"
    if s.get('blur'): ch+=",gblur=sigma=22,eq=brightness=-0.08:saturation=1.1"
    ch+=f",setsar=1,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={n},format=yuv420p[s{k}]"
    fc.append(ch); lab.append(f"[s{k}]")
m=len(SEG)
fc.append(''.join(lab)+f"concat=n={m}:v=1:a=0[bg]")
ins+=['-framerate',str(FPS),'-i','fr/f%05d.png']
fc.append(f"[{m}:v]format=rgba[ov];[bg][ov]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error']+ins+['-filter_complex',';'.join(fc),'-map','[v]','-c:v','libx264','-preset','slow','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-t',str(D),'vtmp.mp4'],check=True)
SW=0.0
A=(f"[1:a]aresample=48000,aformat=channel_layouts=mono,highpass=f=80,acompressor=threshold=0.2:ratio=2.2:attack=8:release=160,aformat=channel_layouts=stereo,apad=whole_dur={D},asplit=2[nar][key];"
f"[2:a]atrim=start=20,asetpts=PTS-STARTPTS,atrim=0:{D},aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-26:TP=-2:LRA=7,aresample=48000,afade=t=in:d=0.15,afade=t=out:st={D-1.5}:d=1.5[b0a];"
"[b0a][key]sidechaincompress=threshold=0.05:ratio=2:attack=20:release=300[bgm];"
"[3:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.3[sfx];"
f"[nar][bgm][sfx]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad,atrim=0:{D},asetpts=N/SR/TB[a]")
bgm=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../brand/coogle/music/bgmPop.wav')
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','vtmp.mp4','-i','v_fit.wav','-i',bgm,'-i','sfx.wav','-filter_complex',A,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart',sys.argv[1] if len(sys.argv)>1 else 'reel.mp4'],check=True)
print('ok')
