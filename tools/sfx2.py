"""Second batch of one-shots: passing, dash, precise block target, rewards, crowd. Merged by sfx.build()"""
from synth import *
def make2(H):
    """H: helpers from sfx.make (boom, whoosh, bell, crowd, squeak, claps, cur, ex)"""
    R = lambda a, b: rng.uniform(a, b); boom, whoosh, bell, crowd, squeak, claps, cur, ex = (H[k] for k in ('boom', 'whoosh', 'bell', 'crowd', 'squeak', 'claps', 'cur', 'ex')); S = {}
    leather = lambda r: mix((boom(190 * r, 82 * r, .16, .03, .01, 2), 0, 0), (modal(.12, [(236 * r, 1, .02, 0), (431 * r, .6, .014, 1), (760 * r, .3, .009, 2)]), 0, -4), (bp(noise(.05), 700, 4200) * env(.05, .0003, .008), 0, -6))
    S['pass'] = [verb(mix((leather(r) * .6, 0, -5), (whoosh(.24, .3, 500, 3200), .01, 0)), .45, .12, 6000, .012, .2) for r in (1, 1.1, .92)]
    S['catch'] = [verb(mix((leather(r), 0, 0), (leather(r * 1.18), .017, -7)), .4, .14, 5000, .015, .22) for r in (1, 1.12, .9)]
    S['rebound'] = [verb(mix((leather(r), 0, 0), (leather(r * .84), .028, -2), (squeak(1)[:int(.12 * SR)], .05, -17), (boom(110, 55, .22, .05), .0, -4)), .6, .18, 4500, .02, .35) for r in (.86, .95)]
    def dodge():  # reverse suck, pop, falling tail: time stretches for a moment
        n = int(.16 * SR); suck = tv(noise(.16), ex(900, 6000, 30), ex(2600, 13000, 30)) * np.linspace(0, 1, n) ** 2.2; t = T(.9); ring = sum(np.sin(2 * np.pi * phase(f * (1 - .16 * np.clip(t / .9, 0, 1)))) * a for f, a in ((1244.5, .6), (1864.7, .45), (2489, .3))) * env(.9, .002, .22)
        return norm(verb(mix((suck, 0, -3), (boom(210, 46, .5, .12, .03, 2.5), .16, 0), (haas(ring, 13), .16, -9), (whoosh(.4, .15, 400, 5200), .16, -5)), 1.3, .3, 9000, .01, .6), .9)
    S['dodge'] = [dodge()]
    S['targetOn'] = [verb(mix((bell(1046.5, .2), 0, -5), (bell(1396.9, .22), .055, -3), (tv(noise(.12), ex(1500, 5000, 20), ex(4000, 12000, 20)) * np.hanning(int(.12 * SR)), 0, -13)), .4, .14, 9000, .006, .18)]
    S['targetHit'] = [verb(mix((boom(300 * r, 90, .22, .045, .012, 3), 0, 0), (bell(880 * r, .3, 1.2), 0, -5), (sat(bp(noise(.05), 900, 6000) * env(.05, .0003, .007), 4), 0, -4)), .6, .18, 8000, .01, .3) for r in (1, 1.06)]
    def tp():
        d = 1.2; ch = modal(d, [(f, a, tau, 0) for f, a, tau in ((1396.9, .7, .3), (2093, .8, .36), (2793.8, .6, .3), (2805, .5, .28), (4186, .4, .2), (5587, .25, .14), (8372, .12, .09))])
        return limiter(verb(mix((boom(330, 52, .5, .12, .02, 3.4), 0, 1), (sat(hp(noise(.1), 900) * env(.1, .0002, .014), 6), 0, -2), (haas(ch, 7), .004, -4), (whoosh(.45, .1, 900, 6000), .02, -9)), 1.6, .32, 10000, .01, .7), .95)
    S['targetPerfect'] = [tp()]
    S['targetMiss'] = [verb(mix((whoosh(.3, .3, 260, 1300), 0, -3), (sat(square(cur([(0, 233), (.25, 220), (1, 130)], int(.26 * SR))) * env(.26, .003, .07), 1.4), .02, -7)), .35, .12, 3500, .01, .15)]
    def coin(r): return verb(mix((modal(.5, [(1975.5 * r, .7, .045, 0), (5320 * r, .3, .03, 1), (7900 * r, .15, .02, 2)]), 0, -2), (modal(.7, [(2637 * r, 1, .16, 0), (5290 * r, .35, .1, 1), (7120 * r, .25, .07, 2), (10400 * r, .12, .04, 0)]), .062, 0)), .5, .14, 11000, .006, .25)
    S['coin'] = [coin(r) for r in (1, 1.06, .945)]
    pl = lambda f, d=.5, tau=.13: lp(sum(saw(f * 2 ** (c / 1200), int(d * SR), R(0, 1)) for c in (-9, 0, 8)) * .33, 5200, 1) * env(d, .002, tau)
    def lvl():
        o = []; 
        for i, f in enumerate((349.2, 466.2, 523.3, 698.5, 932.3)): o += [(haas(pl(f), 8), i * .085, -5), (bell(f * 2, .3), i * .085, -9)]
        for f in (349.2, 523.3, 698.5, 880, 1046.5): o.append((haas(pl(f, 1.2, .38), 11), .46, -7))
        return norm(verb(mix(*o, (boom(160, 46, .6, .15, .03, 2.5), .46, 0), (hp(noise(.7), 4500) * env(.7, .001, .16), .46, -13)), 1.6, .3, 9000, .015, .8), .9)
    S['levelup'] = [lvl()]
    S['buy'] = [norm(verb(mix((boom(260, 120, .1, .02), 0, -4), (bp(noise(.09), 1500, 7000) * env(.09, .001, .015), 0, -7), (bp(noise(.09), 1200, 6000) * env(.09, .001, .018), .09, -5), (coin(1), .16, 0), (coin(1.122), .25, -3), (modal(1., [(3136, .5, .3, 0), (4699, .3, .2, 1)]), .16, -8)), .9, .2, 10000, .01, .5), .85)]
    def reveal():
        d = 1.15; n = int(d * SR); u = np.linspace(0, 1, n); up = tv(noise(d), 200 * 20 ** u[::300], 800 * 18 ** u[::300]) * u ** 2; tone = sum(saw(87.3 * k * 2 ** (u * 1.0)) for k in (1, 1.5, 2.01)) * .25 * u ** 1.6; tone = lp(sat(tone, 2), 4200, 1); o = [(up, 0, -5), (haas(tone, 9), 0, -7), (boom(120, 30, 1.5, .5, .08, 3), d, 1), (sat(hp(noise(.3), 700) * env(.3, .0003, .025), 6), d, -3), (norm(claps(.5, 40)), d, -30)]
        for f in (174.6, 261.6, 349.2, 440, 523.3, 698.5): o.append((haas(pl(f, 1.9, .6), 12), d, -6))
        o.append((modal(1.8, [(2793.8, .5, .6, 0), (4186, .4, .45, 1), (5587.7, .25, .3, 2)]), d, -9)); return limiter(verb(mix(*o), 2.4, .36, 7000, .02, 1.0), .95)
    S['reveal'] = [reveal()]
    S['star'] = [verb(mix((bell(f, .3), 0, -4), (modal(.9, [(f * 2, .6, .22, 0), (f * 3.01, .3, .14, 1), (f * 5.02, .15, .08, 2)]), 0, -2), (boom(200, 80, .14, .03), 0, -5), (hp(noise(.2), 5000) * env(.2, .001, .04), 0, -13)), 1., .25, 11000, .01, .5) for f in (1046.5, 1318.5, 1568)]
    S['tick2'] = [verb(mix((modal(.05, [(1760, 1, .007, 0), (3520, .5, .005, 1)]), 0, -2), (hp(noise(.008), 4000) * env(.008, .0002, .002), 0, -8)), .2, .07, 9000, .004, .05)]
    def wh(d):
        n = int(d * SR); t = T(d)[:n]; f = 2320 * (1 + .013 * np.sin(2 * np.pi * 34 * t)) * cur([(0, .9), (.1, 1.02), (.8, 1), (1, .87)], n); return (sine(f) + .5 * sine(f * 1.071) + .16 * sine(f * 2)) * (.7 + .3 * np.sin(2 * np.pi * 34 * t)) * np.interp(np.linspace(0, 1, n), [0, .08, .85, 1], [0, 1, .95, 0]) * .55
    S['whistle2'] = [verb(mix((wh(.17), 0, 0), (wh(.62), .24, 0)), 1., .22, 7000, .02, .4)]
    ah = [(760, 850, 1.), (1250, 1350, .7), (2700, 2700, .3)]; oo = [(420, 640, 1.), (820, 1080, .6), (2400, 2500, .15)]
    def big(d):
        v = crowd(d, 60, (165, 290), [(0, .78), (.12, 1.22), (.45, 1.28), (1, .92)], ah, .18, .12); bed = np.stack([tv(noise(d), 420, 3600) for _ in (0, 1)], 1) * np.interp(T(d), [0, .16, d * .6, d], [0, 1, .75, 0])[:, None]; ws = [(st(sine(cur(c, int(.42 * SR))) * np.hanning(int(.42 * SR)) ** .5, p), a, -14) for c, p, a in (([(0, 1700), (.4, 3000), (1, 2000)], -.7, .3), ([(0, 2000), (.5, 3400), (1, 2500)], .6, .8), ([(0, 1500), (.6, 2700), (1, 2300)], .1, 1.5))]
        return norm(verb(mix((norm(v), 0, 0), (norm(bed), 0, -9), (claps(d, 260), 0, -7), *ws), 1.4, .28, 5500, .025, .5), .85)
    S['crowdBig'] = [big(3.0), big(2.6)]
    def ooh(): d = 1.5; v = crowd(d, 44, (150, 260), [(0, .86), (.25, 1.12), (.5, 1.16), (1, .84)], oo, .1, .2); return norm(verb(mix((norm(v), 0, 0), (norm(np.stack([tv(noise(d), 280, 1900) for _ in (0, 1)], 1) * np.hanning(int(d * SR))[:, None]), 0, -14)), 1.1, .26, 4000, .025, .4), .8)
    S['crowdOoh'] = [ooh(), ooh()]
    def alley(): d = .7; n = int(d * SR); s = sine(ex(240, 980, n, .8)) * np.hanning(n) * .5; return norm(verb(mix((whoosh(d, .7, 300, 4200), 0, 0), (haas(s, 9), 0, -8), (bell(1396.9, .3), .5, -7), (bell(2093, .4, 1.5), .57, -6)), 1., .28, 9000, .01, .45), .88)
    S['alley'] = [alley()]
    return S
LEVEL2 = {'pass': -20, 'catch': -19, 'rebound': -16, 'dodge': -13.5, 'targetOn': -18, 'targetHit': -14, 'targetPerfect': -10.5, 'targetMiss': -19, 'coin': -20, 'levelup': -14, 'buy': -16, 'reveal': -10.5, 'star': -16, 'tick2': -26, 'whistle2': -18, 'crowdBig': -14, 'crowdOoh': -16, 'alley': -16}
