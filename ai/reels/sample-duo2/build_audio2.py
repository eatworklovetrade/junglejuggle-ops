import json, subprocess, sys, numpy as np, wave
SR=48000; D=16.8
# (parts in source, who, start in timeline, gap between parts)
L={'L1':([(0.0,0.69),(1.30,2.81),(3.32,4.25)],'h',0.10,0.18),
   'L2':([(4.65,7.69)],'c',3.75,0),
   'L3':([(8.12,9.09),(9.36,10.67)],'h',7.00,0.14),
   'L4':([(11.14,13.58)],'h',9.65,0),
   'L5a':([(14.02,16.13)],'c',12.40,0),
   'L5b':([(16.65,18.29)],'c',14.75,0)}
R={'h':float(sys.argv[1]) if len(sys.argv)>1 else 1.12,'c':float(sys.argv[2]) if len(sys.argv)>2 else 1.16}
fc=[];lab=[];marks={}
i=0
for k,(parts,who,t0,gap) in L.items():
    t=t0; marks[k]=[t0,None]
    for (a,b) in parts:
        r=R[who]
        fc.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aformat=channel_layouts=mono,asetrate={int(48000*r)},aresample=48000,atempo={1/r:.5f},afade=t=in:d=0.02,afade=t=out:st={b-a-0.04}:d=0.04,adelay={int(t*1000)}:all=1[p{i}]"); lab.append(f"[p{i}]"); i+=1
        t+=(b-a)+gap
    marks[k][1]=round(t-gap,2)
fc.append(''.join(lab)+f"amix=inputs={len(lab)}:normalize=0,highpass=f=100,acompressor=threshold=0.2:ratio=2.2:attack=8:release=160,apad=whole_dur={D},atrim=0:{D}[v]")
subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i','voice3.wav','-filter_complex',';'.join(fc),'-map','[v]','-ar','48000','voice_fit.wav'],check=True)
json.dump(marks,open('marks.json','w'),indent=1); print(marks)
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
def swish():
    n=int(SR*.28); t=np.arange(n)/SR; w=rng.standard_normal(n)
    f=np.fft.rfft(w); fr=np.fft.rfftfreq(n,1/SR); f[(fr<900)|(fr>6000)]=0
    return np.fft.irfft(f,n)*np.sin(np.pi*t/t[-1])**2*1.4
def thump():
    n=int(SR*.3); t=np.arange(n)/SR
    return np.sin(2*np.pi*np.cumsum(90*np.exp(-t*8)+50)/SR)*np.exp(-t*12)*1.2
CUTS=[3.6,6.9,9.5,12.2]
add(0.0,thump(),.6)
for c in CUTS: add(c-0.1,swish(),.4)
add(8.9,pop(),.5); add(9.3,thump(),.5)   # enter key
add(10.3,ding(2093,.5),.35); add(12.4,pop(),.5); add(13.6,ding(1568,.5),.3); add(15.6,thump(),.7); add(15.7,boing(),.45)
y=np.clip(y,-1,1); w=wave.open('sfx.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y[:int(SR*D)]*32767*.8).astype(np.int16).tobytes()); w.close()
