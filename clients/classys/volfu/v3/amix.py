import subprocess
D=24.4
V=[(0.43,2.57,0.9),(2.82,4.61,3.1),(9.95,12.7,6.6),(19.15,23.72,14.6),(28.9,33.25,20.0)]
fc=[]
for k,(a,b,t) in enumerate(V):
    fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=0.03,afade=t=out:st={b-a-0.08}:d=0.08,adelay={int(t*1000)}|{int(t*1000)}[v{k}]")
fc.append(''.join(f'[v{k}]' for k in range(len(V)))+f"amix=inputs={len(V)}:normalize=0,apad=whole_dur={D},atrim=0:{D},volume=1.6,asplit=2[voc][key]")
fc.append(f"[1:a]atrim=0:10.4,asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-22:TP=-3,aresample=48000,afade=t=out:st=9.8:d=0.6[m1]")
fc.append(f"[2:a]atrim=2:{2+D-9.9},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-22:TP=-3,aresample=48000,afade=t=in:d=0.4,afade=t=out:st={D-9.9-1.2}:d=1.2,adelay=9900|9900[m2]")
fc.append(f"[m1][m2]amix=inputs=2:normalize=0,apad=whole_dur={D},atrim=0:{D}[mus]")
fc.append("[mus][key]sidechaincompress=threshold=0.04:ratio=3:attack=15:release=250[musd]")
fc.append("[3:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.45[sfx]")
fc.append(f"[voc][musd][sfx]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad=whole_dur={D},atrim=0:{D},asetpts=N/SR/TB[a]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','voice_vocals.wav','-i','bgm_panic.wav','-i','bgm_cozy.wav','-i','sfx.wav','-filter_complex',';'.join(fc),'-map','[a]','-c:a','pcm_s16le','mix.wav'],check=True)
print('ok')
