# Hair made of many tapered, converging clumps grown over the real scalp surface
import numpy as np
from scipy.ndimage import median_filter, gaussian_filter
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
nrm = lambda a: a / max(np.linalg.norm(a), 1e-9)
LON = [0, 25, 45, 60, 72, 80, 88, 96, 108, 122, 150, 180]
LIM = [.66, .65, .60, .46, .22, -.08, .02, .24, .22, -.02, -.30, -.36]
LIMP = [.66, .65, .60, .46, .22, -.08, .02, .20, .04, -.14, -.32, -.38]
LIMF = [.56, .55, .50, .38, .16, -.10, .02, .20, .04, -.14, -.34, -.40]  # lower, softer hairline
def limv(lon, S): return np.interp(np.abs(np.degrees(lon)), LON, LIM if S['sex'] == 'male' else LIMP if S['hair'] == 'pony' else LIMF)
def hairline(v, H, S):
    d = v - H['c']; lon = np.arctan2(d[:, 0], d[:, 2]); y = (v[:, 1] - H['eyeY']) / (H['top'] - H['eyeY']); l = limv(lon, S)
    m = sm(l + .0, l + .16, y)
    if S['hair'] == 'swept': m = m * (1 - .45 * (1 - sm(.35, .62, y)))
    if S['hair'] == 'flat': m = m * (1 - .50 * (1 - sm(.10, .55, y)))
    if S['hair'] == 'topknot': m = m * (1 - .42 * (1 - sm(.44, .50, y)))
    if S['hair'] == 'mohawk': side = np.hypot(d[:, 0], 0) / .078; m = m * (1 - .62 * sm(.42, .62, side))
    if S['hair'] == 'beard':  # shaved head: stubble shade only, and a dense beard line on the jaw
        m = m * .36; a = np.abs(np.degrees(lon)); jaw = sm(BL(a) + .02, BL(a) - .10, y) * sm(100, 88, a) * sm(-1.34, -1.12, y); m = np.maximum(m, jaw * .62)
    return m
BL = lambda a: np.interp(a, [0, 14, 24, 34, 48, 62, 74, 84, 95], [-.98, -.96, -.72, -.70, -.68, -.56, -.34, -.02, .15])  # upper edge of the beard, eye line 0, top 1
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
    def __init__(s, h, seed): s.h = h; s.rs = np.random.RandomState(seed); s.P, s.F, s.UV, s.FT, s.fl, s.ax = [], [], [], [], [], []; s.n = 0; s.lo = []; s.main = 1.15; s.sol = []; s.rt = []; s.cc = []
    def path(s, p, d, L, g, n=9, lift=.004, att=None):
        h = s.h; p = np.array(p, float); d = nrm(np.array(d, float)); ds = L / (n - 1); out = [p.copy()]
        for i in range(1, n):
            gg = g(i / (n - 1), p) if callable(g) else g; d = nrm(d + np.asarray(gg) * ds); q = p + d * ds; rel = q - h.c; r = np.linalg.norm(rel); m = h.r(rel / r) + lift if rel[1] > -.11 else 0
            if r < m: q = h.c + rel / r * m; d = nrm(q - p)
            p = q; out.append(p.copy())
        return np.array(out)
    def strand(s, C, w, th=.5, tone=.5, flex=1., wide=None, m=None, ctr=None, uvk=1.):
        wide = s.main if wide is None else wide
        if wide: s.lo.append((np.array(C), w * wide, th, tone, flex, m, ctr, uvk))
        ctr = s.h.c if ctr is None else ctr; s.rt += [C[0]] * (3 * len(C)); s.cc += [ctr] * (3 * len(C))
        n = len(C); T = np.gradient(C, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); O = C - ctr; O = O - (O * T).sum(1, keepdims=True) * T; O /= np.maximum(np.linalg.norm(O, axis=1, keepdims=True), 1e-9)
        for i in range(1, n):
            O[i] = nrm(O[i - 1] * .65 + O[i] * .35); O[i] = nrm(O[i] - T[i] * (O[i] @ T[i]))
        Sd = np.cross(T, O); u = np.linspace(0, 1, n); W = w * np.minimum(1, .42 + u / .34) * np.maximum(1 - u ** 1.7, 0) ** .85 + .0002; b = s.n; Ln = np.linalg.norm(np.diff(C, axis=0), axis=1).sum()
        for i in range(n):
            s.P += [C[i] - Sd[i] * W[i] - O[i] * W[i] * th * .3, C[i] + O[i] * W[i] * th, C[i] + Sd[i] * W[i] - O[i] * W[i] * th * .3]; s.UV += [[0, u[i] * uvk], [.5, u[i] * uvk], [1, u[i] * uvk]]; s.fl += [min(1, u[i] ** 1.8 * Ln * 3.2 * flex)] * 3; s.ax += [tone] * 3
        for i in range(n - 1):
            for k in range(3): s.F.append([b + i * 3 + k, b + i * 3 + (k + 1) % 3, b + (i + 1) * 3 + (k + 1) % 3, b + (i + 1) * 3 + k])
        s.n += n * 3
    def solid(s, S, kf, big=(40, 12), small=(20, 6), tone=.5, vmin=.02):
        for (nl, na), to in ((big, s), (small, s.sol)):
            P, F, UV = cap(s.h, S, kf, nl, na, vmin)
            if to is s: s.F += [[int(x) + s.n for x in f] for f in F]; s.P += list(P); s.UV += UV.tolist(); s.fl += [0.] * len(P); s.ax += [tone] * len(P); s.rt += [p for p in P]; s.cc += [s.h.c] * len(P); s.n += len(P)
            else: s.sol.append((P, F, UV, tone))
    def ball(s, c, ax, r, k=9, w=.017, tw=2.2):  # coiled bun around axis ax
        ax = nrm(ax); u = nrm(np.cross(ax, [.2, .1, 1.])); v = np.cross(ax, u)
        for i in range(k):
            t = np.linspace(0, 1, 9); ph = 2.55 - 2.35 * t; an = i / k * 2 * np.pi + tw * t; C = c + r * (np.sin(ph)[:, None] * (np.cos(an)[:, None] * u + np.sin(an)[:, None] * v) + np.cos(ph)[:, None] * ax); s.strand(C, w, .5, s.rs.uniform(0, 1), 0, 1.25, 5, ctr=c, uvk=.62)
    def rope(s, C, w, beat=.021, tone=.5, flex=1., tip=.12, m=5):  # braided cord: square tube whose width beats
        n0 = len(C); L = np.linalg.norm(np.diff(C, axis=0), axis=1).sum(); n = max(5, int(L / beat * 2) + 1); i = np.linspace(0, n0 - 1, n); a = i.astype(int).clip(0, n0 - 2); s.lo.append((np.array(C), w * 1.25, 1., tone, flex, m, None, .6)); C = C[a] + (C[a + 1] - C[a]) * (i - a)[:, None]
        T = np.gradient(C, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); O = nrm(np.cross(T[0], [.3, .2, 1.])); b = s.n
        for k in range(n):
            O = nrm(O - T[k] * (O @ T[k])); Q = np.cross(T[k], O); z = k % 2; r_ = w * (1.12 if z else .74) * (1 if k < n - 1 else .15); u = k / (n - 1)
            for j in range(4): c_, s_ = np.cos(j * np.pi / 2 + .785), np.sin(j * np.pi / 2 + .785); s.P.append(C[k] + (O * c_ + Q * s_) * r_); s.UV.append([j / 3., .30 + .45 * z]); s.fl.append(min(1, u ** 1.6 * L * 3.2 * flex)); s.ax.append(tone); s.rt.append(C[0]); s.cc.append(s.h.c)
        for k in range(n - 1):
            for j in range(4): s.F.append([b + k * 4 + j, b + k * 4 + (j + 1) % 4, b + (k + 1) * 4 + (j + 1) % 4, b + (k + 1) * 4 + j])
        s.n += n * 4
    def over(s, a, b, n=9, k0=.006, k1=.010, bend=None):  # path over the skull from a to b
        C = []
        for t in np.linspace(0, 1, n):
            q = a + (b - a) * t + (0 if bend is None else bend * np.sin(np.pi * t)); d = nrm(q - s.h.c); C.append(s.h.c + d * (s.h.r(d) + k0 + k1 * np.sin(np.pi * t) ** .7))
        return np.array(C)
    def lock(s, p, d, L, w, g, sub=4, n=8, spread=1., flex=1., lift=.004):
        rs = s.rs; C = s.path(p, d, L, g, n, lift); s.strand(C, w, .42, rs.uniform(.35, .65), flex, 1.15 + .13 * sub); T = nrm(C[1] - C[0]); O = nrm(C[0] - s.h.c); Sd = nrm(np.cross(T, O)); u = np.linspace(0, 1, n)[:, None]
        for k in range(sub):
            a = (k + .5) / sub * 2 - 1 + rs.uniform(-.15, .15); of = Sd * a * w * 1.25 * spread + O * rs.uniform(-.1, .55) * w; tip = Sd * a * w * rs.uniform(.3, 1.3) * spread + O * rs.uniform(-.8, 1.) * w; f = rs.uniform(.7, 1.02); m = max(3, int(n)); uu = np.linspace(0, 1, m) * f * (n - 1); i = np.minimum(uu.astype(int), n - 2); Cc = C[i] + (C[i + 1] - C[i]) * (uu - i)[:, None]
            s.strand(Cc + of * (1 - u) + tip * u, w * rs.uniform(.5, .78), .4, rs.uniform(0, 1), flex, 0)

def cap(h, S, kf, nl=40, na=14, vmin=.02):  # closed dome over the hairline, kf(lon, lat, v) = thickness
    P, UV, F = [], [], []; lons = np.arange(nl) / nl * 2 * np.pi - np.pi
    for i in range(na):
        u = i / (na - 1)
        for lo in lons:
            a0 = limv(lo, S) + vmin; v = a0 + (1 - a0) * u if u < 1 else 1.; p = h.at(lo, min(v, .999)); lat = np.arcsin(np.clip(nrm(p - h.c)[1], -1, 1)); lat = lat + (np.pi / 2 - lat) * sm(.75, 1, u); P.append(h.surf(lo, lat, kf(lo, lat, v, u) if i else -.004)); UV.append([.5, .30])
    for i in range(na - 1):
        for k in range(nl): F.append([i * nl + k, i * nl + (k + 1) % nl, (i + 1) * nl + (k + 1) % nl, (i + 1) * nl + k])
    return np.array(P), np.array(F), np.array(UV)

def light(G, budget):  # the same clumps, one closed three-sided spike each, no thin fans
    g = Grow(G.h, 0); used = 0
    size = lambda q: np.linalg.norm(np.diff(q[0], axis=0), axis=1).sum() * q[1]; big = np.median([size(q) for q in G.lo]); front = lambda q: q[0][:, 2].mean() - G.h.c[2] > .045 and q[0][-1, 1] < G.h.H['top'] + .02
    L = sorted(G.lo, key=lambda q: -size(q) * (4 if front(q) else 1) - (9 if q[5] else 0))  # fringe first, it frames the face; then the biggest clumps
    for P, F, UV, tone in G.sol: g.F += [[int(x) + g.n for x in f] for f in F]; g.P += list(P); g.UV += UV.tolist(); g.fl += [0.] * len(P); g.ax += [tone] * len(P); g.rt += list(P); g.cc += [g.h.c] * len(P); g.n += len(P); used += len(F) * 2
    for C, w, th, tone, flex, m, ctr, uvk in L:
        m = m or (5 if size((C, w)) > big * 1.6 else 4); c = 6 * (m - 1)
        if used + c > budget: break
        i = np.linspace(0, len(C) - 1, m); a = i.astype(int).clip(0, len(C) - 2); g.strand(C[a] + (C[a + 1] - C[a]) * (i - a)[:, None], w, th, tone, flex, 0, None, ctr, uvk); used += c
    return g

def bandv(lon): return .30 + .30 * np.cos(lon)
def spots(h, S, N, vmin=-9, vmax=9, seed=1, edge=.05):
    banded = S.get('band', S['hair'] in ('flame', 'swept', 'mane'))
    rs = np.random.RandomState(seed); out = []; M = N * 6; ph = np.pi * (3 - 5 ** .5); c = []
    for i in range(M):
        y = 1 - 2 * (i + .5) / M; lat = np.arcsin(y); lon = (i * ph) % (2 * np.pi) - np.pi; p = h.surf(lon, lat); v = (p[1] - h.H['eyeY']) / (h.H['top'] - h.H['eyeY'])
        if v > limv(lon, S) + edge and vmin < v < vmax and not (banded and -.10 < v - bandv(lon) < (.30 if v < vmax < 2 else -.01)): c.append((lon, lat, v, p))
    c = [c[int(k)] for k in np.linspace(0, len(c) - 1, min(N, len(c)))]
    return c

def make_hair(S, mesh, H, J, Part, HAIR, BAND, NB, HEAD, NECK, CHEST):
    h = Head(mesh, H); st = S['hair']; G = Grow(h, {'flame': 4, 'pony': 5, 'swept': 6, 'veil': 7, 'mane': 8, 'buns': 9, 'braids': 10, 'flat': 11, 'beard': 12, 'topknot': 13, 'spiky': 14, 'twin': 15, 'mohawk': 16, 'curls': 17, 'bob': 18, 'beast': 19, 'hime': 20, 'rise': 21, 'part': 22, 'slick': 23, 'drills': 24, 'wolf': 25, 'long': 26, 'dreads': 27, 'cap': 28, 'bunny': 29, 'wave': 30, 'queue': 31, 'angel': 32, 'buzz': 33, 'cosmos': 34, 'oni': 35, 'absolute': 36}[st]); rs = G.rs; U = np.array([0, 1., 0]); Z = np.array([0, 0, 1.]); X = np.array([1., 0, 0])
    W0 = h.surf(np.pi, 1.15)  # whorl near the crown
    def flow(p, w=W0):  # direction combed away from the whorl, tangent to the skull
        o = nrm(p - h.c); t = p - w; t = t - o * (t @ o); return o, nrm(t + 1e-6)
    B = lambda lons, v0=.72: [(np.radians(l), h.at(np.radians(l), v0 + .05 * (i % 2))) for i, l in enumerate(lons)]
    rings = []  # hair ties and cuffs: (centre, axis, radius, thickness, flex)
    extra = []  # hard things worn on the head, as (points, faces)
    def blade(C, W, flat, face):  # a closed tapered tube along C, W wide and W * flat thick across `face`
        T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); M = 8; P = []
        for i in range(len(C)): sd = nrm(np.cross(T[i], face)); f_ = nrm(np.cross(sd, T[i])); P += [C[i] + (sd * np.cos(a) + f_ * np.sin(a) * flat) * W[i] for a in np.arange(M) / M * 2 * np.pi]
        extra.append((np.array(P), np.array([[i * M + k, i * M + (k + 1) % M, (i + 1) * M + (k + 1) % M, (i + 1) * M + k] for i in range(len(C) - 1) for k in range(M)]), None))
    def star(c, ax, R_, th):  # a five-pointed star, one fat pyramid on each side
        u = nrm(np.cross(U, ax)); w = np.cross(ax, u); P = [c + ax * th, c - ax * th * .3] + [c + (u * np.sin(a) + w * np.cos(a)) * (R_ if i % 2 == 0 else R_ * .45) for i, a in enumerate(np.arange(10) / 10 * 2 * np.pi)]
        extra.append((np.array(P), np.array([[2 + i, 2 + (i + 1) % 10, 0, 0] for i in range(10)] + [[2 + (i + 1) % 10, 2 + i, 1, 1] for i in range(10)]), None))
    if st in ('swept', 'veil', 'flame', 'mane', 'spiky', 'beast', 'rise', 'bob', 'hime', 'part', 'slick', 'drills', 'wolf', 'long', 'dreads', 'bunny', 'wave', 'queue', 'angel', 'buzz', 'cosmos', 'oni', 'absolute'): G.solid(S, lambda lo, la, v, u: .0045 * sm(0, .15, u), (32, 9), (16, 5), vmin=.10)  # nothing shows through between the clumps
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
    elif st == 'buns':
        for q in (1, -1):
            b0 = h.surf(q * 1.72, .93); o = nrm(b0 - h.c); g0 = b0 + o * .008; rings.append((b0 + o * .012, o, .024, .007, 0)); c = b0 + o * .046
            for lon, lat, v, p in spots(h, S, 150, seed=21, edge=.0):
                if p[0] * q < -.001: continue
                a = np.linalg.norm(p - g0)
                if a < .02: continue
                G.strand(G.over(p, g0, 8, .004, .012), rs.uniform(.014, .018) * min(1, .5 + a * 5), .34, rs.uniform(.2, .8), 0)
            G.ball(c, o + X * q * .1, .041, 9, .020)
            for k in range(3): d = nrm(np.cross(o, Z) * (k - 1) * .8 + o * .8 + U * .3 - Z * .4); G.lock(c + d * .030, d, rs.uniform(.05, .07), .009, -U * 14, 1, 6, flex=.6)
            for lo, L, w in ((56, .13, .012), (66, .19, .0135), (76, .155, .010)): p = h.at(q * np.radians(lo), .52); o1 = nrm(p - h.c); G.lock(p, o1 * .55 - U * .5, L, w, lambda u, z, q=q: -U * 18 - X * q * (7 * u - 3 * sm(.7, 1, u) * 5) + Z * 1.5, 2, 10, lift=.009)
        for k_ in (0, 1):  # airy fringe, parted off-centre
            for i, lon in enumerate(np.linspace(-50, 50, 9) + (6 if k_ else 0)):
                p = h.at(np.radians(lon), (.84, .72)[k_]); o = nrm(p - h.c); sx = (lon + 14) / 60; L = (.098, .076)[k_] * (1 + .45 * abs(sx) ** 1.5) * rs.uniform(.9, 1.08); G.lock(p - o * .002, nrm(np.array([o[0] * .4 + sx * .35, 0, 1.])) * .8 + o * .25 - U * .1 * k_, L, .0135, -U * 21 - Z * 2.5 + X * (sx * 9 + rs.uniform(-1.5, 1.5)), 3, 8, lift=.009 + .003 * (1 - k_))
    elif st == 'braids':
        g0 = h.surf(np.pi, .70, .010); o = nrm(g0 - h.c); rings.append((g0 + o * .012, o, .021, .006, 0))
        for i in range(19):  # cornrows
            lon = (i / 18 - .5) * 2 * 2.75; p = h.at(lon, limv(lon, S) + .03); G.rope(G.over(p, g0, 12, .001, .004), .0098, .017, rs.uniform(.2, .8), 0, m=4)
        for i in range(8):
            lon = np.pi + (i / 7 - .5) * 1.5; p = h.at(lon, limv(lon, S) + .02); G.rope(G.over(p, g0, 9, .001, .003), .0098, .017, rs.uniform(.2, .8), 0, m=3)
        for k in range(24):
            a = k * 2.4; r_ = .017 * (k / 23) ** .5; p = g0 + X * np.cos(a) * r_ + nrm(np.cross(o, X)) * np.sin(a) * r_ + o * .012; L = rs.uniform(.40, .56); d = o * 1.1 + X * np.cos(a) * .35 + U * np.sin(a) * .2
            C = G.path(p, d, L, lambda u, q, a=a: -U * (17 - 9 * sm(.5, 1, u)) - Z * .5 + X * np.cos(a) * (3 - 6 * u), 14); G.rope(C, rs.uniform(.0072, .0088), .020, rs.uniform(0, 1), 1.05, m=5)
            if k % 3 == 0: j = 9 + k % 4; rings.append((C[j], C[j] - C[j - 1], .0098, .0035, min(1, (j / 13) ** 1.6 * L * 3.2)))
        for q in (1, -1): p = h.at(q * np.radians(60), .40); o1 = nrm(p - h.c); G.rope(G.path(p, o1 * .5 - U * .6, .20, lambda u, z, q=q: -U * 18 - X * q * 4 * u + Z, 10, .008), .0062, .017, .5, .9, m=5)
    elif st == 'flat':
        Y = H['top'] + .046; nz_ = rs.normal(size=(64, 3))
        def kf(lo, la, v, u):
            d = dirv(lo, la); R = h.r(d); dh = max(np.hypot(d[0], d[2]), 1e-3); q = h.at(lo, .50) - h.c; side = (np.hypot(q[0], q[2]) + .013 + .010 * np.cos(lo) ** 2) / dh; top = (Y - .010 * (1 - np.cos(lo)) * dh - h.c[1]) / max(d[1], .05); n_ = .0022 * np.sin(lo * 23 + v * 31) + .0018 * np.sin(lo * 11 - v * 57); r_ = -np.log(np.exp(-side * 160) + np.exp(-top * 160)) / 160; return max(.003, .003 + (r_ - R - .003) * sm(.34, .56, v) + n_ * sm(.3, .6, v))
        G.solid(S, kf, (72, 20), (30, 10), .35)
        for i in range(560):  # coarse tufts break the outline, denser over the forehead
            lo = rs.uniform(-np.pi, np.pi) if i < 330 else rs.normal() * .62; la = np.arcsin(rs.uniform(.30, 1)); p0 = h.surf(lo, la); v = (p0[1] - H['eyeY']) / (H['top'] - H['eyeY'])
            if v < max(limv(lo, S) + .03, .42): continue
            k = kf(lo, la, v, 1); p = h.surf(lo, la, k - .001); o = dirv(lo, la); d = nrm(o * .5 + U * (1 if p[1] > Y - .02 else .25) + rs.normal(size=3) * .25); G.strand(p + d * np.linspace(0, rs.uniform(.008, .014), 3)[:, None], .0068, .8, rs.uniform(0, 1), 0, 0)
        for (lon, p) in B(np.linspace(-52, 52, 12), .62): d = nrm(p - h.c) * .5 + U; G.lock(p + nrm(p - h.c) * .012, d, .040, .012, -U * 1, 1, 4, lift=.0, flex=0)
    elif st == 'beard':
        for i in range(300):
            lon = np.radians(rs.uniform(-84, 84)); e = BL(abs(np.degrees(lon))); v = e - .04 - rs.uniform(0, 1) * (1.52 + e); p = h.at(lon, v); o = nrm(p - h.c); ch = np.cos(lon) ** 3 if abs(lon) < 1.57 else 0; L = (.013 + .038 * max(ch, 0)) * rs.uniform(.85, 1.2)
            G.lock(p - o * .004, o * .55 - U * .8 + X * rs.normal() * .15, L, rs.uniform(.0105, .0135), -U * 9 - X * np.sin(lon) * 14 + rs.normal(size=3) * 4, 1, 5, lift=.004, flex=.25)
        for q in (1, -1):  # moustache
            for i in range(6): lon = q * np.radians(2 + i * 4.0); p = h.at(lon, -.53 - .012 * i); o = nrm(p - h.c); G.lock(p - o * .001, o * .35 + X * q * .9 - U * (.35 + .1 * i), .017 + .0012 * i, .0066, -U * 26 - Z * 10, 1, 5, lift=.003, flex=0)
    elif st == 'topknot':
        g0 = h.surf(np.pi, 1.06, .008); o = nrm(g0 - h.c + Z * -.02); rings.append((g0 + o * .006, o, .019, .007, 0))
        for lon, lat, v, p in spots(h, S, 210, vmin=.47, seed=31, edge=.02):
            a = np.linalg.norm(p - g0)
            if a < .02: continue
            G.strand(G.over(p, g0, 8, .004, .010), rs.uniform(.012, .016) * min(1, .5 + a * 5), .40, rs.uniform(.1, .9), 0)
        for i in range(26): lon = -np.pi + i / 26 * 2 * np.pi; p = h.at(lon, max(.50, limv(lon, S) + .03)); G.strand(G.over(p, g0, 9, .003, .013), .0145, .42, rs.uniform(.1, .9), 0)  # clean edge over the undercut
        c = g0 + o * .034; G.ball(c, o, .029, 8, .016, 2.6)
        for k in range(9): a = k * 2.4; d = nrm(o * .7 + U * .5 + X * np.cos(a) * .8 + Z * np.sin(a) * .5 - Z * .3); G.lock(c + d * .018, d, rs.uniform(.06, .085), .0085, -U * 10 - Z * 5, 2, 6, flex=.5)
        for lon, sx, L in ((-34, -.5, .150), (-22, -.1, .105), (24, .3, .125), (36, .5, .085)): p = h.at(np.radians(lon), .70); G.lock(p, nrm(p - h.c) * .6 + U * .12 - X * sx * .25, L, .0072, lambda u, q, sx=sx: -U * 44 + X * sx * (2 - 9 * u) - Z * (4 - 3 * u), 2, 10, lift=.010, flex=1.2)
    elif st == 'spiky':  # wild crown thrown to one side, long nape
        for lon, lat, v, p in spots(h, S, 46, vmin=.42, seed=14, edge=.0):
            o, t = flow(p); d = o * .85 + U * .25 + X * .35 - Z * .25 + rs.normal(size=3) * .14; L = (.060 + .055 * sm(.45, 1, v)) * rs.uniform(.8, 1.3); G.lock(p - o * .006, d, L, rs.uniform(.022, .029), -U * 5 + X * 5 + rs.normal(size=3) * 4, 3, 6)
        for lon, lat, v, p in spots(h, S, 44, vmax=.5, seed=15, edge=.02):
            o, t = flow(p); bk = (1 - np.cos(lon)) / 2; G.lock(p - o * .003, t + o * .35 - Z * .2, rs.uniform(.055, .07) + .05 * bk ** 2, rs.uniform(.016, .021), o * 9 - U * 4, 3, 6, lift=.006)
        for (lon, p), sx, L in zip(B([-64, -48, -32, -16, 0, 16, 32, 48, 64], .74), [.0, .2, .4, .6, .7, .7, .7, .6, .5], [.07, .085, .10, .11, .105, .095, .085, .08, .07]):
            o = nrm(p - h.c); G.lock(p - o * .004, o * .9 + U * .45 + X * sx * .5, L, .017, -U * 17 + X * sx * 7, 3, 7, lift=.012)
    elif st == 'twin':  # two high tails and a straight fringe
        for q in (1, -1):
            b0 = h.surf(q * 1.95, .72); o = nrm(b0 - h.c); g0 = b0 + o * .008; rings.append((b0 + o * .014, o, .021, .008, 0))
            for lon, lat, v, p in spots(h, S, 150, seed=22, edge=.0):
                if p[0] * q < -.001: continue
                a = np.linalg.norm(p - g0)
                if a < .02: continue
                G.strand(G.over(p, g0, 8, .004, .012), rs.uniform(.014, .018) * min(1, .5 + a * 5), .34, rs.uniform(.2, .8), 0)
            for k in range(17):
                a = k * 2.4; r_ = .013 * (k / 17) ** .5; e1 = nrm(np.cross(o, Z)); p = g0 + o * .010 + e1 * np.cos(a) * r_ + Z * np.sin(a) * r_; L = rs.uniform(.30, .44)
                G.lock(p, o * 1.1 + U * .35 + e1 * np.cos(a) * .3 + Z * (np.sin(a) * .3 - .15), L, .0175, lambda u, z, q=q, a=a: -U * (17 - 9 * sm(.5, 1, u)) + X * q * (1.5 - 7 * sm(.25, .7, u) + 14 * sm(.75, 1, u)) - Z * 1.5, 3, 10, flex=1.1)
            for lo, L, w in ((60, .12, .012), (70, .17, .0125)): p = h.at(q * np.radians(lo), .52); o1 = nrm(p - h.c); G.lock(p, o1 * .55 - U * .5, L, w, lambda u, z, q=q: -U * 18 - X * q * 4 * u + Z * 1.5, 2, 10, lift=.009)
        for k_ in (0, 1):
            for i, lon in enumerate(np.linspace(-54, 54, 11) + (5 if k_ else 0)):
                p = h.at(np.radians(lon), (.84, .74)[k_]); o = nrm(p - h.c); sx = lon / 60; L = (.104, .078)[k_] * (1 + .30 * abs(sx) ** 2) * rs.uniform(.94, 1.06); G.lock(p - o * .002, nrm(np.array([o[0] * .4, 0, 1.])) * .75 + o * .25 - U * .15 * k_, L, .0135, -U * 22 - Z * 2.5 + X * sx * 2, 3, 8, lift=.009 + .003 * (1 - k_))
    elif st == 'mohawk':  # shaved sides, a crest from the forehead to the nape
        for i in range(30):
            t = i / 29; lat = np.interp(t, [0, .45, 1], [np.radians(48), np.radians(90), np.radians(168)]); d0 = np.array([0, np.sin(lat), np.cos(lat)]); hh = np.interp(t, [0, .25, .6, 1], [.075, .098, .085, .05])
            for x in (-.016, 0., .016):
                d1 = nrm(d0 + X * x / .1); p = h.c + d1 * h.r(d1); G.lock(p - d1 * .006, d1 + X * x * 6 - Z * .18 + U * .15 + rs.normal(size=3) * .05, hh * rs.uniform(.88, 1.14), .0165, -Z * 5 + rs.normal(size=3) * 2, 3, 6, lift=.004, flex=.6)
    elif st == 'curls':  # round cloud of coils
        def kc(lo, la, v, u): n_ = .003 * np.sin(lo * 19 + v * 27) + .003 * np.sin(lo * 11 - v * 41); return .003 + sm(0, .35, u) * (.030 + .016 * sm(.3, 1, v) + n_)
        G.solid(S, kc, (64, 20), (28, 10), .35)
        for lon, lat, v, p in spots(h, S, 170, vmin=.0, seed=17, edge=.03):
            o = nrm(p - h.c); k = min(.046, kc(lon, lat, v, max(0, (v - limv(lon, S)) / (1 - limv(lon, S))))); c = p + o * k; e1 = nrm(np.cross(o, [.3, .9, .2])); e2 = np.cross(o, e1); r_ = rs.uniform(.009, .014); ph = rs.uniform(0, 6.28); t = np.linspace(0, 1, 9); a = ph + t * rs.uniform(6.5, 8.5)
            G.strand(c + (np.cos(a)[:, None] * e1 + np.sin(a)[:, None] * e2) * r_ * (1 - .35 * t)[:, None] + o * (.004 + .013 * t)[:, None], .0072, .8, rs.uniform(0, 1), .3, 1.6, 4, ctr=c - o * .02)
        for lon in np.linspace(-46, 46, 9): p = h.at(np.radians(lon), .80); o = nrm(p - h.c); t = np.linspace(0, 1, 10); a = rs.uniform(0, 6.28) + t * 9; C = p + o * (.034 + .012 * np.sin(np.pi * t))[:, None] - U * (t * .042)[:, None] + X * (np.cos(a) * .008)[:, None] + Z * (np.sin(a) * .008)[:, None]; G.strand(C, .0085, .8, rs.uniform(0, 1), .4, 1.6, 5)
    elif st in ('bob', 'hime'):  # straight sheets: to the jaw, or down the back
        long = st == 'hime'
        for lon, lat, v, p in spots(h, S, 96 if long else 88, seed=18 if long else 19, edge=.0):
            if abs(lon) < 1.05 and v < .97: continue  # the fringe has its own locks
            o, t = flow(p, h.surf(0, 1.35))
            if p[2] > h.c[2] - .02: t = nrm(X * (1 if p[0] > 0 else -1) - U * .2 - Z * .55)  # the top falls to the sides, never over the face
            bk = sm(1.2, 2.3, abs(lon)); drop = (p[1] - H['eyeY']) + (.105 if not long else .11 + .36 * bk); L = drop * 1.12 + .02
            G.lock(p - o * .003, t + o * .10, L * rs.uniform(.97, 1.03), rs.uniform(.019, .024), lambda u, q, o=o: -U * 17 * (1 - sm(.75, 1, u) * .5) + (np.array([o[0], 0, o[2]]) * (-9 * sm(.72, .98, u) if not long else -1.5 * u)), 3, 11 if long else 9, lift=.009, spread=.8)
        for q in (1, -1):  # face-framing sides
            for lo, L in ((62, .185), (71, .20), (80, .205)): p = h.at(q * np.radians(lo), .66); o = nrm(p - h.c); G.lock(p, o * .5 - U * .4, L * (.86 if not long else 1.0), .0165, lambda u, z, q=q: -U * 20 - X * q * (3 * u + (6 * sm(.7, 1, u) if not long else 0)) + Z * .8, 3, 10, lift=.010, spread=.8)
        for k_ in (0, 1):
            for i, lon in enumerate(np.linspace(-54, 54, 12) + (4.5 if k_ else 0)):
                p = h.at(np.radians(lon), (.88, .78)[k_]); o = nrm(p - h.c); sx = lon / 60; side = 0 if long else .5; L = (.104, .080)[k_] * (1 + (.12 if long else .20) * abs(sx) ** 2)
                G.lock(p - o * .002, nrm(np.array([o[0] * .4 + side * .4, 0, 1.])) * .75 + o * .25 - U * .15 * k_, L * rs.uniform(.98, 1.02), .0145, -U * 22 - Z * 2.5 + X * (sx * 1.2 + side * 6), 3, 8, lift=.009 + .003 * (1 - k_), spread=.85)
    elif st == 'beast':  # shaggy, with two tufts like ears
        for lon, lat, v, p in spots(h, S, 84, seed=23, edge=.0):
            o, t = flow(p, h.surf(0, 1.1)); bk = (1 - np.cos(lon)) / 2; L = (.080 + .13 * bk ** 1.2) * rs.uniform(.8, 1.3); G.lock(p - o * .003, o * .75 + t * .5 - Z * .25 + rs.normal(size=3) * .2, L, rs.uniform(.020, .029), -U * (13 - 6 * bk) + o * 3 + rs.normal(size=3) * 3, 3, 8, lift=.010)
        for q in (1, -1):
            b0 = h.surf(q * 1.15, .95)
            for k in range(5): o = nrm(b0 - h.c); G.lock(b0 + X * (k - 2) * .006 * q - Z * (k % 2) * .008 - o * .004, o * .6 + U * .9 + X * q * (.15 + .08 * k), .078 - .008 * abs(k - 2), .015, X * q * 3 - Z * 4, 2, 6, lift=.004, flex=.4)
        for (lon, p), sx, L in zip(B([-60, -44, -28, -12, 6, 22, 38, 54], .76), [-.6, -.4, -.3, .2, -.2, .3, .5, .6], [.125, .115, .10, .085, .10, .085, .11, .125]):
            o = nrm(p - h.c); G.lock(p, o * .7 + U * .35 + X * sx * .4, L, .018, -U * 21 - Z * 2 + X * sx * 4, 3, 8, lift=.012)
    elif st == 'rise':  # everything stands up as if gravity were gone
        for lon, lat, v, p in spots(h, S, 58, vmin=.38, seed=24, edge=.0):
            o, t = flow(p); fz = np.cos(lon); L = (.085 + .105 * sm(.45, 1, v)) * rs.uniform(.85, 1.2); G.lock(p - o * .006, o * .45 + U * .95 - Z * .12 + rs.normal(size=3) * .06, L, rs.uniform(.022, .030), U * 9 - np.array([o[0], 0, o[2]]) * 4 - Z * 2 + rs.normal(size=3) * 2, 3, 7)
        for lon, lat, v, p in spots(h, S, 46, vmax=.46, seed=25, edge=.02):
            o, t = flow(p); G.lock(p - o * .003, o * .35 + U * .5 - Z * .4, rs.uniform(.07, .09), rs.uniform(.016, .021), U * 9 + o * 2 - Z * 4, 3, 6, lift=.006)
        for lon, sx, L in ((-40, -.5, .12), (-22, -.3, .105), (14, .25, .09), (30, .5, .115)): p = h.at(np.radians(lon), .76); o = nrm(p - h.c); G.lock(p, o * .8 + U * .5 + X * sx * .3, L, .013, -U * 24 + X * sx * 5, 3, 8, lift=.012)
    elif st == 'part':  # parted on the left, everything falls to the right, under a small tilted top hat
        pa = h.surf(np.radians(38), 1.0); c0 = h.surf(np.radians(-28), 1.22); ha = nrm(nrm(c0 - h.c) + X * -.10 + Z * .04)
        for lon, lat, v, p in spots(h, S, 92, seed=26, edge=.0):
            o = nrm(p - h.c); t = p - pa; t = nrm(t - o * (t @ o) + 1e-6); L = (.085 + .035 * sm(.3, .9, v)) * rs.uniform(.9, 1.1)
            if abs(lon) < 1.0 and v < .8: continue
            G.lock(p - o * .003, t + o * .10, L, rs.uniform(.019, .024), lambda u, q, o=o: -U * 13 + np.array([o[0], 0, o[2]]) * (5 * u - 6 * sm(.7, 1, u)), 3, 8, lift=.009, spread=.85)
        for i, lon in enumerate(np.linspace(34, -64, 11)):  # the long fringe, combed over one eye
            p = h.at(np.radians(lon), .82 - .06 * (i % 2)); o = nrm(p - h.c); k = (34 - lon) / 98; G.lock(p - o * .002, o * .55 + U * .30 * (1 - k) - X * .75, .100 + .050 * k, .0165, lambda u, q, k=k: -U * (12 + 9 * k) - X * (7 * (1 - u) - 6 * u) - Z * 2.2, 3, 9, lift=.012, spread=.85)
        for lon, L in ((46, .085), (58, .11), (68, .12)): p = h.at(np.radians(lon), .74); o = nrm(p - h.c); G.lock(p, o * .5 + X * .5, L, .0145, -U * 20 - X * 4 + Z, 3, 8, lift=.010)
        prof = [(0, -.004), (.034, -.004), (.068, .001), (.070, .006), (.041, .007), (.039, .040), (.044, .084), (.042, .089), (0, .089)]; e1 = nrm(np.cross(ha, Z)); e2 = np.cross(ha, e1); N_ = 22; c = c0 + ha * .012
        P = np.array([c + ha * y + (e1 * np.cos(a) + e2 * np.sin(a)) * max(r_, 1e-4) * np.array([1, 1, 1]) for r_, y in prof for a in np.arange(N_) / N_ * 2 * np.pi]); extra.append((P, np.array([[i * N_ + k, i * N_ + (k + 1) % N_, (i + 1) * N_ + (k + 1) % N_, (i + 1) * N_ + k] for i in range(len(prof) - 1) for k in range(N_)]), c + ha * .02))
    elif st == 'slick':  # combed back hard, short at the sides, a stiff tail at the nape
        for lon, lat, v, p in spots(h, S, 80, vmin=.40, seed=27, edge=.0):
            o, t = flow(p, h.surf(0, .55)); d = t * 1. + o * .22; G.lock(p - o * .004, d, (.090 + .03 * sm(.5, 1, v)) * rs.uniform(.9, 1.15), rs.uniform(.017, .022), lambda u, q, o=o: -Z * 6 - U * 6 * u + o * 4 * sm(.75, 1, u), 3, 7, lift=.010, spread=.8, flex=.4)
        for i, lon in enumerate(np.linspace(-52, 52, 13)): p = h.at(np.radians(lon), .70 + .03 * (i % 2)); o = nrm(p - h.c); G.lock(p - o * .003, o * .75 + U * .85, .098 * rs.uniform(.92, 1.08), .0165, -Z * 30 - U * 4, 3, 8, lift=.012, spread=.85, flex=.4)
        for lon, lat, v, p in spots(h, S, 54, vmax=.45, seed=28, edge=.03): o, t = flow(p); G.lock(p - o * .003, t + o * .08 - Z * .6, .034 + .03 * sm(2.2, 3, abs(lon)), .0115, -U * 3, 1, 4, lift=.002, flex=0)
        for lon, sx, L in ((-20, -.3, .10), (-12, .1, .075)): p = h.at(np.radians(lon), .74); G.lock(p, nrm(p - h.c) * .7 + U * .4 + X * sx * .4, L, .0085, -U * 34 + X * sx * 5, 2, 8, lift=.012)
    elif st == 'drills':  # two long ringlets from behind the ears, doll-like straight fringe
        for lon, lat, v, p in spots(h, S, 170, seed=29, edge=.0):
            q = 1 if p[0] >= 0 else -1; b0 = h.surf(q * 2.05, .12); a = np.linalg.norm(p - b0)
            if a < .02 or (abs(lon) < .95 and v < .95): continue
            G.strand(G.over(p, b0, 9, .004, .012), rs.uniform(.015, .019) * min(1, .5 + a * 5), .34, rs.uniform(.2, .8), 0)
        for q in (1, -1):
            b0 = h.surf(q * 2.05, .12); o = nrm(b0 - h.c); g0 = b0 + o * .010; rings.append((b0 + o * .014 - U * .004, nrm(o - U * .8), .021, .0085, 0)); t = np.linspace(0, 1, 34); L = .40
            ax = g0 + X * q * (.030 * np.sin(np.minimum(t * 5, 1.57)) + .030 * t)[:, None] - U * (t * L)[:, None] - Z * (.02 * t)[:, None]
            for j in range(3):
                a = j / 3 * 6.283 + t * 6.283 * 3.4 * q; r_ = np.minimum(.010 + t * .13, .030) * (1 - .72 * sm(.55, 1, t)); C = ax + (X * np.cos(a)[:, None] + Z * np.sin(a)[:, None]) * r_[:, None]
                i = np.linspace(0, 33, 20).astype(int); G.strand(C[i], .0245, .55, .25 + .25 * j, 1.0, 1.25, 13, ctr=None, uvk=.9)
            for lo, L, w in ((60, .155, .0125), (70, .185, .013), (80, .13, .010)): p = h.at(q * np.radians(lo), .56); o1 = nrm(p - h.c); G.lock(p, o1 * .5 - U * .5, L, w, lambda u, z, q=q: -U * 18 - X * q * 5 * u + Z * 1.2, 2, 10, lift=.010)
        for k_ in (0, 1):
            for i, lon in enumerate(np.linspace(-54, 54, 12) + (4.5 if k_ else 0)):
                p = h.at(np.radians(lon), (.88, .77)[k_]); o = nrm(p - h.c); sx = lon / 60; G.lock(p - o * .002, nrm(np.array([o[0] * .4, 0, 1.])) * .75 + o * .25 - U * .15 * k_, (.100, .076)[k_] * (1 + .10 * abs(sx) ** 2), .0148, -U * 22 - Z * 2.5 + X * sx * 1.2, 3, 8, lift=.009 + .003 * (1 - k_), spread=.85)
    elif st == 'wolf':  # layered, tips flick out, one long lock on the left
        for lon, lat, v, p in spots(h, S, 92, seed=30, edge=.0):
            o, t = flow(p, h.surf(.6, 1.2)); bk = (1 - np.cos(lon)) / 2
            if abs(lon) < .9 and v < .85: continue
            L = (.075 + .05 * bk + .02 * sm(.4, 1, v)) * rs.uniform(.85, 1.2); G.lock(p - o * .003, t + o * .22, L, rs.uniform(.018, .024), lambda u, q, o=o: -U * 17 * (1 - sm(.45, .8, u)) + np.array([o[0], .35, o[2]]) * 24 * sm(.5, .85, u), 3, 8, lift=.010)
        for (lon, p), sx, L in zip(B([-60, -46, -32, -18, -4, 10, 24, 38, 52, 64], .80), [-.5, -.35, -.2, -.1, .2, .4, .5, .6, .6, .5], [.14, .115, .095, .085, .088, .095, .10, .105, .11, .12]):
            o = nrm(p - h.c); G.lock(p, o * .65 + U * .10 + X * sx * .4, L, .0155, lambda u, q, sx=sx: -U * 21 - Z * 2.4 + X * sx * (5 + 14 * sm(.6, 1, u)), 3, 8, lift=.012)
        for lo, L in ((66, .33), (74, .29)): p = h.at(np.radians(lo), .60); o = nrm(p - h.c); G.lock(p, o * .5 - U * .5, L, .0125, lambda u, z: -U * 17 - X * 4 * u + Z * 1.0, 3, 11, lift=.010, flex=1.2)
        p = h.at(np.radians(74), .02); rings.append((p + X * .010 - U * .012, U, .0115, .004, .2))
    elif st == 'long':  # swept back from a sharp peak, down to the shoulder blades
        for lon, lat, v, p in spots(h, S, 100, seed=32, edge=.0):
            o, t = flow(p, h.surf(0, .75)); bk = (1 - np.cos(lon)) / 2; L = (.12 + .25 * bk ** 1.1 + .05 * sm(.4, 1, v)) * rs.uniform(.92, 1.06)
            G.lock(p - o * .003, t + o * (.30 * (1 - bk) + .08) - Z * .3, L, rs.uniform(.020, .026), lambda u, q, o=o: -U * (6 + 12 * sm(.05, .4, u)) - Z * 5 * (1 - sm(.2, .5, u)) + np.array([o[0], 0, o[2]]) * (-3 * sm(.6, 1, u)), 3, 11, lift=.012, spread=.85)
        for i, lon in enumerate(np.linspace(-56, 56, 13)): p = h.at(np.radians(lon), .74 - .10 * (abs(lon) < 9)); o = nrm(p - h.c); sx = lon / 56; G.lock(p - o * .003, o * .75 + U * .75 + X * sx * .35, .16, .0165, lambda u, q, sx=sx: -Z * 24 * (1 - sm(.4, .8, u)) - U * (5 + 12 * u) + X * sx * 4, 3, 9, lift=.013, spread=.85)
        for q in (1, -1): p = h.at(q * np.radians(26), .76); o = nrm(p - h.c); G.lock(p, o * .8 + U * .35 + X * q * .5, .24, .0105, lambda u, z, q=q: -U * 24 - X * q * (9 * sm(.25, .6, u) - 3) - Z * (3 - 3 * u), 2, 12, lift=.014, flex=1.2)
    elif st == 'dreads':  # thick locks, half of them up in a knot, and headphones
        g0 = h.surf(np.pi, 1.02, .010); o = nrm(g0 - h.c); rings.append((g0 + o * .014, o, .024, .008, 0))
        for lon, lat, v, p in spots(h, S, 64, vmin=.50, seed=33, edge=.02):
            a = np.linalg.norm(p - g0)
            if a > .025: G.rope(G.over(p, g0, 8, .004, .010), .0098, .024, rs.uniform(.1, .9), 0, m=4)
        for k in range(16):
            a = k * 2.4; r_ = .018 * (k / 16) ** .5; e1 = nrm(np.cross(o, X)); p = g0 + X * np.cos(a) * r_ + e1 * np.sin(a) * r_ + o * .012; G.rope(G.path(p, o * 1.0 + X * np.cos(a) * .7 + e1 * np.sin(a) * .7 + U * .3, rs.uniform(.11, .17), -U * 22, 9), .0095, .024, rs.uniform(0, 1), .8, m=4)
        for i, (lon, lat, v, p) in enumerate(spots(h, S, 46, vmax=.52, seed=34, edge=.0)):
            if abs(lon) < .95: continue
            o1 = nrm(p - h.c); bk = (1 - np.cos(lon)) / 2; C = G.path(p, o1 * .6 - U * .5, (.13 + .12 * bk) * rs.uniform(.85, 1.15), lambda u, q, o1=o1: -U * 19 - np.array([o1[0], 0, o1[2]]) * 4 * u, 11, .010); G.rope(C, .0098, .024, rs.uniform(0, 1), .9, m=4)
            if i % 4 == 0: rings.append((C[8], C[8] - C[7], .0108, .0036, .4))
        for lon, sx, L in ((-40, -.4, .13), (-28, -.2, .115), (30, .3, .12), (44, .4, .14)): p = h.at(np.radians(lon), .72); G.rope(G.path(p, nrm(p - h.c) * .8 + U * .2 + X * sx * .3, L, -U * 24 + X * sx * 5, 9, .012), .0092, .024, rs.uniform(0, 1), .9, m=4)
        ear = [h.at(q * np.radians(88), -.02) for q in (1, -1)]; mid = (ear[0] + ear[1]) / 2; hw = abs(ear[0][0] - ear[1][0]) / 2
        for q, e in zip((1, -1), ear):
            for r_, th, dx in ((.026, .013, .010), (.015, .011, .018), (.004, .008, .021)): rings.append((e + X * q * dx, X * q, r_, th, 0))
        t = np.linspace(0, np.pi, 17); H0 = H['top'] - mid[1] + .030; C = np.stack([np.cos(t) * (hw + .017), mid[1] + .02 + np.sin(t) ** .75 * (H0 - .02), np.full(17, mid[2] - .004)], 1); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); n1 = np.cross(T, Z); q_ = [(-.013, -.004), (.013, -.004), (.013, .005), (-.013, .005)]
        P = np.array([C[i] + Z * a - n1[i] * b * -1 for i in range(17) for a, b in q_]); extra.append((P, np.array([[i * 4 + k, i * 4 + (k + 1) % 4, i * 4 + 4 + (k + 1) % 4, i * 4 + 4 + k] for i in range(16) for k in range(4)]), None))
    elif st == 'cap':  # a cap worn backwards, curls sticking out under it
        for lon, lat, v, p in spots(h, S, 70, vmax=.60, seed=36, edge=.0):
            o, t = flow(p); G.lock(p - o * .003, t * .8 + o * .45, rs.uniform(.050, .068), rs.uniform(.015, .019), lambda u, q, o=o: -U * 10 + o * 20 * sm(.5, 1, u), 3, 7, lift=.006)
        for lon, sx, L in ((-34, -.5, .085), (-20, -.2, .075), (-6, .1, .07), (12, .3, .078), (28, .5, .09)): p = h.at(np.radians(lon), .62); o = nrm(p - h.c); G.lock(p, o * .8 + U * .35 + X * sx * .4, L, .0135, -U * 26 + X * sx * 6, 3, 8, lift=.012)
        nl, na = 36, 9; lons = np.arange(nl) / nl * 2 * np.pi - np.pi; P = [h.surf(lo, np.arcsin(np.clip(nrm(h.at(lo, .50 + .16 * (1 - np.cos(lo)) * -.5) - h.c)[1], -1, 1)) * (1 - i / (na - 1)) + np.pi / 2 * (i / (na - 1)), .017 + .012 * np.sin(np.pi * min(1, i / (na - 1) * 1.5)) * (i < na - 1) + .004 * (i == na - 1)) for i in range(na) for lo in lons]
        extra.append((np.array(P), np.array([[i * nl + k, i * nl + (k + 1) % nl, (i + 1) * nl + (k + 1) % nl, (i + 1) * nl + k] for i in range(na - 1) for k in range(nl)]), None))
        n_, m_ = 15, 5; Q = []
        for sgn in (1, -1):
            for j in range(m_):
                for lo in np.linspace(np.pi - 1.02, np.pi + 1.02, n_): e = h.at(lo, .36, .014); o1 = nrm(np.array([e[0] - h.c[0], 0, e[2] - h.c[2]])); k = j / (m_ - 1); w_ = max(0, np.cos((lo - np.pi) / 1.02 * np.pi / 2)) ** .55; Q.append(e + (o1 * .3 - Z * .7) * .085 * k * w_ - U * (.030 * k * k + .010 * (1 - w_)) + U * .0035 * sgn)
        F_ = [[j * n_ + i, j * n_ + i + 1, (j + 1) * n_ + i + 1, (j + 1) * n_ + i] for j in range(m_ - 1) for i in range(n_ - 1)]; b_ = n_ * m_; F_ += [[b_ + a, b_ + d_, b_ + c_, b_ + b2] for a, b2, c_, d_ in F_[:]]; E_ = [(m_ - 1) * n_ + i for i in range(n_)]; F_ += [[E_[i], E_[i + 1], b_ + E_[i + 1], b_ + E_[i]] for i in range(n_ - 1)]; extra.append((np.array(Q), np.array(F_), None)); rings.append((h.surf(0, np.pi / 2, .021), U, .0045, .005, 0))
    elif st == 'bunny':  # a fluffy short cut and two long ears
        for lon, lat, v, p in spots(h, S, 72, seed=37, edge=.0):
            if abs(lon) < .9 and v < .8: continue
            o, t = flow(p); bk = (1 - np.cos(lon)) / 2; G.lock(p - o * .003, t + o * .42, (.085 + .035 * bk) * rs.uniform(.9, 1.1), rs.uniform(.028, .035), lambda u, q, o=o: -U * 15 + np.array([o[0], 0, o[2]]) * (13 * (1 - u) - 26 * sm(.45, 1, u)), 3, 8, lift=.012)
        for i, lon in enumerate(np.linspace(-54, 54, 11)): p = h.at(np.radians(lon), .80); o = nrm(p - h.c); sx = lon / 54; G.lock(p, o * .7 + U * .12 + X * sx * .3, .088 + .045 * abs(sx) ** 2, .0165, lambda u, q, sx=sx: -U * 22 - Z * 2 + X * sx * (6 - 12 * u), 3, 8, lift=.013)
        for q in (1, -1):
            b0 = h.at(q * np.radians(42), .90, -.006); C = G.path(b0, U * .95 + X * q * .30 - Z * .10, .235, lambda u, z, q=q: (X * q * 1.0 - Z * 2.2 - U * 3 * (q > 0)) * (1 + 7 * sm(.5, 1, u) * (q > 0)), 12, .0); u_ = np.linspace(0, 1, 12); blade(C, .030 * np.sin(np.pi * (.12 + .88 * u_)) ** .55 * (1 - .25 * u_) + .002, .30, Z)
    elif st == 'wave':  # sea waves down to the waist, combed to one side
        for lon, lat, v, p in spots(h, S, 104, seed=38, edge=.0):
            if abs(lon) < .95 and v < .82: continue
            o, t = flow(p, h.surf(.35, 1.32))
            if p[2] > h.c[2] - .03: t = nrm(X * (1 if p[0] > .012 else -1) - U * .2 - Z * .6)
            bk = (1 - np.cos(lon)) / 2; sd = nrm(np.cross(U, np.array([o[0], 0, o[2]]) + 1e-6)); ph = rs.uniform(-.5, .5); L = (.15 + .28 * bk ** .8) * rs.uniform(.9, 1.1)
            G.lock(p - o * .003, t + o * .22, L, rs.uniform(.021, .027), lambda u, q, o=o, sd=sd, ph=ph: -U * 16 + sd * 34 * np.sin(u * 13 + ph) * sm(.15, .4, u) + np.array([o[0], 0, o[2]]) * 8 * np.sin(u * 13 + ph + 1.4) * sm(.3, .6, u), 3, 14, lift=.012, spread=.9)
        for i, lon in enumerate(np.linspace(34, -62, 11)): p = h.at(np.radians(lon), .82); o = nrm(p - h.c); k = (34 - lon) / 96; G.lock(p, o * .6 + U * .35 * (1 - k) - X * .7, .105 + .095 * k, .0165, lambda u, q, k=k: -U * (13 + 9 * k) - X * (7 * (1 - u) - 9 * np.sin(u * 7)) - Z * 2, 3, 11, lift=.012, spread=.85)
        for lo, L in ((48, .13), (60, .21), (70, .24)): p = h.at(np.radians(lo), .74); o = nrm(p - h.c); G.lock(p, o * .5 + X * .5, L, .0150, lambda u, q: -U * 19 + X * 16 * np.sin(u * 11), 3, 12, lift=.011)
        p = h.at(np.radians(52), .80, .010); [rings.append((p + X * a + U * b, nrm(p - h.c), .0085, .004, 0)) for a, b in ((0, 0), (.004, -.022), (-.012, .014))]
    elif st == 'queue':  # short in front, one long braid behind
        nape = h.at(np.pi, .10, .012); rings.append((nape - Z * .004, U * .6 - Z * .8, .014, .006, .1))
        for lon, lat, v, p in spots(h, S, 78, seed=39, edge=.0):
            if abs(lon) < .85 and v < .8: continue
            G.lock(p - nrm(p - h.c) * .003, nrm(nape - p) + nrm(p - h.c) * .25, np.linalg.norm(nape - p) * .72 + .02, rs.uniform(.018, .023), lambda u, q: nrm(nape - q) * 16, 2, 8, lift=.008)
        G.rope(G.path(nape, -Z * .75 - U * .5, .44, lambda u, q: -U * 15 + Z * 3 * sm(.1, .4, u), 16, .012), .0185, .030, .5, .9, .1, 9); rings.append((nape - U * .385 - Z * .062, U, .010, .005, .9))
        for i, (lon, sx, L) in enumerate(((-56, -.35, .20), (-42, -.5, .175), (-27, -.6, .14), (-12, -.6, .115), (2, .5, .11), (15, .6, .125), (29, .6, .15), (43, .5, .18), (57, .35, .20))): p = h.at(np.radians(lon), .80); o = nrm(p - h.c); G.lock(p, o * .75 + U * .55 + X * sx * .6, L, .0165, lambda u, q, sx=sx: -U * 25 + X * sx * (9 - 24 * u) - Z * 3, 3, 8, lift=.013)
    elif st == 'angel':  # a soft parting, long hair that curls at the ends, two thin braids and a halo
        for lon, lat, v, p in spots(h, S, 84, seed=40, edge=.0):
            if abs(lon) < 1.15 or v > .74 and abs(lon) < 2: continue
            o, t = flow(p, h.surf(0, 1.35))
            if p[2] > h.c[2] - .03: t = nrm(X * (1 if p[0] > 0 else -1) - U * .2 - Z * .7)
            bk = (1 - np.cos(lon)) / 2; L = (.17 + .27 * bk ** .8) * rs.uniform(.93, 1.07); G.lock(p - o * .003, t + o * .20, L, rs.uniform(.026, .034), lambda u, q, o=o: -U * (17 - 26 * sm(.72, 1, u)) + np.array([o[0], 0, o[2]]) * (4 * (1 - u) + 30 * sm(.70, 1, u)), 3, 13, lift=.012, spread=.85)
        for q in (1, -1):
            for lon, L in ((8, .05), (21, .06), (47, .17), (57, .215), (67, .26), (77, .29)): p = h.at(q * np.radians(lon), .80); o = nrm(p - h.c); G.lock(p, o * .35 + X * q * (1.3 if lon > 30 else .8), L, .0185 if lon > 30 else .013, lambda u, z, q=q: -U * 17 + X * q * (5 - 9 * u) - Z * 5, 3, 10, lift=.013, spread=.85)
            for lon, vv in ((62, .95), (78, .93), (92, .90)): p = h.at(q * np.radians(lon), vv); o = nrm(p - h.c); G.lock(p, X * q + o * .1 - Z * .6, .20, .026, lambda u, z, q=q: -U * 14 - X * q * 2 * u - Z * 5, 3, 10, lift=.014, spread=.85)
            G.rope(G.path(h.at(q * np.radians(64), .52), X * q * .6 - U * .5 + Z * .2, .26, -U * 18 + Z * 1.5, 11, .012), .0088, .021, .3, 1.)
        rings.append((np.array([h.c[0], H['top'] + .075, h.c[2] - .012]), U * .97 - Z * .24, .082, .0065, 0))
    elif st == 'buzz':  # a clipped hedgehog, a visor over the eyes and two fins
        for lon, lat, v, p in spots(h, S, 128, seed=41, edge=.02): o, t = flow(p); G.lock(p - o * .003, o * .75 + t * .35 + U * .25, (.030 + .022 * sm(.5, 1, v)) * rs.uniform(.85, 1.2), rs.uniform(.013, .017), -Z * 6 * np.cos(lon), 2, 5, lift=.005)
        n_ = 25; L_ = np.linspace(-1.62, 1.62, n_); prof = [(-.16, .012), (-.15, .024), (.02, .032), (.20, .026), (.22, .012)]; P = np.array([h.at(lo, vv * (1 - .35 * abs(lo) / 1.62) + .03, k) for vv, k in prof for lo in L_]); extra.append((P, np.array([[j * n_ + i, j * n_ + i + 1, (j + 1) * n_ + i + 1, (j + 1) * n_ + i] for j in range(4) for i in range(n_ - 1)]), None))
        for q in (1, -1): e = h.at(q * np.radians(90), .06); rings.append((e + X * q * .016, X * q, .020, .012, 0)); C = np.array([e + X * q * (.026 + .012 * t) + U * (.13 * t) - Z * (.075 * t + .03 * t * t) for t in np.linspace(0, 1, 8)]); blade(C, .018 * (1 - np.linspace(0, 1, 8)) ** .6 + .0015, .25, Z)
    elif st == 'cosmos':  # weightless: long hair floats up and apart, two stars hold it
        for lon, lat, v, p in spots(h, S, 66, seed=42, edge=.0):
            if abs(lon) < .9 and v < .8: continue
            o, t = flow(p); bk = (1 - np.cos(lon)) / 2; ph = lon * 1.5 + rs.uniform(-.4, .4); sd = nrm(np.cross(U, np.array([o[0], 0, o[2]]) + 1e-6)); L = (.17 + .30 * bk ** .7) * rs.uniform(.88, 1.12) * (1 - .62 * sm(.66, .95, v)); G.lock(p - o * .003, t * .8 + o * .45 - Z * .25, L, rs.uniform(.029, .040), lambda u, q, sd=sd, ph=ph, o=o: -U * 6 * (1 - u) + (U * .8 + o * .4) * 17 * sm(.35, 1, u) + sd * 13 * np.sin(u * 7 + ph), 3, 13, lift=.013, spread=.8)
        for i, lon in enumerate(np.linspace(-56, 56, 12)): p = h.at(np.radians(lon), .80 + .05 * (i % 2)); o = nrm(p - h.c); sx = lon / 56; G.lock(p, o * .7 + U * .25 + X * (sx * .5 + .1), .092 + .055 * abs(sx) ** 2, .0155, lambda u, q, sx=sx: -U * (24 - 30 * sm(.65, 1, u) * abs(sx)) - Z * 2 + X * sx * 6, 3, 9, lift=.013)
        for q in (1, -1): p = h.at(q * np.radians(60), .72, .016); star(p, nrm(p - h.c), .026, .010)
    elif st == 'oni':  # a wild black mane and two horns
        for lon, lat, v, p in spots(h, S, 96, seed=43, edge=.0):
            if abs(lon) < .8 and v < .74: continue
            o, t = flow(p, h.surf(0, .95)); bk = (1 - np.cos(lon)) / 2; L = (.12 + .27 * bk ** 1.1) * rs.uniform(.8, 1.2); G.lock(p - o * .003, o * .6 + t * .5 - Z * .45 + U * .25 * v + rs.normal(size=3) * .14, L, rs.uniform(.021, .029), -U * (9 + 4 * bk) - Z * 3 * (1 - bk) + rs.normal(size=3) * 2.4, 3, 10, lift=.012)
        for lon, sx, L in ((-58, -.6, .19), (-44, -.55, .15), (-28, -.4, .125), (-12, -.2, .12), (4, .1, .10), (18, .35, .12), (32, .5, .13), (46, .6, .155), (60, .65, .19)): p = h.at(np.radians(lon), .78); o = nrm(p - h.c); G.lock(p, o * .8 + U * .45 + X * sx * .4, L, .0155, -U * 21 + X * sx * 4 - Z * 2, 3, 9, lift=.013)
        for q in (1, -1): b0 = h.at(q * np.radians(33), .88, -.008); C = G.path(b0, X * q * .55 + U * .55 + Z * .55, .175, lambda u, z, q=q: U * 11 - X * q * 9 * sm(.35, 1, u) - Z * 6, 12, .0); blade(C, .0175 * (1 - np.linspace(0, 1, 12)) ** .75 + .0008, 1., Z)
    elif st == 'absolute':  # hair with a will of its own: a huge mane that weighs nothing, streams back in broad clumps and turns up at the ends
        for lon, lat, v, p in spots(h, S, 62, seed=51, edge=.0):
            if abs(lon) < .80 and v < .74: continue
            o, t = flow(p, h.surf(0, .9)); bk = (1 - np.cos(lon)) / 2; hi = sm(.45, .95, v); sd = np.sign(o[0] + 1e-6); L = (.17 + .33 * bk ** .8) * rs.uniform(.80, 1.12); up = rs.uniform(-.25, .35)
            G.lock(p - o * .004, o * .75 + t * .35 - Z * .30 + U * (.10 + .75 * hi + .3 * up), L, rs.uniform(.036, .048), lambda u, q, sd=sd, hi=hi, up=up, bk=bk: -U * ((13 - 8 * hi) * (1 - sm(.35, .75, u)) - (10 + 10 * up) * sm(.5, 1, u)) - Z * (5 + 5 * bk) + X * sd * (7 * sm(.2, .8, u) * (1 - .6 * hi)), 4, 11, lift=.014, spread=1.1)
        for lon, sx, up, L in ((-64, -.75, .25, .25), (-47, -.6, .45, .165), (-31, -.45, .62, .135), (-15, -.30, .78, .115), (2, .06, .85, .105), (17, .32, .78, .12), (33, .48, .6, .14), (49, .6, .42, .175), (65, .75, .25, .27)): p = h.at(np.radians(lon), .80); o = nrm(p - h.c); G.lock(p, o * .75 + U * up + X * sx * .5, L, .0185, lambda u, q, sx=sx: -U * (25 - 18 * sm(.6, 1, u)) + X * sx * (9 - 15 * sm(.3, .8, u) + 20 * sm(.8, 1, u)) - Z * 2, 3, 10, lift=.014)
        for lon, sx, L in ((-58, -.9, .17), (-30, -.5, .20), (-4, -.08, .225), (22, .42, .205), (52, .9, .17)): p = h.at(np.radians(lon), 1.0); o = nrm(p - h.c); G.lock(p, o * .35 + U * .95 - Z * .45 + X * sx * .4, L, .032, U * 2 - Z * 13 + X * sx * 5, 4, 9, lift=.012)  # the crest over the forehead
    else:  # mane
        for lon, lat, v, p in spots(h, S, 78, seed=13, edge=.0):
            o, t = flow(p, h.surf(0, .95)); bk = (1 - np.cos(lon)) / 2; L = (.085 + .20 * bk ** 1.3 + .03 * sm(.4, 1, v)) * rs.uniform(.85, 1.2); d = o * .55 + U * .30 * sm(.45, 1, v) - Z * (.55 + .1 * bk) + t * .45 + rs.normal(size=3) * .12
            G.lock(p - o * .003, d, L, rs.uniform(.021, .028), -U * (6 + 3 * bk) - Z * 4 * (1 - bk) + rs.normal(size=3) * 1.5, 3, 8, lift=.012)
        for (lon, p), sx, L in zip(B([-62, -48, -34, -18, 0, 18, 34, 48, 62], .72), [-.7, -.6, -.45, -.3, .1, .3, .45, .6, .7], [.12, .115, .105, .085, .08, .085, .105, .115, .12]):
            o = nrm(p - h.c); G.lock(p, o * .8 + U * .8 + X * sx * .45, L, .018, -Z * 15 - U * 7 + X * sx * 6, 3, 8, lift=.012)
    from humans_n import normals_q
    def pack(G):
        P = np.array(G.P); F = np.array(G.F); bw = np.zeros((len(P), NB)); dn = sm(J[NECK][1] + .02, J[NECK][1] - .16, P[:, 1]) * .55; bw[:, HEAD] = 1 - dn; bw[:, CHEST] = dn
        if st in ('pony', 'mane', 'braids', 'beard', 'buns', 'twin', 'bob', 'beast', 'hime', 'spiky', 'mohawk', 'curls', 'rise', 'part', 'slick', 'drills', 'wolf', 'dreads', 'cap', 'bunny', 'buzz', 'cosmos', 'absolute'): bw[:, HEAD] = 1; bw[:, CHEST] = 0
        n = normals_q(P, F); rd = P - np.array(G.cc); rd /= np.linalg.norm(rd, axis=1, keepdims=True); u_ = np.array(G.UV)[:, 1:2]; k_ = .62 * (1 - .55 * u_); n = n * (1 - k_) + rd * k_; n /= np.linalg.norm(n, axis=1, keepdims=True)
        return Part(HAIR, P, F, np.array(G.UV), F, bw, np.array(G.fl), np.array(G.ax), nrm=n)
    G.lite = light(G, S.get('hair1', 1500))
    parts = [pack(G)]; low = pack(G.lite); tail = None
    if S.get('band', st in ('flame', 'swept', 'mane')):
        N = 40; R = []; lon = np.arange(N) / N * 2 * np.pi - np.pi; vv = bandv(lon); hh = .031 / (H['top'] - H['eyeY']); base = [h.at(l, x, 0) for l, x in zip(lon, vv)]
        for dv, k in ((-hh / 2, .001), (-hh / 2, .009), (0, .0115), (hh / 2, .009), (hh / 2, .001)): R.append([h.at(l, x + dv, k) for l, x in zip(lon, vv)])
        R = np.array(R); P = R.reshape(-1, 3); n_ = len(R); F = np.array([[i * N + k, (i + 1) * N + k, (i + 1) * N + (k + 1) % N, i * N + (k + 1) % N] for i in range(n_ - 1) for k in range(N)]); c = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
        if (c * (P[F[:, 0]] - h.c)).sum() < 0: F = F[:, ::-1]
        bw = np.zeros((len(P), NB)); bw[:, HEAD] = 1; parts.append(Part(BAND, P, F, np.zeros((len(P), 2)), F, bw)); tail = h.at(np.pi, 0.0 + .0, .012).tolist()
    for c, ax, r_, th, fl in rings:
        ax = nrm(ax); u = nrm(np.cross(ax, [.31, .2, 1.])); w = np.cross(ax, u); N, M = (16, 6) if r_ > .015 else (8, 4); P = np.array([c + (u * np.cos(a) + w * np.sin(a)) * (r_ + th * np.cos(b)) + ax * th * 1.25 * np.sin(b) for b in np.arange(M) / M * 2 * np.pi for a in np.arange(N) / N * 2 * np.pi]); F = np.array([[i * N + k, i * N + (k + 1) % N, (i + 1) % M * N + (k + 1) % N, (i + 1) % M * N + k] for i in range(M) for k in range(N)]); bw = np.zeros((len(P), NB)); bw[:, HEAD] = 1; parts.append(Part(BAND, P, F, np.zeros((len(P), 2)), F, bw, np.full(len(P), float(fl))))
    for P, F, ct in extra:
        c = np.cross(P[F[:, 2]] - P[F[:, 0]], P[F[:, 3]] - P[F[:, 1]]); m_ = P[F].mean(1); V6 = (m_ * c).sum() - (P.mean(0) * c).sum()
        if V6 < 0: F = F[:, ::-1]
        bw = np.zeros((len(P), NB)); bw[:, HEAD] = 1; parts.append(Part(BAND, P, F, np.zeros((len(P), 2)), F, bw))
    return dict(parts=parts, tail=tail, low=low, roots=(np.array(G.rt), np.array(G.lite.rt)))
