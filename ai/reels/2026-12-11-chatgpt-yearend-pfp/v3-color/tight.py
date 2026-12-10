import subprocess,json
S=[(0,0.75),(1.24,2.92),(3.50,5.44),(5.72,7.68),(8.02,9.61),(10.15,12.38),(12.96,15.16),(15.52,16.47),(16.98,18.49),(18.70,20.45),(21.09,24.02),(24.49,27.26),(27.64,29.76),(30.48,31.97),(32.27,33.28),(33.92,36.24),(36.53,38.62)]
INTRA={0,2,6,8,13,15}
G=0.27; GI=0.13; TEMPO=1.04; TAIL=0.05
pieces=[];t=0;starts=[]
for i,(a,b) in enumerate(S):
    if i==0: a0=0
    else:
        g=GI if (i-1) in INTRA else G
        pa=S[i-1][1]; a0=max(a-g/2,(pa+a)/2)
    if i<len(S)-1:
        g=GI if i in INTRA else G
        b0=min(b+g/2,(b+S[i+1][0])/2)
    else: b0=b+TAIL
    starts.append(t+(a-a0)); pieces.append((a0,b0)); t+=b0-a0
fc=[f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012}:d=0.012[p{i}]" for i,(a,b) in enumerate(pieces)]
fc.append(''.join(f'[p{i}]' for i in range(len(pieces)))+f"concat=n={len(pieces)}:v=0:a=1,atempo={TEMPO}[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','../voice_raw.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
st=[round(x/TEMPO,2) for x in starts]
json.dump(st,open('starts.json','w')); print(st,'len',round(t/TEMPO,2))
