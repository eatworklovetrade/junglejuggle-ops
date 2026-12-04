import subprocess,json
sil=[(2.603,3.057),(4.307,4.909),(9.216,9.851),(11.517,11.962),(14.2,14.829),(16.578,17.096),(19.092,19.719),(21.703,22.237),(25.339,25.912),(28.653,29.235),(31.529,32.043),(35.376,36.024)]
K=0.09; cuts=[(s+K,e-K) for s,e in sil]; L=40.2
def r2t(x):
    off=0
    for a,b in cuts:
        if x>=b: off+=b-a
        elif x>a: return a-off
    return x-off
pieces=[];p=0
for a,b in cuts: pieces.append((p,a)); p=b
pieces.append((p,40.2))
fc=[f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012[p{i}]" for i,(a,b) in enumerate(pieces)]
fc.append(''.join(f'[p{i}]' for i in range(len(pieces)))+f"concat=n={len(pieces)}:v=0:a=1[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','voice_raw.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
on=dict(s1=0,s2=3.057,s3=4.909,s4=9.851,s5=14.829,s6=19.719,s7=25.912,s8=29.235,s9=32.043,s10=36.024,s11=37.65)
print(json.dumps({k:round(r2t(v),2) for k,v in on.items()}), 'end', round(r2t(39.95),2), 'len', round(r2t(40.2),2))
