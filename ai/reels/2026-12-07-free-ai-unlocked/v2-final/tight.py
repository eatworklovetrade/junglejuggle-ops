import subprocess,json
S=[(0,0.824),(1.059,1.560),(1.772,4.067),(4.645,6.995),(7.601,9.305),(9.573,11.628),(12.156,14.234),(14.807,16.429),(16.673,17.834),(18.052,20.008),(20.450,22.938),(23.497,25.713),(26.222,28.216),(28.438,29.938),(30.449,31.940),(32.534,34.84),(34.97,36.0)]
INTRA={0,1,8,15}   # gap after segment i is within a line
TEMPO=1.03; TAIL=0.25
pieces=[];t=0;starts=[]
for i,(a,b) in enumerate(S):
    if i==0: a0=0
    else:
        g=0.10 if (i-1) in INTRA else 0.22
        pa,pb=S[i-1][1],a; half=g/2
        a0=max(pb-half, (pa+pb)/2)
    b0=b+ (0.10 if i in INTRA else 0.22)/2 if i<len(S)-1 else min(b+TAIL,36.12)
    if i<len(S)-1: b0=min(b0,(b+S[i+1][0])/2)
    starts.append(t+(a-a0)); pieces.append((a0,b0)); t+=b0-a0
fc=[f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012}:d=0.012[p{i}]" for i,(a,b) in enumerate(pieces)]
fc.append(''.join(f'[p{i}]' for i in range(len(pieces)))+f"concat=n={len(pieces)}:v=0:a=1,atempo={TEMPO}[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','../voice/vo.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
st=[round(x/TEMPO,2) for x in starts]
json.dump(st,open('starts.json','w')); print(st,'len',round(t/TEMPO,2))
