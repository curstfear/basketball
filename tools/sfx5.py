"""Fifth batch: weight. Every big moment keeps the voice it got earlier and gets a recorded hit of its own underneath (tools/smp, CC0), a punch in the chest and a dense tail. Takes the finished dictionary, returns the replaced part"""
import os, subprocess
from synth import *
DIR = os.path.join(os.path.dirname(__file__), 'smp'); _c = {}
def smp(name, rate=1., lo=0, hi=0, d=0):
    """a recording from its first moment, resampled, filtered, cut to d seconds, peak 1"""
    if name not in _c:
        r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{DIR}/{name}.ogg', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout; x = np.frombuffer(r, np.float32).reshape(-1, 2).astype(float); a = np.abs(x).max(1); _c[name] = x[max(0, int(np.argmax(a > a.max() * .12)) - 30):]
    x = _c[name]
    if rate != 1.: n = int(len(x) / rate); x = np.stack([np.interp(np.arange(n) * rate, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    if d: x = x[:int(d * SR)]; x = fade(x, .0004, min(.6, d * .5))
    if lo: x = hp(x, lo)
    if hi: x = lp(x, hi)
    return norm(x, 1.)
def make5(S, H):
    ex, whoosh = H['ex'], H['whoosh']; n_ = lambda d: int(d * SR); N = {}
    # the punch: a pitch that falls into the floor, with harmonics a phone speaker can play
    def kick(f1, f0=230, d=.5, tau=.15, k=2.4, drop=.045): f = f0 * 0 + f1 + (f0 - f1) * np.exp(-T(d) / drop); return sat(sine(f) * env(d, .0006, tau, .02), k)
    def subd(f0, f1, d, tau): return sat(sine(ex(f0, f1, n_(d), .5)) * env(d, .004, tau), 1.8)
    def glue(x, k=1.5):  # parallel squeeze: the tail comes up, the first moment stays the loudest
        x = norm(st(x), 1.); a = uniform_filter1d(np.abs(x).max(1), n_(.012)); g = np.minimum(8., .32 / np.maximum(a, 1e-3) ** .72); sq = x * uniform_filter1d(g, n_(.006))[:, None]; sq *= endf(len(x), .3)[:, None]; w = .55 * min(1, .6 / (np.abs(sq).max() + 1e-9)); y = x + sq * w; return norm(np.stack([sat(y[:, c] / np.abs(y).max() * k, 1.2) for c in (0, 1)], 1), .95)
    def pw(base, gain, *parts, k=1.5, wet=0, dur=.9):
        x = mix((norm(st(base), 1.), 0, gain), *parts); return glue(verb(x, dur, wet, 4200, .012, min(dur, .8)) if wet else x, k)
    A = lambda name, over: N.__setitem__(name, [pw(S[name][i % len(S[name])], *r[0], **r[1]) for i, r in enumerate(over)]); R = lambda g, *p, **k: ((g, *p), k)
    # --- twelve dunks, twelve different bodies
    A('slam', [
        R(-3, (smp('slam2'), 0, -2), (smp('wslam3'), .004, -4), (kick(52, 260), 0, -2), wet=.2),  # wood and glass board takes a truck
        R(-3, (smp('mslam'), 0, -1), (smp('can4', .9), .006, -5), (kick(58, 300, tau=.12), 0, -3), wet=.18),  # chains, an iron gate
        R(-2, (smp('bang9'), 0, -3), (smp('sheet3', .8), .01, -5), (kick(49, 210, tau=.2), 0, -2)),  # spring and sheet metal
        R(-4, (smp('gong2', .75), 0, -2), (smp('far', 1.1, d=1.5), 0, -3), (kick(46, 180, .7, .22), 0, -3)),  # gong over far thunder
        R(-2, (smp('wslam1', .85), 0, -5), (kick(60, 240, .3, .08), 0, -5), (smp('can1', .92), .15, -1), (kick(50, 260, .6, .2), .15, -1), wet=.2),  # don, DON
        R(-1, (smp('slam4'), 0, -2), (smp('shot2'), 0, -8), (subd(160, 36, 1.1, .4), .01, -2)),  # 808
        R(-1, (smp('glassA'), .005, -4), (smp('bang1'), 0, -3), (kick(55, 320, tau=.13), 0, -2)),  # a shop window
        R(-2, (smp('bang6'), 0, -2), (smp('knock', .8), 0, -4), (kick(64, 340, .4, .1), 0, -2), wet=.3, dur=1.1),  # crack in a stairwell
        R(-1, (smp('door1'), 0, -5), (kick(65.4, 200, .25, .08), 0, -5), (smp('door4', .85), .22, -1), (kick(43.6, 220, .8, .26), .22, -1)),  # bass lick, the last note lands
        R(-1, (smp('can2'), .2, -2), (kick(48, 280, .7, .2), .2, -1), (smp('blade', .7), .2, -9)),  # silence, ting and a cannon
        R(-3, (smp('met8', .9), 0, -4), (smp('sheet6', .75), .0, -1), (smp('ring', .7), .11, -3), (kick(70, 300, .3, .08), 0, -5), (kick(50, 210, .5, .17), .11, -2)),  # iron on iron
        R(-1, (smp('chunky', 1., d=1.7), 0, -3), (kick(43.6, 190, .8, .28), 0, -2)),  # brass and a slow explosion
    ])
    # --- the blow in specials and saves: eight, never two alike
    A('impact', [
        R(-4, (smp('blast', .8), 0, -3), (kick(47, 260, .8, .25), 0, -1), wet=.25, dur=1.4), R(-4, (smp('can1', .8), 0, -1), (subd(150, 38, 1., .35), 0, -3), wet=.2, dur=1.3), R(-5, (smp('slam3', .8), 0, -1), (smp('sheet6', .7), .01, -5), (kick(55, 300), 0, -1), wet=.25, dur=1.2),
        R(-5, (smp('rockA', .75), .01, -4), (smp('far', 1., d=1.8), 0, -1), (kick(50, 220, .6, .2), 0, -2)), R(-4, (smp('bang3', .85), 0, 0), (smp('shot2'), 0, -7), (kick(62, 330, .5, .14), 0, -2), wet=.3, dur=1.4), R(-6, (smp('gong2', .6), 0, -2), (smp('door4', .7), 0, -2), (subd(120, 41, 1.2, .4), 0, -2)),
        R(-5, (smp('fw6', .8), 0, -1), (kick(45, 240, .8, .26), 0, -1), wet=.2, dur=1.2), R(-5, (smp('mslam', .75), 0, -1), (smp('chunky', 1.15, d=1.5), .01, -4), (kick(58, 280), 0, -2))])
    A('drop', [R(-2, (subd(190, 34, 1.4, .5), 0, 0), (smp('far', .9, d=1.7), 0, -3)), R(-2, (subd(240, 41, 1.1, .42), 0, 0), (smp('can2', .7), 0, -4)), R(-2, (subd(140, 37, 1.6, .55), 0, 0), (smp('chunky', .9, d=1.8), 0, -5)), R(-3, (subd(300, 46, 1., .36), .09, 0), (smp('slam7', .7), 0, -2), (smp('rockA', .8), .09, -4), wet=.2)])
    A('swat', [R(-4, (smp('slam1', 1.1), 0, -1), (kick(84, 380, .25, .07), 0, -3)), R(-8, (smp('met8', 1.1), 0, 0), (kick(58, 240, .45, .14), 0, -2), wet=.2), R(-9, (smp('bang6', 1.15), 0, 0), (smp('knock'), 0, -5), (kick(70, 300, .3, .09), 0, -4), wet=.25), R(-8, (smp('door1', 1.15), 0, 0), (smp('blade', .8), .005, -7), (kick(48, 260, .5, .17), .01, -1))])
    # --- street, menu and prizes
    A('hype', [R(0, (kick(60, 200, .4, .12), 0, -8), (smp('air', 1.2, 200), .0, -12)), R(0, (kick(58, 180, .5, .16), .36, -5)), R(0, (smp('fw6'), .1, -9), (kick(65, 190, .3, .1), 0, -7)), R(0, (smp('can1', 1.1), 0, -7), (smp('can1', .95), .48, -3), (kick(49, 220, .6, .18), .48, -3)), R(0, *[(kick(f, 210, .35, .1), t, -7) for f, t in ((62, 0), (62, .36), (52, .72))])])
    bodies = [('wslam1', 1.), ('door4', 1.15), ('slam4', 1.1), ('whit8', .8), ('sheet3', 1.2), ('knock', .9), ('door1', 1.1)]
    A('stamp', [R(-1, (smp(b, r), 0, -1), (kick(72 + 4 * i, 260, .3, .08), 0, -3)) for i, (b, r) in enumerate(bodies)])
    A('taskFull', [R(0, (kick(f, 300, .22, .06), 0, -6), (smp(b, 1.2), 0, -8)) for f, b in ((82, 'thud'), (92, 'whit8'), (78, 'door4'), (98, 'slam4'), (87, 'knock'))])
    A('go', [R(0, (smp('slam6', 1.05), 0, -2), (kick(66, 280, .35, .1), 0, -2)), R(0, (smp('mslam', 1.1), 0, -2), (kick(73, 300, .35, .1), 0, -2))])
    A('buy', [R(0, (smp('door4', 1.1), 0, -4), (kick(70, 260, .3, .09), 0, -4)), R(0, (smp('mhit5'), 0, -4), (kick(62, 240, .35, .1), 0, -4))])
    A('cardIn', [R(0, (kick(110, 300, .12, .03), .1, -6), (smp('thud', 1.4), .1, -8))] * 1 + [R(0, (kick(96 + 9 * i, 280, .12, .03), .08 + .02 * i, -6), (smp('whit8', 1.3 - .1 * i), .08 + .02 * i, -8)) for i in range(3)])
    A('chestLand', [R(0, (smp('wslam1', .8), 0, 0), (kick(58, 220, .4, .12), 0, -2)), R(0, (smp('door1', .8), 0, 0), (kick(52, 200, .45, .13), 0, -2)), R(0, (smp('wslam3', .8), 0, 0), (kick(64, 240, .4, .11), 0, -2))])
    A('chestRock', [R(0, (smp('thud', r), 0, -3), (kick(80 * r, 200, .16, .04), 0, -6)) for r in (1., 1.15, .9, 1.25)])
    A('chestCoins', [R(0, (smp('bang9', 1.1), .02, -4), (kick(60, 280, .5, .16), .02, -2)), R(0, (smp('mslam', .9), .02, -3), (kick(65, 260, .5, .15), .02, -2)), R(0, (smp('shot2', .8), .02, -5), (kick(55, 330, .4, .13), .02, -2)), R(0, (smp('door4', .8), .02, -3), (kick(58, 240, .5, .16), .28, -2))])
    A('chestItem', [R(0, (smp('gong2', .8), .02, -4), (smp('far', 1.1, d=1.6), .12, -4), (kick(49, 240, .8, .25), .12, -2)), R(0, (smp('mslam', .85), .02, -5), (smp('can1', .85), .53, -2), (kick(52, 260, .8, .24), .53, -1)), R(0, (smp('glassB', .8), .5, -6), (smp('bang6', .85), .5, -2), (kick(55, 300, .7, .22), .5, -1))])
    A('reveal', [R(-1, (smp('can1', .85), .74, -1), (smp('far', .95, d=1.9), .74, -3), (kick(43.6, 240, 1., .32), .74, 0)), R(-1, (smp('gong1', .7), .55, -4), (smp('chunky', 1., d=2.1), .55, -3), (kick(49, 220, 1., .32), .55, 0)), R(-1, (smp('slam3', .75), .64, -2), (subd(180, 44, 1.2, .42), .64, 0), *[(kick(62, 260, .22, .07), k * .2, -6) for k in range(3)]), R(-1, (smp('gong2', .55), 0, -1), (subd(130, 41, 1.4, .45), 0, -2), (smp('bang3', .7), 1., -3), (kick(55, 260, .8, .25), 1., -1))])
    A('levelup', [R(0, (kick(43.6, 230, .8, .26), .255, -1), (smp('bang9', .85), .255, -5)), R(0, (kick(49, 260, .8, .24), .24, -1), (smp('fw6', .9), .24, -5)), R(0, (kick(55, 220, .7, .22), .27, -1), (smp('can4', .9), .27, -5)), R(0, (kick(41.2, 240, .9, .28), .225, -1), (smp('slam3', .85), .225, -4))])
    # --- the flow
    A('flowIn', [R(-1, (smp('air', .9, 90, d=1.2), .2, -5), (smp('blast', .7), .48, -2), (kick(44, 260, 1., .32), .48, 0)), R(-1, (smp('air', 1.1, 90, d=1.1), .24, -5), (smp('can1', .75), .48, -1), (subd(210, 41, 1.2, .42), .48, 0)), R(-1, (smp('air', .75, 90, d=1.4), .16, -5), (smp('chunky', .9, d=2.), .48, -2), (kick(39, 230, 1.1, .34), .48, 0))])
    A('flowUp', [R(0, (smp('bang6'), .1, -4), (kick(62, 280, .5, .15), .1, -2)), R(0, (smp('fw6', 1.1), .1, -4), (kick(70, 300, .5, .14), .1, -2))]); A('flowOut', [R(0, (smp('glassA', .85), 0, -5), (subd(200, 38, .8, .28), 0, -1)), R(0, (smp('glassB', .8), 0, -5), (smp('slam7', .8), 0, -3), (subd(170, 42, .8, .26), 0, -2))])
    # --- speed: air you can feel, not hiss
    gust = lambda r, d: tv(noise(d), ex(60, 190 * r, 20), ex(420, 1500 * r, 20)) * np.hanning(n_(d)) ** .8
    A('dash', [R(-1, (gust(r, .34), 0, -1), (kick(70 * r, 170, .28, .08), .03, -3)) for r in (1, 1.15, .88, 1.3, .95)]); A('whooshBig', [R(-1, (gust(r, .8), .05, 0), (subd(95 * r, 46 * r, .8, .3), .22, -3), (smp('air', 1.5 * r, 60, d=.9), .05, -7)) for r in (1, .85, 1.15, .75, 1.05)])
    A('launch', [R(0, (gust(r, .26), 0, -3), (smp('thud', 1.1 * r), 0, -6)) for r in (1, 1.1, .92, 1.2)]); A('land', [R(0, (smp(b, r), 0, -2), (kick(66 * r, 180, .22, .06), 0, -2)) for b, r in (('thud', 1.), ('whit8', .8), ('door4', .95))]); A('slip', [R(0, (smp('wslam1', .9 + .1 * i), .16, -2), (kick(58 + 5 * i, 200, .35, .1), .16, -2)) for i in range(3)]); A('snatch', [R(0, (smp(b, r), 0, -5), (kick(88 * r, 320, .2, .05), 0, -4)) for b, r in (('slam4', 1.3), ('knock', 1.2), ('shot2', 1.), ('whit8', 1.2))])
    A('pure', [R(0, (kick(f, 260, .5, .17), 0, -4), (smp('fw6', r), 0, -11)) for f, r in ((65, 1.), (58, 1.15), (73, .9), (55, 1.05))])
    for m, f in (('mvCross', 92), ('mvLegs', 100), ('mvBehind', 88), ('mvSpin', 84), ('mvStep', 80), ('mvHesi', 96)): A(m, [R(0, (kick(f * r, 240, .16, .045), 0, -5), (smp('thud', 1.3 * r), 0, -9)) for r in (1, 1.1, .92, 1.18)[:len(S[m])]])
    # --- every special skill gets something heavy of its own kind
    two = lambda name, a, b: A(name, [R(-1, *a), R(-1, *b)])
    two('sFire', ((smp('blast', 1.1), 0, -3), (kick(55, 240, .6, .2), 0, -2)), ((smp('bang1', .8), 0, -2), (kick(62, 260, .6, .18), 0, -2)))
    two('sIce', ((smp('glassA', 1.1), 0, -3), (smp('mhit4', 1.1), 0, -6), (kick(70, 300, .4, .12), 0, -2)), ((smp('glassB'), 0, -3), (smp('bang6', 1.1), 0, -7), (kick(62, 280, .4, .13), 0, -2)))
    two('sVolt', ((smp('shot2', 1.1), 0, -2), (kick(66, 420, .4, .12), 0, -2)), ((smp('fw6', 1.2), 0, -3), (kick(74, 460, .4, .11), 0, -2)))
    two('sShade', ((smp('far', .9, d=1.3), 0, -1), (subd(140, 44, .9, .3), 0, -2)), ((smp('gong2', .5), 0, -3), (subd(110, 39, 1., .33), 0, -2)))
    two('sStone', ((smp('rockA', .8), 0, -2), (smp('can4', .8), 0, -4), (kick(48, 200, .6, .2), 0, -1)), ((smp('slam7', .75), 0, -2), (smp('rockA', 1.), .04, -4), (kick(44, 190, .7, .22), 0, -1)))
    two('sWind', ((smp('air', 1.2, 60, d=1.), 0, -2), (gust(1, .7), 0, -1), (kick(58, 150, .5, .17), .1, -4)), ((smp('air', .95, 60, d=1.1), 0, -2), (gust(.8, .8), 0, -1), (kick(52, 150, .5, .18), .12, -4)))
    two('sPetal', ((gust(1.2, .6), 0, -4), (kick(82, 220, .4, .13), .02, -5)), ((gust(1.4, .55), 0, -4), (kick(73, 220, .4, .14), .02, -5)))
    two('sChain', ((smp('sheet3'), 0, -3), (smp('mslam', .9), 0, -4), (kick(60, 240, .4, .13), 0, -3)), ((smp('ring', .7), 0, -3), (smp('met9', .8), .06, -4), (kick(55, 230, .4, .14), 0, -3)))
    two('sBlade', ((smp('blade', .8), .0, -5), (gust(1.6, .3), 0, -2), (kick(74, 380, .35, .1), .03, -3)), ((smp('mhit4', .8), 0, -5), (gust(1.4, .3), 0, -2), (kick(66, 360, .35, .11), .03, -3)))
    two('sGlass', ((smp('glassB', .9), 0, -3), (smp('mhit5', .9), 0, -6), (kick(68, 300, .4, .12), 0, -3)), ((smp('glassA', .8), 0, -3), (smp('knock', .9), 0, -6), (kick(60, 280, .4, .13), 0, -3)))
    two('sClock', ((smp('gong1', .6), .42, -4), (kick(52, 180, .7, .22), .42, -2)), ((smp('gong1', .72), .42, -4), (kick(46, 180, .7, .24), .42, -2)))
    two('sBeast', ((smp('slam3', .8), 0, -3), (kick(58, 220, .5, .17), 0, -2)), ((smp('can4', .75), 0, -3), (kick(52, 210, .5, .18), 0, -2)))
    two('sVoid', ((subd(180, 36, 1.3, .45), .33, 0), (smp('far', .8, d=1.6), .33, -3)), ((subd(230, 41, 1.2, .42), .33, 0), (smp('gong2', .5), .33, -4)))
    two('sPop', ((smp('bang9', 1.1), 0, -2), (kick(64, 300, .4, .13), 0, -2)), ((smp('fw6'), 0, -2), (kick(56, 280, .45, .15), 0, -2)))
    # --- the ball goes in: net crack over a punch, every made shot. six bodies
    crack = lambda r, d=.16: mix((bp(noise(d), 700 * r, 5200 * r) * env(d, .0005, .03), 0, -5), (bp(noise(.3), 260 * r, 1100 * r) * env(.3, .004, .07), .012, -4))
    N['bucket'] = [pw(crack(r), -4, *p, wet=.16, dur=.8, k=1.8) for r, p in (
        (1., ((kick(56, 300, .5, .16), 0, 0), (smp('wslam3', 1.1), 0, -6))), (1.15, ((kick(62, 340, .45, .14), 0, 0), (smp('slam4', .95), 0, -5))), (.88, ((subd(170, 42, .8, .26), 0, 0), (smp('shot2', .9), 0, -7))),
        (1.05, ((kick(50, 280, .55, .18), 0, 0), (smp('knock', .8), 0, -4))), (.95, ((kick(66, 320, .4, .12), 0, -1), (smp('sheet3', 1.1), 0, -8), (smp('thud', .9), 0, -3))), (1.1, ((kick(53, 360, .5, .17), 0, 0), (smp('door4', 1.), 0, -5))))]
    # --- what the hoop does right after a dunk: the rim and the pole take the second blow and shake. five bodies
    rattle = lambda f, d=.7, hz=17: modal(d, [(f, 1, .22, 0), (f * 2.32, .7, .15, 1), (f * 3.87, .45, .1, 2), (f * 5.1, .3, .07, 0)]) * (.55 + .45 * np.sign(np.sin(2 * np.pi * hz * T(d))))[:n_(d)]
    N['rimBoom'] = [pw(smp(b, r), g, (rattle(f, hz=hz), .03, -9), *p, wet=.24, dur=1.3, k=2.) for b, r, g, f, hz, p in (
        ('can1', .7, -2, 176, 17, ((kick(43, 260, .9, .3), 0, 0), (smp('blast', .75), 0, -4))), ('mslam', .65, -1, 148, 14, ((subd(190, 36, 1.2, .42), 0, 0), (smp('rockA', .8), .02, -5))),
        ('slam3', .7, -1, 196, 20, ((kick(47, 300, .8, .28), 0, 0), (smp('far', 1.05, d=1.5), 0, -4))), ('gong2', .62, -4, 131, 12, ((kick(41, 240, 1., .32), 0, 0), (smp('can4', .7), 0, -3))),
        ('sheet6', .65, -2, 165, 23, ((kick(50, 320, .8, .26), 0, 0), (smp('bang3', .75), 0, -2))))]
    return N
LEVEL5 = dict(bucket=-11.8, rimBoom=-9, slam=-7.6, impact=-8.8, drop=-9.6, swat=-12, hype=-14.5, stamp=-14, taskFull=-17.5, go=-14.5, buy=-14.5, cardIn=-21, chestLand=-13.5, chestRock=-19, chestCoins=-11.8, chestItem=-10.8, reveal=-9.3, levelup=-11.8, flowIn=-9.4, flowUp=-14, flowOut=-12, dash=-16.5, whooshBig=-14, launch=-18, land=-18, slip=-14.5, snatch=-15, pure=-14,
    mvCross=-19, mvLegs=-20, mvBehind=-19, mvSpin=-18.5, mvStep=-18.5, mvHesi=-20.5, sFire=-12.5, sIce=-13, sVolt=-13, sShade=-13.5, sStone=-12, sWind=-14, sPetal=-15, sChain=-13.5, sBlade=-13.5, sGlass=-13.5, sClock=-13.5, sBeast=-12.5, sVoid=-12.5, sPop=-12.5)
