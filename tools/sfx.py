"""All one-shot effects. name -> list of variants (n,2)"""
from synth import *
R = lambda a, b: rng.uniform(a, b)
def ex(a, b, n, k=1.): return a * (b / a) ** (np.linspace(0, 1, n) ** k)
def cur(pts, n): x, y = zip(*pts); return np.interp(np.linspace(0, 1, n), x, y)
def boom(f0, f1, d, tau, drop=.05, k=1.6):
    t = T(d); return sat(sine(f1 + (f0 - f1) * np.exp(-t / drop)) * env(d, .001, tau), k)
def voice(d, f0c, vow, amp, vib=5.5):
    n = int(d * SR); v = R(4.5, 7); f = np.asarray(f0c) * (1 + .018 * np.sin(2 * np.pi * v * T(d)[:n] + R(0, 6)) + .012 * np.interp(np.arange(n), np.linspace(0, n, 24), rng.standard_normal(24)))
    s = saw(f) + noise(d)[:n] * .12; s = lp(s, 5000, 1); o = np.zeros(n)
    for (a, b, g) in vow:
        w = np.linspace(0, 1, 5); seg = np.linspace(0, n, 6).astype(int)
        ya, yb = reson(s, a * R(.93, 1.07), 110), reson(s, b * R(.93, 1.07), 130); u = np.linspace(0, 1, n) ** .7; o += (ya * (1 - u) + yb * u) * g
    return o * amp
def crowd(d, n, f, contour, vow, spread=.25, att=.25):
    N = int(d * SR); o = np.zeros((N, 2))
    for i in range(n):
        s = R(0, spread); m = int((d - s) * SR); base = R(*f) * (1.7 if i % 3 == 0 else 1); c = base * cur(contour, m) * R(.95, 1.05); e = np.interp(np.arange(m) / m, [0, att * R(.4, 1), R(.5, .75), 1], [0, 1, R(.6, .9), 0]); v = voice((m + .5) / SR, c, vow, 1)[:m]; v = v / (np.abs(v).max() + 1e-6) * e[:len(v)]
        k = N - m; o[k:k + len(v)] += st(v, R(-.95, .95))
    return o / np.sqrt(n) * .5
def make_riser(d):
    n = int(d * SR); u = np.linspace(0, 1, n); nz = tv(noise(d), 200 * 18 ** u[::200], 900 * 17 ** u[::200]); nr = tv(noise(d), 200 * 18 ** u[::200], 900 * 17 ** u[::200]); f = 174.6 * 4 ** (u ** 1.3); s = sum(saw(f * 2 ** (c / 1200)) for c in (-14, -5, 6, 15)) * .16; s = hp(sat(s, 2), 250); gate = np.where((np.floor(np.where(u < .5, u * 16, np.where(u < .75, u * 32, u * 64))) % 2) == 0, 1, .35); gate = lp(gate, 200, 1)
    o = np.stack([nz + s * gate, nr + np.roll(s, 300) * gate], 1) * ((.06 + .94 * u ** 1.8)[:, None]); return norm(fade(verb(o, 1.2, .2, 9000, .01, 0)[:n], .01, .004), .88)
def make():
    S = {}
    # --- ball
    S['bounce'] = []
    for i in range(4):
        r = R(.94, 1.07); n = int(.22 * SR); body = boom(150 * r, 72 * r, .22, .042, .012, 1.8); pock = modal(.16, [(182 * r, 1, .028, 0), (346 * r, .7, .02, 1), (527 * r, .5, .014, 2), (905 * r, .28, .009, 0), (1480 * r, .15, .006, 1)])
        slap = bp(noise(.05), 900, 5200) * env(.05, .0004, .006); S['bounce'].append(verb(mix((body, 0, 0), (pock, 0, -3), (slap, 0, -11)), .35, .13, 4000, .02, .22))
    S['swish'] = []
    for i in range(4):
        d = .62; n = int(d * SR); r = R(.9, 1.12); air = tv(noise(d), cur([(0, 1500), (.2, 2600), (1, 1200)], 50) * r, cur([(0, 5000), (.18, 12500), (.5, 8000), (1, 3500)], 50) * r) * np.interp(np.linspace(0, 1, n), [0, .1, .24, .5, 1], [0, .85, 1, .3, 0])
        o = [(air, 0, 0)]
        for j in range(26): t0 = .03 + abs(rng.normal(.1, .075)); g = bp(noise(.022), R(1400, 2600), R(5000, 10000)) * env(.022, .001, .005); o.append((st(g, R(-.7, .7)), t0, R(-6, 2)))
        flap = bp(noise(.13), 260, 900) * env(.13, .012, .035); o.append((flap, .09, -1)); o.append((modal(.5, [(5274 * r, .06, .12, 0), (7902 * r, .04, .09, 1)]), .05, -3)); S['swish'].append(verb(mix(*o), .9, .2, 9000, .015, .45))
    def rimhit(r, d, dk=1):
        ps = [(312, .9, .22), (538, 1, .3), (547, .6, .27), (884, .8, .34), (1396, .55, .26), (1412, .4, .22), (2050, .4, .17), (2790, .28, .12), (3920, .16, .07)]; return modal(d, [(f * r, a, t * dk, R(0, 6)) for f, a, t in ps]) * np.clip(T(d) / .0006, 0, 1)
    S['rim'] = [verb(mix((sat(norm(rimhit(r, .8)), 1.5), 0, -2), (boom(220, 95, .15, .03, .01), 0, -5), (hp(noise(.03), 2500) * env(.03, .0003, .005), 0, -8), (norm(rimhit(r * 1.01, .4, .6)), .085, -17)), .8, .15, 7000, .02, .4) for r in (1, .93, 1.09)]
    S['board'] = [verb(mix((boom(210 * r, 98 * r, .3, .055, .012, 2.2), 0, 0), (modal(.35, [(241 * r, 1, .06, 0), (417 * r, .7, .045, 1), (733 * r, .5, .03, 2), (1240 * r, .3, .02, 0)]), 0, -4), (bp(noise(.12), 700, 3800) * env(.12, .0005, .02), 0, -9), (bp(noise(.1), 1500, 5000) * env(.1, .001, .02) * (np.sin(2 * np.pi * 38 * T(.1)) > 0), .05, -18)), .5, .16, 4500, .02, .3) for r in (1, .92)]
    def rattle(d): o = np.zeros(int(d * SR)); t = .0; ga = 1.
    # --- heavy hits
    def slam(r):
        d = 1.5; n = int(d * SR); sub = sat(sine(34 + 120 * np.exp(-T(d) / .055)) * env(d, .001, .34), 2.6); crack = sat(bp(noise(.22), 350, 7500) * env(.22, .0004, .03), 6); crunch = sat(lp(noise(.5), 1400) * env(.5, .001, .09), 5); met = sat(norm(rimhit(.74 * r, 1.2, 1.15)), 2.5); met2 = norm(rimhit(.5 * r, 1., .8))
        rt = [(norm(rimhit(R(1.15, 1.5), .16, .25)), .09 + .052 * k ** 1.05, -14 - 2.2 * k) for k in range(8)]; glass = hp(modal(.5, [(R(1800, 6000), R(.3, 1), R(.02, .08), R(0, 6)) for _ in range(16)]), 1500)
        return limiter(verb(mix((sub, 0, 0), (crack, 0, -1), (peak(crunch, 900, .7, 5), 0, -3), (met, .002, -4), (met2, .004, -7), (glass, .015, -23), (boom(90, 48, .3, .07), .10, -5), *rt), 1.7, .3, 5500, .02, .9) * 1.15, .95)
    S['slam'] = [slam(1), slam(1.08)]
    def don(r):
        d = 1.9; t = T(d); skin = sine((62 + 48 * np.exp(-t / .045)) * r) * env(d, .001, .42); m = modal(1., [(118 * r, .8, .2, 0), (171 * r, .5, .13, 1), (236 * r, .35, .09, 2), (333 * r, .2, .05, 0)]); stick = bp(noise(.08), 500, 3500) * env(.08, .0003, .012); a = mix((sat(skin, 2.2), 0, -1), (m, 0, -2), (stick, 0, -1), (sat(lp(noise(.3), 700) * env(.3, .001, .05), 3), 0, -9))
        return limiter(verb(mix((a, 0, 0), (a * .5, .013, -4)), 2.4, .42, 3500, .025, 1.2) * 1.2, .95)
    S['don'] = [don(1), don(.88)]
    def impact(r):
        d = 2.3; t = T(d); sub = sat(sine(29 + 70 * np.exp(-t / .11)) * env(d, .001, .62), 2.8); crack = sat(hp(noise(.3), 600) * env(.3, .0002, .022), 8); body = sat(lp(noise(1.), 900) * env(1., .001, .16), 6); metal = modal(2., [(f * r, a, tau, R(0, 6)) for f, a, tau in [(146, .6, .7), (219, .5, .6), (311, .6, .55), (466, .4, .5), (622, .45, .42), (987, .3, .34), (1480, .25, .25), (2349, .18, .18), (3520, .12, .12)]]); ch = sat(sum(saw(f * r * R(.995, 1.005), int(.9 * SR)) for f in (55, 58.27, 82.4, 110)) * .3 * env(.9, .003, .16), 2)
        return limiter(verb(mix((sub, 0, 0), (crack, 0, 0), (peak(body, 1000, .7, 5), 0, -2), (metal, .004, -9), (lp(ch, 2600), 0, -5)), 3., .42, 5000, .018, 1.3) * 1.2, .95)
    S['impact'] = [impact(1), impact(1.12)]
    def drop():
        d = 1.75; n = int(d * SR); f = 110 * (30 / 110) ** np.clip(np.linspace(0, 1.25, n) ** .55, 0, 1); b = sat(sine(f) * env(d, .002, .75, .25), 3.5); return limiter(mix((b, 0, 0), (peak(hp(b, 180), 700, .7, 5), 0, -9), (boom(190, 50, .3, .07, .02, 3), 0, 0), (sat(hp(noise(.12), 1500) * env(.12, .0003, .015), 4), 0, -9)), .95)
    S['drop'] = [drop()]
    S['block'] = [limiter(verb(mix((sat(bp(noise(.12), 500, 6500) * env(.12, .0003, .012), 7), 0, -1), (boom(260 * r, 62, .45, .1, .02, 3), .002, 1), (modal(.2, [(190 * r, 1, .035, 0), (360 * r, .8, .025, 1), (540 * r, .6, .018, 0)]), .002, -3), (tv(noise(.35), ex(3000, 300, 40), ex(9000, 900, 40)) * env(.35, .01, .1), .03, -7)), 1.3, .3, 5000, .02, .6) * 1.1, .95) for r in (1, 1.1)]
    # --- air
    def whoosh(d, pk, lo, hi, tone=0, bright=1):
        n = int(d * SR); e = np.interp(np.linspace(0, 1, n), [0, pk * .6, pk, pk + (1 - pk) * .35, 1], [0, .35, 1, .3, 0]) ** 1.3; L, Rr = [], []; x = noise(d); y = noise(d); c1 = cur([(0, lo), (pk, hi), (1, lo * .8)], 60)
        m = tv(x, c1 * .55, c1 * 2.6 * bright); s2 = tv(y, c1 * .8, c1 * 4 * bright); p = np.linspace(-.7, .7, n); o = np.stack([(m + s2 * .6) * np.sqrt(.5 - p / 2), (m - s2 * .6) * np.sqrt(.5 + p / 2)], 1)
        if tone: o += st(sine(cur([(0, tone * .8), (pk, tone * 1.5), (1, tone * .5)], n)) * .25)
        return norm(o * e[:, None], .9)
    S['whoosh'] = [verb(whoosh(R(.26, .36), R(.35, .5), R(300, 480), R(1500, 2700)), .5, .12, 7000, .01, .2) for _ in range(5)]
    S['whooshBig'] = [verb(mix((whoosh(.95, p, 110, 1500, 60), 0, 0), (whoosh(.8, p, 500, 4200), .06, -6), (sine(ex(48, 95, int(.6 * SR))) * np.hanning(int(.6 * SR)), .1, -5)), 1.4, .25, 6000, .02, .6) for p in (.42, .55)]
    S['dash'] = [verb(mix((whoosh(.34, .16, 450, 3400), 0, 0), (boom(130, 55, .2, .045, .02), 0, -4), (bp(noise(.14), 1800, 6000) * env(.14, .002, .03), 0, -9)), .6, .15, 7000, .01, .25) for _ in range(3)]
    S['steal'] = [verb(mix((whoosh(.2, .5, 700, 4500), 0, -3), (sat(bp(noise(.06), 900, 6000) * env(.06, .0003, .007), 5), .1, -1), (modal(.12, [(230 * r, 1, .02, 0), (470 * r, .7, .014, 1)]), .1, -1), (modal(.35, [(2637 * r, .3, .09, 0), (3951 * r, .2, .07, 0)]), .11, -8)), .6, .18, 8000, .01, .3) for r in (1, 1.1)]
    def squeak(i):
        d = R(.07, .17); n = int(d * SR); f0 = R(1500, 2300); sh = [[(0, 1), (.3, 1.35), (1, 1.12)], [(0, 1.25), (.25, 1), (1, 1.4)], [(0, 1), (1, 1.6)], [(0, 1.5), (.4, 1.2), (1, .95)], [(0, 1), (.5, 1.2), (.55, 1.45), (1, 1.3)]][i % 5]; f = f0 * cur(sh, n) * (1 + .012 * np.interp(np.arange(n), np.linspace(0, n, 30), rng.standard_normal(30)))
        s = saw(f) * .6 + sine(f * 2) * .5 + sine(f) * .6; stick = .65 + .35 * np.sign(np.sin(2 * np.pi * R(90, 170) * T(d)[:n])); s = bp(sat(s * lp(stick, 900, 1), 2), 1100, 7500, 1); return verb(fade(s * np.interp(np.linspace(0, 1, n), [0, .08, .7, 1], [0, 1, .8, 0]), .002, .01) * .8, .55, .17, 6000, .02, .25)
    S['squeak'] = [squeak(i) for i in range(6)]
    S['fall'] = [verb(mix((boom(120, 52, .3, .06, .02, 2), 0, 0), (lp(noise(.25), 900) * env(.25, .002, .05), 0, -5), (boom(100, 60, .2, .04), .13, -5), (bp(noise(.45), 700, 4200) * env(.45, .05, .12) * (.6 + .4 * np.sin(2 * np.pi * 47 * T(.45))), .1, -12), (squeak(1)[:int(.15 * SR)], 0, -14)), .5, .14, 4000, .02, .3)]
    # --- energy
    def shing(r):
        d = 1.7; ps = []; 
        for f, a, tau in [(2093, .5, .5), (3136, .7, .62), (3151, .6, .6), (4699, .6, .5), (4722, .5, .46), (6272, .45, .4), (7902, .35, .3), (9397, .25, .22), (11175, .16, .15)]: ps.append((f * r, a, tau, R(0, 6)))
        n = int(d * SR); b = modal(d, ps) * np.interp(T(d), [0, .004, .03, .09, d], [0, .5, .55, 1, 1]); scr = tv(noise(.16), ex(2500, 7000, 30), ex(6000, 15500, 30)) * np.interp(np.linspace(0, 1, int(.16 * SR)), [0, .7, 1], [.1, 1, 0]) * np.sign(np.sin(2 * np.pi * 320 * T(.16))) ** 2
        l = np.stack([b * (1 + .3 * np.sin(2 * np.pi * 7 * T(d))), b * (1 - .3 * np.sin(2 * np.pi * 7 * T(d)))], 1) * .28
        return norm(verb(mix((l, 0, 0), (scr, 0, -8), (modal(.12, [(1568 * r, 1, .02, 0)]), .0, -12)), 2., .5, 11000, .01, 1.1), .85)
    S['perfect'] = [shing(1), shing(1.06)]
    def teleport(r):
        d = .16; n = int(d * SR); z = sine(ex(5200 * r, 240, n, .6)) * env(d, .001, .06); z2 = saw(ex(2600 * r, 120, n, .6)) * env(d, .001, .05); rev = (hp(noise(.12), 2500) * env(.12, .001, .03))[::-1]
        return verb(mix((rev, 0, -8), (z, .11, -4), (sat(z2, 2), .11, -8), (hp(noise(.2), 3500) * env(.2, .001, .03), .11, -8), (boom(170, 55, .25, .05, .02), .115, -2), (whoosh(.22, .2, 900, 5200), .11, -8)), .9, .3, 9000, .008, .4)
    S['teleport'] = [teleport(r) for r in (1, 1.15, .88)]
    def zap(d):
        n = int(d * SR); gate = np.repeat(rng.random(n // 260 + 2) > .38, 260)[:n].astype(float); gate = lp(gate, 1500, 1); buzz = saw(np.full(n, 118.) * (1 + .3 * np.repeat(rng.standard_normal(n // 700 + 2), 700)[:n] * .3)); imp = (rng.random(n) > .994) * rng.standard_normal(n) * 6; hf = hp(noise(d), 3000); e = np.interp(np.linspace(0, 1, n), [0, .02, .4, 1], [0, 1, .6, 0])
        l = sat((hp(buzz, 500) * .8 + hf * .45) * gate + bp(imp, 1500, 9000) * 1.4, 3) * e; return verb(mix((haas(l, 5), 0, -3), (boom(200, 60, .2, .05), 0, -4), (sat(hp(noise(.03), 1200) * env(.03, .0002, .005), 6), 0, -2)), .8, .2, 10000, .01, .4)
    S['zap'] = [zap(.32), zap(.42), zap(.24)]
    def thunder():
        d = 2.9; n = int(d * SR); cr = np.zeros(n)
        for k in range(26): i = int(abs(rng.normal(0, .075)) * SR) + (0 if k < 4 else int(R(0, .35) * SR)); b = hp(noise(.06), 700) * env(.06, .0002, R(.003, .014)); cr[i:i + len(b)] += b * R(.3, 1.2) * (1 if k < 12 else .4)
        roll = lp(noise(d), 210, 2) * 5 * np.interp(T(d), [0, .03, .3, .55, .8, 1.3, 2.9], [0, 1, .55, .85, .5, .35, 0]) * (1 + .5 * np.interp(np.arange(n), np.linspace(0, n, 30), rng.standard_normal(30))); sub = sat(sine(30 + 40 * np.exp(-T(1.8) / .1)) * env(1.8, .002, .5), 2)
        return limiter(verb(mix((sat(cr, 4), 0, -1), (sat(roll, 1.6), .01, -3), (sub, 0, -1)), 3.2, .4, 3500, .03, .9) * 1.15, .95)
    S['thunder'] = [thunder()]
    def ice():
        o = []; sc = [1318.5, 1567.98, 1975.5, 2349.3, 2637, 3135.96, 3951, 4698.6]
        for k in range(18): t0 = .0 + .62 * (k / 18) ** .8 + R(0, .03); f = sc[min(7, int(k / 18 * 8 + R(-1, 1.5)))] * R(.997, 1.003); o.append((st(modal(.8, [(f, .6, .2, 0), (f * 2.76, .3, .09, 1), (f * 5.4, .12, .04, 2)]), R(-.8, .8)), t0, R(-15, -8)))
        for k in range(46): c = hp(noise(.012), R(2500, 5000)) * env(.012, .0002, .002); o.append((st(c, R(-.9, .9)), R(0, .75) ** 1.0, R(-8, 1)))
        fr = tv(noise(.9), ex(1200, 6000, 40), ex(5000, 15000, 40)) * np.interp(T(.9), [0, .5, .72, .9], [.1, .7, 1, 0]); o += [(fr, 0, -13), (boom(140, 60, .3, .07), .7, -4), (hp(noise(.1), 3000) * env(.1, .0003, .012), .7, -3)]
        return norm(verb(mix(*o), 2.2, .45, 11000, .012, 1.0), .85)
    S['ice'] = [ice()]
    def shatter():
        o = [(sat(hp(noise(.12), 1400) * env(.12, .0002, .018), 5), 0, -2), (boom(230, 70, .3, .06, .015, 2.5), 0, -2)]
        for k in range(75): t0 = abs(rng.normal(0, .22)) + (.0 if k < 20 else .03); f = R(2200, 9500); o.append((st(modal(.3, [(f, 1, R(.012, .07), R(0, 6)), (f * R(1.4, 1.9), .6, R(.01, .04), R(0, 6))]) * np.clip(T(.3) / .0004, 0, 1), R(-1, 1)), t0, R(-22, -9) - t0 * 9))
        return norm(verb(mix(*o), 1.5, .28, 11000, .012, .6), .9)
    S['shatter'] = [shatter(), shatter()]
    def fire():
        d = 1.7; n = int(d * SR); a = tv(noise(d), cur([(0, 90), (.12, 160), (1, 60)], 40), cur([(0, 600), (.13, 5200), (.35, 2200), (1, 700)], 40)); flut = 1 + .35 * np.interp(np.arange(n), np.linspace(0, n, 55), rng.standard_normal(55)); e = np.interp(T(d), [0, .05, .16, .5, d], [0, .4, 1, .55, 0]); low = sat(lp(noise(d), 130) * 5, 1.5) * e; cr = np.zeros(n)
        for k in range(60): i = int(R(.1, 1.5) * SR); b = bp(noise(.01), 1500, 7000) * env(.01, .0002, .0018); cr[i:i + len(b)] += b[:max(0, n - i)] * R(.4, 1.8)
        return limiter(verb(mix((haas(a * flut * e, 11), 0, 6), (low, 0, -3), (cr * e, 0, -5), (boom(110, 42, .6, .16, .04, 2), .05, -2)), 1.4, .22, 5000, .015, .5), .92)
    S['fire'] = [fire()]
    def roar():
        d = 2.3; n = int(d * SR); t = T(d); f = cur([(0, 74), (.12, 118), (.35, 104), (.7, 82), (1, 46)], n) * (1 + .05 * np.interp(np.arange(n), np.linspace(0, n, 140), rng.standard_normal(140))); g = saw(f) + .8 * saw(f * .5) + .6 * saw(f * 1.507) + noise(d) * (.55 + .35 * np.sin(2 * np.pi * np.cumsum(f * .25) / SR)); g *= 1 + .5 * np.sin(2 * np.pi * np.cumsum(np.full(n, 27.) + 9 * np.sin(t * 7)) / SR)
        g = sat(g, 2.2); u = np.linspace(0, 1, n); o = sum((reson(g, a, bw) * (1 - u ** .8) + reson(g, b, bw) * u ** .8) * k for a, b, bw, k in [(520, 270, 120, 1.), (980, 640, 160, .9), (2350, 1500, 260, .5), (3400, 2600, 400, .3)]); o = norm(o) * np.interp(u, [0, .06, .2, .6, 1], [0, .7, 1, .75, 0]); sub = lp(g, 120) * np.interp(u, [0, .1, .6, 1], [0, 1, .6, 0]) * .5
        a = sat(peak(o * 1.4, 1200, .6, 7) + sub * .7, 2.8); b = np.interp(np.arange(n) * .985, np.arange(n), a); return limiter(verb(mix((width(a, b), 0, 0), (tv(noise(d), 1500, 6500) * np.interp(u, [0, .08, .4, 1], [0, .5, .2, 0]), 0, -10)), 2.8, .4, 4500, .03, 1.1), .95)
    S['roar'] = [roar()]
    def charge():
        d = 1.72; n = int(d * SR); u = np.linspace(0, 1, n); f = 70 * 4 ** (u ** 1.4); tr = 1 - .55 * (.5 + .5 * np.sin(2 * np.pi * np.cumsum(9 + 26 * u ** 2) / SR)); s = sum(saw(f * k * R(.99, 1.01)) for k in (1, 1.5, 2, 3.01)) * .3; s = tv(sat(s, 2), 60, 500 * 14 ** u[::400]); hum = sine(f * 4) * .3 + sine(f * 6.02) * .2; nz = tv(noise(d), 700 * 6 ** u[::400], 2500 * 5 ** u[::400]) * .8
        return fade(verb(haas((s + hum + nz) * tr * (.18 + .82 * u ** 1.5), 13), 1., .22, 9000, .01, .1)[:n], .02, .02)
    S['charge'] = [norm(charge(), .85)]
    S['riser'] = [make_riser(4 * 60 / 140)]
    def reverse():
        d = 2 * 60 / 140; n = int(d * SR); c = hp(sum(square(f, n) for f in (3203, 4120, 5411, 6733, 7919)) * .12 + noise(d) * .5, 2200) * np.exp(-T(d) / .22); c2 = hp(noise(d), 1800) * np.exp(-T(d) / .25); return norm(fade(np.stack([c + c2 * .4, c - c2 * .4], 1)[::-1], .01, .003), .85)
    S['reverse'] = [reverse()]
    S['heartbeat'] = [verb(mix((sat(lp(boom(80, 44, .3, .07, .02, 2.2), 400), 1.5), 0, 0), (sat(lp(boom(95, 52, .25, .05, .02, 2.2), 400), 1.5), .2, -3), (lp(noise(.06), 500) * env(.06, .002, .012), 0, -6)), .5, .2, 1500, .02, .2)]
    # --- ui
    def bell(f, d=.28, k=1.): n = int(d * SR); return bp(square(f, n) * .6 + square(f * 1.482, n) * .45, f * .8, min(f * 6, 15000), 1) * (env(d, .0008, .012) * .6 + env(d, .0008, .085 * k) * .7)
    S['click'] = [verb(mix((modal(.06, [(1870, 1, .008, 0), (3100, .5, .005, 0)]), 0, -4), (boom(320, 170, .06, .012, .006), 0, -4)), .25, .08, 8000, .005, .08)]
    S['select'] = [verb(mix((bell(698.5), 0, -3), (bell(1046.5, .4, 1.6), .075, -2), (boom(170, 60, .22, .05, .02, 2.5), 0, -2), (hp(noise(.08), 5000) * env(.08, .001, .015), .075, -10)), .9, .22, 8000, .01, .35)]
    S['tick'] = [verb(mix((modal(.05, [(2637, 1, .009, 0), (5274, .4, .005, 0)]), 0, -3), (hp(noise(.01), 5000) * env(.01, .0002, .002), 0, -8)), .25, .1, 9000, .005, .06)]
    def whistle():
        d = .62; n = int(d * SR); t = T(d); f = 2150 * (1 + .012 * np.sin(2 * np.pi * 31 * t)) * cur([(0, .9), (.06, 1.02), (.85, 1), (1, .88)], n); am = .72 + .28 * np.sin(2 * np.pi * 31 * t); s = (sine(f) + .55 * sine(f * 1.074) + .18 * sine(f * 2) + bp(noise(d), 1800, 5000) * .16) * am * np.interp(t, [0, .018, .54, d], [0, 1, .95, 0]); return verb(s * .6, 1., .22, 7000, .02, .4)
    S['whistle'] = [whistle()]
    def buzzer():
        d = 1.05; n = int(d * SR); s = sum(saw(f, n, R(0, 1)) for f in (207.6, 209.5, 261.6, 311.1, 415.3)) * .25; s = bp(sat(s, 3), 180, 4200, 1) * np.interp(T(d), [0, .012, .95, d], [0, 1, .95, 0]); return verb(haas(s, 7), 1.6, .3, 4500, .02, .6)
    S['buzzer'] = [buzzer()]
    ah = [(760, 850, 1.), (1250, 1350, .7), (2700, 2700, .3)]; oh = [(620, 430, 1.), (1050, 780, .55), (2500, 2400, .15)]
    def claps(d, n):
        o = np.zeros((int(d * SR), 2))
        for _ in range(n): i = int(R(.1, d - .06) * SR); b = bp(noise(.03), R(800, 1500), R(2500, 5000)) * env(.03, .0004, .006); o[i:i + len(b)] += st(b, R(-1, 1)) * R(.2, 1)
        return o * np.interp(T(d), [0, .3, d * .6, d], [0, 1, .8, 0])[:, None]
    def cheer(d):
        v = crowd(d, 42, (170, 270), [(0, .82), (.2, 1.18), (.5, 1.22), (1, .9)], ah); bed = np.stack([tv(noise(d), 450, 3200), tv(noise(d), 450, 3200)], 1) * np.interp(T(d), [0, .3, d * .55, d], [0, 1, .7, 0])[:, None]; w = [(st(sine(cur(c, int(.38 * SR))) * np.hanning(int(.38 * SR)) ** .5, p), a, -15) for c, p, a in [([(0, 1600), (.4, 2900), (1, 2100)], -.6, .45), ([(0, 1900), (.5, 3300), (1, 2600)], .7, .95)]]
        return norm(verb(mix((norm(v), 0, 0), (norm(bed), 0, -11), (claps(d, 150), 0, -9), *w), 1.1, .25, 5000, .025, .4), .8)
    S['cheer'] = [cheer(2.5), cheer(2.1)]
    def aww(): d = 1.6; v = crowd(d, 36, (150, 240), [(0, 1.12), (.25, 1.15), (1, .72)], oh, .15, .15); return norm(verb(mix((norm(v), 0, 0), (norm(np.stack([tv(noise(d), 300, 1600)] * 2, 1) * np.interp(T(d), [0, .2, 1, d], [0, 1, .5, 0])[:, None]), 0, -15)), 1., .25, 3500, .025, .35), .75)
    S['aww'] = [aww()]
    import sfx2; S.update(sfx2.make2(dict(boom=boom, whoosh=whoosh, bell=bell, crowd=crowd, squeak=squeak, claps=claps, cur=cur, ex=ex))); LEVEL.update(sfx2.LEVEL2)
    import sfx3; S.update(sfx3.make3(dict(boom=boom, whoosh=whoosh, bell=bell, squeak=squeak, cur=cur, ex=ex))); LEVEL.update(sfx3.LEVEL3)
    import sfx4; S.update(sfx4.make4(dict(boom=boom, whoosh=whoosh, bell=bell, squeak=squeak, cur=cur, ex=ex, crowd=crowd, claps=claps, ah=ah, oh=oh))); LEVEL.update(sfx4.LEVEL4)
    import sfx5; S.update(sfx5.make5(S, dict(ex=ex, whoosh=whoosh))); LEVEL.update(sfx5.LEVEL5)
    import sfx6; S.update(sfx6.make6(S, dict(ex=ex))); LEVEL.update(sfx6.LEVEL6)
    import sfx7; S.update(sfx7.make7(S, dict(ex=ex))); LEVEL.update(sfx7.LEVEL7)
    import sfx8; S.update(sfx8.make8(S, dict(ex=ex))); LEVEL.update(sfx8.LEVEL8)
    import sfx9; S.update(sfx9.make9(S, dict(ex=ex))); LEVEL.update(sfx9.LEVEL9)
    return S
# target loudness per effect (short term K level, dB) - keeps the mix consistent at v=1
LEVEL = dict(bounce=-21, swish=-19, rim=-17, board=-18, slam=-9, whoosh=-21, whooshBig=-15, don=-11, impact=-8.5, riser=-15, reverse=-18, squeak=-25, click=-25, select=-18, cheer=-17, aww=-18, thunder=-10, zap=-15, ice=-16, shatter=-14, fire=-13, roar=-10.5, heartbeat=-15, teleport=-15, charge=-15, perfect=-16, tick=-25, whistle=-18, buzzer=-15, block=-11.5, steal=-16, fall=-16, dash=-17, drop=-10)
def trim(x):
    a = np.abs(x).max(1); th = a.max() * db(-52); i = np.nonzero(a > th)[0]; x = x[max(0, i[0] - 20):i[-1] + 1]; return fade(x, .0004, min(.05, len(x) / SR * .25))
def louden(x, lv):
    g = 1.
    for _ in range(7): # soft clip the crest until the loudness target is met (max +8 dB drive)
        y = np.stack([sat(x[:, c] * g, 1.) * .95 for c in (0, 1)], 1); y = limiter(y, .95); d = lv - klevel(y)
        if d < .3 or g > 2.6: break
        g *= db(d * .9)
    return y
PHONE_GAP = dict(bucket=3.5, rimBoom=2.2, don=8, drop=6, heartbeat=13, bounce=6, fall=7, board=6, block=5, roar=4.5, slam=2, impact=4, reveal=4, levelup=2.5, swat=4)
def presence(x, lv, gap):  # distortion harmonics so that sub heavy hits still read on a phone speaker
    want = lv - gap; have = klevel(hp(x, 350, 4))
    if have >= want: return x
    n = np.abs(x).max(); h = np.stack([bp(sat(x[:, c] / n, 7), 320, 3200) for c in (0, 1)], 1); g = np.sqrt(max(0, 10 ** (want / 10) - 10 ** (have / 10))) / 10 ** (klevel(hp(h, 350, 4)) / 20); return x + h * g
def build():
    out = {}
    for k, v in make().items():
        r = []
        for x in v: x = trim(st(x)); x = x * db(LEVEL[k] - klevel(x)); x = presence(x, LEVEL[k], PHONE_GAP.get(k, 7)); x = x * db(LEVEL[k] - klevel(x)); r.append(louden(x, LEVEL[k]) if np.abs(x).max() > .95 else x)
        out[k] = r
    return out
