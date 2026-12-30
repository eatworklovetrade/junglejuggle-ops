import sys,json,numpy as np,soundfile as sf
from supertonic import TTS
from scripts import S
t=TTS(auto_download=True)
def trim(w,sr):
    e=np.abs(w)>.012; i=np.where(e)[0]; return w[max(0,i[0]-int(.02*sr)):i[-1]+int(.06*sr)]
for v,sp in [a.split(':') for a in sys.argv[1:]]:
    st=t.get_voice_style(voice_name=v)
    for k,L in S.items():
        out=[];marks=[];p=0
        for i,l in enumerate(L):
            w,_=t.synthesize(l,voice_style=st,lang="ko",speed=float(sp),total_steps=12); sr=t.sample_rate; w=trim(np.asarray(w).squeeze(),sr)
            marks.append([round(p/sr,3),round((p+len(w))/sr,3),l]); g=np.zeros(int(.2*sr)); out+=[w,g]; p+=len(w)+len(g)
        a=np.concatenate(out); sf.write(f"{k}_{v}.wav",a,sr); json.dump(marks,open(f"{k}_{v}.json","w"),ensure_ascii=False); print(k,v,round(len(a)/sr,2))
