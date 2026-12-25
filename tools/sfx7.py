"""Seventh batch: the fourth wave of fighters and the hot spot. A voice of its own on top, a recorded hit and a punch below"""
from synth import *
from sfx5 import smp
def make7(S, H):
    ex = H['ex']; n_ = lambda d: int(d * SR); N = {}
    def kick(f1, f0=230, d=.5, tau=.15, k=2.4, drop=.045): f = f1 + (f0 - f1) * np.exp(-T(d) / drop); return sat(sine(f) * env(d, .0006, tau, .02), k)
    def subd(f0, f1, d, tau): return sat(sine(ex(f0, f1, n_(d), .5)) * env(d, .004, tau), 1.8)
    def glue(x, k=1.5): x = norm(st(x), 1.); a = uniform_filter1d(np.abs(x).max(1), n_(.012)); g = np.minimum(8., .32 / np.maximum(a, 1e-3) ** .72); sq = x * uniform_filter1d(g, n_(.006))[:, None]; sq *= endf(len(x), .3)[:, None]; w = .55 * min(1, .6 / (np.abs(sq).max() + 1e-9)); y = x + sq * w; return norm(np.stack([sat(y[:, c] / np.abs(y).max() * k, 1.2) for c in (0, 1)], 1), .95)
    pw = lambda *p, k=1.5, wet=0, dur=.9: glue(verb(mix(*p), dur, wet, 4200, .012, min(dur, .8)) if wet else mix(*p), k)
    gust = lambda r, d, a=300, b=1800: tv(noise(d), ex(a * .4, a * r, 20), ex(b * .3, b * r, 20)) * np.hanning(n_(d)) ** .8
    bell = lambda f, d=.9, k=1.: modal(d, [(f, 1, .3 * k, 0), (f * 2.01, .5, .2 * k, 1), (f * 2.76, .4, .14 * k, 2), (f * 5.4, .2, .06 * k, 3)])
    # rubber ball: thrown, thud into a chest, two bounces back
    N['sBounce'] = [pw((gust(1.3 * r, .2), 0, -6), (smp('thud', 1.3 * r), .17, -2), (kick(74 * r, 340, .35, .1), .17, 0), (kick(110 * r, 260, .2, .05), .36, -6), (kick(150 * r, 330, .16, .04), .47, -10)) for r in (1., 1.15)]
    # a spring that lets go
    def boing(d, f): t = T(d); return norm(sat(sine(f * (1 + .55 * np.exp(-t * 5) * np.sin(2 * np.pi * 17 * t)) * (1 + .7 * t)) * np.exp(-t * 6), 1.8))
    N['sSpring'] = [pw((boing(.55, 190 * r), 0, -3), (kick(68, 320, .4, .12), 0, -1), (gust(1.8 * r, .4, 500, 3600), .05, -7), (bell(1318 * r, .5, .6), .12, -17)) for r in (1., 1.12)]
    # a wave: far roar, the crash, foam running back
    def foam(d): t = T(d); return norm(hp(noise(d), 1800) * np.exp(-t * 3.2) * (.7 + .3 * lp(noise(d), 18) / .2).clip(0, 1.5))
    N['sWave'] = [pw((lp(noise(.5), 520 * r) * np.linspace(0, 1, n_(.5)) ** 2, 0, -3), (subd(110 * r, 36, 1.1, .4), .3, 0), (smp('far', 1.2 * r, d=1.2), .3, -3), (foam(1.), .32, -6), wet=.25, dur=1.4) for r in (.9, 1.05)]
    # a string of blows
    N['sFist'] = [pw(*[(smp(a, r * (1 + i * .05)), i * .065, -6 + i * 1.5) for i, a in enumerate(('thud', 'knock', 'thud', 'knock'))], *[(kick(80 + i * 6, 340, .18, .05), i * .065, -4) for i in range(4)], (gust(2 * r, .16, 600, 4000), .2, -7), (kick(50, 340, .5, .17), .29, 0), (smp('bang9', r), .29, -3)) for r in (1., 1.12)]
    # a choir that opens like a door, bells on top
    def choir(d, fs): t = T(d); return norm(sum(lp(saw(f * (1 + .004 * np.sin(2 * np.pi * 5.2 * t + i))), 1700) * .5 + bp(saw(f * 1.003, len(t)), 700, 1250) for i, f in enumerate(fs)) * np.minimum(1, t / .07) * np.exp(-t * 1.7))
    N['sHoly'] = [pw((choir(1.4, [f * r for f in (261.6, 329.6, 392, 523.3)]), 0, -5), (bell(1568 * r, 1.2), .02, -10), (bell(2093 * r, 1.), .14, -13), (gust(2 * r, .5, 700, 5200), 0, -9), (kick(58, 260, .5, .16), 0, -1), wet=.35, dur=1.8) for r in (1., 1.122)]
    # servos and a lock-on
    def servo(d, a, b): t = T(d); f = ex(a, b, n_(d), 1); return norm(sat(square(f, len(t)) * .4 + sine(f * 3.01) * .5, 1.6) * fade(np.ones(len(t)), .01, .03) * (.75 + .25 * np.sin(2 * np.pi * 43 * t)))
    N['sRobot'] = [pw((lp(servo(.24, 140 * r, 420 * r), 3000), 0, -9), (smp('mslam', 1.2 * r), .23, -2), (kick(56, 300, .5, .15), .23, 0), *[(sine(np.full(n_(.05), 1760. * r)) * env(.05, .002, .03), .3 + i * .075, -13) for i in range(3)], (sine(np.full(n_(.2), 2349. * r)) * env(.2, .002, .09), .53, -11)) for r in (1., .9)]
    # space: a breath turned backwards, glass dust, a very low floor
    def dust(d, r): o = np.zeros(n_(d)); g = np.random.default_rng(int(r * 90)); [np.add.at(o, np.arange(a, min(len(o), a + 2600)), (np.sin(2 * np.pi * f * np.arange(2600) / SR) * np.exp(-np.arange(2600) / 620))[:min(len(o), a + 2600) - a] * v) for a, f, v in zip(g.integers(0, len(o) - 200, 24), g.choice([1568, 1760, 2093, 2349, 2793, 3136], 24) * r, g.uniform(.3, 1, 24))]; return norm(o)
    N['sStar'] = [pw((hp(noise(.5), 900) * np.linspace(0, 1, n_(.5)) ** 3, 0, -8), (subd(210 * r, 34, 1.4, .5), .46, 0), (dust(1.3, r), .4, -8), (smp('gong2', .9 * r), .46, -7), wet=.4, dur=2.) for r in (1., 1.12)]
    # a curse: a growl from below and a cracked bell
    def growl(d, f): t = T(d); return norm(sat(lp(saw(f * (1 + .12 * np.sin(2 * np.pi * 23 * t) + .06 * np.sin(2 * np.pi * 7 * t))), 900) * np.minimum(1, t / .05) * np.exp(-t * 2.2), 3.))
    N['sCurse'] = [pw((growl(1.1, 58 * r), 0, -3), (growl(1., 87.5 * r), .03, -7), (smp('gong2', .5 * r), .06, -4), (kick(40, 260, .9, .3), .06, 0), (bell(311 * r, 1., 1.2), .06, -13), wet=.25, dur=1.6, k=1.8) for r in (1., .89)]
    # --- the hot spot: it lights up, somebody shoots from it, it pays
    fire = lambda d, r=1.: norm(tv(noise(d), ex(120, 260 * r, 20), ex(900, 4200 * r, 20)) * (.6 + .4 * np.abs(lp(noise(d), 24) / .12)).clip(0, 1.4) * np.minimum(1, T(d) / .02) * np.exp(-T(d) * 3.6))
    N['spotOn'] = [pw((fire(1.), .02, -3), (kick(54 * r, 300, .6, .18), 0, 0), (smp('far', 1.3, d=.9), 0, -6), (bell(587 * r, .9), .03, -11), (bell(880 * r, .8), .13, -12), wet=.15) for r in (1., 1.06)]
    N['spotIn'] = [pw((fire(.4, 1.4), 0, -2), (kick(90 * r, 260, .22, .06), 0, -2)) for r in (1., 1.12)]
    N['spotHit'] = [pw((smp(a, .85), 0, -1), (fire(1.1, 1.2), .02, -4), (kick(44, 340, .9, .28), 0, 0), (smp('blast', .8), .02, -5), *[(bell(f, .9), .05 + i * .07, -13) for i, f in enumerate((587, 740, 880, 1175))], wet=.2, dur=1.2, k=1.9) for a in ('slam2', 'can1')]
    return N
LEVEL7 = dict(sBounce=-13, sSpring=-13.5, sWave=-12.5, sFist=-12.5, sHoly=-14, sRobot=-13, sStar=-13, sCurse=-12.5, spotOn=-12.5, spotIn=-17, spotHit=-9.5)
