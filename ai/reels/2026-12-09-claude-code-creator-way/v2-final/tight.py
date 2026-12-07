import subprocess,json
S=[(0,1.57),(1.91,3.90),(4.54,6.57),(6.97,8.29),(8.86,9.36),(9.76,10.74),(11.34,13.49),(13.84,15.47),(16.18,16.63),(17.03,18.55),(19.11,21.07),(21.43,24.26),(24.93,25.44),(25.80,27.01),(27.59,30.17),(30.78,32.63),(33.19,35.25),(35.44,36.45)]
INTRA={4,8,12,16}
TEMPO=1.03; TAIL=0.15
pieces=[];t=0;starts=[]
for i,(a,b) in enumerate(S):
    if i==0: a0=0
    else:
        g=0.10 if (i-1) in INTRA else 0.22
        pa,pb=S[i-1][1],a; half=g/2
        a0=max(pb-half,(pa+pb)/2)
    b0=b+(0.10 if i in INTRA else 0.22)/2 if i<len(S)-1 else min(b+TAIL,36.59)
    if i<len(S)-1: b0=min(b0,(b+S[i+1][0])/2)
    starts.append(t+(a-a0)); pieces.append((a0,b0)); t+=b0-a0
fc=[f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012}:d=0.012[p{i}]" for i,(a,b) in enumerate(pieces)]
fc.append(''.join(f'[p{i}]' for i in range(len(pieces)))+f"concat=n={len(pieces)}:v=0:a=1,atempo={TEMPO}[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','../voice/vo.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
st=[round(x/TEMPO,2) for x in starts]
json.dump(st,open('starts.json','w')); print(st,'len',round(t/TEMPO,2))
