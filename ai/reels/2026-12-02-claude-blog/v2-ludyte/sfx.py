import numpy as np, wave
SR = 48000; D = 41.8
y = np.zeros(int(SR * (D + 1)))
rng = np.random.default_rng(7)
def add(t, s, g):
    i = int(t * SR); n = min(len(s), len(y) - i)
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
add(4.25, riser(0.75), .6); add(5.0, boom(), 1.0)
for s_ in [9.89, 14.69, 17.35, 20.7, 23.29, 25.66, 28.39, 30.5, 34.23, 35.96]: add(s_ - 0.12, swish(), .42)
for a in (9.95, 10.55, 11.2, 12.0): add(a, pop(), .45)
add(13.16, thump(), .9)
for i in range(6): add(15.04 + i * 0.28, tick(), .45)
add(21.0, pop(), .5)
for i in range(5): add(21.6 + i * 0.22, pop(), .4)
for k in range(16): add(23.7 + k * 0.08, key(), .5)
add(26.16, swish(), .5); add(27.06, pop(), .5)
for a in (28.74, 28.99, 29.24): add(a, pop(), .45)
add(29.69, ding(2093, .5), .35)
add(32.4, tick(), .9); add(32.42, pop(), .5)
add(34.48, boing(), .55)
add(36.46, pop(), .55); add(37.51, key(), .9); add(37.66, key(), .8); add(37.81, key(), .8); add(39.26, swish(), .5); add(39.6, ding(), .7)
y = y / np.max(np.abs(y)) * .85
w = wave.open('sfx.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close(); print('ok')
