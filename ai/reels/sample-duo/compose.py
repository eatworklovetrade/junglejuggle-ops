import subprocess, sys, json, os
t=sys.argv[1]; src=sys.argv[2]; ss=float(sys.argv[3]) if len(sys.argv)>3 else 0
T=json.load(open('timing.json'))[t]; D=T['D']; FPS=30; n=int(round(D*FPS))
base=f"[0:v]fps={FPS},trim=start={ss}:duration={D+0.3},setpts=PTS-STARTPTS,"
if t=='t4':
    # square character clip at the bottom on cream background (colour sampled from the clip)
    bgc=sys.argv[4] if len(sys.argv)>4 else '0xFBEFE3'
    fc=(base+f"scale=1080:1080:flags=lanczos,setsar=1[ch];color=c={bgc}:s=1080x1920:r={FPS}[bg];[bg][ch]overlay=0:840:shortest=1[b0]")
elif t=='t3':
    fc=base+"scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,noise=alls=5:allf=t[b0]"
else:
    dn=int(os.environ.get('DOWN','0'))
    fc=base+"scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1"
    if dn: fc+=f",split[ma][mb];[ma]crop=1080:6:0:0,scale=1080:{dn},gblur=sigma=20,setsar=1[mt];[mt][mb]vstack,crop=1080:1920:0:0"
    fc+="[b0]"
fc+=f";[b0]tpad=stop_mode=clone:stop_duration=1,trim=end_frame={n},format=yuv420p[bg2];[1:v]format=rgba[ov];[bg2][ov]overlay=0:0:shortest=1:format=auto,format=yuv420p[v]"
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',src,'-framerate',str(FPS),'-i',f'fr_{t}/f%05d.png','-filter_complex',fc,'-map','[v]','-c:v','libx264','-preset','medium','-crf',os.environ.get('CRF','17'),'-maxrate','6M','-bufsize','12M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-t',str(D),f'vtmp_{t}.mp4'],check=True)
bgm='../../../brand/coogle/music/bgmPop.wav'
A=(f"[1:a]aformat=channel_layouts=stereo,apad=whole_dur={D},asplit=2[nar][key];"
f"[2:a]atrim=start=20,asetpts=PTS-STARTPTS,atrim=0:{D},aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-26:TP=-2:LRA=7,aresample=48000,afade=t=in:d=0.15,afade=t=out:st={D-1.0}:d=1.0[b0a];"
"[b0a][key]sidechaincompress=threshold=0.05:ratio=2:attack=20:release=300[bgm];"
"[3:a]aformat=channel_layouts=stereo,volume=0.5[sfx];"
f"[nar][bgm][sfx]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad,atrim=0:{D},asetpts=N/SR/TB[a]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'vtmp_{t}.mp4','-i',f'v_{t}.wav','-i',bgm,'-i',f'sfx_{t}.wav','-filter_complex',A,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart',f'sample_{t}.mp4'],check=True)
print('ok',t)
