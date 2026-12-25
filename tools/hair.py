# Hair made of many tapered, converging clumps grown over the real scalp surface
import numpy as np
from scipy.ndimage import median_filter, gaussian_filter
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
nrm = lambda a: a / max(np.linalg.norm(a), 1e-9)
LON = [0, 25, 45, 60, 72, 80, 88, 96, 108, 122, 150, 180]
LIM = [.66, .65, .60, .46, .22, -.08, .02, .24, .22, -.02, -.30, -.36]
def limv(lon, S): return np.interp(np.abs(np.degrees(lon)), LON, LIM)
def hairline(v, H, S):
    d = v - H['c']; lon = np.arctan2(d[:, 0], d[:, 2]); y = (v[:, 1] - H['eyeY']) / (H['top'] - H['eyeY']); l = limv(lon, S)
    m = sm(l + .0, l + .16, y)
    if S['hair'] == 'swept': m = m * (1 - .45 * (1 - sm(.35, .62, y)))
    return m
def dirv(lon, lat): return np.array([np.cos(lat) * np.sin(lon), np.sin(lat), np.cos(lat) * np.cos(lon)])

class Head:
    def __init__(s, mesh, H):
        s.c = H['c']; s.H = H; s.nl, s.na = 96, 49; lo = (np.arange(s.nl) / s.nl) * 2 * np.pi - np.pi; la = np.linspace(-np.pi / 2, np.pi / 2, s.na); D = np.array([dirv(a, b) for b in la for a in lo])
        loc, ir, _ = mesh.ray.intersects_location(np.repeat(s.c[None], len(D), 0), D, multiple_hits=True); R = np.zeros(len(D)); np.maximum.at(R, ir, np.linalg.norm(loc - s.c, axis=1)); R[R == 0] = .1; R = R.reshape(s.na, s.nl); R = np.minimum(R, median_filter(np.pad(R, ((0, 0), (12, 12)), 'wrap'), size=(9, 13), mode='nearest')[:, 12:-12] + .004); s.R = gaussian_filter(R, .8, mode=('nearest', 'wrap'))
    def r(s, d):
        lon, lat = np.arctan2(d[0], d[2]), np.arcsin(np.clip(d[1], -1, 1)); a = (lon + np.pi) / (2 * np.pi) * s.nl; b = (lat + np.pi / 2) / np.pi * (s.na - 1); i, j = int(a) % s.nl, min(int(b), s.na - 2); u, w = a - int(a), b - j; i2 = (i + 1) % s.nl; R = s.R; return (R[j, i] * (1 - u) + R[j, i2] * u) * (1 - w) + (R[j + 1, i] * (1 - u) + R[j + 1, i2] * u) * w
    def surf(s, lon, lat, k=0.): d = dirv(lon, lat); return s.c + d * (s.r(d) + k)
    def at(s, lon, vv, k=0.):  # point on the skull at height vv (0 eye line .. 1 top)
        y = s.H['eyeY'] + vv * (s.H['top'] - s.H['eyeY']); lo, hi = -1.2, 1.57
        for _ in range(24):
            m = (lo + hi) / 2
            if s.surf(lon, m)[1] < y: lo = m
            else: hi = m
        return s.surf(lon, lo, k)

class Grow:
    def __init__(s, h, seed): s.h = h; s.rs = np.random.RandomState(seed); s.P, s.F, s.UV, s.FT, s.fl, s.ax = [], [], [], [], [], []; s.n = 0
    def path(s, p, d, L, g, n=9, lift=.004, att=None):
        h = s.h; p = np.array(p, float); d = nrm(np.array(d, float)); ds = L / (n - 1); out = [p.copy()]
        for i in range(1, n):
            gg = g(i / (n - 1), p) if callable(g) else g; d = nrm(d + np.asarray(gg) * ds); q = p + d * ds; rel = q - h.c; r = np.linalg.norm(rel); m = h.r(rel / r) + lift if rel[1] > -.11 else 0
            if r < m: q = h.c + rel / r * m; d = nrm(q - p)
            p = q; out.append(p.copy())
        return np.array(out)
    def strand(s, C, w, th=.5, tone=.5, flex=1., blunt=0.):
        n = len(C); T = np.gradient(C, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); O = C - s.h.c; O = O - (O * T).sum(1, keepdims=True) * T; O /= np.maximum(np.linalg.norm(O, axis=1, keepdims=True), 1e-9)
        for i in range(1, n):
            O[i] = nrm(O[i - 1] * .65 + O[i] * .35); O[i] = nrm(O[i] - T[i] * (O[i] @ T[i]))
        Sd = np.cross(T, O); u = np.linspace(0, 1, n); W = w * np.minimum(1, .42 + u / .34) * np.maximum(1 - u ** 1.7, 0) ** .85 + .0002; b = s.n; Ln = np.linalg.norm(np.diff(C, axis=0), axis=1).sum()
        for i in range(n):
            s.P += [C[i] - Sd[i] * W[i] - O[i] * W[i] * th * .3, C[i] + O[i] * W[i] * th, C[i] + Sd[i] * W[i] - O[i] * W[i] * th * .3]; s.UV += [[0, u[i]], [.5, u[i]], [1, u[i]]]; s.fl += [min(1, u[i] ** 1.8 * Ln * 3.2 * flex)] * 3; s.ax += [tone] * 3
        for i in range(n - 1):
            for k in range(3): s.F.append([b + i * 3 + k, b + i * 3 + (k + 1) % 3, b + (i + 1) * 3 + (k + 1) % 3, b + (i + 1) * 3 + k])
        s.n += n * 3
    def lock(s, p, d, L, w, g, sub=4, n=8, spread=1., flex=1., lift=.004):
        rs = s.rs; C = s.path(p, d, L, g, n, lift); s.strand(C, w, .42, rs.uniform(.35, .65), flex); T = nrm(C[1] - C[0]); O = nrm(C[0] - s.h.c); Sd = nrm(np.cross(T, O)); u = np.linspace(0, 1, n)[:, None]
        for k in range(sub):
            a = (k + .5) / sub * 2 - 1 + rs.uniform(-.15, .15); of = Sd * a * w * 1.25 * spread + O * rs.uniform(-.1, .55) * w; tip = Sd * a * w * rs.uniform(.3, 1.3) * spread + O * rs.uniform(-.8, 1.) * w; f = rs.uniform(.7, 1.02); m = max(3, int(n)); uu = np.linspace(0, 1, m) * f * (n - 1); i = np.minimum(uu.astype(int), n - 2); Cc = C[i] + (C[i + 1] - C[i]) * (uu - i)[:, None]
            s.strand(Cc + of * (1 - u) + tip * u, w * rs.uniform(.5, .78), .4, rs.uniform(0, 1), flex)

def bandv(lon): return .30 + .30 * np.cos(lon)
def spots(h, S, N, vmin=-9, vmax=9, seed=1, edge=.05):
    banded = S['hair'] in ('flame', 'swept', 'mane')
    rs = np.random.RandomState(seed); out = []; M = N * 6; ph = np.pi * (3 - 5 ** .5); c = []
    for i in range(M):
        y = 1 - 2 * (i + .5) / M; lat = np.arcsin(y); lon = (i * ph) % (2 * np.pi) - np.pi; p = h.surf(lon, lat); v = (p[1] - h.H['eyeY']) / (h.H['top'] - h.H['eyeY'])
        if v > limv(lon, S) + edge and vmin < v < vmax and not (banded and -.10 < v - bandv(lon) < (.30 if v < vmax < 2 else -.01)): c.append((lon, lat, v, p))
    c = [c[int(k)] for k in np.linspace(0, len(c) - 1, min(N, len(c)))]
    return c

def make_hair(S, mesh, H, J, Part, HAIR, BAND, NB, HEAD, NECK, CHEST):
    h = Head(mesh, H); st = S['hair']; G = Grow(h, {'flame': 4, 'pony': 5, 'swept': 6, 'veil': 7, 'mane': 8}[st]); rs = G.rs; U = np.array([0, 1., 0]); Z = np.array([0, 0, 1.]); X = np.array([1., 0, 0])
    W0 = h.surf(np.pi, 1.15)  # whorl near the crown
    def flow(p, w=W0):  # direction combed away from the whorl, tangent to the skull
        o = nrm(p - h.c); t = p - w; t = t - o * (t @ o); return o, nrm(t + 1e-6)
    B = lambda lons, v0=.72: [(np.radians(l), h.at(np.radians(l), v0 + .05 * (i % 2))) for i, l in enumerate(lons)]
    if st == 'flame':
        for lon, lat, v, p in spots(h, S, 40, vmin=.45, seed=2, edge=.0):  # crown spikes
            o, t = flow(p); fz = max(0, np.cos(lon)) * (1 - v); d = o * .62 + U * .62 - Z * .30 + t * .15 + rs.normal(size=3) * .10; L = (.062 + .045 * sm(.55, 1, v)) * rs.uniform(.85, 1.2); G.lock(p - o * .006, d, L, rs.uniform(.021, .027), U * 2 - Z * 5 + rs.normal(size=3) * 3, 3, 6)
        for lon, lat, v, p in spots(h, S, 46, vmax=.5, seed=8, edge=.02):  # sides hug the head, tips kick out
            o, t = flow(p); d = t * 1. + o * .28 - Z * .25; G.lock(p - o * .003, d, rs.uniform(.05, .066), rs.uniform(.015, .019), o * 10 - Z * 4, 3, 6, lift=.006)
        for (lon, p), side, L in zip(B([-66, -54, -42, -30, -18, -6, 6, 18, 30, 42, 54, 66], .74), [-.5, -.5, -.4, -.35, .1, -.25, .3, -.05, .35, .4, .5, .5], [.07, .075, .08, .085, .078, .088, .08, .086, .08, .08, .075, .07]):
            o = nrm(p - h.c); G.lock(p - o * .004, o * .8 + U * .75 + X * side * .4, L, .0155, -U * 11 + X * side * 5 + Z * 2, 3, 6, lift=.012)
    elif st == 'veil':
        for lon, lat, v, p in spots(h, S, 74, seed=3, edge=.0):
            o, t = flow(p); L = (.078 + .05 * sm(-.1, .9, v)) * rs.uniform(.85, 1.15); L *= .86; d = t * 1. + o * .06 + rs.normal(size=3) * .08; k = rs.uniform(0, 7)
            G.lock(p - o * .003, d, L, rs.uniform(.019, .025), lambda u, q, o=o, k=k: -U * 15 * (1 - sm(.6, 1, u)) + np.array([o[0], 0, o[2]]) * (k * sm(.62, .95, u) - 7 * (1 - sm(.4, .7, u))), 3, 8, lift=.008)
        for (lon, p), L, sx in zip(B([-70, -56, -43, -30, -17, -3, 12, 28, 44, 60, 72], .80), [.15, .145, .13, .11, .105, .115, .085, .062, .066, .09, .14], [-.3, -.15, .0, .1, .2, .3, .4, .55, .6, .4, .2]):
            o = nrm(p - h.c); G.lock(p, o * .5 + U * .05 + X * sx * .3, L * .92, .0165, lambda u, q, sx=sx: -U * 21 - Z * 2.8 + X * sx * (6 - 10 * u), 3, 9, lift=.013)
    elif st == 'swept':
        for lon, lat, v, p in spots(h, S, 42, vmin=.56, seed=5, edge=.0):
            o, t = flow(p); L = (.068 + .035 * sm(.6, 1, v)) * rs.uniform(.85, 1.2); d = o * .55 + U * .45 - Z * .55 + rs.normal(size=3) * .10; G.lock(p - o * .006, d, L, rs.uniform(.019, .025), -Z * 9 + rs.normal(size=3) * 3, 3, 6, lift=.008)
        for i in range(18):  # back of the crown, just above the band
            lon = np.pi + (i / 17 - .5) * 3.4; p = h.surf(lon, 0); p = h.at(lon, bandv(lon) + .14 + .09 * (i % 2)); o = nrm(p - h.c); G.lock(p - o * .004, o * .6 + U * .5 - Z * .3 + rs.normal(size=3) * .08, rs.uniform(.05, .065), .021, -Z * 5 - U * 5, 3, 6, lift=.007)
        for (lon, p), k in zip(B([-50, -34, -18, -2, 14, 30, 46], .70), [.9, 1.05, 1.15, 1.2, 1.1, 1., .9]):
            o = nrm(p - h.c); G.lock(p, o * .75 + U * .85 + X * .15, .092 * k, .019, -Z * 20 - U * 5 + X * 3, 3, 8, lift=.010)
        for lon, sx in ((-24, -.5), (10, .35), (20, .6)): p = h.at(np.radians(lon), .74); G.lock(p, nrm(p - h.c) + U * .55 + X * sx * .35, .088, .0085, -U * 26 + X * sx * 6 - Z * 2, 2, 8, lift=.013)
        for lon, lat, v, p in spots(h, S, 60, vmax=.60, seed=9, edge=.03):  # tight fade
            o, t = flow(p); G.lock(p - o * .003, t + o * .10 - Z * .5, .030, .0105, -U * 3, 1, 4, lift=.002, flex=0)
    elif st == 'pony':
        g0 = h.surf(np.pi, .62, .012)
        for lon, lat, v, p in spots(h, S, 120, seed=11, edge=-.10):
            n = 8; o = nrm(p - h.c); a = np.linalg.norm(p - g0)
            if a < .025 or (abs(lon) < 1.75 and v < limv(lon, S) + .02): continue
            C = []
            for t in np.linspace(0, 1, n):
                q = p + (g0 - p) * t; rel = q - h.c; C.append(h.c + nrm(rel) * (h.r(nrm(rel)) + .006 + .022 * np.sin(np.pi * t) ** .7))
            C = np.array(C); w = rs.uniform(.017, .021) * min(1, .5 + a * 5); G.strand(C, w, .32, rs.uniform(.2, .8), 0)
        for k in range(28):
            a = k * 2.4; r_ = .012 * (k / 22) ** .5; p = g0 + X * np.cos(a) * r_ + U * np.sin(a) * r_; L = rs.uniform(.36, .52); d = -Z * 1 + U * .5 + X * np.cos(a) * .22 + U * np.sin(a) * .2
            G.lock(p, d, L, .019, lambda u, q, a=a: -U * (15 - 10 * sm(.5, 1, u)) + Z * 1.2 - Z * 6 * sm(.72, 1, u) + X * np.cos(a) * (2.2 - 5 * u), 3, 10, flex=1.1)
        for k_ in (0, 1):  # two overlapping rows of bangs
            for i, lon in enumerate(np.linspace(-58, 58, 11) + (5 if k_ else 0)):
                p = h.at(np.radians(lon), (.86, .76)[k_]); o = nrm(p - h.c); f_ = nrm(np.array([o[0] * .35, 0, 1.])); sx = lon / 60; L = (.115, .088)[k_] * (1 + .22 * abs(sx) ** 2) * rs.uniform(.92, 1.08)
                G.lock(p - o * .002, f_ * .75 + o * .25 - U * (.05 + .2 * k_), L, .0145, -U * 22 - Z * 2.5 + X * (sx * 1.5 + rs.uniform(-1.5, 1.5)), 3, 8, lift=.0085 + .003 * (1 - k_))
        for q in (1, -1):
            for lo, L, w in ((62, .175, .013), (72, .215, .0125), (80, .15, .010)): p = h.at(q * np.radians(lo), .62); o = nrm(p - h.c); G.lock(p, o * .5 - U * .5, L, w, lambda u, z, q=q: -U * 18 - X * q * (5 * u) + Z * 1.5, 2, 10, lift=.010)
    else:  # mane
        for lon, lat, v, p in spots(h, S, 78, seed=13, edge=.0):
            o, t = flow(p, h.surf(0, .95)); bk = (1 - np.cos(lon)) / 2; L = (.085 + .20 * bk ** 1.3 + .03 * sm(.4, 1, v)) * rs.uniform(.85, 1.2); d = o * .55 + U * .30 * sm(.45, 1, v) - Z * (.55 + .1 * bk) + t * .45 + rs.normal(size=3) * .12
            G.lock(p - o * .003, d, L, rs.uniform(.021, .028), -U * (6 + 3 * bk) - Z * 4 * (1 - bk) + rs.normal(size=3) * 1.5, 3, 8, lift=.012)
        for (lon, p), sx, L in zip(B([-62, -48, -34, -18, 0, 18, 34, 48, 62], .72), [-.7, -.6, -.45, -.3, .1, .3, .45, .6, .7], [.12, .115, .105, .085, .08, .085, .105, .115, .12]):
            o = nrm(p - h.c); G.lock(p, o * .8 + U * .8 + X * sx * .45, L, .018, -Z * 15 - U * 7 + X * sx * 6, 3, 8, lift=.012)
    P = np.array(G.P); F = np.array(G.F); bw = np.zeros((len(P), NB)); dn = sm(J[NECK][1] + .02, J[NECK][1] - .16, P[:, 1]) * .55; bw[:, HEAD] = 1 - dn; bw[:, CHEST] = dn
    if st in ('pony', 'mane'): bw[:, HEAD] = 1; bw[:, CHEST] = 0
    from humans_n import normals_q
    n = normals_q(P, F); rd = P - h.c; rd /= np.linalg.norm(rd, axis=1, keepdims=True); u_ = np.array(G.UV)[:, 1:2]; k_ = .62 * (1 - .55 * u_); n = n * (1 - k_) + rd * k_; n /= np.linalg.norm(n, axis=1, keepdims=True)
    parts = [Part(HAIR, P, F, np.array(G.UV), F, bw, np.array(G.fl), np.array(G.ax), nrm=n)]; tail = None
    if S.get('band', st in ('flame', 'swept', 'mane')):
        N = 40; R = []; lon = np.arange(N) / N * 2 * np.pi - np.pi; vv = bandv(lon); hh = .031 / (H['top'] - H['eyeY']); base = [h.at(l, x, 0) for l, x in zip(lon, vv)]
        for dv, k in ((-hh / 2, .001), (-hh / 2, .009), (0, .0115), (hh / 2, .009), (hh / 2, .001)): R.append([h.at(l, x + dv, k) for l, x in zip(lon, vv)])
        R = np.array(R); P = R.reshape(-1, 3); n_ = len(R); F = np.array([[i * N + k, (i + 1) * N + k, (i + 1) * N + (k + 1) % N, i * N + (k + 1) % N] for i in range(n_ - 1) for k in range(N)]); c = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
        if (c * (P[F[:, 0]] - h.c)).sum() < 0: F = F[:, ::-1]
        bw = np.zeros((len(P), NB)); bw[:, HEAD] = 1; parts.append(Part(BAND, P, F, np.zeros((len(P), 2)), F, bw)); tail = h.at(np.pi, 0.0 + .0, .012).tolist()
    return dict(parts=parts, tail=tail)
