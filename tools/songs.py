"""Original soundtrack. python3 tools/songs.py [id ...] -> assets/audio/m_<id>.mp3 and entries in src/audio-map.json
Ten pieces, each with its own tempo, key, groove and instruments. Every one starts on a full bar and loops on the sample."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from kit import *
def hum(s, bus, f, bars, steps, g, pan=0, n=3):  # round robin one-shots with loose timing
    for b in bars:
        for q, k in enumerate(steps): k, v = k if isinstance(k, tuple) else (k, 0); s.put(bus, f(i=(q + b) % n), b, k, g + v, pan, .0025)
def fill(s, x, bar, steps, g0=-10, up=1.3, bus='drums'):
    for q, k in enumerate(steps): s.put(bus, x, bar, k, g0 + q * up)
def rise(s, bar, steps=16, g=-6): s.put('fx', sweep(steps * s.s16), bar, 16 - steps, g)

def drift():  # drift phonk, 156, C# minor: galloping cowbell over a broken distorted kick, organ stabs
    s = Song(156, 32, seed=11); D = scale(73, 'minor'); K = kick(51.9, 190, .13, 5., 1.); C = clap(.25); B = scale(37, 'minor')
    mel = [[(0, 0), (2, 0), (3, 4), (5, 0), (6, 3), (8, 2), (10, 0), (11, 2), (13, 1), (14, -1)], [(0, 0), (2, 0), (3, 5), (5, 0), (6, 4), (8, 2), (10, 3), (12, 4), (14, 2)], [(0, -2), (2, -2), (3, 4), (5, -2), (6, 3), (8, 2), (10, 0), (11, 2), (13, 3), (14, 4)], [(0, 4), (3, 3), (6, 2), (8, 1), (10, 2), (11, 1), (12, -1), (14, 1), (15, 2)]]
    hi = [[(0, 7), (3, 7), (6, 9), (8, 8), (11, 7), (14, 6)], [(0, 5), (3, 5), (6, 7), (8, 6), (11, 4), (14, 5)], [(0, 4), (3, 4), (6, 7), (8, 6), (11, 5), (14, 4)], [(0, 8), (2, 6), (4, 4), (6, 8), (8, 6), (10, 4), (12, 8), (13, 9), (14, 8)]]
    root = [0, 0, -2, -3]; kp = [(0, 3, 6, 10), (0, 3, 8, 11, 14), (0, 3, 6, 10), (0, 3, 6, 9, 12, 14)]
    for b in range(32):
        sec, q = b // 8, b % 4; quiet = 16 <= b < 20; r = root[q]
        if not quiet: s.kick(K, b, kp[q]); s.hits('drums', C, b, (4, 12), -2.5)
        else: s.kick(K, b, (0,)); s.hits('drums', C, b, (12,), -8)
        for k in range(0, 16, 1 if sec in (1, 3) else 2): s.put('hats', hat(0, i=k % 3), b, k, -8 - (0 if k % 4 == 2 else 3 + k % 2 * 3), -.2)
        for k in (2, 6, 10, 14): s.put('hats', hat(.6), b, k, -9, .25)
        if not quiet:
            for a, l in ((0, 3), (3, 3), (6, 4), (10, 6)): s.bass(b, [(a, l, B(r) + (12 if a == 6 and q % 2 else 0))] if (a, q) != (10, 3) else [(10, 3, B(1)), (13, 3, B(-1))], 0, 6., .7)
        for i, (k, d) in enumerate((mel if sec != 1 else hi)[q]): n = D(d); s.put('lead', bell(n, dark=quiet), b, k, [0, -2, -1][i % 3], .15 * (-1) ** i); sec == 3 and s.put('lead', bell(n + 12, .22), b, k, -9, -.4 * (-1) ** i)
        if sec in (1, 3) or quiet:
            for k in ((0, 6, 12) if not quiet else (0,)):
                for d in (0, 2, 4): s.put('pad', saws(61 + D(r + d) - 73, .3 if not quiet else 1.4, 2600, tau=.16 if not quiet else 1.2), b, k, -d)
        if b % 8 == 0: s.put('hats', crash(), b, 0, 3)
        if b % 4 == 3: s.put('vox', vox(61), b, 14, 0, -.3); s.put('vox', vox(64, .14), b, 15, -2, .3)
        if b in (7, 15, 31): fill(s, C, b, (8, 10, 12, 13, 14, 15))
    rise(s, 19); s.b['drums'][int(s.t(19, 12) * SR):int(s.t(20, 0) * SR)] *= .2
    x = s.mix(dict(drums=0, bass=-3, lead=-4.5, hats=-12, pad=-12, vox=-12, fx=-14), dict(lead=(.22, 1.4, 5000, .3, 3), pad=(.3, 2, 4000, 0, 0), vox=(.3, 1.6, 5000, .4, 3)), dict(bass=.6, lead=.35, pad=.75), dict(bass=((700, .6, 4),))); return x + vinyl(len(x)) * .3

def montage():  # brazilian funk phonk, 130, A phrygian: tresillo toms, filthy lead, shouted chops
    s = Song(130, 28, seed=12); L = scale(57, 'phryg'); K = kick(55, 150, .15, 6., .9); S = snare(230, .7, .06, 8000, .15)
    lines = [[(0, 0, 2), (3, 0, 2), (6, 1, 2), (8, 0, 1), (10, 3, 2), (12, 1, 2), (14, 0, 2)], [(0, 0, 2), (3, 0, 2), (6, 4, 2), (8, 3, 1), (10, 1, 2), (12, 3, 2), (14, 1, 2)], [(0, 7, 2), (3, 7, 2), (6, 8, 2), (8, 7, 1), (10, 4, 2), (12, 5, 2), (14, 4, 2)], [(0, 3, 2), (2, 1, 1), (3, 0, 2), (6, 1, 2), (8, 0, 1), (9, 0, 1), (10, -1, 2), (12, 0, 4)]]
    for b in range(28):
        sec = 0 if b < 8 else 1 if b < 14 else 2 if b < 16 else 3; q = b % 4
        if sec != 2: s.kick(K, b, (0, 4, 8, 12) if sec != 1 else (0, 6, 8, 14)); s.hits('drums', S, b, (3, 6, 11, 14) if q != 3 else (3, 6, 10, 12, 13, 14, 15), -5)
        s.hits('perc', tom(147), b, (3, 11), 0, -.4); s.hits('perc', tom(196), b, (6, 14), -1, .4); s.hits('perc', tom(98), b, (7, 15), -5); s.hits('perc', rim(), b, (0, 3, 6, 10, 12), -8, .2)
        for k in range(16): s.put('hats', shaker(k % 2), b, k, -3 if k % 4 == 2 else -8, .3)
        for a in ((0, 6, 8, 14) if sec != 2 else (0,)): s.bass(b, [(a, 2, 33 + (1 if q == 3 and a == 14 else 0))], 0, 7., .3)
        for i, (k, d, l) in enumerate(lines[q if sec != 1 else (q + 2) % 4]):
            if sec != 2: s.put('lead', lead(L(d) + (12 if sec == 3 and b >= 24 else 0), l * s.s16 * .85, 3600, .0, 2.), b, k, 0 if i % 3 == 0 else -1.5)
        if sec in (1, 3):
            for i, k in enumerate((2, 5, 10, 13)): s.put('vox', vox((69, 69, 70, 64)[i], .16, *(((430, 1900), (800, 1250)) if i % 2 else ((700, 1150), (420, 900)))), b, k, -2 * (i % 2), (-.5, .5)[i % 2])
        if sec == 2 or b >= 24: [s.put('bell', bell(L(d) + 24, .25), b, k, -3 * (i % 2), .4 * (-1) ** i) for i, (k, d) in enumerate(((0, 0), (3, 1), (6, 0), (8, 4), (11, 3), (14, 1)))]
        if b in (0, 8, 16, 24): s.put('hats', crash(), b, 0, 6)
        if b in (7, 27): s.put('fx', scratch(b % 3), b, 12, 0); s.put('fx', scratch(1), b, 14, 0)
    rise(s, 15); s.put('vox', vox(57, .5), 15, 12, 2)
    return s.mix(dict(drums=0, perc=-6, bass=-3.5, lead=-5, hats=-14, vox=-9, bell=-11, fx=-9), dict(lead=(.1, .8, 5000, .18, 3), vox=(.25, 1.2, 6000, .3, 3), perc=(.12, .8, 4000, 0, 0), bell=(.3, 1.6, 6000, .3, 3)), dict(bass=.75, lead=.55, bell=.4), dict(lead=((1200, .7, 4),), bass=((600, .7, 4),)))

def redzone():  # hard trap, 146 half time, E hirajoshi: koto, brass, sliding 808, hat rolls
    s = Song(146, 32, seed=13); N = scale(64, 'hira'); K = kick(61.7, 210, .1, 3.5, 1.); S = snare(205, .9, .11, 8500, .3); C = clap(.3)
    koto = [[(0, 5), (1.5, 4), (3, 3), (6, 4), (8, 2), (10, 3), (12, 0), (14, 2)], [(0, 1), (3, 2), (4, 3), (6, 2), (10, 0), (12, -1), (14, 0)], [(0, 5), (1.5, 6), (3, 7), (6, 5), (8, 4), (10, 5), (12, 3), (14, 4)], [(0, 3), (2, 4), (3, 3), (6, 2), (8, 1), (11, 0), (12, 1), (13, 2), (14, 3), (15, 4)]]
    kp = [(0, 6, 10), (0, 3, 11, 14), (0, 5, 10), (0, 3, 6, 11)]; bs = [[[(0, 6, 28)], [(6, 4, 28)], [(10, 4, 28), (14, 2, 40)]], [[(0, 3, 24)], [(3, 8, 24)], [(11, 3, 24), (14, 2, 23)]], [[(0, 5, 28)], [(5, 5, 28)], [(10, 3, 31), (13, 3, 28)]], [[(0, 3, 33)], [(3, 3, 33)], [(6, 5, 31)], [(11, 5, 35), (14, 2, 23)]]]
    for b in range(32):
        sec, q = b // 8, b % 4; brk = 16 <= b < 20
        if not brk: s.kick(K, b, kp[q]); s.put('drums', S, b, 8, 0); s.put('drums', C, b, 8, -3); [s.bass(b, c, 0, 4.5, 1.1, glide=.09) for c in bs[q]]
        else: s.put('drums', C, b, 8, -8); q in (0, 2) and s.put('drums', taiko(), b, 0, 0)
        for k in range(0, 16, 2): s.put('hats', hat(0, i=k // 2 % 3), b, k, -3 if k % 4 else 0, -.15)
        for a, l, n in ([(6, 2, 3)], [(4, 2, 6), (14, 2, 4)], [(10, 2, 3), (12, 1, 3)], [(4, 2, 4), (12, 4, 12)])[q]: s.roll(hat(0), b, a, l, n, -1)
        if q % 2: s.put('hats', hat(.8), b, 6, -5, .3)
        if sec != 1:
            for i, (k, d) in enumerate(koto[q]): s.put('koto', ks(N(d) + (12 if sec == 3 and i % 3 == 0 else 0), 1.1, .994, .9, i % 2), b, k, (0, -2, -1)[i % 3], .25 * (-1) ** i, .002)
        if sec in (1, 3):
            r = (52, 48, 52, 57)[q]
            for k, l in ((0, .34), (3, .2), (6, .5)) if q < 3 else ((0, .3), (3, .2), (6, .2), (11, .25), (14, .25)):
                for j in (0, 7, 12, (15 if r != 48 else 16)): s.put('brass', saws((59 if q == 3 and k > 10 else r) + j, l, 5200, .008, .5, 9, 3, fenv=.22), b, k, -1 if j else 0)
        if sec == 1: [s.put('koto', flute(N(d) + 12, l * s.s16), b, k, 1) for k, d, l in (((0, 2, 6), (6, 3, 4), (10, 4, 6)), ((0, 3, 8), (8, 2, 4), (12, 1, 4)), ((0, 2, 6), (6, 4, 4), (10, 5, 6)), ((0, 4, 6), (6, 3, 5), (11, 1, 5)))[q]]
        if brk: [s.put('pad', choir(k, s.bar * 1.05), b, 0, 0) for k in ((52, 59, 64), (48, 55, 64), (52, 59, 67), (47, 54, 62))[q]]
        if b % 8 == 0: s.put('hats', crash(), b, 0, 6); s.put('drums', taiko(55), b, 0, -4)
        if b % 8 == 7: fill(s, S, b, (12, 13, 14, 14.5, 15, 15.5), -13, 1.6)
        if b % 4 == 3: s.put('vox', vox(52, .3), b, 14, 0)
    rise(s, 19)
    return s.mix(dict(drums=0, bass=-2, koto=-6, brass=-6, hats=-12, pad=-10, vox=-12, fx=-14), dict(koto=(.3, 1.8, 7000, .25, 3), brass=(.25, 1.6, 5000, 0, 0), vox=(.3, 1.6, 5000, .4, 4), pad=(.4, 2.6, 4500, 0, 0)), dict(bass=.55, brass=.3), dict(bass=((750, .6, 5),)))

def turbo():  # drum and bass, 174, D minor: breakbeat with ghosts, moving reese, minor ninth stabs
    s = Song(174, 40, seed=14); M = scale(62, 'minor'); K = akick; S = snare; roots = [38, 38, 34, 36]
    for b in range(40):
        sec = 0 if b < 16 else 1 if b < 20 else 2; q = b % 4; r = roots[(b // 2) % 4]
        if sec != 1:
            ks_ = [(0, 10), (0, 7, 10), (0, 10), (0, 2, 10, 13)][q]; [s.kick(kick(55, 150, .07, 2.5, .8, .28), b, (k,), -1) for k in ks_]; [s.put('drums', akick(b % 2), b, k, -4) for k in ks_]
            s.hits('drums', snare(215, .8, .08, 8500, .18), b, (4, 12), 0); hum(s, 'drums', lambda i: snare(228 + i * 6, .4, .04, 6500, .12), [b], [(7, -13), (9, -11), (15, -12)] if q != 3 else [(6, -11), (9, -9), (14, -6), (15, -4)], 0, .1)
            hum(s, 'hats', lambda i: hat(.05, 7000, i), [b], [(k, 0 if k % 4 == 0 else -2 if k % 2 == 0 else -7) for k in range(16)], 0, -.2); hum(s, 'hats', ride, [b], (2, 6, 10, 14) if b % 16 >= 8 or sec == 2 else (), -1, .35)
        else: s.hits('drums', rim(), b, (4, 12), -9); [s.put('hats', shaker(), b, k, -2 * (k % 2)) for k in range(16)]
        if b % 2 == 0 and sec != 1:
            v = (b // 2) % 4
            for a, l, o, rt, hi in (((0, 10, 0, .9, 1500), (10, 6, 12, 2.2, 2400), (16, 12, 0, 1.4, 1700), (28, 4, 3, 3., 2600)) if v % 2 == 0 else ((0, 6, 0, 1.5, 1900), (6, 4, 0, 3., 2600), (12, 8, 12, 1.2, 1600), (20, 12, 0, 1.8, 2300))): s.put('bass', reese(r + o, l * s.s16 * .96, rt, 280, hi * (1.25 if sec == 2 else 1)), b, a)
        ch = [M(d) for d in ((0, 2, 4, 6), (0, 2, 4, 6), (-2, 0, 2, 4), (-1, 1, 3, 5))[(b // 2) % 4]]
        if sec != 1:
            for k in ((0, 3) if q % 2 == 0 else (6, 14)): [s.put('stab', saws(n, .24, 4800, tau=.11, fenv=.12), b, k) for n in ch]
        else: [s.put('pad', saws(n, s.bar * 1.02, 900 + 900 * (b - 16), .05, 3., 14), b, 0) for n in ch]
        if b >= 8:
            tune = [[(0, 4, 6), (6, 6, 4), (10, 7, 6)], [(0, 8, 4), (4, 7, 4), (8, 6, 8)], [(0, 4, 6), (6, 5, 4), (10, 7, 6)], [(0, 9, 4), (4, 8, 4), (8, 6, 3), (11, 7, 5)]][q]
            for k, d, l in tune: s.put('lead', lead(M(d) + (12 if b >= 32 else 0), l * s.s16 * .95, 4600, .014, 1.), b, k)
        if b % 8 == 0: s.put('hats', crash(), b, 0, 8)
    rise(s, 18, 16, -10); rise(s, 19, 16); fill(s, snare(215, .8, .08, 8500, .18), 19, (0, 4, 8, 10, 12, 13, 14, 15), -14, 1.4); fill(s, tom(130), 39, (8, 10, 11), -5, .5); fill(s, tom(98), 39, (13, 14, 15), -4, .5)
    s.b['drums'] = crush(s.b['drums'], 1.5); return s.mix(dict(drums=0, bass=-3, stab=-9, lead=-7.5, hats=-11, pad=-8, fx=-13), dict(stab=(.3, 1.5, 6000, .4, 3), lead=(.25, 1.6, 6000, .3, 6), pad=(.3, 2.2, 6000, 0, 0), drums=(.05, .5, 6000, 0, 0)), dict(bass=.45, pad=.5, stab=.3))

def jersey():  # jersey club, 136, G minor: five-kick pattern, bright chords, bouncing voice chops
    s = Song(136, 32, seed=15); M = scale(55, 'minor'); K = kick(49, 170, .12, 4., .9); C = clap(.2); prog = [(-2, 0, 2, 4, 6), (-1, 1, 3, 5), (0, 2, 4, 6), (2, 4, 6, 8)]; rt = [39, 41, 43, 46]
    for b in range(32):
        sec, q = b // 8, b % 4; brk = 16 <= b < 20; ch = [M(d) + 12 for d in prog[q]]; r = rt[q] - 12
        if not brk: s.kick(K, b, (0, 4, 8, 11, 14)); s.hits('drums', C, b, (4, 12), -3); q == 3 and fill(s, C, b, (13, 14, 14.5, 15, 15.5), -12, 1.2); [s.bass(b, [(a, l, r + o)], 0, 4., .5) for a, l, o in ((0, 3, 0), (4, 3, 0), (8, 2.5, 0), (11, 2.5, 12), (14, 2, 0))]
        for k in range(16): s.put('hats', hat(0, i=k % 3), b, k, (0, -8, -3, -8)[k % 4], -.2)
        s.hits('hats', hat(.5), b, (2, 6, 10, 14), -4, .25)
        for k in ((0, 3, 6, 11, 14) if sec in (0, 3) else (0, 6, 8, 14)) if not brk else (0,): [s.put('chord', saws(n, .3 if not brk else s.bar, 6200 if not brk else 1800, .004, .15 if not brk else 2., 15, 5), b, k) for n in ch]
        if sec != 0:
            for i, (k, d) in enumerate((((0, 7), (2, 7), (3, 9), (6, 8), (8, 7), (11, 6), (14, 4)), ((0, 5), (3, 7), (6, 8), (8, 9), (10, 8), (11, 7), (14, 8)), ((0, 9), (2, 9), (3, 11), (6, 10), (8, 9), (11, 8), (14, 7)), ((0, 8), (3, 9), (6, 11), (8, 8), (11, 9), (13, 8), (14, 7)))[q]): s.put('vox', vox(M(d) + (12 if d < 7 else 0), .17, *(((700, 1150), (420, 900)) if i % 3 == 1 else ((430, 1900), (800, 1250)))), b, k, -1.5 * (i % 2), .3 * (-1) ** i)
        if sec in (0, 3) or brk:
            for k in range(16): s.put('arp', pluck(ch[(k * 3) % len(ch)] + 12 * (1 + (k // 4) % 2), .22, 5200, .08), b, k, -2 * (k % 2), .5 * np.sin(k))
        if b % 8 == 0: s.put('hats', crash(), b, 0, 6)
    rise(s, 19); fill(s, C, 19, (8, 10, 12, 13, 14, 15), -12, 1.5)
    return s.mix(dict(drums=0, bass=-3, chord=-6, vox=-7, arp=-12, hats=-13, fx=-14), dict(chord=(.22, 1.6, 7000, 0, 0), vox=(.2, 1.4, 6000, .3, 3), arp=(.3, 1.8, 7000, .4, 3)), dict(bass=.5, chord=.75, arp=.5, vox=.15))

def asphalt():  # boom bap, 92, A dorian, swung: electric piano, upright style bass, scratches, brass answer
    s = Song(92, 20, .032, seed=16); M = scale(57, 'dor'); prog = [(45, (55, 60, 64, 71)), (50, (54, 60, 64, 69)), (45, (55, 60, 64, 71)), (41, (57, 60, 64, 67))]
    for b in range(20):
        sec = 0 if b < 8 else 1 if b < 16 else 2; q = b % 4; r, ch = prog[q]
        s.kick(akick(b % 2), b, [(0, 7, 10), (0, 2, 9, 10), (0, 7, 10), (0, 6, 10, 15)][q], 1); s.hits('drums', snare(182, 1., .1, 6500, .2), b, (4, 12), 0); hum(s, 'drums', lambda i: snare(190 + 5 * i, .5, .04, 5000, .1), [b], [(7, -15), (15, -13)], 0)
        hum(s, 'hats', lambda i: hat(.03, 6500, i), [b], [(k, 0 if k % 4 == 0 else -3 if k % 2 == 0 else -9) for k in range(16) if k % 2 == 0 or k in (3, 11)], 0, -.2); s.put('hats', hat(.5, 6500), b, 14, -4, .2)
        for a, l, n in ([(0, 5, r), (7, 2, r), (10, 3, r + 7), (14, 2, r + 10)], [(0, 4, r), (6, 1.5, r + 12), (9, 1.5, r), (10, 4, r + 7), (15, 1, r - 4)])[q % 2]: s.put('bass', fade(sat(lp(ks(n - 12, l * s.s16 + .1, .993, .25) + .8 * sine(mtof(n - 12), int((l * s.s16 + .1) * SR)) * env(l * s.s16 + .1, .004, .35), 900), 1.6), .003, .04), b, a, 0, 0, .003)
        for k, v, l in ((0, .8, 1.1), (6, .5, .4), (10, .6, .7)): [s.put('keys', ep(n, l, v), b, k, 0, 0, .004) for n in ch]
        if sec == 1:
            for k, d, l in (((0, 4, 3), (3, 6, 3), (6, 7, 6), (14, 6, 2)), ((0, 8, 4), (4, 7, 2), (6, 6, 2), (8, 4, 6)), ((2, 4, 2), (4, 6, 2), (6, 7, 2), (8, 9, 6)), ((0, 8, 3), (3, 7, 3), (6, 6, 2), (8, 7, 8)))[q]: s.put('lead', flute(M(d) + 12, l * s.s16), b, k, 0, .1, .004)
        else:
            for k, d in (((0, 11), (3, 9), (6, 8), (10, 7)), ((2, 8), (6, 7), (8, 6), (11, 4)), ((0, 11), (3, 9), (6, 11), (10, 13)), ((2, 13), (6, 11), (8, 9), (14, 11)))[q]: s.put('lead', bell(M(d), .3, 1.5, 1), b, k, -4, .2, .004); s.put('lead', ks(M(d), 1., .995, .7), b, k, 0, -.1, .004)
        if q % 2: [s.put('brass', saws(n, .25, 3600, .01, .2, 8, 3, fenv=.18), b, k, g) for k, g in ((12, -2), (14, 0)) for n in ch[1:]]
        if q == 3: [s.put('fx', scratch(i), b, k, 0, .3) for i, k in enumerate((8, 10, 11, 13))]
        if b in (0, 8, 16): s.put('hats', crash(), b, 0, 5)
    s.b['drums'] = crush(s.b['drums'], 1.7); x = s.mix(dict(drums=0, bass=-3.5, keys=-7, lead=-7.5, brass=-9, hats=-12, fx=-11), dict(keys=(.12, 1.2, 4500, 0, 0), lead=(.22, 1.6, 5000, .28, 3), brass=(.2, 1.2, 4500, 0, 0), fx=(.15, .8, 5000, 0, 0)), dict(keys=.3, bass=.2)); return x + vinyl(len(x), 7) * .8

def last_shot():  # j-rock, 182, E minor (IV-V-vi): double tracked guitars, live kit, lead melody
    s = Song(182, 40, seed=17); prog = [36, 38, 40, 40, 36, 38, 43, 47]; M = scale(64, 'minor')
    def chug(b, side):
        i = 0 if side == 'gl' else 1; r = prog[b % 8] + (0 if prog[b % 8] >= 40 else 12); sec = b // 8
        if sec in (0, 2, 4) or b >= 32: P = [(0, 6, 1), (6, 2, 0), (8, 2, 0), (10, 6, 1)] if b % 2 == 0 else [(0, 4, 1), (4, 2, 0), (6, 4, 1), (10, 2, 0), (12, 4, 1)]
        else: P = [(k, 2, 1 if k in (0, 6, 12) else 0) for k in range(0, 16, 2)]
        for k, l, op in P:
            for j in (0, 7, 12) if op else (0, 7): s.put(side, fade(ks(r + j, l * s.s16 * (.98 if op else .8), .9985 if op else .96, .55 if op else .3, i + 2 * (k % 4)), .0005, .012), b, k, 0 if op else -1, 0, .0022)
    A = [[(0, 4, 4), (4, 5, 2), (6, 6, 4), (10, 7, 6)], [(0, 8, 6), (6, 7, 2), (8, 6, 4), (12, 5, 4)], [(0, 4, 10), (10, 2, 2), (12, 3, 2), (14, 4, 2)], [(0, 4, 4), (4, 3, 4), (8, 2, 4), (12, 1, 4)], [(0, 2, 4), (4, 4, 2), (6, 7, 6), (12, 6, 4)], [(0, 8, 6), (6, 9, 4), (10, 8, 6)], [(0, 9, 6), (6, 8, 2), (8, 7, 4), (12, 6, 4)], [(0, 8, 8), (8, 6, 4), (12, 8, 4)]]
    for b in range(40):
        sec = b // 8; half = sec == 2 and b < 20
        for g in ('gl', 'gr'): chug(b, g) if not half else [s.put(g, ks(prog[b % 8] + 12 + j, s.bar, .999, .6, ord(g[1]) % 5), b, 0) for j in (0, 7, 12)]
        kp = ([(0, 6, 8, 14), (0, 3, 6, 10)] if sec % 2 == 0 else [(0, 2, 6, 8, 10), (0, 4, 6, 8, 14)])[b % 2]
        for k in kp if not half else (0, 10): s.kick(akick(k % 2), b, (k,), 1); s.put('drums', kick(61.7, 130, .06, 2.2, .7, .25), b, k, -5)
        s.hits('drums', snare(200, .9, .1, 8000, .3), b, (4, 12) if not half else (8,), 0, 0, .002)
        hum(s, 'cym', lambda i: ride(0) if sec in (1, 3) else hat(.55, 6200, i), [b], [(k, 0 if k % 4 == 0 else -2.5) for k in range(0, 16, 2)], 0, .25)
        if b % 8 == 0 or b % 8 == 4: s.put('cym', crash(), b, 0, 6, -.2)
        if b % 8 == 7: fill(s, snare(200, .9, .1, 8000, .3), b, (8, 9, 10), -4, 1); fill(s, tom(147), b, (11, 12), -2, .5); fill(s, tom(110), b, (13, 14), -2, .5); s.put('drums', tom(82), b, 15, -1)
        r = prog[b % 8]; [s.put('bass', fade(sat(ks(r - (0 if r < 40 else 12) + (12 if r < 40 else 12), 2 * s.s16 * .95, .997, .5, k % 3) + .9 * sine(mtof(r), int(2 * s.s16 * .95 * SR)), 2.6), .001, .012), b, k, 0 if k % 4 == 0 else -1.5, 0, .002) for k in (range(0, 16, 2) if not half else (0,))]
        if sec in (1, 3, 4):
            for k, d, l in A[b % 8]: s.put('lead', lead(M(d) + (12 if sec == 4 else 0) , l * s.s16 * .96, 5200, .016, 1.2), b, k); sec >= 3 and s.put('lead', lead(M(d - 2) + (12 if sec == 4 else 0), l * s.s16 * .96, 4200, .014, 1.2), b, k, -6, .3)
        elif not half: [s.put('lead', pluck(M(d) + 12, .3, 6000, .1), b, k, -3 * (k % 2)) for k, d in zip(range(0, 16, 2), ((0, 4, 7, 4, 9, 7, 4, 7), (1, 4, 8, 4, 9, 8, 4, 8))[b % 2])]
        [s.put('pad', saws(n + 12, s.bar, 3200, .03, 3., 14), b, 0) for n in (prog[b % 8] + 12, prog[b % 8] + 19)] if sec >= 3 or half else None
    rise(s, 19); fill(s, snare(200, .9, .1, 8000, .3), 19, (8, 10, 12, 13, 14, 15), -9, 1.6)
    for g, p in (('gl', -1), ('gr', 1)): y = cab(s.b[g].mean(1), 11 if g == 'gl' else 9.5); s.b[g] = np.stack([y * (1 if p < 0 else .12), y * (1 if p > 0 else .12)], 1)
    s.b['gtr'] = s.b.pop('gl') + s.b.pop('gr'); s.b['drums'] = crush(s.b['drums'], 1.5)
    return s.mix(dict(drums=0, gtr=-4, bass=-5.5, lead=-5.5, cym=-11, pad=-13, fx=-14), dict(drums=(.08, .9, 6000, 0, 0), gtr=(.06, .8, 4500, 0, 0), lead=(.18, 1.6, 6000, .25, 4), cym=(.05, .8, 9000, 0, 0)), dict(bass=.25, gtr=.12))

def eclipse():  # boss, half time bass music, 144, F# phrygian: talking bass, taiko, choir
    s = Song(144, 32, seed=18); K = kick(46.25, 220, .13, 5., 1.); S = snare(180, 1., .16, 8500, .4); P = scale(66, 'phryg'); T = [[(0, 3, 0, 1, 0), (3, 3, 0, 2, 1), (6, 2, 12, 1, 2), (10, 6, 0, 6, 0)], [(0, 4, 0, 4, 1), (4, 2, 1, 1, 0), (6, 2, 0, 1, 2), (10, 2, 3, 2, 1), (12, 4, 1, 8, 0)], [(0, 3, 0, 1, 2), (3, 3, 12, 3, 1), (6, 2, 0, 2, 0), (10, 6, 5, 9, 1)], [(0, 2, 0, 1, 0), (2, 2, 0, 1, 1), (4, 4, 0, 6, 2), (10, 1, 7, 1, 0), (11, 1, 6, 1, 0), (12, 4, 1, 12, 1)]]
    chs = [(54, 61, 66, 69), (55, 62, 67, 71), (50, 57, 62, 66), (52, 59, 64, 67)]
    for b in range(32):
        sec, q = b // 8, b % 4; brk = 16 <= b < 20
        if not brk:
            s.kick(K, b, [(0, 3, 10), (0, 6, 14), (0, 3, 10), (0, 2, 6, 10)][q]); s.put('drums', S, b, 8, 1); s.put('drums', clap(.35), b, 8, -4)
            for i, (a, l, o, dv, v) in enumerate(T[q]): s.put('bass', growl(30 + o, l * s.s16 * .96, dv, (v + sec) % 3), b, a, 0 if o < 12 else -2)
        s.hits('taiko', taiko(58), b, (0, 6, 12) if q % 2 == 0 else (0, 3, 6, 10, 14), 0, -.2); s.hits('taiko', taiko(88), b, (3, 10) if q % 2 == 0 else (8, 11, 13, 15), -4, .35)
        for k in range(0, 16, 2 if sec == 0 else 1): s.put('hats', hat(0, i=k % 3), b, k, 0 if k % 4 == 0 else -4 - 2 * (k % 2), .2)
        if sec in (1, 3) or brk:
            [s.put('choir', choir(n, s.bar * 1.04, 'ah' if sec != 1 else 'oh'), b, 0) for n in chs[q]]
        for i, (k, d) in enumerate((((0, 0), (3, 1), (6, 0), (8, 4), (11, 3), (14, 1)), ((0, 0), (3, 1), (6, 3), (8, 4), (12, 5), (14, 4)), ((0, 7), (3, 5), (6, 4), (8, 5), (11, 4), (14, 3)), ((0, 4), (2, 3), (4, 1), (6, 3), (8, 1), (10, 0), (12, -1), (14, 1)))[q]):
            if sec != 1: s.put('bell', bell(P(d) + (12 if sec == 3 else 0), .4, 3.2, sec != 3), b, k, -1.5 * (i % 2), .25 * (-1) ** i)
        if b % 8 == 0: s.put('hats', crash(), b, 0, 8); s.put('bell', modal(3.5, [(185, .7, 1.5, 0), (220, .4, 1.1, 1), (370, .6, .9, 2), (466, .35, .7, 0), (740, .3, .5, 1)]) * .7 * np.clip(np.arange(int(3.5 * SR)) / 130, 0, 1), b, 0, 0)
        if b % 8 == 7: fill(s, taiko(74), b, (8, 10, 12, 13, 14, 15), -5, 1, 'taiko')
    rise(s, 18, 16, -10); rise(s, 19)
    return s.mix(dict(drums=0, bass=-3, taiko=-6, choir=-8, bell=-8, hats=-14, fx=-13), dict(choir=(.45, 2.8, 4500, 0, 0), bell=(.35, 2.2, 5000, .35, 3), taiko=(.12, 1.6, 3500, 0, 0)), dict(bass=.5, choir=.4, taiko=.2))

def rooftop():  # menu, lo-fi hip-hop, 82, Db major sevenths, lazy swing
    s = Song(82, 16, .05, seed=19); prog = [(34, (53, 56, 61, 65, 68)), (39, (54, 58, 61, 65)), (32, (54, 58, 60, 63, 65)), (37, (53, 56, 60, 63))]; M = scale(61, 'major')
    for b in range(16):
        sec, q = b // 8, b % 4; r, ch = prog[q]
        if b not in (8, 9): s.kick(akick(1), b, [(0, 7, 10), (0, 10, 13)][b % 2], 0); s.hits('drums', snare(172, .8, .08, 5200, .3), b, (4, 12), -2, .05, .004); hum(s, 'drums', lambda i: snare(180 + 6 * i, .3, .03, 4200, .1), [b], [(9, -16), (15, -14)], 0)
        hum(s, 'hats', lambda i: hat(.02, 6000, i), [b], [(k, 0 if k % 4 == 2 else -3) for k in range(0, 16, 2)] + [(11, -7)], 0, -.25); s.put('hats', shaker(), b, 4, 2, .4); s.put('hats', shaker(), b, 12, 2, .4)
        for i, n in enumerate(ch): s.put('keys', ep(n, 2.2, .55), b, 0 + i * .09, -i * .4, 0, .006); s.put('keys', ep(n, 1., .35), b, 10 + i * .07, -3, 0, .006)
        for a, l, n in ((0, 6, r), (7, 2, r + 7), (10, 5, r)): s.put('bass', fade(lp(sat(sine(mtof(n), int(l * s.s16 * SR)) * env(l * s.s16, .008, .6), 1.8), 500), .004, .05), b, a, 0, 0, .004)
        for k, d, l in (((2, 4, 4), (6, 5, 3), (10, 4, 5)), ((0, 2, 4), (4, 4, 4), (10, 1, 5)), ((2, 3, 3), (5, 4, 3), (8, 7, 6)), ((0, 6, 6), (8, 4, 3), (12, 2, 4)))[q] if sec else (((4, 9), (7, 8), (10, 7)), ((2, 8), (6, 6), (12, 5)), ((4, 8), (7, 7), (10, 5)), ((0, 9), (3, 11), (8, 9), (14, 8)))[q] and [(k, d, 5) for k, d in (((4, 9), (7, 8), (10, 7)), ((2, 8), (6, 6), (12, 5)), ((4, 8), (7, 7), (10, 5)), ((0, 9), (3, 11), (8, 9), (14, 8)))[q]]: s.put('lead', flute(M(d) + 12, l * s.s16) if sec else ks(M(d), 1.8, .996, .5), b, k, 0, .15, .006)
        s.put('pad', saws(ch[0] + 12, s.bar * 1.02, 1200, .3, 5., 14), b, 0); s.put('pad', saws(ch[2] + 12, s.bar * 1.02, 1200, .3, 5., 14), b, 0)
    x = s.mix(dict(drums=0, keys=-3, bass=-4, lead=-6, pad=-13, hats=-13), dict(keys=(.2, 1.8, 4000, 0, 0), lead=(.35, 2.2, 5000, .35, 3), pad=(.4, 2.6, 3000, 0, 0), drums=(.08, .8, 4000, 0, 0)), dict(keys=.35, pad=.5)); return lp(x, 9000, 1) + vinyl(len(x), 21) * 1.6

def neon():  # menu, night drive synth, 108, B minor: arpeggio, gated snare, wide pads
    s = Song(108, 24, seed=20); prog = [(35, (59, 62, 66, 69)), (31, (55, 59, 62, 66)), (38, (57, 62, 66, 69)), (33, (57, 61, 64, 69))]; M = scale(71, 'minor')
    for b in range(24):
        sec, q = b // 8, (b // 1) % 4; r, ch = prog[q]
        s.kick(kick(61.7, 140, .1, 2.4, .6), b, (0, 4, 8, 12) if sec else (0, 6, 8), -1); s.hits('drums', snare(185, .9, .13, 7500, .55), b, (4, 12), -1); [s.put('hats', hat(.04, i=k % 3), b, k, 0 if k % 4 == 2 else -5) for k in range(0, 16, 1 if sec else 2)]
        for k in range(0, 16, 2): s.put('bass', pluck(r + (12 if k % 8 == 6 else 0), .26, 1900, .14), b, k, 0 if k % 4 else 1)
        for k in range(16): s.put('arp', pluck(ch[(0, 1, 2, 3, 2, 1, 3, 2)[k % 8]] + 12 * (1 + (k // 8)), .3, 4200 + 1500 * np.sin(np.pi * round(b / 24, 2)), .1), b, k, -1.5 * (k % 2), .5 * np.sin(k * 1.3))
        [s.put('pad', saws(n, s.bar * 1.03, 2200, .08, 4., 16), b, 0) for n in ch]
        if sec == 1 or b >= 20:
            for k, d, l in (((0, 4, 6), (6, 3, 2), (8, 2, 8)), ((0, 2, 4), (4, 3, 4), (8, 4, 8)), ((0, 6, 6), (6, 5, 2), (8, 4, 6), (14, 3, 2)), ((0, 3, 6), (6, 2, 2), (8, 1, 8)))[q]: s.put('lead', lead(M(d), l * s.s16 * .97, 3400, .014, .6), b, k)
        if b % 8 == 0: s.put('hats', crash(), b, 0, 5)
        if b % 8 == 7: fill(s, tom(131), b, (8, 10), -3, .5); fill(s, tom(98), b, (12, 14), -2, .5)
    return s.mix(dict(drums=0, bass=-3, arp=-8, pad=-7, lead=-6, hats=-14), dict(arp=(.25, 2, 6500, .4, 3), pad=(.3, 2.6, 5000, 0, 0), lead=(.3, 2.2, 5500, .4, 6), drums=(.05, .8, 5000, 0, 0)), dict(bass=.45, pad=.6, arp=.3))

SONGS = dict(drift=(drift, 156, 'Дрифт под мостом', ['match'], -12.5), montage=(montage, 130, 'Фавела', ['match'], -12.5), redzone=(redzone, 146, 'Красная зона', ['match', 'boss'], -12.5), turbo=(turbo, 174, 'Быстрый отрыв', ['match'], -12.5), jersey=(jersey, 136, 'Кроссовер', ['match'], -12.5),
             asphalt=(asphalt, 92, 'Асфальт', ['match', 'menu'], -13.), last_shot=(last_shot, 182, 'Последний бросок', ['match', 'boss'], -12.5), eclipse=(eclipse, 144, 'Затмение', ['boss'], -12.5), rooftop=(rooftop, 82, 'Крыша в полночь', ['menu'], -15.), neon=(neon, 108, 'Неон', ['menu'], -14.))
def job(n):
    import audio; f, bpm, name, use, lv = SONGS[n]; x = finish(f(), lv); os.environ.get('WAV') and audio.wavfile.write(f"{os.environ['WAV']}/{n}.wav", SR, x.astype(np.float32)); L = len(x)
    pre = audio.head(); w = int(.06 * SR); pre[-w:] += x[-w:] * np.linspace(0, 1, w)[:, None]; sz = audio.enc('m_' + n, np.concatenate([pre, x, x[:int(.4 * SR)]]), ['-b:a', '128k', '-joint_stereo', '1'])
    return n, dict(at=round((audio.LEAD - audio.MARK) / SR, 6), dur=round(L / SR, 6), loop=0, bpm=bpm), sz, klevel(x)
if __name__ == '__main__':
    import time; from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(2) as ex: R = list(ex.map(job, sys.argv[1:] or list(SONGS)))
    mf = 'src/audio-map.json'; M = json.load(open(mf))
    for n, d, sz, lv in R: M['tracks']['m_' + n] = d; M['list'] = [t for t in M['list'] if t['id'] != 'm_' + n] + [dict(id='m_' + n, name=SONGS[n][2], use=SONGS[n][3])]; print(n, sz // 1024, 'KB', d['dur'], 's', round(lv, 2))
    json.dump(M, open(mf, 'w'), separators=(',', ':'), ensure_ascii=False)
