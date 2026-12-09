import subprocess,json
S=[(0,2.32),(2.75,6.42),(10.30,10.83),(11.24,13.32),(13.73,17.55),(18.01,18.52),(18.90,21.65),(22.09,25.27),(25.72,26.29),(26.71,28.77),(29.18,31.46),(31.88,33.49),(37.99,40.01),(40.49,42.68),(42.94,44.70)]
INTRA={2,5,8,10}
G=0.28; GI=0.14; TEMPO=1.04; TAIL=0.05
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
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','../voice/vo.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
st=[round(x/TEMPO,2) for x in starts]
json.dump(st,open('starts.json','w')); print(st,'len',round(t/TEMPO,2))
