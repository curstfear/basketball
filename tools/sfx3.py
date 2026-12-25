"""Third batch: a voice of its own for every move, softer and more varied hits, a short signature per fighter. Merged last by sfx.build(), overrides dash, slam, impact, drop, whooshBig"""
from synth import *
def make3(H):
    R = lambda a, b: rng.uniform(a, b); boom, whoosh, bell, squeak, cur, ex = (H[k] for k in ('boom', 'whoosh', 'bell', 'squeak', 'cur', 'ex')); S = {}
    def pock(r, k=1.): return mix((boom(205 * r, 96 * r, .13, .022, .01, 1.6), 0, -2), (modal(.1, [(262 * r, 1, .016, 0), (478 * r, .6, .012, 1), (840 * r, .35, .008, 2)]), 0, -4), (bp(noise(.03), 1100, 5200) * env(.03, .0003, .005 * k), 0, -7))
    def cloth(d, lo=700, hi=3600): n = int(d * SR); return bp(noise(d), lo, hi, 1) * np.hanning(n) ** .8 * (.7 + .3 * np.interp(np.arange(n), np.linspace(0, n, 14), rng.uniform(-1, 1, 14)))
    def sole(d, f0, f1): # rubber dragging over concrete
        n = int(d * SR); f = np.linspace(f0, f1, n) * (1 + .02 * np.interp(np.arange(n), np.linspace(0, n, 40), rng.standard_normal(40))); g = .5 + .5 * np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(150, 80, n)) / SR)); return bp(sat((saw(f) * .5 + noise(d) * .5) * lp(g, 1200, 1), 1.6), 900, 6500, 1) * np.interp(np.linspace(0, 1, n), [0, .06, .6, 1], [0, 1, .6, 0])
    grit = lambda d, a=.03: bp(noise(d), 500, 3000, 1) * env(d, .002, a)
    room = lambda x, w=.12, d=.4: verb(x, d, w, 6000, .01, .18)
    # --- dribble moves
    S['mvCross'] = [room(mix((st(pock(r), -.4), 0, 0), (st(cloth(.16), .1), .02, -9), (st(pock(r * 1.14), .5), .13, -2), (squeak(i), .05, -13))) for i, r in enumerate((1, 1.08, .93, 1.16))]
    S['mvLegs'] = [room(mix((pock(r), 0, -1), (pock(r * .9, .6), .085, -3), (cloth(.12, 400, 2200), .0, -10))) for r in (.95, 1.05, .88)]
    def pan(x, a, b): n = len(x); p = np.linspace(a, b, n); return np.stack([x * np.sqrt(.5 - p / 2), x * np.sqrt(.5 + p / 2)], 1) * 1.3
    S['mvBehind'] = [room(mix((pan(tv(noise(.24), cur([(0, 500), (.5, 1500), (1, 600)], 20), cur([(0, 1800), (.5, 5200), (1, 2000)], 20)) * np.hanning(int(.24 * SR)), s, -s), 0, -4), (st(pock(r), -s * .6), .17, -1))) for r, s in ((1, .9), (1.1, -.9), (.92, .9))]
    S['mvSpin'] = [room(mix((pan(tv(noise(.42), cur([(0, 350), (.3, 1300), (.55, 600), (.8, 1500), (1, 500)], 30) * r, cur([(0, 1300), (.3, 4200), (.55, 2000), (.8, 4600), (1, 1200)], 30) * r) * np.hanning(int(.42 * SR)), -.9, .9), 0, -2), (sole(.16, 1500 * r, 1900 * r), .02, -12), (pock(r), .33, -4)), .16) for r in (1, 1.12, .9)]
    S['mvStep'] = [room(mix((sole(.24, 1250 * r, 820 * r), 0, -4), (boom(120 * r, 70, .14, .03, .01, 1.4), .2, -4), (grit(.18), .03, -10), (pock(r * 1.05), .06, -5))) for r in (1, 1.15, .88)]
    S['mvHesi'] = [room(mix((squeak(i), 0, -6), (cloth(.18, 300, 1500), .04, -7), (pock(1.2), .12, -6))) for i in (0, 2, 4)]
    S['pluck'] = [verb(mix((modal(.4, [(880, 1, .09, 0), (1760, .4, .06, 1), (2637, .2, .04, 0)]), 0, 0), (bp(noise(.02), 2000, 7000) * env(.02, .0003, .003), 0, -14)), .5, .18, 8000, .008, .25)]
    # --- body in motion: only air and shoes, no thump
    S['dash'] = [room(mix((whoosh(d, pk, lo, hi, 0, b), 0, 0), (sole(.09, 1500, 2100), 0, -13), (grit(.12, .02), 0, -11)), .14) for d, pk, lo, hi, b in ((.3, .18, 600, 3800, 1), (.36, .3, 450, 2900, 1.2), (.26, .12, 900, 5200, .9), (.4, .42, 380, 3300, 1), (.32, .22, 700, 2300, 1.5))]
    S['whooshBig'] = [verb(mix((whoosh(d, p, lo, hi, t), 0, 0), (whoosh(d * .8, p, hi * .4, hi * 1.6), .05, -8)), 1.1, .2, 6000, .02, .4) for d, p, lo, hi, t in ((.9, .42, 110, 1500, 60), (.8, .55, 160, 2100, 0), (.7, .3, 220, 2700, 90), (1., .62, 90, 1200, 45), (.75, .5, 300, 3300, 0))]
    S['load'] = [room(mix((cloth(.2, 350, 1900), 0, -2), (st(squeak(i), .2), .04, -11), (pock(.85) * .6, .02, -6))) for i in (1, 3, 5)]
    S['launch'] = [room(mix((bp(noise(.04), 900, 4200) * env(.04, .0006, .01), 0, -3), (modal(.08, [(300 * r, 1, .012, 0), (620 * r, .5, .009, 1)]), 0, -6), (tv(noise(.34), ex(900 * r, 2600, 20), ex(2600 * r, 8200, 20)) * np.interp(np.linspace(0, 1, int(.34 * SR)), [0, .12, 1], [0, 1, 0]), .01, -5)), .15) for r in (1, 1.15, .88, 1.05)]
    # --- contact
    slap = lambda r: sat(bp(noise(.05), 800 * r, 5600) * env(.05, .0002, .008), 4)
    S['snatch'] = [room(mix((slap(r), 0, -1), (pock(r * 1.1), .004, -2), (tv(noise(.2), ex(700, 2600, 16), ex(2600, 9000, 16)) * np.linspace(1, 0, int(.2 * SR)), .02, -8), (squeak(i), .07, -15)), .16) for i, r in enumerate((1, 1.12, .9, 1.2))]
    S['swat'] = [verb(mix((slap(r * .8), 0, 0), (pock(r * .8, 2), .002, 1), (boom(170 * r, 80, .2, .045, .012, 2), .002, -3), (whoosh(.4, .12, 500, 3600), .03, -7)), .9, .22, 5500, .02, .4) for r in (1, 1.12, .9, 1.04)]
    S['slip'] = [verb(mix((sole(.3, 1700 * r, 900 * r), 0, -5), (sole(.14, 2100 * r, 1500 * r), .2, -8), (boom(115, 62, .24, .05, .02, 1.6), .36, -1), (lp(noise(.2), 1100) * env(.2, .002, .04), .36, -6), (grit(.3, .09), .37, -9)), .5, .14, 4500, .02, .25) for r in (1, 1.12, .9)]
    S['land'] = [room(mix((boom(105 * r, 58, .2, .035, .012, 1.4), 0, 0), (grit(.14, .025), 0, -5), (squeak(i), .02, -17))) for i, r in enumerate((1, 1.12, .9))]
    # --- a clean basket: net first, then a chord, each variant in its own key
    def pure(root, i):
        air = tv(noise(.34), ex(1600, 2600, 16), ex(11000, 4200, 16)) * np.interp(np.linspace(0, 1, int(.34 * SR)), [0, .06, .4, 1], [0, 1, .5, 0]); ch = [(haas(modal(1.1, [(f, 1, .3, 0), (f * 2, .4, .2, 1), (f * 3.01, .15, .1, 0)]), 9), .03 + .035 * k, -5 - k) for k, f in enumerate(root * np.array([(1, 1.5, 2, 2.52), (1, 1.335, 2, 3), (1, 1.26, 1.5, 2.25), (1, 1.5, 2.25, 3)][i]))]
        return norm(verb(mix((air, 0, -1), (cloth(.2, 1500, 7000), .06, -4), *ch), 1.4, .3, 9500, .012, .6), .85)
    S['pure'] = [pure(f, i) for i, f in enumerate((698.5, 784, 622.3, 587.3))]
    # --- dunks: five ways a rim can answer
    def rimr(r, d, dk=1): return modal(d, [(f * r, a, t * dk, R(0, 6)) for f, a, t in [(312, .9, .22), (538, 1, .3), (547, .6, .27), (884, .8, .34), (1396, .55, .26), (2050, .4, .17), (2790, .28, .12)]]) * np.clip(T(d) / .0006, 0, 1)
    def spring(r, d=.7): t = T(d); return bp(sine(np.full(len(t), 176 * r) * (1 + .03 * np.sin(2 * np.pi * 13 * t))) * (.5 + .5 * np.sin(2 * np.pi * 13 * t)) + norm(rimr(r * .8, d, .8)) * .4, 140, 3000, 1) * env(d, .002, .22)
    thud = lambda f, tau=.09: boom(f, f * .42, .5, tau, .025, 2)
    crackle = lambda n, d: mix(*[(st(norm(rimr(R(1.1, 1.8), .12, .25)), R(-.6, .6)), abs(R(0, d)), R(-16, -8)) for _ in range(n)])
    crash = lambda: sat(bp(noise(.2), 400, 6500) * env(.2, .0004, .028), 4)
    V = [((thud(150), 0, 0), (norm(rimr(.74, 1.)), .002, -2), (crash(), 0, -4), (spring(1), .06, -8)),
         ((thud(190, .06), 0, -1), (modal(.35, [(196, 1, .07, 0), (331, .7, .05, 1), (590, .5, .03, 2)]), 0, 0), (norm(rimr(1.05, .6, .7)), .004, -6), (crackle(9, .4), .05, 0)),
         ((thud(120, .14), 0, 1), (sat(lp(noise(.4), 1500) * env(.4, .001, .07), 3), 0, -2), (cloth(.3, 1200, 7000), .05, -5), (norm(rimr(.6, .9)), .003, -8)),
         ((norm(rimr(.9, 1.1, 1.3)), 0, 0), (norm(rimr(.45, .9)), .003, -5), (thud(160, .05), 0, -3), (hp(noise(.06), 2500) * env(.06, .0002, .01), 0, -4)),
         ((thud(140, .1), 0, 0), (crash(), .001, -2), (spring(1.25, .9), .03, -4), (crackle(6, .25), .08, -3))]
    S['slam'] = [limiter(verb(mix(*v), 1.3, .25, 5500, .02, .6) * 1.1, .95) for v in V]
    # --- accents that used to be one and the same explosion
    crackN = lambda k: sat(hp(noise(.2), 600) * env(.2, .0002, .018), k)
    I = [((thud(100, .2), 0, 0), (crackN(6), 0, -3), (sat(lp(noise(.6), 900) * env(.6, .001, .1), 4), 0, -5)),  # deep and short
         ((sat(sine(ex(180, 48, int(.7 * SR), .5)) * env(.7, .001, .2), 2), 0, 0), (modal(.8, [(150, 1, .16, 0), (223, .6, .11, 1), (301, .4, .08, 2)]), 0, -2), (bp(noise(.05), 600, 3000) * env(.05, .0003, .01), 0, -3)),  # drum
         ((crackN(8), 0, 0), (whoosh(.35, .08, 900, 5000), 0, -5), (thud(130, .07), .002, -3)),  # whip
         ((modal(1.2, [(R(.99, 1.01) * f, a, tau, R(0, 6)) for f, a, tau in ((146, .6, .4), (311, .7, .35), (466, .5, .3), (987, .3, .22), (1480, .2, .15))]), 0, -1), (thud(110, .12), 0, -1), (crackN(4), 0, -6)),  # iron
         ((tv(noise(.7), ex(500, 90, 20), ex(5000, 700, 20)) * env(.7, .002, .16), 0, 0), (thud(90, .24), .004, -1))]  # air burst
    S['impact'] = [limiter(verb(mix(*v), 1.5, .28, 5000, .018, .6) * 1.15, .95) for v in I]
    def dr(f0, f1, d, k): n = int(d * SR); return limiter(mix((sat(sine(f1 + (f0 - f1) * np.exp(-T(d) / k)) * env(d, .002, d * .32), 2.6), 0, 0), (sat(hp(noise(.1), 1500) * env(.1, .0003, .012), 3), 0, -11)), .95)
    S['drop'] = [dr(110, 31, 1.5, .3), dr(170, 41, 1.1, .16), dr(82, 36, 1.3, .5)]
    # --- signatures, half a second each
    def sig(*p, w=.25, d=1., b=8000): return norm(verb(mix(*p), d, w, b, .012, .4), .88)
    def many(f, n, d, lo, hi, tau): return [(st(modal(.35, [(R(lo, hi), 1, R(*tau), R(0, 6))]) * np.clip(T(.35) / .0005, 0, 1), R(-.9, .9)), f(k / n) * d, R(-14, -5)) for k in range(n)]
    pent = np.array([1, 1.125, 1.25, 1.5, 1.6875, 2, 2.25, 2.5, 3])
    S['sFire'] = [sig((tv(noise(.7), cur([(0, 120), (.15, 260), (1, 90)], 20), cur([(0, 900), (.12, 5200 * r), (.5, 2200), (1, 600)], 20)) * env(.7, .03, .18), 0, 0), *[(bp(noise(.01), 1500, 7000) * env(.01, .0002, .002), R(.02, .5), R(-9, 0)) for _ in range(22)]) for r in (1, .8)]
    S['sIce'] = [sig(*[(st(modal(.7, [(f * r * R(.997, 1.003), .7, .16, 0), (f * 2.76 * r, .3, .07, 1)]), R(-.7, .7)), k * .035, -4 - k) for k, f in enumerate(q)], (hp(noise(.12), 3500) * env(.12, .0004, .02), 0, -9), w=.35, b=11000) for r, q in ((1, (1568, 2349, 3136, 3951)), (1.12, (2637, 1976, 3136, 4699)))]
    def volt(d): n = int(d * SR); g = lp(np.repeat(rng.random(n // 300 + 2) > .45, 300)[:n].astype(float), 1500, 1); return sat((hp(saw(np.full(n, 131.)), 600) + hp(noise(d), 3000) * .4) * g, 2.5) * np.interp(np.linspace(0, 1, n), [0, .03, .5, 1], [0, 1, .4, 0])
    S['sVolt'] = [sig((haas(volt(d), 5), 0, 0), (sine(ex(3200, 500, int(.12 * SR))) * env(.12, .001, .03), 0, -6)) for d in (.34, .46)]
    S['sShade'] = [sig(((tv(noise(.42), ex(300, 1500, 16), ex(900, 6000, 16)) * np.linspace(0, 1, int(.42 * SR)) ** 2), 0, 0), (sine(ex(900 * r, 90, int(.3 * SR), .6)) * env(.3, .002, .08), .4, -2), w=.4, d=1.4) for r in (1, 1.3)]
    S['sStone'] = [sig((boom(130 * r, 58, .3, .06, .02, 2), 0, 0), *[(bp(noise(.05), R(300, 900), R(1800, 4000)) * env(.05, .0004, R(.004, .014)), abs(rng.normal(0, .13)), R(-9, 0)) for _ in range(26)], w=.16) for r in (1, .85)]
    S['sWind'] = [sig((whoosh(.6, p, 260, 1900, 0, 1.3), 0, 0), (sine(cur([(0, 700), (p, 1250), (1, 640)], int(.6 * SR))) * np.hanning(int(.6 * SR)) * .12, 0, 0), w=.3) for p in (.35, .6)]
    S['sPetal'] = [sig(*[(st(modal(.6, [(f0 * pent[(k * s) % 9], 1, .14, 0), (f0 * pent[(k * s) % 9] * 4, .15, .05, 1)]), R(-.6, .6)), k * .05, -3 - k * .8) for k in range(6)], w=.34, b=10000) for f0, s in ((1046.5, 1), (932.3, 2))]
    S['sChain'] = [sig(*[(st(modal(.22, [(R(1700, 2600), 1, .03, 0), (R(3200, 5200), .8, .025, 1), (R(6000, 8000), .4, .012, 2)]), R(-.6, .6)), t0 + R(0, .01), R(-7, 0)) for t0 in np.cumsum(rng.uniform(.018, .05, 11))], (boom(180, 90, .15, .03), .36, -4), w=.2) for _ in (0, 1)]
    S['sBlade'] = [sig((tv(noise(.22), ex(2200, 6500, 16), ex(6000, 15000, 16)) * np.interp(np.linspace(0, 1, int(.22 * SR)), [0, .75, 1], [.05, 1, 0]), 0, -3), (modal(.9, [(2960 * r, .6, .26, 0), (4430 * r, .7, .3, 1), (4452 * r, .5, .28, 2), (7010 * r, .3, .15, 0)]), .15, -5), w=.35, b=11000) for r in (1, 1.1)]
    S['sGlass'] = [sig(*many(lambda u: u ** 1.7, 26, .4, 2400, 8800, (.012, .06)), (hp(noise(.05), 1800) * env(.05, .0002, .008), 0, 0), w=.25, b=11000) for _ in (0, 1)]
    S['sClock'] = [sig(*[(modal(.12, [(f, 1, .012, 0), (f * 2.3, .5, .008, 1), (f * .37, .6, .02, 0)]), t0, g) for t0, f, g in ((0, 1900, 0), (.14, 1500, -2), (.28, 1900, 0))], (modal(1., [(523.3 * r, 1, .35, 0), (1318.5 * r, .4, .22, 1), (2217 * r, .2, .14, 2)]), .42, -3), w=.35) for r in (1, 1.19)]
    def growl(r):
        d = .62; n = int(d * SR); f = cur([(0, 92), (.2, 135), (1, 70)], n) * r * (1 + .05 * np.interp(np.arange(n), np.linspace(0, n, 50), rng.standard_normal(50))); g = sat((saw(f) + .7 * saw(f * .503) + noise(d) * .5) * (1 + .6 * np.sin(2 * np.pi * 31 * T(d))), 2.); return norm(reson(g, 560 * r, 130) + reson(g, 1150 * r, 170) * .8 + reson(g, 2500, 260) * .4) * np.interp(np.linspace(0, 1, n), [0, .1, .5, 1], [0, 1, .8, 0])
    S['sBeast'] = [sig((haas(growl(r), 10), 0, 0), w=.25) for r in (1, 1.25)]
    S['sVoid'] = [sig((sine(ex(70, 260 * r, int(.34 * SR))) * np.linspace(0, 1, int(.34 * SR)) ** 2, 0, -3), (modal(1.1, [(261.6 * r, 1, .4, 0), (392 * r, .7, .36, 1), (523.8 * r, .6, .3, 2), (1047 * r, .3, .2, 0)]), .33, -1), (hp(noise(.3), 6000) * env(.3, .001, .06), .33, -12), w=.45, d=1.8) for r in (1, 1.335)]
    S['sPop'] = [sig((boom(260 * r, 90, .22, .05, .02, 2), 0, 0), (tv(noise(.5), ex(1800, 200, 16), ex(7000, 1500, 16)) * env(.5, .002, .1), .01, -3), (sine(ex(1500, 420 * r, int(.3 * SR))) * env(.3, .002, .09), .02, -10), w=.22) for r in (1, 1.2)]
    return S
LEVEL3 = dict(mvCross=-20, mvLegs=-21, mvBehind=-20, mvSpin=-20, mvStep=-20, mvHesi=-22, pluck=-23, dash=-19, whooshBig=-16.5, load=-24, launch=-20, snatch=-17, swat=-14, slip=-17, land=-20, pure=-16, slam=-11.5, impact=-12, drop=-12, sFire=-16, sIce=-17, sVolt=-17.5, sShade=-17, sStone=-16, sWind=-18, sPetal=-18, sChain=-18, sBlade=-18, sGlass=-18, sClock=-17, sBeast=-15.5, sVoid=-16, sPop=-15.5)
