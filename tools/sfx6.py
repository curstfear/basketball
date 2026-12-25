"""Sixth batch: the third wave of fighters and the duel in the air. Same idea as sfx5: a voice of its own on top, a recorded hit and a punch below"""
from synth import *
from sfx5 import smp
def make6(S, H):
    ex = H['ex']; n_ = lambda d: int(d * SR); N = {}
    def kick(f1, f0=230, d=.5, tau=.15, k=2.4, drop=.045): f = f1 + (f0 - f1) * np.exp(-T(d) / drop); return sat(sine(f) * env(d, .0006, tau, .02), k)
    def subd(f0, f1, d, tau): return sat(sine(ex(f0, f1, n_(d), .5)) * env(d, .004, tau), 1.8)
    def glue(x, k=1.5): x = norm(st(x), 1.); a = uniform_filter1d(np.abs(x).max(1), n_(.012)); g = np.minimum(8., .32 / np.maximum(a, 1e-3) ** .72); sq = x * uniform_filter1d(g, n_(.006))[:, None]; sq *= endf(len(x), .3)[:, None]; w = .55 * min(1, .6 / (np.abs(sq).max() + 1e-9)); y = x + sq * w; return norm(np.stack([sat(y[:, c] / np.abs(y).max() * k, 1.2) for c in (0, 1)], 1), .95)
    pw = lambda *p, k=1.5, wet=0, dur=.9: glue(verb(mix(*p), dur, wet, 4200, .012, min(dur, .8)) if wet else mix(*p), k)
    gust = lambda r, d: tv(noise(d), ex(60, 190 * r, 20), ex(420, 1500 * r, 20)) * np.hanning(n_(d)) ** .8
    # a DJ: scratch, then the drop
    def scratch(d, r): t = T(d); f = 520 * r * (1 + .85 * np.sin(2 * np.pi * (3.2 * t + 2.2 * t * t))); return norm(bp(saw(np.maximum(f, 60)) * .6 + tv(noise(d), 500, 3600) * 1.2, 260, 4200) * np.abs(np.sin(2 * np.pi * (3.2 * t + 2.2 * t * t))) ** .4 * fade(np.ones(len(t)), .004, .04))
    def bass(f, d, w): t = T(d); return sat(lp(saw(f, len(t)) + square(f * .5, len(t)), 420 + 0 * f) * (.35 + .65 * np.abs(np.sin(np.pi * w * t))) * env(d, .004, d * .55), 2.6)
    N['sBeat'] = [pw((scratch(.24, r), 0, -7), (kick(48 * q, 260, .6, .2), .22, 0), (bass(55 * q, .55, 7), .24, -4), (smp('shot2', 1.1), .22, -6)) for r, q in ((1., 1.), (1.25, 1.12))]
    # silk under tension: plucked strings, then they snap tight
    def pluck(f, d=.7): t = T(d); return sum(a * np.sin(2 * np.pi * f * m * t * (1 + .0006 * m * m)) * np.exp(-t * (4 + 3.2 * m)) for m, a in enumerate((1, .7, .55, .4, .3, .22), 1)) * np.clip(t / .001, 0, 1)
    N['sString'] = [pw(*[(pluck(f * r), i * .05, -5) for i, f in enumerate((294, 440, 349, 587))], (gust(1.5, .3), .16, -5), (smp('blade', .7), .2, -9), (kick(70, 300, .4, .12), .2, -2), wet=.2) for r in (1., 1.12)]
    # a deck of cards: riffle and a slap on the table
    def riffle(d, r): o = np.zeros(n_(d)); g = np.random.default_rng(int(r * 100)); [np.add.at(o, np.arange(int(t * SR), int(t * SR) + 420).clip(0, len(o) - 1), g.standard_normal(420) * np.exp(-np.arange(420) / 70)) for t in np.cumsum(np.linspace(.022, .006, 26))]; return norm(bp(o, 900 * r, 7000))
    N['sCard'] = [pw((riffle(.42, r), 0, -6), (smp('thud', 1.2), .37, -2), (smp('knock', 1.1), .37, -8), (kick(66, 300, .4, .12), .37, -1), wet=.12) for r in (1., 1.2)]
    # a magnet: hum that climbs until the iron slams on it
    def hum(d, f): t = T(d); u = t / d; q = f * (1 + .8 * u * u); return norm(sat((saw(q) + saw(q * 1.507) * .6) * (.6 + .4 * np.sin(2 * np.pi * 27 * t)) * u ** .8, 1.5))
    N['sMagnet'] = [pw((lp(hum(.42, f), 1900), 0, -8), (smp('mslam', r), .4, -2), (smp('sheet6', r), .4, -7), (kick(52, 260, .6, .19), .4, 0)) for f, r in ((98, .8), (110, .92))]
    # a door in the air: suction, then a hollow bang on the other side
    N['sGate'] = [pw((tv(noise(.45), ex(200, 1400 * r, 20), ex(700, 4200 * r, 20)) * np.linspace(0, 1, n_(.45)) ** 2, 0, -3), (subd(300 * r, 50, .8, .26), .4, 0), (smp('door1', r), .4, -4), (sine(ex(1800, 500, n_(.4), .6)) * env(.4, .003, .12), .4, -13), wet=.3, dur=1.2) for r in (.9, 1.08)]
    # bats and a gulp of blood
    def flaps(d, k): t = T(d); return norm(tv(noise(d), 250, 2600) * np.maximum(0, np.sin(2 * np.pi * (15 + k) * t)) ** 3 * np.hanning(len(t)))
    N['sBat'] = [pw((flaps(.6, k), 0, -4), (sat(sine(ex(3100, 2300, n_(.12), .5)) * np.hanning(n_(.12))), .06, -19), (subd(120, 38, .9, .32), .2, 0), (smp('gong2', .48), .2, -6), (smp('far', 1., d=1.1), .2, -8), wet=.2) for k in (0, 4)]
    # --- the duel: two hands meet on the ball, a win of an exchange, a loss, the end
    N['duelIn'] = [pw((smp(a, .8), 0, -1), (kick(45, 300, .9, .3), 0, 0), (smp('blade', .6), .02, -9), (subd(90, 33, 1.3, .5), .05, -3), wet=.25, dur=1.3, k=1.8) for a in ('bang9', 'slam4')]
    N['duelGo'] = [pw((sine(np.full(n_(.16), f)) * env(.16, .001, .05) + .4 * sine(np.full(n_(.16), f * 2)) * env(.16, .001, .03), 0, -8), (kick(90, 300, .2, .05), 0, -4)) for f in (660, 740)]
    N['duelOk'] = [pw((smp(a, r), 0, -2), (kick(60 * r, 380, .4, .12), 0, 0), (modal(.5, [(880 * r, 1, .16, 0), (1760 * r, .5, .09, 1), (2640 * r, .3, .06, 2)]), 0, -14)) for a, r in (('mhit4', 1.), ('fw6', 1.1), ('mhit5', 1.05))]
    N['duelBad'] = [pw((smp('door4', r), 0, -3), (subd(130 * r, 40, .5, .16), 0, 0), (smp('knock', .7 * r), 0, -5)) for r in (.8, .95)]
    N['duelWin'] = [pw((smp(a, .75), 0, -1), (smp('glassA', .85), .01, -7), (kick(42, 340, 1., .32), 0, 0), (smp('blast', .7), .03, -4), wet=.3, dur=1.4, k=2.) for a in ('slam2', 'can1')]
    return N
LEVEL6 = dict(sBeat=-12.5, sString=-14, sCard=-14.5, sMagnet=-12.8, sGate=-13, sBat=-13.5, duelIn=-9, duelGo=-19, duelOk=-13, duelBad=-14, duelWin=-8)
