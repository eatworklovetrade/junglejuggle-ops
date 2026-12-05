import numpy as np, wave
SR=48000; D=24.4; y=np.zeros(int(SR*D))
rng=np.random.default_rng(3)
def add(t,s,g=1.0):
    i=int(t*SR); n=min(len(s),len(y)-i)
    if n>0: y[i:i+n]+=s[:n]*g
def env(n,a,r):
    e=np.ones(n); A=int(a*SR); R=int(r*SR)
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[-R:]*=np.linspace(1,0,R)
    return e
def lp(x,k):
    out=np.copy(x)
    for _ in range(k): out=np.convolve(out,np.ones(5)/5,'same')
    return out
def hiss(d=0.7):
    n=int(d*SR); x=rng.standard_normal(n); x=x-lp(x,2)
    return x*env(n,0.02,0.25)*0.5
def crackle(d=0.8):
    n=int(d*SR); x=np.zeros(n)
    for _ in range(60):
        i=rng.integers(0,n-400); x[i:i+300]+=rng.standard_normal(300)*np.exp(-np.arange(300)/40)
    return x*0.5
def cough():
    n=int(0.28*SR); t=np.arange(n)/SR
    x=lp(rng.standard_normal(n),6)*3+0.4*np.sin(2*np.pi*140*t)*np.exp(-t*12)
    return x*env(n,0.005,0.18)*0.9
def whoosh(d=0.35):
    n=int(d*SR); x=lp(rng.standard_normal(n),3); return x*np.hanning(n)*0.8
def tone(f,d,dec=6,g=0.5):
    n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t))*np.exp(-t*dec)*g
def boing():
    n=int(0.35*SR); t=np.arange(n)/SR; f=220+300*np.exp(-t*12); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)*0.6
def pop():
    n=int(0.08*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(600+900*np.exp(-t*60))*t)*np.exp(-t*50)*0.7
def snore(d=1.2):
    n=int(d*SR); t=np.arange(n)/SR; x=lp(rng.standard_normal(n),8)*4*np.sin(2*np.pi*t/d*np.pi/np.pi)**2
    return (x+0.2*np.sin(2*np.pi*70*t))*np.hanning(n)*0.5
def chime(fs,step=0.12,g=0.35):
    out=np.zeros(int((len(fs)*step+1)*SR))
    for k,f in enumerate(fs):
        s=tone(f,1.0,4,g); i=int(k*step*SR); out[i:i+len(s)]+=s
    return out
# S1 thermage
for t in (0.15,1.1,2.2,3.3,4.3): add(t,hiss(0.75),0.9)
add(0.9,boing(),0.6); add(3.0,crackle(1.2),0.7); add(3.0,pop(),0.6)
# transitions
for t in (5.0,10.0,14.0,19.0): add(t-0.15,whoosh(),0.7)
# S2 xerf
for t in (5.2,5.9): add(t,hiss(0.8),0.9)
add(5.5,pop(),0.5)
for t in (6.8,7.15,7.6,7.95,8.4,8.75,9.3): add(t,cough(),1.0)
# mid
add(10.1,chime([1046,1318,1568]),1.0); add(10.8,pop(),0.6); add(11.1,boing(),0.4)
# volnewmer
add(14.100000000000001,chime([784,988,1175,1568],0.18,0.25),1.0); add(14.8,pop(),0.4)
add(16.4,snore(1.4),0.6); add(17.8,snore(1.2),0.5)
# end
add(19.400000000000002,tone(1568,0.6,5,0.3),1.0); add(20.2,boing(),0.5); add(20.900000000000002,pop(),0.6)
add(21.400000000000002,chime([1046,1318,1568,2093],0.1,0.3),1.0)
y=y/np.max(np.abs(y))*0.85
w=wave.open('sfx.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close(); print('ok')
