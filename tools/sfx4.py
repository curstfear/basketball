"""Fourth batch: dunks that never sound alike, the crowd after them, tasks and chests. Merged last by sfx.build(), overrides slam, reveal, levelup"""
from synth import *
def make4(H):
    R = lambda a, b: rng.uniform(a, b); boom, whoosh, bell, squeak, cur, ex, crowd, claps = (H[k] for k in ('boom', 'whoosh', 'bell', 'squeak', 'cur', 'ex', 'crowd', 'claps')); S = {}
    n_ = lambda d: int(d * SR); click = lambda lo, hi, tau: bp(noise(.05), lo, hi) * env(.05, .0003, tau)
    pl = lambda f, d=.5, tau=.13, br=5200: lp(sum(saw(f * 2 ** (c / 1200), n_(d), R(0, 1)) for c in (-9, 0, 8)) * .33, br, 1) * env(d, .002, tau)
    rim = lambda r, d, k=1: modal(d, [(f * r, a, t * k, R(0, 6)) for f, a, t in ((312, .9, .22), (538, 1, .3), (547, .6, .27), (884, .8, .34), (1396, .55, .26), (2050, .4, .17), (2790, .28, .12))])
    out = lambda d, w, b, *p: norm(limiter(verb(mix(*p), d, w, b, .014, min(d, .7)), .95), .93)
    links = lambda n, d, g=0: [(st(modal(.2, [(R(1500, 2700), 1, .03, 0), (R(3200, 5600), .8, .022, 1), (R(6000, 8200), .4, .012, 2)]), R(-.7, .7)), t, R(-8, 0) + g) for t in np.sort(rng.uniform(0, d, n))]
    shards = lambda n, d: [(st(modal(.35, [(R(2300, 8600), 1, R(.012, .07), R(0, 6))]), R(-.9, .9)), .01 + R(0, 1) ** 1.8 * d, R(-13, -3)) for _ in range(n)]
    taiko = lambda f, d=.7: sat(sine(ex(f * 2.1, f, n_(d), .4)) * env(d, .001, .15), 1.6) + modal(d, [(f * 2.3, .4, .1, 0), (f * 3.6, .25, .06, 1)])
    # --- a dunk: twelve different things happen to the ring
    twang = lambda f, d: sine(f * (1 + .22 * np.exp(-T(d) / .16) * np.sin(2 * np.pi * 15 * T(d)))) * env(d, .001, .24)
    slap = lambda f, d: sat(pl(f, d, .13, 1800) * 1.4 + modal(d, [(f, .7, .22, 0), (f * 2, .3, .1, 1)]), 1.8)
    brass = lambda fs, d: sum(haas(lp(saw(f * 2 ** (c / 1200), n_(d), R(0, 1)), 3800, 1), 9) for f in fs for c in (-7, 7)) * np.interp(T(d), [0, .012, .08, d * .6, d], [0, 1, .62, .5, 0])[:, None] * .2
    S['slam'] = [
        out(.8, .2, 7000, (modal(.8, [(96, .9, .16, 0), (171, 1, .13, 1), (268, .7, .1, 2), (433, .4, .07, 0)]), 0, 0), (click(900, 5000, .008), 0, -3), *[(modal(.1, [(R(380, 900), 1, .02, 0)]), .06 + k * .043, -7 - k * 1.6) for k in range(9)]),  # the backboard shakes
        out(.8, .2, 9000, (click(600, 6000, .012), 0, -1), *links(34, .5), (boom(180, 90, .16, .035), 0, -3)),  # chain net
        out(1., .2, 6000, (haas(twang(233, 1.), 7), .02, 0), (norm(rim(.8, .8)), 0, -4), (click(1200, 6000, .006), 0, -4)),  # the ring twangs like a spring
        out(2.2, .3, 6000, (modal(1.9, [(118, .7, .7, 0), (187, .8, .6, 1), (263, .7, .55, 2), (391, .55, .5, 0), (612, .4, .4, 1), (987, .3, .28, 2), (1460, .2, .2, 0)]) * np.interp(T(1.9), [0, .05, .2, 1.9], [.6, 1, .9, .8]), 0, 0), (click(300, 2400, .015), 0, -5)),  # gong
        out(1., .22, 4500, (taiko(74), 0, -2), (click(700, 3500, .008), 0, -9), (taiko(92), .15, 0), (click(900, 4500, .01), .15, -6)),  # don-don
        out(.5, .1, 9000, (sat(sine(ex(150, 41, n_(.95), .35)) * env(.95, .001, .32), 2.2), 0, 0), (click(2500, 9000, .004), 0, -3), (norm(rim(1.5, .3, .3)), 0, -10)),  # a sliding 808
        out(1.2, .25, 11000, (hp(noise(.09), 1700) * env(.09, .0002, .014), 0, -1), *shards(46, .6), (norm(rim(1.1, .5, .6)), 0, -7)),  # glass
        out(.6, .3, 8000, (sat(bp(noise(.22), 700, 7500) * env(.22, .0004, .045), 2.5), 0, -2), (modal(.2, [(196, 1, .05, 0), (287, .7, .04, 1)]), 0, 0), (norm(claps(.26, 16)), .012, -6)),  # a snare crack
        out(.6, .14, 6000, (slap(87.3, .5), 0, 0), (slap(130.8, .4), .11, -1), (slap(174.6, .6), .22, 0), (click(1800, 7000, .005), 0, -8), (click(1800, 7000, .005), .22, -6)),  # slap bass lick
        out(1.6, .34, 11000, (tv(noise(.16), ex(700, 5000, 20), ex(2500, 13000, 20)) * np.linspace(0, 1, n_(.16)) ** 2, 0, -7), (modal(1.5, [(1244.5, 1, .42, 0), (1864.7, .55, .36, 1), (3136, .35, .22, 2), (4980, .2, .12, 0)]), .2, -1), (click(1500, 7000, .005), .2, -4)),  # breath in, one clear ting
        out(.7, .16, 5000, (boom(210, 88, .3, .06, .02, 1.8), 0, 0), (norm(rim(.62, .7, .8)), .004, -3), *[(norm(rim(R(1.1, 1.7), .1, .2)), .07 + k * .055, -8 - k * 2) for k in range(6)]),  # rubber on iron
        out(1.3, .26, 7000, (brass((174.6, 261.6, 349.2, 523.3), .55), 0, 0), (taiko(82, .5), 0, -5)),  # brass stab
    ]
    # --- the street answers: five ways
    horn = lambda d: sum(haas(sat(saw(np.interp(T(d), [0, .04, d], [f * .94, f, f * .985])) * .8, 2), 7) for f in (466.2, 587.3, 698.5)) * .3 * np.interp(T(d), [0, .015, d - .06, d], [0, 1, .9, 0])[:, None]
    ooh = lambda d, lo, hi, c: norm(crowd(d, 16, (lo, hi), c, H['oh']))
    def whistle(f): t = T(.55); return sine(np.interp(t, [0, .12, .2, .4, .55], [f, f * 1.5, f * 1.1, f * 1.7, f * 1.2])) * np.interp(t, [0, .03, .14, .19, .24, .5, .55], [0, 1, .8, .1, 1, .8, 0])
    S['hype'] = [
        out(1.2, .22, 6000, (ooh(1.3, 150, 300, [(0, 1), (.3, 1.3), (1, .9)]), 0, 0), (norm(claps(1.2, 60)), .2, -9)),
        out(1.1, .25, 7000, (horn(.13), 0, -2), (horn(.13), .18, -2), (horn(.6), .36, 0)),
        out(1., .2, 9000, (norm(claps(1.4, 150)), 0, 0), (st(whistle(1750), -.4), .15, -7), (st(whistle(2100), .5), .5, -9)),
        out(1., .22, 5000, *[(taiko(f, .4), t, g) for t, f, g in ((0, 98, 0), (.16, 98, -4), (.32, 131, -1), (.4, 131, -4), (.48, 98, 0))], (norm(claps(.3, 30)), .48, -5)),
        out(1.2, .22, 6000, (ooh(.34, 190, 330, [(0, 1), (1, .85)]), 0, 0), (ooh(.34, 190, 330, [(0, 1.1), (1, .9)]), .36, 0), (ooh(.7, 200, 360, [(0, 1.25), (1, .95)]), .72, 1), (norm(claps(.6, 60)), .72, -8)),
    ]
    # --- tasks: a rubber stamp on paper, each time with another little tune
    paper = lambda d, lo=900, hi=7500: bp(noise(d), lo, hi, 1) * np.hanning(n_(d)) * (.4 + .6 * np.abs(np.interp(np.arange(n_(d)), np.linspace(0, n_(d), 26), rng.uniform(-1, 1, 26))))
    stamp = lambda r: mix((modal(.16, [(176 * r, 1, .03, 0), (298 * r, .7, .022, 1), (520 * r, .35, .012, 2)]), 0, 0), (click(500, 3800, .007), 0, -6), (paper(.12), .03, -12))
    mal = lambda f: modal(.7, [(f, 1, .16, 0), (f * 3.93, .28, .05, 1), (f * 9.2, .1, .015, 2)]); harp = lambda f: modal(.9, [(f, 1, .28, 0), (f * 2, .45, .18, 1), (f * 3, .2, .1, 2)]); chip = lambda f: lp(square(f, n_(.11)), 6000, 1) * env(.11, .001, .05) * .6; koto = lambda f: pl(f, .6, .12, 7500)
    TUNES = [(mal, (523.3, 659.3, 784)), (harp, (587.3, 880, 1174.7)), (chip, (659.3, 784, 1046.5, 1318.5)), (koto, (440, 523.3, 659.3)), (mal, (784, 587.3, 880)), (lambda f: bell(f, .5), (1046.5, 1568)), (harp, (698.5, 880, 1046.5, 1396.9))]
    S['stamp'] = [out(.7, .18, 9000, (stamp(R(.88, 1.15)), 0, 0), *[(st(v(f), -.3 + .2 * k), .09 + k * .075, -5) for k, f in enumerate(fs)]) for v, fs in TUNES]
    S['cardIn'] = [out(.3, .1, 9000, (paper(d, lo, hi), 0, 0), (click(900, 5200, .006), d * .8, -2), (modal(.07, [(f, 1, .012, 0)]), d * .8, -7)) for d, lo, hi, f in ((.16, 900, 8000, 420), (.22, 600, 5500, 330), (.12, 1400, 9500, 520), (.19, 800, 7000, 610))]
    S['taskFull'] = [out(.5, .16, 10000, (click(1800, 7000, .004), 0, -6), *[(st(v(f), .3 * k - .15), k * .06, -3) for k, f in enumerate(fs)]) for v, fs in ((mal, (880, 1318.5)), (harp, (784, 1174.7)), (koto, (659.3, 987.8)), (chip, (1046.5, 1568)), (mal, (1174.7, 880, 1568)))]
    # --- small buttons that had no voice at all
    S['swap'] = [out(.2, .08, 9000, (whoosh(.16, .4, 900 * r, 5200 * r), 0, 0), (click(1200, 6000, .004), .09, -5)) for r in (1, 1.15, .88)]
    S['back'] = [out(.2, .08, 7000, (modal(.08, [(520 * r, 1, .014, 0), (910 * r, .5, .009, 1)]), 0, 0), (modal(.08, [(390 * r, 1, .016, 0), (690 * r, .5, .01, 1)]), .055, -1)) for r in (1, 1.07)]
    S['go'] = [out(.6, .18, 8000, (stamp(1.1), 0, 0), (whoosh(.34, .35, 500, 5200), .02, -4), (koto(f), .07, -4), (koto(f * 1.5), .14, -4)) for f in (392, 440)]
    S['deny'] = [out(.25, .08, 4000, *[(modal(.12, [(f, 1, .03, 0), (f * 1.52, .5, .02, 1)]), t, 0) for t, f in ((0, 233 * r), (.09, 185 * r))]) for r in (1, 1.08)]
    # --- chests
    wood = lambda r, d=.25: modal(d, [(128 * r, 1, .06, 0), (221 * r, .8, .045, 1), (367 * r, .5, .03, 2), (612 * r, .3, .016, 0)])
    S['chestLand'] = [out(.5, .16, 5000, (wood(r), 0, 0), (click(400, 2800, .012), 0, -7), *[(modal(.12, [(R(1700, 3400), 1, .02, 0)]), .02 + R(0, .09), -11) for _ in range(6)], (wood(r * 1.15) * .5, .11, -3)) for r in (1, .85, 1.18)]
    S['chestRock'] = [out(.3, .1, 6000, (wood(r, .12) * .8, 0, -3), *links(5, .09, -8)) for r in (1.2, 1.35, 1.5, 1.1)]
    creak = lambda d, a, b: bp(np.sign(np.sin(2 * np.pi * phase(ex(a, b, n_(d))))) * .5 * (1 + .5 * noise(d)), 500, 3800) * np.hanning(n_(d))
    latch = mix((click(1500, 7000, .005), 0, 0), (modal(.12, [(1820, 1, .02, 0), (3100, .6, .012, 1)]), .004, -3))
    pour = lambda n, d: [(st(modal(.3, [(R(2400, 3300), 1, R(.03, .07), 0), (R(5000, 7600), .5, .03, 1)]), R(-.7, .7)), R(0, 1) ** .8 * d, R(-10, -2)) for _ in range(n)]
    gliss = lambda fs, dt, v: [(st(v(f), -.6 + 1.2 * k / len(fs)), k * dt, -4) for k, f in enumerate(fs)]; at = lambda t, L: [(x, t + a, g) for x, a, g in L]; pad = lambda fs, d=1.3: sum(haas(pl(f, d, .45, 3600), 12) for f in fs) * .5
    P5 = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5, 1568, 1760, 2093]; choir = lambda c: norm(crowd(1.5, 12, (240, 420), c, H['ah'], .1))
    S['chestCoins'] = [out(1., .24, 11000, (latch, 0, -3), (creak(.24, 70, 130), .03, -12), *at(.2, pour(40, .75)), *at(.22, gliss(P5[:6], .05, mal))), out(1.1, .25, 11000, (latch, 0, -3), *at(.1, gliss(P5[2:], .035, harp)), *at(.36, pour(46, .6))),
        out(.8, .16, 9000, (latch, 0, -3), *at(.1, gliss((523.3, 659.3, 784, 1046.5, 784, 1046.5, 1318.5), .07, chip)), *at(.3, pour(26, .6))), out(1., .24, 10000, (latch, 0, -3), (creak(.3, 110, 60), .02, -12), *at(.28, pour(60, .9)), (pad((261.6, 392, 659.3)), .28, -10))]
    S['chestItem'] = [out(1.8, .34, 9000, (latch, 0, -3), (choir([(0, 1), (.5, 1.12), (1, 1.12)]), .12, 0), *at(.2, gliss(P5[4:], .05, lambda f: bell(f, .5)))), out(1.6, .3, 9000, (latch, 0, -3), *at(.1, gliss((392, 523.3, 659.3, 784, 1046.5), .085, koto)), (pad((261.6, 329.6, 523.3, 784)), .53, -3), (bell(2093, .8), .53, -7)),
        out(1.8, .32, 11000, (latch, 0, -3), (tv(noise(.5), ex(900, 5000, 20), ex(3000, 14000, 20)) * np.linspace(0, 1, n_(.5)) ** 2, .05, -9), *at(.5, shards(30, .7)), *at(.5, gliss((1318.5, 987.8, 1568, 1975.5), .09, harp)))]
    # --- a new fighter: four entrances, a level: four tunes
    S['reveal'] = [out(2., .3, 7000, *[(taiko(f, .4), t, g) for t, f, g in ((0, 98, -6), (.18, 98, -4), (.34, 110, -3), (.48, 123, -2), (.6, 131, 0))], (brass((174.6, 261.6, 349.2, 440, 523.3), 1.2), .74, 1), (modal(1.6, [(2793.8, .4, .5, 0), (4186, .3, .35, 1)]), .74, -8)),
        out(2.2, .34, 9000, *gliss(P5, .055, harp), (choir([(0, .9), (.4, 1), (1, 1)]), .55, 0), (pad((261.6, 392, 523.3, 659.3), 1.8), .62, -3)),
        out(1.4, .24, 9000, *[(haas(pl(f, .2, .08), 8), k * .1, -3) for k, f in enumerate((349.2, 349.2, 523.3, 466.2, 523.3, 698.5))], *[(norm(claps(.3, 10)), k * .2 + .1, -8) for k in range(3)], (pad((349.2, 440, 523.3, 698.5), 1.6), .64, 0), (sine(ex(130, 44, n_(.8), .3)) * env(.8, .001, .28), .64, 0)),
        out(2.2, .36, 10000, (modal(2., [(131, .7, .8, 0), (208, .7, .7, 1), (311, .6, .6, 2), (523, .4, .45, 0)]), 0, -2), *at(.35, gliss((440, 523.3, 587.3, 880, 1174.7), .13, koto)), (pad((220, 329.6, 440, 587.3), 1.5), 1., -4))]
    S['levelup'] = [out(1., .24, 9000, *gliss(fs, dt, v), (harp(fs[-1] * 2), dt * len(fs), -7), (pad([f / 2 for f in fs[-3:]], .9), dt * (len(fs) - 1), -6)) for fs, dt, v in (((349.2, 466.2, 523.3, 698.5), .085, koto), ((523.3, 659.3, 784, 1046.5, 1318.5), .06, chip), ((587.3, 880, 740, 1174.7), .09, mal), ((440, 659.3, 880, 1318.5), .075, harp))]
    # --- the flow: a body catching fire, three ways; one more tail; the fire going out
    def ignite(r, ch): n = n_(.5); return (tv(noise(.5), ex(200, 1400, 20) * r, ex(900, 9000, 20)) * np.linspace(0, 1, n) ** 2.2, 0, -5), (tv(noise(1.3), cur([(0, 200), (.2, 300), (1, 90)], 20), cur([(0, 6500), (.25, 2600), (1, 500)], 20)) * env(1.3, .004, .32), .48, -3), (sat(sine(ex(190 * r, 52 * r, n_(.8), .4)) * env(.8, .001, .22), 1.8), .48, -1), (pad(ch, 1.3), .5, -4), (haas(sat(saw(np.full(n_(1.), 65.4 * r)) * (1 + .6 * np.sin(2 * np.pi * 27 * T(1.))), 2) * np.interp(T(1.), [0, .05, .4, 1.], [0, 1, .5, 0]), 11), .5, -13)
    S['flowIn'] = [out(1.6, .3, 8000, *ignite(r, ch)) for r, ch in ((1, (220, 329.6, 440, 523.3)), (1.12, (246.9, 370, 493.9, 587.3)), (.9, (196, 293.7, 392, 466.2)))]
    S['flowUp'] = [out(.8, .24, 9000, (whoosh(.45, .4, 300, 4200), 0, 0), (harp(f), .12, -6), (harp(f * 1.5), .2, -6)) for f in (440, 523.3)]
    S['flowOut'] = [out(1., .28, 7000, (tv(noise(.8), ex(1800, 120, 20), ex(9000, 700, 20)) * env(.8, .002, .2), 0, -1), *shards(18, .4), (sine(ex(420 * r, 70, n_(.6))) * env(.6, .002, .18), 0, -5)) for r in (1, 1.2)]
    return S
LEVEL4 = dict(slam=-12.5, hype=-16, stamp=-17, taskFull=-20, swap=-25, back=-24, go=-17, deny=-21, cardIn=-23, chestLand=-17, chestRock=-22, chestCoins=-14, chestItem=-13.5, reveal=-12.5, levelup=-15, flowIn=-12.5, flowUp=-18, flowOut=-15)
