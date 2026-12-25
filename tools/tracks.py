"""Phonk tracks, 140 BPM. One beat = exactly 18900 samples."""
from synth import *
BEAT = 18900; S16 = BEAT // 4; BAR = BEAT * 4
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
N = {n: i for i, n in enumerate(['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'])}
def m(s): return N[s[:-1]] + 12 * (int(s[-1]) + 1)
class Buf:
    def __init__(s, bars, tail=3.): s.n = bars * BAR; s.x = np.zeros((s.n + int(tail * SR), 2))
    def add(s, x, pos16, g=0., pan=0.):  # pos in 16ths (float ok)
        x = st(x, pan); i = int(round(pos16 * S16)); e = min(len(s.x), i + len(x)); a = max(0, -i); i = max(i, 0)
        if e > i: s.x[i:e] += x[a:a + e - i] * db(g)
    def wrap(s): o = s.x[:s.n].copy(); t = s.x[s.n:]; o[:len(t)] += t; return o
_c = {}
def memo(f):
    def w(*a, **k):
        key = (f.__name__, a, tuple(sorted(k.items())))
        if key not in _c: _c[key] = f(*a, **k)
        return _c[key]
    return w
# ---- instruments
@memo
def bell(f, d=.34, drv=2.6, dark=0):  # memphis cowbell: two detuned squares through a resonant band, hard driven
    n = int(d * SR); a = square(f, n, .1) + .72 * square(f * 1.4828, n, .4) + .28 * square(f * 1.0045, n, .7); e = env(d, .0007, .010) * .9 + env(d, .001, .11)
    y = bp(a, f * .75, min(f * (5.5 if not dark else 3.), 14000), 1); y = peak(y, f * 2.9, 1.2, 7); y = sat(y * e, drv); return fade(peak(hp(y, f * .7), 2500, .8, 3), .0002, .03) * .5
@memo
def kick(kind='hard'):
    d = .42 if kind == 'hard' else .34; t = T(d); f = 46 + 170 * np.exp(-t / .018) + 60 * np.exp(-t / .07); b = sat(sine(f) * env(d, .0006, .13, .03), 4.2 if kind == 'hard' else 2.2); c = bp(noise(.02), 1800, 9000) * env(.02, .0002, .003); k = b + 0; k[:len(c)] += c * .9; k = peak(peak(k, 62, 1, 3), 2600, .9, 4); return norm(sat(k, 1.4), .95)
@memo
def clap(i=0):
    d = .32; o = np.zeros((int(d * SR), 2))
    for ch in (0, 1):
        for t0, g in ((0, .7), (.0105, .8), (.021 + ch * .002, 1.)): b = bp(noise(.28), 950, 6500) * env(.28, .0004, .009 if t0 < .02 else .055) * g; j = int(t0 * SR); o[j:j + len(b), ch] += b[:len(o) - j]
    sn = (sine(185 + 140 * np.exp(-T(.12) / .012)) * env(.12, .0005, .035)) * 1.1; o[:len(sn)] += sn[:, None]; return norm(verb(np.stack([sat(o[:, 0], 2.4), sat(o[:, 1], 2.4)], 1), .7, .2, 8000, .006, .35), .9)
@memo
def hat(op=0, i=0):
    d = .3 if op else .06; n = int(d * SR); mt = sum(square(f * 1.31, n, k * .13) for k, f in enumerate((3203, 4117, 5411, 6529, 7817, 8730))) * .16; y = hp(mt * .7 + noise(d) * .5, 7600, 3) * env(d, .0004, .085 if op else .013 + i * .003); return norm(sat(y, 2), .6)
@memo
def crash(d=2.4): x = np.stack([hp(noise(d), 3600) + hp(sum(square(f * r, int(d * SR)) for f in (3100, 4370, 5230, 6890)), 4000) * .14 for r in (1, 1.013)], 1) * env(d, .001, .5)[:, None]; return norm(x, .7)
@memo
def rimshot(): return norm(sat(modal(.09, [(1720, 1, .012, 0), (2480, .6, .008, 1), (820, .5, .015, 2)]), 2), .7)
def bass808(segs, drv=4.5, tau=.9):
    """segs: [(start16, len16, midi)] legato chain with glides"""
    a = segs[0][0]; end = max(s + l for s, l, _ in segs); n = int((end - a) * S16); f = np.zeros(n); g = int(.055 * SR)
    for s, l, k in segs: i = int((s - a) * S16); f[i:] = mtof(k)
    lf = np.log(f); ker = np.hanning(g); ker /= ker.sum(); lf = np.convolve(np.pad(lf, g, 'edge'), ker, 'same')[g:-g]; f = np.exp(lf); f = f * (1 + 1.6 * np.exp(-T(n / SR + .001)[:n] / .012)); t = np.arange(n) / SR
    s = sine(f) * np.exp(-t / tau) * np.clip(t / .002, 0, 1); y = sat(s, drv); h = sat(s + .35 * saw(f) * np.exp(-t / .5), 9); h = bp(h, 170, 2600, 1); return fade(lp(y, 260) * 1. + h * .42, .001, .018), a
def pad(notes, d, vow=((480, 90, 1.), (900, 120, .6), (2500, 220, .16)), seed=0):  # dark choir "aah/ooh"
    n = int(d * SR); o = np.zeros((n, 2)); t = T(d)[:n]
    for k in notes:
        for v in range(4):
            f = mtof(k) * 2 ** (rng.uniform(-13, 13) / 1200) * (1 + .006 * np.sin(2 * np.pi * rng.uniform(4.6, 6.) * t + rng.uniform(0, 6))); s = saw(f) + noise(d)[:n] * .15; s = sum(reson(s, a, b) * g for a, b, g in vow); o += st(s, rng.uniform(-.9, .9))
    e = np.interp(t, [0, .09, d - .25, d], [0, 1, .85, 0]); return norm(o * e[:, None], .7)
def vox(k, d=.22):  # chopped memphis style vocal stab
    n = int(d * SR); t = T(d)[:n]; f = mtof(k) * (1 + .06 * np.exp(-t / .03) - .05 * t / d); s = saw(f) + .5 * saw(f * 1.006) + noise(d)[:n] * .25; u = np.linspace(0, 1, n); s = sum((reson(s, a, bw) * (1 - u) + reson(s, b, bw) * u) * g for a, b, bw, g in ((430, 800, 80, 1), (1900, 1250, 110, .8), (2700, 2600, 160, .35))); return norm(sat(norm(s) * env(d, .008, .09, .04), 2.5), .7)
def tape(x, wob=.0011, seed=0):  # wow and flutter, loop safe (integer cycles)
    n = len(x); t = np.arange(n); L = n / SR; k = lambda hz: max(1, round(hz * L)); d = SR * wob * (np.sin(2 * np.pi * k(.55) * t / n) + .35 * np.sin(2 * np.pi * k(6.1) * t / n + 1)); p = (t + d) % n; i = p.astype(int); fr = (p - i)[:, None]; return x[i] * (1 - fr) + x[(i + 1) % n] * fr
def vinyl(n, seed=5):
    r = np.random.default_rng(seed); h = np.stack([bp(r.standard_normal(n), 500, 7000, 1) for _ in (0, 1)], 1) * .011; c = np.zeros((n, 2))
    for _ in range(int(n / SR * 9)): i = r.integers(0, n - 200); c[i:i + 60, :] += (r.standard_normal(60) * np.exp(-np.arange(60) / r.uniform(2, 12)))[:, None] * r.uniform(.02, .16) * np.array([r.uniform(.3, 1), r.uniform(.3, 1)])
    return h + hp(c, 900)
def pump(n, kicks, depth=.8, rel=.26):  # sidechain
    g = np.ones(n + SR); w = np.arange(int(rel * SR)) / (rel * SR); c = 1 - depth * (1 - w ** 1.4) * np.clip((1 - w) * 6, 0, 1)
    for k in kicks: i = int(k * S16); g[i:i + len(c)] = np.minimum(g[i:i + len(c)], c)
    return g[:n, None]
def echo(x, t16=3, fb=.38, n=4, lo=500, hi=4200):  # circular ping pong delay
    o = np.zeros_like(x); y = bp(np.concatenate([x[-SR:], x]), lo, hi, 1)[SR:]
    for k in range(1, n + 1): z = np.roll(y, int(k * t16 * S16), 0) * fb ** k; o += z[:, ::-1] if k % 2 else z
    return o
def cverb(x, d, wet, bright, lowcut=350):  # circular reverb
    h = ir(d, bright, .015, 3); L = len(x); X = np.concatenate([x[-min(L, len(h)):], x]); return np.stack([signal.fftconvolve(hp(X[:, c], lowcut), h[:, c])[len(X) - L:len(X)] for c in (0, 1)], 1) * wet
def master(x, target, ceil=.89, drive=1.15, loop=True):
    p = BAR;  X = np.concatenate([x[-p:], x, x[:p]]) if loop else x; X = hp(X, 28); X = peak(X, 110, .8, 1.); X = peak(X, 1800, .5, 2.5); X = peak(X, 9000, .6, 3.)
    mid, side = X.mean(1), (X[:, 0] - X[:, 1]) / 2; side = hp(side, 160) * 1.15; X = np.stack([mid + side, mid - side], 1); X *= db(target - klevel(X))
    for _ in range(3): Y = limiter(np.stack([sat(X[:, c] * drive * .8, 1.) for c in (0, 1)], 1), ceil, .003, .07); X *= db(min(5, target - klevel(Y)))
    return Y[p:-p] if loop else Y
# ---- composition (F minor, original riffs)
RIFF = [[(0, 'F5'), (3, 'F5'), (6, 'Ab5'), (8, 'F5'), (11, 'Eb5'), (14, 'C5')], [(0, 'Db5'), (3, 'Db5'), (6, 'F5'), (8, 'E5'), (10, 'G5'), (12, 'E5'), (14, 'C5')],
        [(0, 'F5'), (3, 'F5'), (6, 'C6'), (8, 'Bb5'), (11, 'Ab5'), (14, 'F5')], [(0, 'Db5'), (3, 'Eb5'), (6, 'F5'), (8, 'E5'), (11, 'C5'), (13, 'Db5'), (14, 'E5')]]
RIFF_B = [[(0, 'C6'), (2, 'C6'), (3, 'Ab5'), (6, 'F5'), (8, 'C6'), (10, 'Db6'), (12, 'C6'), (14, 'Ab5')], [(0, 'Bb5'), (2, 'Bb5'), (3, 'G5'), (6, 'E5'), (8, 'Bb5'), (10, 'C6'), (12, 'Bb5'), (14, 'G5')],
          [(0, 'Ab5'), (2, 'Ab5'), (3, 'F5'), (6, 'C5'), (8, 'Ab5'), (10, 'Bb5'), (12, 'Ab5'), (14, 'F5')], [(0, 'G5'), (3, 'E5'), (6, 'C5'), (8, 'E5'), (9, 'F5'), (10, 'G5'), (12, 'Bb5'), (13, 'Ab5'), (14, 'G5'), (15, 'E5')]]
DARK = [[(0, 'F4'), (3, 'F4'), (4, 'Gb4'), (6, 'F4'), (10, 'C5'), (12, 'B4'), (14, 'Bb4')], [(0, 'F4'), (3, 'F4'), (4, 'Ab4'), (6, 'Gb4'), (10, 'E4'), (12, 'F4')],
        [(0, 'F4'), (3, 'F4'), (4, 'Gb4'), (6, 'F4'), (10, 'Eb5'), (12, 'Db5'), (14, 'B4')], [(0, 'C5'), (2, 'B4'), (4, 'Bb4'), (6, 'Gb4'), (8, 'F4'), (11, 'E4'), (13, 'E4'), (14, 'Gb4')]]
def lead(buf, riff, bars, tr=0, g=0, drv=2.6, dark=0, dbl=False, d=.34):
    for b in bars:
        for i, (s, nt) in enumerate(riff[b % 4]):
            f = mtof(m(nt) + tr); a = [0, -1.5, -.8, -1][i % 4]; buf.add(bell(round(f, 3), d, drv, dark), b * 16 + s, g + a, .12 * (-1) ** i)
            if dbl: buf.add(bell(round(f * 2.003, 3), d * .8, drv, dark), b * 16 + s, g + a - 9, -.35 * (-1) ** i); buf.add(bell(round(f * .5, 3), d, drv, 1), b * 16 + s, g + a - 7, 0)
def hats(buf, bars, pat, g=0, seed=1):
    r = np.random.default_rng(seed)
    for b in bars:
        if pat == 'off':
            for s in (2, 6, 10, 14): buf.add(hat(1), b * 16 + s, g - 1, .15)
            for s in range(16): buf.add(hat(0, s % 3), b * 16 + s, g - (6 if s % 2 else 9) - r.uniform(0, 2), -.2)
        else:
            for s in range(0, 16, 2): buf.add(hat(0, s % 3), b * 16 + s + (.06 if s % 4 else 0), g - (0 if s % 4 == 0 else 2.5), -.15)
            for c, k, L in ([(6, 3, 2)], [(14, 4, 2)], [(6, 3, 2), (11, 2, 1)], [(12, 8, 4)])[b % 4]:
                for q in range(k): buf.add(hat(0, 0), b * 16 + c + L * q / k, g - 3 + 2.5 * q / k, -.5 + q / k)
            buf.add(hat(1), b * 16 + 10, g - 5, .3)
def drums(buf, bars, kp, cp, kg=0, cg=0, kind='hard'):
    ks = []
    for b in bars:
        for s in kp[b % len(kp)]: buf.add(kick(kind), b * 16 + s, kg); ks.append(b * 16 + s)
        for s in cp: buf.add(clap(0), b * 16 + s, cg)
    return ks
def bassline(buf, bars, pats, g=0, drv=4.5, tr=0, tau=.9):
    for b in bars:
        for chain in pats[b % len(pats)]: x, a = bass808([(s, l, m(k) + tr) for s, l, k in chain], drv, tau); buf.add(x, b * 16 + a, g)
B_TRAP = [[[(0, 3, 'F1')], [(3, 3, 'F1'), (6, 2, 'F2')], [(10, 6, 'F1')]], [[(0, 3, 'Db2')], [(3, 5, 'Db2')], [(10, 3, 'C2'), (13, 3, 'C1')]], [[(0, 3, 'F1')], [(3, 3, 'F1'), (6, 2, 'Ab1')], [(10, 6, 'F1')]], [[(0, 3, 'Bb1')], [(3, 5, 'Bb1')], [(10, 2, 'C2'), (12, 2, 'E2'), (14, 2, 'C2')]]]
K_TRAP = [(0, 3, 10), (0, 3, 10), (0, 3, 6, 10), (0, 3, 10, 13)]
def off(n, last=None): L = [[(s, 1.7, n)] for s in (2, 6, 10, 14)]; return L if last is None else L[:3] + [[(14, 1, n), (15, 1, last)]]
B_FOUR = [off('F1', 'F2'), off('Db2'), off('F1', 'Ab1'), off('C2', 'E2')]
K4 = [(0, 4, 8, 12)]
def glue(D, B, L, H, P, ks, lead_wet=.2, room=1.6, side=.8, lg=5.5, bg=-3., hg=5.):
    n = D.n; sc = pump(n, ks, side, .25); l = L.wrap() * db(lg); d2 = int(.011 * SR); l = l + np.stack([l[:, 0] * 0, np.roll(l[:, 0], d2)], 1) * .22 - np.stack([np.roll(l[:, 1], d2 + 130), l[:, 0] * 0], 1) * .22; l = l + echo(l, 3, .36) * .8 + cverb(l, room, lead_wet, 5000); l = tape(l, .0009); p = P.wrap(); p = p + cverb(p, 2.4, .3, 3500)
    return D.wrap() * db(-1) + peak(B.wrap(), 700, .6, 5) * db(bg) * sc + l * (.62 + .38 * sc) * 1. + H.wrap() * db(hg) * (.7 + .3 * sc) + p * (.25 + .75 * sc)
def match():
    B = 16; D, S, L, H, P = (Buf(B) for _ in range(5)); ks = drums(D, range(B), K_TRAP, (4, 12), -1, -4.5)
    bassline(S, range(B), B_TRAP, -3.5); lead(L, RIFF, range(0, 8), 0, -7.5); lead(L, RIFF_B, range(8, 12), 0, -8.5, dbl=True); lead(L, RIFF, range(12, 16), 0, -7.5, dbl=True); hats(H, range(B), 'trap', -13)
    for b in (0, 8): H.add(crash(), b * 16, -13)
    for b in range(8, 16): 
        for s in (7, 15): D.add(rimshot(), b * 16 + s, -14, .4)
    for b, ch in zip(range(8, 16, 2), (('F3', 'Ab3', 'C4'), ('Db3', 'F3', 'Ab3'), ('F3', 'Ab3', 'C4'), ('C3', 'E3', 'G3'))): P.add(pad([m(k) for k in ch], 2 * BAR / SR), b * 16, -17)
    for b in (3, 7, 11, 15): P.add(vox(m('F3')), b * 16 + 14, -11, -.2); P.add(vox(m('C4'), .16), b * 16 + 15, -13, .3)
    for s, k in zip((12, 13, 14, 14.5, 15, 15.5), range(6)): D.add(clap(0), 7 * 16 + s, -12 + k); D.add(clap(0), 15 * 16 + s, -12 + k)
    x = glue(D, S, L, H, P, ks, .2); return master(x + vinyl(len(x)) * .5, -12.5)
def boss():
    B = 16; D, S, L, H, P = (Buf(B) for _ in range(5)); kp = [(0, 6, 8), (0, 3, 6, 10), (0, 6, 8), (0, 3, 6, 10, 14)]; ks = drums(D, range(B), kp, (4, 12), 0, -4)
    bp_ = [[[(0, 5, 'F1')], [(6, 2, 'F1')], [(8, 6, 'F1'), (14, 2, 'Gb1')]], [[(0, 3, 'F1')], [(3, 3, 'F1')], [(6, 4, 'F1')], [(10, 6, 'E1')]], [[(0, 5, 'F1')], [(6, 2, 'Ab1')], [(8, 6, 'Gb1'), (14, 2, 'F1')]], [[(0, 3, 'C2'), (3, 3, 'B1')], [(6, 4, 'Bb1')], [(10, 4, 'Gb1')], [(14, 2, 'E1')]]]
    bassline(S, range(B), bp_, -2.5, 6.5); lead(L, DARK, range(0, 8), 0, -7, 3.6, 1, d=.42); lead(L, DARK, range(8, 16), 0, -7, 3.6, 1, True, .42); hats(H, range(B), 'trap', -13, 4); 
    for b in range(8, 16): 
        for s in range(0, 16, 1): L.add(bell(round(mtof(m('F6') + (1 if s % 8 in (3, 6) else 0)), 3), .12, 2., 0), b * 16 + s, -23 - (s % 4) * 1.5, .6 * (-1) ** s)
    for b in range(0, 16, 4):
        for j, ch in enumerate((('F2', 'C3', 'F3', 'Ab3'), ('F2', 'C3', 'F3', 'Ab3'), ('Gb2', 'Db3', 'Gb3', 'Bb3'), ('C3', 'E3', 'Bb3'))): P.add(pad([m(k) for k in ch], BAR / SR * 1.05), (b + j) * 16, -12 if b >= 8 else -15)
    for b in (0, 8): H.add(crash(), b * 16, -12)
    toll = modal(3., [(174.6, .7, 1.4, 0), (207.6, .4, 1.1, 1), (349.2, .6, .9, 2), (440.9, .35, .7, 0), (698, .3, .5, 1), (1047, .2, .3, 2)]) * .5
    for b in (0, 4, 8, 12): P.add(toll, b * 16, -8)
    for b in (7, 15): 
        for k, s in enumerate((12, 13, 14, 15)): D.add(kick('hard'), b * 16 + s, -5 + k)
    x = glue(D, S, L, H, P, ks, .28, 2.2); return master(x + vinyl(len(x), 9) * .4, -12.5)
def menu():
    B = 16; D, S, L, H, P = (Buf(B) for _ in range(5)); ks = drums(D, range(B), [(0, 10), (0, 7, 10)], (8,), -5, -9, 'soft')
    slow = [[(0, 'F5'), (6, 'Ab5'), (12, 'C6')], [(0, 'Bb5'), (6, 'Ab5'), (12, 'F5')], [(0, 'Db6'), (6, 'C6'), (12, 'Ab5')], [(0, 'G5'), (6, 'Bb5'), (12, 'E5'), (14, 'G5')]]
    lead(L, slow, range(B), -12, -9, 1.6, 1, d=.6); lead(L, slow, range(8, 16), 0, -19, 1.4, 1, d=.5)
    for b in range(0, B, 1):
        ch = (('F3', 'Ab3', 'C4', 'Eb4'), ('F3', 'Ab3', 'C4', 'Eb4'), ('Db3', 'F3', 'Ab3', 'C4'), ('C3', 'E3', 'G3', 'Bb3'))[b % 4]; P.add(pad([m(k) for k in ch], BAR / SR * 1.12, ((380, 80, 1.), (760, 110, .5), (2200, 240, .1))), b * 16, -11)
        root = ('F1', 'F1', 'Db2', 'C2')[b % 4]; x, a = bass808([(0, 9, m(root))], 2.6, 1.); S.add(x, b * 16, -7); x, a = bass808([(10, 6, m(root))], 2.6, .8); S.add(x, b * 16 + 10, -8)
    hats(H, range(B), 'trap', -22, 8); x = glue(D, S, L, H, P, ks, .35, 2.6, .55); t3 = np.concatenate([x[-BAR:], x]); x = t3[BAR:] * .4 + lp(t3, 2800, 1)[BAR:] * .75; return master(tape(x, .0016) + vinyl(len(x), 3) * 1.1, -16, .85, 1.)
def edit():
    """beat 0 = pickup, drop on beat 1 (0.428571 s), then 14 bars"""
    B = 14; D, S, L, H, P = (Buf(B) for _ in range(5)); ks = drums(D, range(0, 7), K4, (4, 12), 1, -3) + drums(D, range(8, B), K4, (4, 12), 1, -3); ks += [7 * 16, 7 * 16 + 4]; D.add(kick(), 7 * 16, 1); D.add(kick(), 7 * 16 + 4, 1); D.add(clap(0), 7 * 16 + 4, -3)
    bassline(S, [b for b in range(B) if b != 7], B_FOUR, -1, 7., 0, .6); x, a = bass808([(0, 6, m('C2')), (6, 4, m('C1'))], 7., 1.2); S.add(x, 7 * 16, -2)
    lead(L, RIFF, range(0, 4), 0, -5, 3.6, dbl=True); lead(L, RIFF_B, range(4, 7), 0, -5.5, 3.6, dbl=True); lead(L, RIFF, range(8, 12), 0, -4.5, 3.8, dbl=True); lead(L, RIFF_B, range(12, 14), 0, -5, 3.8, dbl=True)
    hats(H, [b for b in range(B) if b != 7], 'off', -11); 
    for b in (0, 4, 8, 12): H.add(crash(), b * 16, -9)
    for b in range(8, 14): P.add(pad([m(k) for k in (('F3', 'C4', 'F4', 'Ab4'), ('Db3', 'Ab3', 'F4'), ('F3', 'C4', 'Ab4'), ('C3', 'G3', 'E4'))[b % 4]], BAR / SR), b * 16, -13)
    for b in range(0, 14, 2):
        if b != 6: P.add(vox(m('F3'), .2), b * 16 + 15, -9, -.3)
    for k in range(8): D.add(clap(0), 7 * 16 + 8 + (k if k < 4 else 4 + (k - 4) * .5) * 1., -14 + k * 1.2)
    import sfx
    ups = sfx.make_riser(BEAT * 2 / SR); P.add(ups, 7 * 16 + 8, -8); y = glue(D, S, L, H, P, ks, .2, 1.4, .88); y[-BAR:] += 0
    pre = np.zeros((BEAT, 2)); r = sfx.make_riser(BEAT / SR); pre[:len(r)] += r[:BEAT] * .6
    for k, s in enumerate((0, 1, 2, 2.5, 3, 3.5)): c = clap(0); i = int(s * S16); e = min(BEAT, i + len(c)); pre[i:e] += c[:e - i] * db(-14 + 2 * k)
    vs = vox(m('C4'), .2); i = 2 * S16; pre[i:i + len(vs)] += st(vs)[:BEAT - i] * .3; pre = fade(pre, .002, .012)
    x = np.concatenate([pre, y, y[:BAR]]); return master(x, -10.5, .92, 1.3, False)[:BEAT + B * BAR]
TR = dict(menu=menu, match=match, boss=boss, edit=edit)
