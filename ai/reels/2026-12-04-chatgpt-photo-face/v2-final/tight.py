import subprocess,json
sil=[(4.306,4.883),(8.104,8.752),(11.295,11.936),(15.231,15.900),(19.671,20.236),(23.041,23.508),(26.376,26.765),(28.903,29.607),(31.877,32.445)]
K=0.09; cuts=[(s+K,e-K) for s,e in sil]; L=37.068
def r2t(x):
    off=0
    for a,b in cuts:
        if x>=b: off+=b-a
        elif x>a: return a-off
    return x-off
pieces=[];p=0
for a,b in cuts: pieces.append((p,a)); p=b
pieces.append((p,36.75))
fc=[f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={max(0,b-a-0.02)}:d=0.02[p{i}]" for i,(a,b) in enumerate(pieces)]
fc.append(''.join(f'[p{i}]' for i in range(len(pieces)))+f"concat=n={len(pieces)}:v=0:a=1[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','voice_raw.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
on=dict(s1=0,s2=4.883,s3=8.752,s4=11.936,s5=13.605,s6=15.9,s7=20.236,s8=23.508,s9=25.648,s10=26.765,s11=29.607,s12=32.445,s13=35.236)
print(json.dumps({k:round(r2t(v),2) for k,v in on.items()}), 'end', round(r2t(36.62),2), 'len', round(r2t(36.75),2))
