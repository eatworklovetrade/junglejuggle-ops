import json, subprocess, sys, numpy as np, wave, os
T=json.load(open('timing.json'))[sys.argv[1]]; D=T['D']; SR=48000
SEG={'L1':(0.0,2.99,'h'),'L2':(4.26,7.66,'c'),'L3':(8.86,10.20,'h'),'L4a':(10.83,12.79,'c'),'L4b':(13.76,15.08,'c')}
ins=[];fc=[];lab=[]
for k,(a,b,who) in SEG.items():
    p='rubberband=pitch=1.10,' if who=='h' else ''
    fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=channel_layouts=mono,aresample=48000,{p}afade=t=in:d=0.02,afade=t=out:st={b-a-0.03}:d=0.03,adelay={int(T[k]*1000)}:all=1[{k}]"); lab.append(f"[{k}]")
fc.append(''.join(lab)+f"amix=inputs={len(lab)}:normalize=0,highpass=f=90,acompressor=threshold=0.2:ratio=2.2:attack=8:release=160,apad=whole_dur={D},atrim=0:{D}[v]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','voice2.wav','-filter_complex',';'.join(fc),'-map','[v]','-ar','48000',f'v_{sys.argv[1]}.wav'],check=True)
# sfx
rng=np.random.default_rng(3); y=np.zeros(int(SR*(D+1)))
def add(t,s,g):
    i=int(t*SR); n=min(len(s),len(y)-i)
    if i>=0 and n>0: y[i:i+n]+=s[:n]*g
def pop():
    n=int(SR*.12); t=np.arange(n)/SR
    return np.sin(2*np.pi*np.cumsum(900*np.exp(-t*30)+300)/SR)*np.exp(-t*35)
def boing():
    n=int(SR*.35); t=np.arange(n)/SR
    return np.sin(2*np.pi*np.cumsum(180+120*np.sin(t*40)*np.exp(-t*6))/SR)*np.exp(-t*9)*.9
def ding(f=1568,d=.6):
    n=int(SR*d); t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*np.exp(-t*6)*.5
add(0.0,pop(),.5); add(T['L2']+0.9,pop(),.45); add(T['L3'],boing(),.5); add(T['L3']+0.45,ding(2093,.5),.35)
add(T['L4a'],pop(),.5); add(T['L4a']+1.0,ding(1568,.5),.3); add(T['L4b'],boing(),.45)
y=np.clip(y,-1,1); w=wave.open(f'sfx_{sys.argv[1]}.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y[:int(SR*D)]*32767*.8).astype(np.int16).tobytes()); w.close()
