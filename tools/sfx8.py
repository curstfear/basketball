"""Eighth batch: match cards, the courts' own tricks and the league. A voice on top, a recorded hit and a punch below"""
from synth import *
from sfx5 import smp
def make8(S, H):
    ex = H['ex']; n_ = lambda d: int(d * SR); N = {}
    def kick(f1, f0=230, d=.5, tau=.15, k=2.4, drop=.045): f = f1 + (f0 - f1) * np.exp(-T(d) / drop); return sat(sine(f) * env(d, .0006, tau, .02), k)
    def subd(f0, f1, d, tau): return sat(sine(ex(f0, f1, n_(d), .5)) * env(d, .004, tau), 1.8)
    def glue(x, k=1.5): x = norm(st(x), 1.); a = uniform_filter1d(np.abs(x).max(1), n_(.012)); g = np.minimum(8., .32 / np.maximum(a, 1e-3) ** .72); sq = x * uniform_filter1d(g, n_(.006))[:, None]; sq = norm(sq, 1.) * .5 + x * .5; return norm(np.stack([sat(sq[:, c], k) for c in (0, 1)], 1), .95)
    pw = lambda *p, k=1.5, wet=0, dur=.9: glue(verb(mix(*p), dur, wet, 4200, .012, min(dur, .8)) if wet else mix(*p), k)
    gust = lambda r, d, a=300, b=1800: tv(noise(d), ex(a * .4, a * r, 20), ex(b * .3, b * r, 20)) * np.hanning(n_(d)) ** .8
    bell = lambda f, d=.9, k=1.: modal(d, [(f, 1, .3 * k, 0), (f * 2.01, .5, .2 * k, 1), (f * 2.76, .4, .14 * k, 2), (f * 5.4, .2, .06 * k, 3)])
    flick = lambda r: norm(bp(noise(.05), 1400 * r, 6500 * r) * env(.05, .0008, .012)) # a stiff card snaps on the table
    choir = lambda d, fs: norm(sum(lp(saw(f * (1 + .004 * np.sin(2 * np.pi * 5.2 * T(d) + i))), 1900) for i, f in enumerate(fs)) * np.minimum(1, T(d) / .05) * np.exp(-T(d) * 1.6))
    N['cardsIn'] = [pw((gust(1.5 * r, .3, 600, 3600), 0, -6), *[(flick(r * (1 + i * .12)), .07 + i * .085, -3) for i in range(3)], *[(kick(95 + i * 12, 300, .16, .04), .07 + i * .085, -4) for i in range(3)], (subd(150 * r, 48, .5, .2), .24, -2), wet=.12) for r in (1., 1.08)]
    N['cardTake'] = [pw((flick(.8 * r), 0, -2), (smp('knock', 1.1 * r), 0, -3), (kick(62 * r, 340, .5, .16), 0, 0), (gust(2 * r, .35, 700, 5200), .02, -8), *[(bell(f * r, .8), .05 + i * .05, -11) for i, f in enumerate((784, 1175, 1568))], wet=.2) for r in (1., 1.06, .94)]
    N['cardPay'] = [pw((kick(88 * r, 320, .25, .08), 0, -1), *[(bell(f * r, .7), i * .055, -7) for i, f in enumerate((988, 1319, 1976))], (flick(1.4), 0, -8), wet=.15) for r in (1., 1.12)]
    N['padGo'] = [pw((norm(sat(saw(ex(170 * r, 980 * r, n_(.32), 1.4)) * env(.32, .004, .14), 2.4)), 0, -7), (gust(2.4 * r, .4, 500, 4800), 0, -3), (kick(70, 330, .35, .11), 0, 0), wet=.12) for r in (1., 1.09)]
    def boing(d, f): t = T(d); return norm(sat(sine(f * (1 + .5 * np.exp(-t * 6) * np.sin(2 * np.pi * 15 * t)) * (1 + 1.1 * t)) * np.exp(-t * 6), 2.))
    N['padJump'] = [pw((boing(.5, 210 * r), 0, -3), (kick(66, 340, .4, .13), 0, 0), (gust(2.2 * r, .4, 500, 3600), .04, -5), wet=.1) for r in (1., 1.1)]
    N['waveIn'] = [pw((lp(noise(1.6), 480) * np.linspace(0, 1, n_(1.6)) ** 1.6, 0, -1), (subd(90, 34, 1.4, .6), .5, -1), (smp('far', .9, d=1.6), .45, -3), (norm(hp(noise(1.4), 1500) * np.hanning(n_(1.4))), .5, -7), wet=.25, dur=1.6)]
    def howl(d, f): t = T(d); return norm(bp(noise(d), f * .8, f * 1.25) * (.6 + .4 * np.sin(2 * np.pi * .9 * t)) * np.hanning(n_(d)))
    N['windIn'] = [pw((howl(2.2, 520), 0, -3), (howl(2.2, 880), .15, -8), (gust(1., 2., 260, 1500), 0, -2), wet=.3, dur=1.6)]
    N['burstUp'] = [pw((smp('blast', .9 * r), 0, -1), (kick(42 * r, 320, .8, .26), 0, 0), (norm(tv(noise(1.), ex(300, 90, 20), ex(5200, 700, 20)) * np.exp(-T(1.) * 3.4)), .02, -4), (subd(140, 32, .9, .35), .02, -3), wet=.12) for r in (1., 1.1, .92)]
    N['promo'] = [pw((gust(1.6, .5, 400, 4200), 0, -8), (smp('mslam', .85), .4, 0), (kick(40, 340, 1.1, .34), .4, 0), (smp('gong2', .8), .4, -4), (choir(2.2, [196, 293.7, 392, 493.9, 587.3]), .42, -5), *[(bell(f, 1.4), .46 + i * .09, -11) for i, f in enumerate((784, 988, 1175, 1568, 2349))], wet=.35, dur=2.2)]
    return N
LEVEL8 = dict(cardsIn=-15, cardTake=-11.5, cardPay=-14, padGo=-13.5, padJump=-13.5, waveIn=-13.5, windIn=-17, burstUp=-10.5, promo=-8.5)
