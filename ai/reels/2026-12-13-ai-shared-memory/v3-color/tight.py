import subprocess,json
S=[(0,1.12),(1.55,3.50),(4.02,7.14),(7.75,10.18),(10.84,14.10),(14.54,16.84),(17.41,20.15),(20.68,23.31),(23.90,24.77),(24.96,27.34),(27.97,29.39),(29.64,30.54),(30.77,31.61),(32.09,32.32),(32.54,34.10),(34.66,37.05),(37.70,40.06),(40.36,43.26)]
INTRA={0,8,10,11,13}
G=0.22; GI=0.10; TEMPO=1.10; TAIL=0.05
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
