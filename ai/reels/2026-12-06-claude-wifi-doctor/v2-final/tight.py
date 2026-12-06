import subprocess,json
S=[(0,2.934),(3.534,5.721),(6.008,6.831),(7.267,9.301),(9.907,11.099),(11.558,12.958),(13.586,15.992),(16.330,19.150),(19.867,21.477),(21.960,24.098),(24.795,26.260),(26.753,28.572),(29.155,32.034),(32.539,32.782),(33.066,35.174),(35.638,36.539),(37.084,39.435),(39.634,40.644)]
INTRA={1,2,5,8,10,13,14,16}   # gap after segment i is within a line
TEMPO=1.07; TAIL=0.25
pieces=[];t=0;starts=[]
for i,(a,b) in enumerate(S):
    if i==0: a0=0
    else:
        g=0.10 if (i-1) in INTRA else 0.22
        pa,pb=S[i-1][1],a; half=g/2
        a0=max(pb-half, (pa+pb)/2)
    b0=b+ (0.10 if i in INTRA else 0.22)/2 if i<len(S)-1 else min(b+TAIL,40.82)
    if i<len(S)-1: b0=min(b0,(b+S[i+1][0])/2)
    starts.append(t+(a-a0)); pieces.append((a0,b0)); t+=b0-a0
fc=[f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={b-a-0.012}:d=0.012[p{i}]" for i,(a,b) in enumerate(pieces)]
fc.append(''.join(f'[p{i}]' for i in range(len(pieces)))+f"concat=n={len(pieces)}:v=0:a=1,atempo={TEMPO}[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','../voice/vo.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
st=[round(x/TEMPO,2) for x in starts]
json.dump(st,open('starts.json','w')); print(st,'len',round(t/TEMPO,2))
