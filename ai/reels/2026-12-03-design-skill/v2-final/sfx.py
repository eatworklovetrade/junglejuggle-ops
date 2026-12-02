import numpy as np, wave
SR = 48000; D = 43.2
OFF = 0.0
y = np.zeros(int(SR * (D + 1)))
rng = np.random.default_rng(7)
def add(t, s, g):
    i = int((t + OFF) * SR); n = min(len(s), len(y) - i)
    if i >= 0 and n > 0: y[i:i + n] += s[:n] * g
def pop():
    n = int(SR * .12); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(900 * np.exp(-t * 30) + 300) / SR) * np.exp(-t * 35)
def boing():
    n = int(SR * .35); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(180 + 120 * np.sin(t * 40) * np.exp(-t * 6)) / SR) * np.exp(-t * 9) * .9
def swish():
    n = int(SR * .28); t = np.arange(n) / SR; w = rng.standard_normal(n)
    from numpy.fft import rfft, irfft
    f = rfft(w); fr = np.fft.rfftfreq(n, 1 / SR); f[(fr < 900) | (fr > 6000)] = 0
    return irfft(f, n) * np.sin(np.pi * t / t[-1]) ** 2 * 1.4
def thump():
    n = int(SR * .3); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(90 * np.exp(-t * 8) + 50) / SR) * np.exp(-t * 12) * 1.2 + rng.standard_normal(n) * np.exp(-t * 80) * .3
def ding(f=1568, d=.6):
    n = int(SR * d); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 6) * .5
def key():
    n = int(SR * .05); t = np.arange(n) / SR
    return rng.standard_normal(n) * np.exp(-t * 160) * .35
def tick():
    n = int(SR * .03); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 200) * .5
def boom():
    n = int(SR * .9); t = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 3) + 38) / SR) * np.exp(-t * 4.5) * 1.4 + rng.standard_normal(n) * np.exp(-t * 30) * .5
def riser(d=0.75):
    n = int(SR * d); t = np.arange(n) / SR; w = rng.standard_normal(n)
    from numpy.fft import rfft, irfft
    out = np.zeros(n); seg_ = 2048
    for j in range(0, n, seg_):
        f = rfft(w[j:j+seg_]); fr = np.fft.rfftfreq(len(w[j:j+seg_]), 1 / SR); c = 600 + 7000 * (j / n) ** 2
        f[(fr < c * 0.5) | (fr > c * 1.8)] = 0; out[j:j+seg_] = irfft(f, len(w[j:j+seg_]))
    return out * (t / d) ** 2 * 2.2
OFF = 0.0
SCS=[0,3.14,6.26,8.83,11.49,14.82,16.82,20.33,23.12,26.0,29.25,32.43,36.2,39.44]
for t in SCS[1:]: add(t - 0.12, swish(), .42)
add(3.14+0.5, pop(), .5); add(6.26+0.5, pop(), .45)
for a in (8.83+0.6, 8.83+1.0): add(a, pop(), .4)
add(14.82+0.1, thump(), .9)
add(16.82+1.3, tick(), .8); add(16.82+1.4, pop(), .5)
add(20.33+0.8, pop(), .5); add(23.12+0.8, pop(), .5); add(26.0+0.4, pop(), .45)
add(29.25+0.6, pop(), .5); add(29.25+1.0, ding(2093,.5), .35)
add(32.43+1.9, tick(), .9); add(32.43+1.92, pop(), .5); add(32.43+2.1, ding(1568,.5), .3)
add(36.2+0.45, pop(), .55)
for k in range(3): add(36.2+1.1+k*0.3, key(), .9)
add(39.44+0.15, boing(), .55); add(42.5, ding(), .6)
y = y / np.max(np.abs(y)) * .85
w = wave.open('sfx.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close(); print('ok')
