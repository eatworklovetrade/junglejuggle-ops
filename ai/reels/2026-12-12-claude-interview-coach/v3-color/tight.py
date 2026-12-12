import subprocess,json
S=[(0,3.29),(4.01,5.06),(5.66,7.34),(7.95,10.81),(11.35,14.02),(14.47,15.42),(15.62,16.52),(16.80,18.20),(18.84,21.88),(22.54,25.45),(26.08,29.24),(29.82,30.01),(30.25,31.40),(31.72,33.36),(33.95,36.10),(36.74,39.24),(39.51,42.12)]
INTRA={1,5,6,11,12}
G=0.24; GI=0.11; TEMPO=1.08; TAIL=0.05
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
