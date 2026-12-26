"""Ninth batch: the Absolute. A choir with nothing human in it, time running backwards, a picture that breaks, worlds that bounce"""
from synth import *
from sfx5 import smp
def make9(S, H):
    ex = H['ex']; n_ = lambda d: int(d * SR); N = {}
    def kick(f1, f0=230, d=.5, tau=.15, k=2.4, drop=.045): f = f1 + (f0 - f1) * np.exp(-T(d) / drop); return sat(sine(f) * env(d, .0006, tau, .02), k)
    def subd(f0, f1, d, tau): return sat(sine(ex(f0, f1, n_(d), .5)) * env(d, .004, tau), 1.8)
    def glue(x, k=1.5): x = norm(st(x), 1.); a = uniform_filter1d(np.abs(x).max(1), n_(.012)); g = np.minimum(8., .32 / np.maximum(a, 1e-3) ** .72); sq = x * uniform_filter1d(g, n_(.006))[:, None]; sq = norm(sq, 1.) * .5 + x * .5; return norm(np.stack([sat(sq[:, c], k) for c in (0, 1)], 1), .95)
    pw = lambda *p, k=1.5, wet=0, dur=.9: glue(verb(mix(*p), dur, wet, 4200, .012, min(dur, .8)) if wet else mix(*p), k)
    bell = lambda f, d=.9, k=1.: modal(d, [(f, 1, .3 * k, 0), (f * 2.01, .5, .2 * k, 1), (f * 2.76, .4, .14 * k, 2), (f * 5.4, .2, .06 * k, 3)])
    choir = lambda d, fs, cut=1700, dec=1.1: norm(sum(lp(saw(f * (1 + .005 * np.sin(2 * np.pi * (4.6 + .3 * i) * T(d) + i))), cut) for i, f in enumerate(fs)) * np.minimum(1, T(d) / .07) * np.exp(-T(d) * dec))
    def crash(d, r): # many small plates
        t = [(modal(.35, [(f, 1, .05, 0), (f * 1.52, .6, .035, 1), (f * 2.3, .5, .02, 2)]), float(at) * d, float(g)) for f, at, g in zip(rng.uniform(1900, 7600, 34) * r, np.sort(rng.beta(1, 2.6, 34)), rng.uniform(-20, -7, 34))]; return norm(mix((norm(hp(noise(d), 2200) * np.exp(-T(d) * 9)), 0, -8), *t))
    N['sAbs'] = [pw((choir(2.4, [55 * r, 110 * r, 164.8 * r, 220 * r, 261.6 * r, 329.6 * r]), 0, 0), (kick(36, 300, 1.2, .38), 0, 0), (smp('gong2', .7 * r), 0, -5), *[(bell(f * r, 1.5), .05 + i * .10, -13) for i, f in enumerate((880, 1318.5, 1760, 2637))], wet=.38, dur=2.2) for r in (1., 1.122)]
    def back(r):
        x = mix((bell(660 * r, 1.0), 0, -5), (bell(990 * r, 1.0), .06, -8), (kick(60, 420, .6, .2), 0, -1), (norm(tv(noise(1.), ex(400, 160, 20), ex(7000, 700, 20)) * np.exp(-T(1.) * 3.6)), 0, -3)); x = st(x)[::-1]; w = np.arange(len(x)) / SR
        return pw((x, 0, 0), (kick(48, 260, .5, .2), len(x) / SR - .03, 0), (bell(1320 * r, .8), len(x) / SR - .03, -9), wet=.2)
    N['sUndo'] = [back(r) for r in (1., 1.09)]
    N['sBreak'] = [pw((crash(1., r), 0, 0), (kick(58 * r, 420, .45, .13), 0, 0), (smp('blast', 1.2 * r), 0, -7), wet=.16) for r in (1., 1.13, .9)]
    N['sWorld'] = [pw((kick(40 * r, 260, .9, .30, 2.8), 0, 0), (bell(220 * r, 1.2, 1.5), 0, -6), (bell(330 * r, 1.2, 1.4), .01, -9), (norm(lp(noise(.5), 700) * np.exp(-T(.5) * 9)), 0, -5), wet=.28, dur=1.4) for r in (1., 1.06)]
    N['sHole'] = [pw((subd(170, 27, 1.9, 1.1), 0, 0), (norm(tv(noise(1.9), ex(900, 60, 20), ex(5200, 240, 20)) * np.hanning(n_(1.9)) ** .7), 0, -4), (choir(1.9, [51.9, 77.8, 103.8, 146.8], 700, .7), .1, -4), wet=.3, dur=1.8)]
    return N
LEVEL9 = dict(sAbs=-9, sUndo=-12, sBreak=-10.5, sWorld=-9.5, sHole=-10.5)
