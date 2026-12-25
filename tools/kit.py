"""Sequencer and instruments for tools/songs.py. Any tempo, sample exact loops, level matched buses."""
from synth import *
from tracks import memo, mtof, vinyl
MODES = dict(minor=(0, 2, 3, 5, 7, 8, 10), phryg=(0, 1, 3, 5, 7, 8, 10), harm=(0, 2, 3, 5, 7, 8, 11), hira=(0, 2, 3, 7, 8), blues=(0, 3, 5, 6, 7, 10), dor=(0, 2, 3, 5, 7, 9, 10), major=(0, 2, 4, 5, 7, 9, 11), pent=(0, 3, 5, 7, 10))
def scale(root, mode):
    m = MODES[mode]; return lambda d: root + m[d % len(m)] + 12 * (d // len(m))
class Song:
    def __init__(s, bpm, bars, swing=0., seed=1):
        s.bpm, s.bars, s.s16, s.sw = bpm, bars, 15 / bpm, swing; s.n = int(round(bars * 240 / bpm * SR)); s.b = {}; s.r = np.random.default_rng(seed); s.kicks = []; s.bar = 240 / bpm
    def t(s, bar, step): i = int(step); return (bar * 16 + step + (s.sw if i % 2 and step == i else 0)) * s.s16
    def put(s, bus, x, bar, step, g=0., pan=0., hum=0.):
        if bus not in s.b: s.b[bus] = np.zeros((s.n + 5 * SR, 2))
        x = st(x, pan); i = int(round((s.t(bar, step) + (s.r.normal(0, hum) if hum else 0)) * SR)); i = i % s.n if i >= s.n else max(i, 0); e = min(len(s.b[bus]), i + len(x)); s.b[bus][i:e] += x[:e - i] * db(g + (s.r.normal(0, .7) if hum else 0))
    def kick(s, x, bar, steps, g=0., duck=True):
        for k in steps:
            s.put('drums', x, bar, k, g)
            if duck: s.kicks.append(s.t(bar, k))
    def hits(s, bus, x, bar, steps, g=0., pan=0., hum=.0):
        for k in steps: k, v = k if isinstance(k, tuple) else (k, 0); s.put(bus, x() if callable(x) else x, bar, k, g + v, pan, hum)
    def roll(s, x, bar, step, length, n, g=0., up=4, bus='hats', pan=.3):
        for q in range(n): s.put(bus, x, bar, step + length * q / n, g - up * (1 - q / n), pan * (2 * q / n - 1))
    def bass(s, bar, chain, g=0., drv=4., tau=.8, bus='bass', **k): a = chain[0][0]; s.put(bus, b808(tuple(((p - a) * s.s16, l * s.s16, m) for p, l, m in chain), drv, tau, **k), bar, a, g)
    def loop(s, bus):
        x = s.b[bus]; o = x[:s.n].copy(); t = x[s.n:]; o[:len(t)] += t; return o
    def pump(s, depth, rel=.2):
        g = np.ones(s.n); w = np.arange(int(rel * SR)) / (rel * SR); c = 1 - depth * (1 - w ** 1.3) * np.clip((1 - w) * 6, 0, 1)
        for k in s.kicks: idx = (int(k * SR) + np.arange(len(c))) % s.n; g[idx] = np.minimum(g[idx], c)
        return g[:, None]
    def mix(s, lv, sends={}, pumps={}, eq={}, wob=0.):
        """lv: loudness of each bus against the drums in dB. sends: bus -> (reverb wet, seconds, bright, delay wet, delay in 16ths)"""
        o = np.zeros((s.n, 2))
        for b, l in lv.items():
            x = s.loop(b)
            for f, q, g in eq.get(b, ()): x = peak(x, f, q, g)
            if b in sends:
                w, d, br, ew, e16 = sends[b]; dry = x
                if ew: x = x + echo(dry, e16 * s.s16, ew)
                if w: x = x + cverb(dry, d, w, br)
            x = x * db(l - klevel(x)); p = pumps.get(b, 0)
            o += x * (s.pump(p, min(.3, s.s16 * 3.2)) if p and s.kicks else 1)
        return o
def echo(x, sec, fb, n=5, lo=450, hi=4800):
    o = np.zeros_like(x); y = bp(np.concatenate([x[-SR:], x]), lo, hi, 1)[SR:]
    for k in range(1, n + 1): z = np.roll(y, int(k * sec * SR), 0) * fb ** k; o += z[:, ::-1] if k % 2 else z
    return o
def cverb(x, d, wet, bright, lowcut=300):
    h = ir(d, bright, .018, 3); L = len(x); X = np.concatenate([x[-min(L, len(h)):], x]); return np.stack([signal.fftconvolve(hp(X[:, c], lowcut), h[:, c])[len(X) - L:len(X)] for c in (0, 1)], 1) * wet
def crush(x, k): m = np.abs(x).max() + 1e-9; return np.stack([sat(x[:, c] / m * k, 1.) for c in (0, 1)], 1) * m / np.tanh(1)
def finish(x, target=-12.5, ceil=.89, tilt=(1., 2.5, 3.)):
    p = SR * 2; X = np.concatenate([x[-p:], x, x[:p]]); X = hp(X, 34, 3); X = peak(X, 52, .7, -6.5); X = peak(X, 130, .8, tilt[0]); X = peak(X, 1000, .5, 1.5); X = peak(X, 2400, .5, tilt[1]); X = peak(X, 9500, .6, tilt[2])
    mid, side = X.mean(1), hp((X[:, 0] - X[:, 1]) / 2, 170) * 1.1; X = np.stack([mid + side, mid - side], 1); X *= db(target - klevel(X))
    for _ in range(4): Y = limiter(np.stack([sat(X[:, c], .95) for c in (0, 1)], 1), ceil, .003, .08); X *= db(np.clip(target - klevel(Y), -6, 5))
    return Y[p:-p]
# ---- drums
@memo
def kick(lo=48, punch=170, tau=.13, drv=3., click=.8, d=.42):
    t = T(d); f = lo + punch * np.exp(-t / .017) + punch * .3 * np.exp(-t / .06); b = sat(sine(f) * env(d, .0006, tau, .02), drv); c = bp(noise(.02), 1700, 9000) * env(.02, .0002, .003); b[:len(c)] += c * click; return norm(sat(peak(b, 2600, .9, 3), 1.3), .95)
@memo
def akick(i=0):  # acoustic
    d = .3; t = T(d); b = sine(54 + 60 * np.exp(-t / .012)) * env(d, .0008, .075) + .3 * sine(np.full(len(t), 98.)) * env(d, .001, .04); c = bp(noise(.03), 2200 + 200 * i, 7000) * env(.03, .0002, .005); b[:len(c)] += c * .55; return norm(verb(sat(b, 2.), .3, .1, 3500, .004, .15), .95)
@memo
def snare(f=190, tone=.8, tau=.09, br=7500, room=.25, i=0):
    d = .34; t = T(d); b = sum(a * sine(f * k + 60 * np.exp(-t / .008)) * env(d, .0004, .05 * m) for k, a, m in ((1, 1, 1.), (1.62, .6, .7), (2.3, .3, .5))) * tone; o = np.stack([b + (bp(noise(d), 1400, br) * env(d, .0004, tau) + hp(noise(d), 4500) * env(d, .0004, tau * .5) * .5) * .9 for _ in (0, 1)], 1); o = np.stack([sat(o[:, c], 1.8) for c in (0, 1)], 1); return norm(verb(o, .55, room, 7000, .005, .35), .9)
@memo
def clap(room=.2, br=6500, i=0):
    d = .3; o = np.zeros((int(d * SR), 2))
    for ch in (0, 1):
        for t0, g in ((0, .7), (.0095, .75), (.0195 + ch * .002, 1.)): b = bp(noise(d), 900, br) * env(d, .0004, .008 if t0 < .019 else .06) * g; j = int(t0 * SR); o[j:, ch] += b[:len(o) - j]
    return norm(verb(np.stack([sat(o[:, c], 2.2) for c in (0, 1)], 1), .8, room, 8000, .006, .4), .9)
@memo
def hat(op=0., br=7600, i=0):
    d = .06 + op * .4; n = int(d * SR); mt = sum(square(f * (1.27 + .02 * i), n, k * .13) for k, f in enumerate((3203, 4117, 5411, 6529, 7817, 8730))) * .16; return norm(sat(hp(mt * .7 + noise(d) * .55, br, 3) * env(d, .0004, .012 + .1 * op + i * .002), 1.6), .6)
@memo
def ride(i=0): d = .7; n = int(d * SR); return norm(hp(sum(square(f, n, k * .17) for k, f in enumerate((2470, 3390, 4510, 5870, 7230))) * .12 + noise(d) * .12, 3500) * (env(d, .0005, .02) + .45 * env(d, .001, .22)), .5)
@memo
def crash(d=2.6): return norm(np.stack([hp(noise(d), 3200) + hp(sum(square(f * r, int(d * SR)) for f in (3100, 4370, 5230, 6890)), 4000) * .13 for r in (1, 1.013)], 1) * env(d, .001, .55)[:, None], .7)
@memo
def tom(f=110, d=.45): t = T(d); return norm(verb(sat((sine(f * (1 + .7 * np.exp(-t / .03))) + .3 * sine(f * 1.52 * (1 + .5 * np.exp(-t / .02)))) * env(d, .0008, .12) + bp(noise(d), 600, 4000) * env(d, .0003, .01) * .5, 2.), .5, .18, 4000, .006, .3), .9)
@memo
def rim(): return norm(sat(modal(.09, [(1720, 1, .012, 0), (2480, .6, .008, 1), (820, .5, .015, 2)]), 2), .7)
@memo
def shaker(i=0): d = .09; return norm(bp(noise(d), 5200, 13000) * np.interp(T(d), [0, .025, .05, d], [0, 1, .3, 0]), .5)
@memo
def taiko(f=62): d = 1.3; t = T(d); return norm(verb(mix((sat(sine(f + f * .8 * np.exp(-t / .04)) * env(d, .001, .3), 2.4), 0, 0), (modal(.6, [(f * 1.9, .6, .14, 0), (f * 2.7, .4, .09, 1), (f * 3.8, .3, .06, 2)]), 0, -2), (bp(noise(.06), 500, 4000) * env(.06, .0003, .01), 0, -2)), 1.6, .3, 3500, .015, .9), .95)
# ---- tonal
def b808(segs, drv=4., tau=.8, buzz=.6, glide=.05):
    n = int(max(a + l for a, l, _ in segs) * SR); f = np.zeros(n)
    for a, l, k in segs: f[int(a * SR):] = np.log(mtof(k))
    g = int(glide * SR); ker = np.hanning(g); ker /= ker.sum(); f = np.exp(np.convolve(np.pad(f, g, 'edge'), ker, 'same')[g:-g]); t = np.arange(n) / SR; f = f * (1 + 1.5 * np.exp(-t / .011)); s = sine(f) * np.exp(-t / tau) * np.clip(t / .002, 0, 1); h = bp(sat(s + .35 * saw(f) * np.exp(-t / .5), 8), 170, 2600, 1); return fade(lp(sat(s, drv), 260) + h * buzz, .001, .018)
@memo
def bell(k, d=.32, drv=2.8, dark=0):  # cowbell
    f = mtof(k); n = int(d * SR); a = square(f, n, .1) + .72 * square(f * 1.4828, n, .4) + .28 * square(f * 1.0045, n, .7); y = bp(a, f * .75, min(f * (3 if dark else 5.5), 14000), 1); return fade(hp(sat(peak(y, f * 2.9, 1.2, 6) * (env(d, .0007, .01) * .9 + env(d, .001, .11)), drv), f * .7), .0002, .03) * .5
@memo
def saws(k, d, cut=5000, atk=.004, tau=.4, det=12, nv=5, fenv=0., sub=0.):  # stereo supersaw / brass (fenv opens the filter)
    f = mtof(k); n = int(d * SR); o = np.zeros((n, 2))
    for i in range(nv): c = (i - (nv - 1) / 2) / max(1, (nv - 1) / 2); o += st(saw(f * 2 ** (c * det / 1200), n, rng.random()), c * .8)
    if sub: o += sine(f / 2, n)[:, None] * sub * nv * .4
    if fenv: u = np.linspace(0, d, 60); c = 200 + cut * (np.clip(u / .03, 0, 1) * np.exp(-u / fenv)); o = np.stack([tv(o[:, q], 20, c, 512) for q in (0, 1)], 1)
    else: o = lp(o, cut, 2)
    return fade(norm(o * env(d, atk, tau)[:, None], .7), .001, .03)
@memo
def ks(k, d=1.2, damp=.996, br=.6, i=0):  # plucked string
    f = mtof(k); P = SR / f - .5; N = int(P); fr = P - N; r = np.random.default_rng(int(k * 7 + i * 131)); n = int(d * SR); x = np.zeros(n); ex = r.uniform(-1, 1, N); ex = lp(ex, 1500 + 9000 * br, 1); ex -= np.roll(ex, int(N * .18)) * .7; x[:N] = ex; a = np.zeros(N + 3); a[0] = 1; g = damp; a[N:N + 3] -= g * np.array([.5 * (1 - fr), .5, .5 * fr]); return norm(fade(signal.lfilter([1.], a, x), .0005, .04), .8)
def cab(x, drv=9.):  # distorted amp and speaker for a whole guitar bus
    y = hp(x, 110, 2); y = y / (np.abs(y).max() + 1e-9); y = peak(y, 750, .7, 5); y = sat(sat(y * 1., drv), 1.6); y = peak(peak(lp(hp(y, 85, 2), 4700, 4), 2700, .9, 4.5), 420, .9, -4); return y
@memo
def ep(k, d=1.4, vel=.6):  # electric piano, fm
    f = mtof(k); t = T(d); n = len(t); m = np.sin(2 * np.pi * f * t) * (1.6 * vel * np.exp(-t / .35) + .25); tine = np.sin(2 * np.pi * f * 7.02 * t) * np.exp(-t / .06) * .35 * vel; y = np.sin(2 * np.pi * f * t + m + tine) * np.exp(-t / (d * .55)); y = sat(y * (.6 + vel * .5), 1.2); tr = .22 * np.sin(2 * np.pi * 4.7 * t); return fade(np.stack([y * (1 + tr), y * (1 - tr)], 1), .002, .06) * .6
@memo
def pluck(k, d=.45, cut=3800, tau=.12): f = mtof(k); n = int(d * SR); s = (saw(f, n, .1) + saw(f * 1.006, n, .5) + .5 * square(f / 2, n)) * .33; u = np.linspace(0, d, 40); return fade(norm(tv(s, 20, 250 + cut * np.exp(-u / (tau * .7)), 512) * env(d, .001, tau), .7), .0005, .03)
@memo
def lead(k, d, cut=4200, vib=.012, slide=0.):  # mono square/saw lead
    t = T(d); f = mtof(k) * 2 ** (-slide / 12 * np.exp(-t / .03)) * (1 + vib * np.clip((t - .12) / .15, 0, 1) * np.sin(2 * np.pi * 5.6 * t)); s = lp(saw(f) * .6 + square(f * 1.003) * .5, cut, 2); return fade(sat(s, 1.8) * np.interp(t, [0, .006, max(.02, d - .04), d], [0, 1, .8, 0]), .001, .02) * .6
@memo
def flute(k, d): t = T(d); f = mtof(k) * (1 + .01 * np.clip(t / .3, 0, 1) * np.sin(2 * np.pi * 5.2 * t) - .03 * np.exp(-t / .02)); s = sine(f) + .35 * sine(f * 2) + .14 * sine(f * 3) + bp(noise(d), 900, 5000) * (.25 * np.exp(-t / .05) + .05); return fade(s * np.interp(t, [0, .03, d * .7, d], [0, 1, .8, 0]), .001, .03) * .5
@memo
def choir(k, d, vow='ah', nv=4):
    V = dict(ah=((700, 110, 1.), (1150, 130, .6), (2600, 220, .22)), oh=((460, 90, 1.), (860, 120, .6), (2500, 220, .14)))[vow]; n = int(d * SR); t = T(d)[:n]; o = np.zeros((n, 2))
    for v in range(nv): f = mtof(k) * 2 ** (rng.uniform(-13, 13) / 1200) * (1 + .006 * np.sin(2 * np.pi * rng.uniform(4.6, 6) * t + rng.uniform(0, 6))); s = saw(f) + noise(d)[:n] * .12; o += st(sum(reson(s, a, b) * g for a, b, g in V), rng.uniform(-.9, .9))
    return norm(o * np.interp(t, [0, .07, max(.1, d - .2), d], [0, 1, .85, 0])[:, None], .7)
@memo
def vox(k, d=.2, a=(430, 1900), b=(800, 1250)):  # chopped voice syllable
    n = int(d * SR); t = T(d)[:n]; f = mtof(k) * (1 + .07 * np.exp(-t / .03) - .05 * t / d); s = saw(f) + .5 * saw(f * 1.007) + noise(d)[:n] * .2; u = np.linspace(0, 1, n) ** .7; s = reson(s, a[0], 80) * (1 - u) + reson(s, b[0], 80) * u + .8 * (reson(s, a[1], 110) * (1 - u) + reson(s, b[1], 110) * u) + .35 * reson(s, 2700, 160); return norm(sat(norm(s) * env(d, .008, d * .4, d * .2), 2.4), .7)
def reese(k, d, rate=.5, lo=300, hi=1800, drv=2.5, det=16):  # moving detuned bass, mono sub
    f = mtof(k); n = int(d * SR); t = np.arange(n) / SR; o = []
    for ch in (0, 1): s = sum(saw(f * 2 ** (c / 1200), n, p) for c, p in ((-det, .1 + .3 * ch), (0, .5), (det, .8 - .4 * ch))) * .35; u = np.linspace(0, d, max(8, int(d * 40))); c = np.exp(np.log(lo) + (np.log(hi) - np.log(lo)) * (.5 - .5 * np.cos(2 * np.pi * u * rate))); o.append(hp(sat(tv(s, 20, c, 512), drv), 130))
    return fade(np.stack(o, 1) * .8 + (sine(f if f < 75 else f / 2, n) * .85)[:, None], .003, .015)
def growl(k, d, div, vow=0, drv=5.):  # talking bass, div wobbles per note
    f = mtof(k); n = int(d * SR); u = np.linspace(0, 1, n); w = .5 - .5 * np.cos(2 * np.pi * u * div); s = saw(f, n) + .7 * square(f * 1.004, n, .3, .3) + .6 * np.sin(2 * np.pi * f * 2 * np.arange(n) / SR + 5 * w * np.sin(2 * np.pi * f * np.arange(n) / SR)); A, B = [((300, 800), (800, 1900)), ((350, 1500), (700, 2600)), ((250, 700), (550, 2300))][vow]
    y = sum((reson(s, a, 100) * (1 - w) + reson(s, b, 130) * w) * g for a, b, g in ((A[0], B[0], 1.), (A[1], B[1], .9), (2700, 3500, .4))); y = sat(norm(y) * (.35 + .65 * w), drv); y = hp(y, 140); m = haas(y, 6, .9); sub = sat(sine(f if f < 75 else f / 2, n) * 1.1, 1.5); return fade(m * .8 + sub[:, None] * .9, .003, .02)
def sweep(d, up=True):
    n = int(d * SR); u = np.linspace(0, 1, n); u = u if up else 1 - u; o = np.stack([tv(noise(d), 250 * 16 ** u[::300], 900 * 16 ** u[::300]) for _ in (0, 1)], 1) * (.04 + .96 * u ** 1.8)[:, None]; return norm(fade(o, .005, .01), .7)
@memo
def scratch(i=0):
    d = .26; n = int(d * SR); p = [(.2, 1, .1), (1, .15, .9), (.3, 1, .4)][i % 3]; c = np.interp(np.linspace(0, 1, n), [0, .5, 1], p); s = tv(noise(d) + saw(180 + 700 * c), 300 + 700 * c[::100], 1200 + 5200 * c[::100], 512); return norm(sat(s * np.abs(np.interp(np.linspace(0, 1, n), [0, .1, .45, .5, .6, .95, 1], [0, 1, 1, .1, 1, 1, 0])), 2), .7)
