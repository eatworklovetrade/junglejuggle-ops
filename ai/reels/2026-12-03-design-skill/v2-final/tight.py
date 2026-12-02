import subprocess,json
sil=[(2.864,3.363),(6.302,6.993),(9.379,9.860),(12.344,12.952),(16.097,16.587),(18.405,19.114),(20.065,20.333),(22.453,23.074),(25.678,26.143),(28.846,29.446),(32.514,33.165),(36.162,36.837),(40.434,41.094)]
KEEP=0.09  # keep this much silence each side of a cut
cuts=[]
for s,e in sil:
    if e-s>0.4: cuts.append((s+KEEP,e-KEEP))
# keep first-line beat 1.21-1.67 untouched
raw_len=47.386
pieces=[];p=0
for a,b in cuts: pieces.append((p,a)); p=b
pieces.append((p,raw_len))
def r2t(x):
    off=0
    for a,b in cuts:
        if x>=b: off+=b-a
        elif x>a: return a-off
    return x-off
json.dump({'cuts':cuts,'tight_len':r2t(raw_len)},open('map.json','w'))
fc=[];n=len(pieces)
for i,(a,b) in enumerate(pieces):
    fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={max(0,b-a-0.012)}:d=0.012[p{i}]")
fc.append(''.join(f'[p{i}]' for i in range(n))+f"concat=n={n}:v=0:a=1[o]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','voice_raw.mp3','-filter_complex',';'.join(fc),'-map','[o]','-ar','48000','-ac','1','v_fit.wav'],check=True)
print('tight_len',r2t(raw_len))
on={'s1':0,'s2':3.363,'s3':6.993,'s4':9.860,'s5':12.952,'s6':16.587,'s7':19.114,'s8':23.074,'s9':26.143,'s10':29.446,'s11':33.165,'s12':36.837,'s12b':38.437,'s13':41.094,'s14':44.327}
print({k:round(r2t(v),2) for k,v in on.items()})
