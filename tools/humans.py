#!/usr/bin/env python3
"""Builds the fighters from MakeHuman (CC0) data: morphs, fitted clothes, hair, AO, expressions -> assets/*.bin + textures.
usage: python3 tools/humans.py <makehuman git data dir> <makehuman package data dir> [ids...]"""
import sys, os, json, gzip, struct
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
import scipy.sparse as sp, scipy.sparse.csgraph as cg
import trimesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
GIT, DEB = sys.argv[1] + '/', sys.argv[2] + '/'
OUT = os.environ.get('HOUT') or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets'); OUT += '/'
os.makedirs(OUT, exist_ok=True)
NB = 27
HIPS, SPINE, CHEST, HEAD, UAL, FAL, HAL, UAR, FAR, HAR, THL, SHL, FTL, THR, SHR, FTR, NECK, CLL, CLR, F1L, F2L, F1R, F2R, TOL, TOR, TWL, TWR = range(NB)
SKIN, JERSEY, SHORTS, SHOE, SOCK, HAIR, EYE, BAND, TEETH, CARD = range(10); BROWP = 9

# ---------------------------------------------------------------- base mesh
V, VT, F, FT, FG = [], [], [], [], []
g = None
for L in open(GIT + '3dobjs/base.obj'):
    s = L.split()
    if not s: continue
    if s[0] == 'v': V.append([float(x) for x in s[1:4]])
    elif s[0] == 'vt': VT.append([float(x) for x in s[1:3]])
    elif s[0] == 'g': g = s[1]
    elif s[0] == 'f':
        a = [x.split('/') for x in s[1:]]
        if len(a) == 3: a.append(a[2])
        F.append([int(x[0]) - 1 for x in a]); FT.append([int(x[1]) - 1 for x in a]); FG.append(g)
V, VT, F, FT, FG = np.array(V), np.array(VT), np.array(F), np.array(FT), np.array(FG)
NV = len(V)
_t = {}
def target(p):
    if p not in _t:
        ix, d = [], []
        for L in open(GIT + 'targets/' + p + '.target'):
            s = L.split()
            if len(s) == 4 and s[0][0] != '#': ix.append(int(s[0])); d.append([float(x) for x in s[1:]])
        _t[p] = (np.array(ix, int), np.array(d).reshape(-1, 3))
    return _t[p]
def add(v, p, w=1.):
    if not w: return
    if p.startswith('b:'):
        a, b = p[2:].split('/'); [add(v, a + '/' + s + b, w) for s in ('l-', 'r-')]; return
    i, d = target(p); v[i] += d * w

# weights
W0 = json.load(open(GIT + 'rigs/default_weights.mhw'))['weights']
RIG = json.load(open(GIT + 'rigs/default.mhskel'))
def bone_of(n):
    b = n.split('.')[0]; L = n.endswith('.L'); s = lambda l, r: l if L else r
    if b in ('root', 'pelvis', 'spine05'): return HIPS
    if b in ('spine04', 'spine03'): return SPINE
    if b in ('spine02', 'spine01', 'breast'): return CHEST
    if b.startswith('neck'): return NECK
    if b in ('clavicle', 'shoulder01'): return s(CLL, CLR)
    if b.startswith('upperarm'): return s(UAL, UAR)
    if b == 'lowerarm01': return s(FAL, FAR)
    if b == 'lowerarm02': return s(TWL, TWR)
    if b == 'wrist' or b.startswith('metacarpal') or b.startswith('finger1'): return s(HAL, HAR)
    if b.startswith('finger'): return s(F1L, F1R) if b.endswith('-1') else s(F2L, F2R)
    if b.startswith('upperleg'): return s(THL, THR)
    if b.startswith('lowerleg'): return s(SHL, SHR)
    if b == 'foot': return s(FTL, FTR)
    if b.startswith('toe'): return s(TOL, TOR)
    return HEAD
BW = np.zeros((NV, NB))
for n, l in W0.items():
    for i, w in l: BW[i, bone_of(n)] += w
BW /= np.maximum(BW.sum(1, keepdims=True), 1e-9)

# ---------------------------------------------------------------- proxies (clothes, eyes...)
class Proxy:
    def __init__(s, path):
        z = np.load(DEB + path + '.npz'); s.f = z['fvert'].astype(int); s.ft = z['fuvs'].astype(int); s.uv = z['texco'].astype(float)
        sc, ix, w, d, on = {}, [], [], [], False
        for L in open(DEB + path + '.mhclo'):
            t = L.split()
            if not t or t[0][0] == '#': continue
            if t[0] in ('x_scale', 'y_scale', 'z_scale'): sc[t[0][0]] = (int(t[1]), int(t[2]), float(t[3]))
            elif t[0] == 'verts': on = True
            elif on:
                if t[0] == 'delete_verts': break
                try: int(t[0])
                except ValueError: continue
                if len(t) == 1: ix.append([int(t[0])] * 3); w.append([1, 0, 0]); d.append([0, 0, 0])
                else: ix.append([int(x) for x in t[:3]]); w.append([float(x) for x in t[3:6]]); d.append([float(x) for x in t[6:9]] if len(t) > 6 else [0, 0, 0])
        s.ix, s.w, s.d, s.sc = np.array(ix), np.array(w), np.array(d), sc
        assert len(s.ix) == len(z['coord']), path
        N = len(s.ix); A = sp.coo_matrix((np.ones(N * 0 + s.f.shape[0] * 3), (np.repeat(s.f[:, 0], 3), s.f[:, 1:].ravel())), shape=(N, N))
        s.comp = cg.connected_components(A, False)[1]
    def fit(s, v):
        k = [abs(v[a, i] - v[b, i]) / d if d else 1 for i, (a, b, d) in enumerate([s.sc.get(c, (0, 0, 0)) for c in 'xyz'])]
        return (v[s.ix] * s.w[:, :, None]).sum(1) + s.d * np.array(k)
    def bones(s):
        w = np.abs(s.w); w = w / w.sum(1, keepdims=True); return (BW[s.ix] * w[:, :, None]).sum(1)
SUIT = Proxy('clothes/male_casualsuit06/male_casualsuit06'); SHOES = Proxy('clothes/shoes05/shoes05'); EYES = Proxy('eyes/low-poly/low-poly')
LASH = Proxy('eyelashes/eyelashes01/eyelashes01'); TEE = Proxy('teeth/teeth_base/teeth_base')

def adj(n, f):
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 3]], f[:, [3, 0]]]) if f.shape[1] == 4 else np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]])
    e = e[e[:, 0] != e[:, 1]]; A = sp.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), shape=(n, n)).tocsr(); A = ((A + A.T) > 0).astype(float); return sp.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
def tris(f):
    t = np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]]) if f.shape[1] == 4 else f
    return t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
def normals(v, t):
    n = np.zeros_like(v); c = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    for k in range(3): np.add.at(n, t[:, k], c)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

# ---------------------------------------------------------------- fighters
from fighters import SPEC
from hair import make_hair

class Part:  # position-indexed piece with split uvs
    def __init__(s, kind, v, f, uv, ft, bw, flex=None, aux=None, morph=None, nrm=None):
        n = normals(v, tris(f)); key = f.astype(np.int64) * 1000003 + ft; u, inv = np.unique(key.ravel(), return_inverse=True); vi = (u // 1000003).astype(int); ti = (u % 1000003).astype(int)
        s.kind = kind; s.v = v[vi]; s.n = n[vi] if nrm is None else nrm[vi]; s.uv = uv[ti]; s.bw = bw[vi]; s.vi = vi; s.f = tris(inv.reshape(f.shape)); m = len(vi)
        s.flex = np.zeros(m) if flex is None else flex[vi]; s.aux = np.zeros(m) if aux is None else aux[vi]; s.morph = np.zeros((4, m, 3)) if morph is None else morph[:, vi]; s.ao = np.ones(m)

def slim(p, target, wn=.35, wm=.6, err=.2):  # half-edge collapse, survivors keep their own attributes
    if len(p.f) <= target: return
    import ctypes as ct; from meshoptimizer import _loader as ml
    fn = ml.lib.meshopt_simplifyWithAttributes; Z, V_ = ct.c_size_t, ct.c_void_p; fn.argtypes = [V_, V_, Z, V_, Z, Z, V_, Z, V_, Z, V_, Z, ct.c_float, ct.c_uint, V_]; fn.restype = Z
    at = np.ascontiguousarray(np.concatenate([p.n * wn, p.ao[:, None] * .15, p.aux[:, None] * (1.1 if p.kind == SKIN else .4)] + [q / .02 * wm for q in p.morph], 1), 'f4'); idx = np.ascontiguousarray(p.f, 'u4').ravel().copy(); dst = np.zeros_like(idx); ps = np.ascontiguousarray(p.v, 'f4'); aw = np.ones(at.shape[1], 'f4')
    k = fn(dst.ctypes.data, idx.ctypes.data, len(idx), ps.ctypes.data, len(ps), 12, at.ctypes.data, at.shape[1] * 4, aw.ctypes.data, at.shape[1], None, int(target) * 3, err, 0, None)
    f = dst[:k].reshape(-1, 3); u, inv = np.unique(f.ravel(), return_inverse=True); p.f = inv.reshape(-1, 3)
    for a in ('v', 'n', 'uv', 'bw', 'flex', 'aux', 'ao'): setattr(p, a, getattr(p, a)[u])
    p.morph = p.morph[:, u]

def build(cid):
    S = SPEC[cid]; v = V.copy(); sex, m = S['sex'], S['muscle']
    for race, w in S['race'].items(): add(v, f'macrodetails/{race}-{sex}-young', w)
    lo, hi = ('averagemuscle', 'maxmuscle'); wt = S.get('weight', 0)
    for mus, w in ((lo, 1 - m), (hi, m)):
        for wn, ww in (('averageweight', 1 - abs(wt)), ('minweight' if wt < 0 else 'maxweight', abs(wt))):
            add(v, f'macrodetails/universal-{sex}-young-{mus}-{wn}', w * ww); add(v, f'macrodetails/proportions/{sex}-young-{mus}-{wn}-idealproportions', w * ww * S.get('ideal', 1)); add(v, f'macrodetails/height/{sex}-young-{mus}-{wn}-maxheight', w * ww * S.get('tall', .3))
    for t, w in S['face'].items(): add(v, t, w)
    for t, w in {'armslegs/upperlegs-height-incr': .35, 'armslegs/lowerlegs-height-incr': .45, **S.get('body', {})}.items(): add(v, t, w)
    for a in ('left', 'right'): add(v, f'expression/units/caucasian/eye-{a}-opened-up', S.get('open', .3))
    # expressions on the shaped head
    U = 'expression/units/caucasian/'
    def ex(d):
        q = v.copy(); [add(q, U + k, w) for k, w in d.items()]; return q
    both = lambda n, w: {n.replace('*', 'left'): w, n.replace('*', 'right'): w}
    EX = [ex({**both('eyebrows-*-down', .95), **both('eye-*-slit', .35), 'mouth-compression': .35, 'nose-compression': .4, **both('nose-*-dilatation', .5)}),
          ex({**both('eyebrows-*-down', .9), **both('eye-*-slit', .15), 'mouth-open': .85, 'mouth-retraction': .5, 'mouth-upward-retraction': .5, 'nose-compression': .7, **both('nose-*-elevation', .6)}),
          ex({**both('eyebrows-*-up', 1.), **both('eye-*-opened-up', 1.), 'mouth-open': .55}), ex(both('eye-*-closure', 1.))]
    J0 = {n: v[ix].mean(0) for n, ix in RIG['joints'].items()}
    jh = lambda b: J0[RIG['bones'][b]['head']]; jt = lambda b: J0[RIG['bones'][b]['tail']]
    # normalise: hip joint at .98m, soles on the ground
    shoe = SHOES.fit(v); ground = shoe[:, 1].min() ; k = .98 / (jh('upperleg01.L')[1] - ground); off = np.array([0, -ground, 0])
    nz = lambda a: (a + off) * k
    zc = nz(jh('upperleg01.L'))[2]; off = off - np.array([0, 0, zc / k]); nz = lambda a: (a + off) * k
    v_ = nz(v); EXn = [nz(e) for e in EX]; j = lambda b: nz(jh(b))
    J = np.zeros((NB, 3)); hip = j('upperleg01.L')
    J[HIPS] = [0, 1.02, 0]; J[SPINE] = j('spine04'); J[CHEST] = j('spine02'); J[NECK] = j('neck01'); J[HEAD] = j('head')
    for sfx, o in (('.L', 0), ('.R', 1)):
        J[[CLL, CLR][o]] = j('clavicle' + sfx); J[[UAL, UAR][o]] = j('upperarm01' + sfx); J[[FAL, FAR][o]] = j('lowerarm01' + sfx); J[[TWL, TWR][o]] = j('lowerarm01' + sfx); J[[HAL, HAR][o]] = j('wrist' + sfx)
        J[[F1L, F1R][o]] = np.mean([j(f'finger{i}-1{sfx}') for i in (2, 3, 4, 5)], 0); J[[F2L, F2R][o]] = np.mean([j(f'finger{i}-2{sfx}') for i in (2, 3, 4, 5)], 0)
        J[[THL, THR][o]] = j('upperleg01' + sfx); J[[SHL, SHR][o]] = j('lowerleg01' + sfx); J[[FTL, FTR][o]] = j('foot' + sfx); J[[TOL, TOR][o]] = j('toe2-1' + sfx)
    knuck = [(j('finger5-1.L') - j('finger2-1.L')).tolist(), (j('finger5-1.R') - j('finger2-1.R')).tolist()]
    eye = [nz(jh('eye.L')), nz(jh('eye.R'))]
    sx, sy = J[UAL][0], J[UAL][1]; neckY = J[NECK][1]; kneeY = J[SHL][1]
    cut = dict(sx=sx, sy=sy, ny=neckY, hem=kneeY + S.get('hem', .075), ah=S.get('ah', .215))
    def tank(p):  # >0 keep. mirrored in char.js
        ax = np.abs(p[:, 0]); t = (sy + .045 - p[:, 1]) / cut['ah']; xb = np.where(t < 1, sx * (.70 - .10 * np.sin(np.clip(t, 0, 1) * np.pi) + .62 * np.clip(t, 0, 1) ** 4), 9.)
        fr = sm(-.03, .03, p[:, 2] - J[NECK][2] - .0); rx = .088; ry = .05 + .075 * fr; cy = neckY + .02
        d2 = (np.sqrt((p[:, 0] / rx) ** 2 + (np.minimum(p[:, 1] - cy, 0) / ry) ** 2) - 1) * rx
        return np.minimum(xb - ax, d2)

    parts = []; body_f = F[FG == 'body']; body_ft = FT[FG == 'body']
    # ---- cloth
    c = nz(SUIT.fit(v)); cb = SUIT.bones(); top = SUIT.comp == SUIT.comp[np.argmax(c[:, 1])]; A = adj(len(c), SUIT.f)
    arm = cb[:, UAL] + cb[:, UAR] + cb[:, FAL] + cb[:, FAR]
    o = c.copy(); tors = top & (c[:, 1] < sy + .0)
    for _ in range(S.get('smooth', 14)): q = A @ c; w = (tors * (1 - arm).clip(0, 1) * .6)[:, None]; c = c * (1 - w) + q * w
    # push out so that the shirt hangs loose
    zc0 = c[top][:, 2].mean(); rad = c * [1, 0, 1] - [0, 0, .0]; rn = rad / np.maximum(np.linalg.norm(rad, axis=1, keepdims=True), 1e-6)
    hemT = c[top][:, 1].min(); loose = S.get('loose', .016) * (1 - sm(sy - .18, sy + .02, c[:, 1])) + .012 * (1 - sm(hemT, hemT + .22, c[:, 1])) + .004; c[top] += (rn * loose[:, None])[top]
    # shorts: flare from thigh axis
    bot = ~top; sg = np.sign(c[:, 0]); lx, lz = J[THL][0], 0; ky = kneeY
    t = np.clip((J[THL][1] - .02 - c[:, 1]) / (J[THL][1] - .02 - cut['hem']), 0, 1.3); ax_x = lx + (J[SHL][0] - lx) * np.clip((J[THL][1] - c[:, 1]) / (J[THL][1] - ky), 0, 1.2); ax_z = (J[SHL][2]) * np.clip((J[THL][1] - c[:, 1]) / (J[THL][1] - ky), 0, 1.2)
    ax_x = ax_x * 1.06
    dx = c[:, 0] - sg * ax_x; dz = c[:, 2] - ax_z; r = np.hypot(dx, dz); an = np.arctan2(dz, dx * sg)
    fl = S.get('flare', .034); fold = (np.sin(an * 5 + 1.3 * sg + c[:, 1] * 6) * .5 + np.sin(an * 9 - .7 * sg) * .3) * .011 * sm(.25, 1.1, t)
    nr = r * (1 + .10 * sm(0, .8, t)) + (.010 + fl * sm(.05, 1., t) + fold); s_ = np.where(r > 1e-5, nr / np.maximum(r, 1e-5), 1); inner = sm(.004, .03, np.abs(c[:, 0]))
    nx = sg * ax_x + dx * s_; nzv = ax_z + dz * s_; lim = np.maximum(nx * sg, .004 + 0 * nx); nx = sg * lim
    legm = bot & (t > 0); c[legm, 0] = (c[:, 0] * (1 - inner) + nx * inner)[legm]; c[legm, 2] = nzv[legm]
    hipm = bot & ~legm; c[hipm] += (rn * .012)[hipm]
    # weights: shorts follow thighs, never shins
    cb[:, THL] += cb[:, SHL]; cb[:, SHL] = 0; cb[:, THR] += cb[:, SHR]; cb[:, SHR] = 0
    cb[top] = (cb @ np.eye(NB))[top]
    for _ in range(6): cb[top] = (cb * .5 + (A @ cb) * .5)[top]
    fT = SUIT.f; tk = tank(c); isT = top[fT].all(1)
    jf = isT & (tk[fT].max(1) > -.004) & ~((arm[fT].mean(1) > .42) & ((np.abs(c[fT][:, :, 0]).mean(1) > sx * .98)))
    # inner folded rims of the shirt (hem lining) are fine
    flex = np.where(top, .35 * (1 - sm(hemT, hemT + .28, c[:, 1])), .55 * sm(.35, 1.1, t))
    parts.append(Part(JERSEY, c, fT[jf], SUIT.uv, SUIT.ft[jf], cb, flex))
    sf = ~isT & (c[fT][:, :, 1].max(1) > cut['hem'] - .002)
    parts.append(Part(SHORTS, c, fT[sf], SUIT.uv, SUIT.ft[sf], cb, flex))
    cloth_mesh = trimesh.Trimesh(np.concatenate([p.v for p in parts]), np.concatenate([parts[0].f, parts[1].f + len(parts[0].v)]), process=False)
    # ---- shoes
    sh = nz(shoe); sb = SHOES.bones(); cnt = np.bincount(SHOES.comp); big = cnt[SHOES.comp] > 400
    for c_ in range(2):
        s = -1 if c_ else 1; o_, h_, t_ = (FTR, SHR, TOR) if c_ else (FTL, SHL, TOL); mk = np.sign(sh[:, 0]) == s; zz = sh[:, 2]; tz = J[t_][2]
        wt_ = sm(tz - .02, tz + .03, zz); nb = np.zeros((len(sh), NB)); nb[:, t_] = wt_ * big; up = sm(J[o_][1] + .005, J[o_][1] + .05, sh[:, 1]) * (1 - .55 * big); nb[:, h_] = up * (1 - nb[:, t_]); nb[:, o_] = 1 - nb[:, t_] - nb[:, h_]; sb[mk] = nb[mk]
    # chunkier basketball silhouette
    for s, a in ((1, FTL), (-1, FTR)):
        mk = (np.sign(sh[:, 0]) == s) & big; cx = sh[mk][:, 0].mean(); sh[mk, 0] = cx + (sh[mk][:, 0] - cx) * 1.10; sh[mk, 1] *= 1.07; sh[mk, 2] = (sh[mk][:, 2] - J[a][2]) * 1.04 + J[a][2]
    bf = big[SHOES.f].all(1)
    parts.append(Part(SHOE, sh, SHOES.f[bf], SHOES.uv, SHOES.ft[bf], sb)); shn = normals(sh, tris(SHOES.f)); parts.append(Part(SOCK, sh + shn * (~big[:, None]) * .0035, SHOES.f[~bf], SHOES.uv, SHOES.ft[~bf], sb))
    sockTop = sh[~big][:, 1].max(); cut['sock'] = float(max(sockTop + .035, J[FTL][1] + .19))
    # ---- skin, minus what clothes hide
    hid = np.zeros(NV, bool); tb = tank(v_); armb = BW[:, [UAL, UAR, FAL, FAR, TWL, TWR, HAL, HAR, F1L, F1R, F2L, F2R]].sum(1); tL = (sy + .045 - v_[:, 1]) / cut['ah']
    hid |= (tb > .022) & (v_[:, 1] < sy + .1) & (v_[:, 1] > .9) & ~((armb > .25) & (tL >= .85))
    hid |= (v_[:, 1] < 1.02) & (v_[:, 1] > cut['hem'] + .2) & (BW[:, [HIPS, SPINE, THL, THR]].sum(1) > .5)
    hid |= v_[:, 1] < sockTop - .016
    kf = ~hid[body_f].all(1)
    # sock bulge + wristbands on the skin mesh
    vs = v_.copy(); nn = normals(v_, tris(F[FG == 'body'])); sockm = sm(cut['sock'] + .004, cut['sock'] - .004, v_[:, 1]) * (v_[:, 1] < .5); tuck = sm(.001, .013, tb) * (v_[:, 1] > .95) * (v_[:, 1] < sy + .02) * np.clip(1 - armb * 1.2, 0, 1); legt = sm(cut['hem'] + .015, cut['hem'] + .07, v_[:, 1]) * (v_[:, 1] < 1.02) * (BW[:, [HIPS, SPINE, THL, THR, SHL, SHR]].sum(1) > .5); d_ = nn * (sockm * .004 - tuck * S.get('tuck', .009) - legt * .011)[:, None]  # skin just inside the armhole sinks so that it never pokes through
    dn = nn; morph = np.stack([e - v_ for e in EXn])
    # scalp mask (hair coloured skin)
    H = dict(eyeY=float(eye[0][1]), top=float(v_[body_f.ravel()][:, 1].max()), c=None)
    hc = np.array([0, H['eyeY'] + .025, (v_[np.abs(v_[:, 1] - H['eyeY']) < .03][:, 2].max() + v_[(np.abs(v_[:, 1] - H['eyeY']) < .03)][:, 2].min()) / 2]); headv = BW[:, HEAD] > .5
    q = v_[headv & (np.abs(v_[:, 1] - H['eyeY']) < .02)]; hc[2] = (q[:, 2].max() + q[:, 2].min()) / 2; H['c'] = hc
    from hair import hairline
    aux = np.where(headv | (BW[:, NECK] > .3), hairline(v_, H, S), 0.)
    vb = v_ + d_
    sft, suv = skin_uv(body_f, body_ft); parts.append(Part(SKIN, vb, body_f[kf], suv, sft[kf], BW, None, aux, morph))
    # ---- eyes, lashes, brows, teeth
    def pr(P, kind, sel=None, grow=0):
        p = nz(P.fit(v)); mo = np.stack([nz(P.fit(e)) - p for e in EX]); ff = np.ones(len(P.f), bool) if sel is None else sel; bw = np.zeros((len(p), NB)); bw[:, HEAD] = 1; return Part(kind, p, P.f[ff], P.uv, P.ft[ff], bw, None, None, mo)
    parts.append(pr(EYES, EYE)); BROW = Proxy('eyebrows/%s/%s' % (S['brow'], S['brow']))
    tc = np.bincount(TEE.comp)[TEE.comp] < 400; tz_ = TEE.fit(v)[:, 2]; te = pr(TEE, TEETH, tc[TEE.f].all(1) & (tz_[TEE.f].mean(1) > np.quantile(tz_, .52))); parts.append(te)
    la = pr(LASH, CARD, LASH.uv[LASH.ft][:, :, 1].mean(1) > .5); la.uv = la.uv * [.5, 1]; br = pr(BROW, CARD); br.uv = br.uv * [.5, 1] + [.5, 0]; br.aux[:] = 1; 
    fm_ = trimesh.Trimesh(v_, tris(body_f[headv[body_f].all(1)]), process=False); cp_, _, ti_ = trimesh.proximity.closest_point(fm_, br.v); nn_ = fm_.face_normals[ti_]; dz_ = np.clip(((br.v - cp_) * nn_).sum(1), 0, .001); mid = br.v.mean(0); br.v = cp_ + nn_ * (.0016 + dz_)[:, None]
    k_ = S.get('browT', 1.25)
    for sg_ in (1, -1):
        mk = np.sign(br.v[:, 0]) == sg_; xs = br.v[mk, 0] * sg_; b_ = np.polyfit(xs, br.v[mk, 1], 2); ym = np.polyval(b_, xs); br.v[mk, 1] = ym + (br.v[mk, 1] - ym) * k_ - S.get('browD', .001) + (xs - xs.mean()) * S.get('browS', .10)
    cp_, _, ti_ = trimesh.proximity.closest_point(fm_, br.v); br.v = cp_ + fm_.face_normals[ti_] * .0022; la.v += [0, 0, .0012]
    # ---- hair + bands
    headm = trimesh.Trimesh(v_, tris(body_f[headv[body_f].all(1)]), process=False)
    hp = make_hair(S, headm, H, J, Part, HAIR, BAND, NB, HEAD, NECK, CHEST)
    if S['hair'] == 'beard':  # the beard rides on the jaw
        from scipy.spatial import cKDTree; hv = np.where(headv & np.isin(np.arange(NV), body_f[kf]))[0]; kd = cKDTree(v_[hv])
        for q, rt in zip((hp['parts'][0], hp['low']), hp['roots']): q.morph = morph[:, hv[kd.query(rt[q.vi])[1]]]
    parts += hp['parts']
    wr = []
    for s, (a, b_, on) in enumerate(((HAL, TWL, S.get('wl', 1)), (HAR, TWR, S.get('wr', 1)))):
        if not on: continue
        e = J[[FAL, FAR][s]]; w = J[a]; d = (w - e) / np.linalg.norm(w - e); L = np.linalg.norm(w - e); u = np.cross(d, [0, 0, 1.]); u /= np.linalg.norm(u); z = np.cross(d, u); fm = trimesh.Trimesh(v_, tris(body_f[(BW[:, b_] + BW[:, a] + BW[:, [FAL, FAR][s]] > .5)[body_f].all(1)]), process=False)
        R = []; N = 18
        for ti, ofs in ((.76, .001), (.765, .0065), (.80, .0085), (.90, .0085), (.935, .0065), (.94, .001)):
            o_ = e + d * L * ti; an_ = np.arange(N) / N * 2 * np.pi; dr = np.cos(an_)[:, None] * u + np.sin(an_)[:, None] * z; loc, ir, _ = fm.ray.intersects_location(np.repeat(o_[None], N, 0), dr, multiple_hits=False); rr = np.full(N, .03); rr[ir] = np.linalg.norm(loc - o_, axis=1); rr = .5 * rr + .5 * (np.roll(rr, 1) + np.roll(rr, -1)) / 2; R.append(o_ + dr * (rr + ofs)[:, None])
        R = np.array(R); n_ = len(R); ff = np.array([[i * N + k_, i * N + (k_ + 1) % N, (i + 1) * N + (k_ + 1) % N, (i + 1) * N + k_] for i in range(n_ - 1) for k_ in range(N)]); P_ = R.reshape(-1, 3)
        if (normals(P_, tris(ff)) * (P_ - (e + d * L * .85))).sum() < 0: ff = ff[:, ::-1]
        bw = np.zeros((len(P_), NB)); bw[:, b_] = 1; parts.append(Part(BAND, P_, ff, np.zeros((len(P_), 2)), ff, bw))
    # ---- short range ambient occlusion on the assembled figure
    solid = [p for p in parts if p.kind not in (CARD, SOCK)]; allv = np.concatenate([p.v for p in solid]); o_ = 0; af = []
    # AO without skin-morph; cloth cut area does not occlude
    for p in solid:
        f_ = p.f
        if p.kind == JERSEY: f_ = f_[tank(p.v)[f_].min(1) > 0]
        af.append(f_ + o_); o_ += len(p.v)
    M = trimesh.Trimesh(allv, np.concatenate(af), process=False); rs = np.random.RandomState(3); K = 48; dirs = rs.normal(size=(K, 3)); dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
    for p in solid:
        if p.kind in (HAIR, BAND): continue
        occ = np.zeros(len(p.v)); wsum = np.zeros(len(p.v)); org = p.v + p.n * .0025
        for d in dirs:
            dd = np.where((p.n @ d)[:, None] < 0, -d, d); cs = np.abs(p.n @ d); ii, _, loc = M.ray.intersects_id(org, dd, multiple_hits=False, return_locations=True)[0:3] if False else (None, None, None)
            loc, ir, _ = M.ray.intersects_location(org, dd, multiple_hits=False); dist = np.linalg.norm(loc - org[ir], axis=1); a = np.clip(1 - dist / .10, 0, 1); occ[ir] += a * cs[ir]; wsum += cs
        p.ao = np.clip(1 - 1.25 * occ / wsum, 0, 1)
    for p in parts:
        t = {SKIN: 10800, JERSEY: 2900, SHOE: 1700, TEETH: 460}.get(p.kind)
        if t: slim(p, t, wm=.6 if p.kind == SKIN else 0)
    rest = sum(len(p.f) for p in parts if p.kind != HAIR)
    for p in parts:
        if p.kind == HAIR: slim(p, 29300 - rest, wn=.12, wm=0)
    # ---- light mesh for a full court: same rig and shader inputs, brows inside the one mesh
    import copy; low = [copy.deepcopy(p) for p in parts if p.kind not in (HAIR, TEETH)]; low.append(hp['low']); bl = copy.deepcopy(br); bl.kind = BROWP; low.append(bl); body_ = [p for p in low if p.kind == SKIN][0]
    if len(low[-1].f) > 80: slim(low[-1], 80, wn=0, wm=.2, err=1.)
    nb_ = sum(p.kind == BAND for p in low)
    for p in low:
        t = {JERSEY: 520, SHORTS: 380, SHOE: 330, SOCK: 90, EYE: 110, BAND: 60}.get(p.kind)
        if p.kind == BAND and len(p.f) > 250: t = 130
        if t: slim(p, t, wn=.15, wm=0, err=1.)
    slim(body_, max(1500, 4900 - sum(len(p.f) for p in low if p is not body_)), wn=.12, wm=.35, err=1.)
    parts += [la, br]
    # ---- write
    meta = dict(id=cid, joints=J.round(5).tolist(), knuck=knuck, eye=[e.tolist() for e in eye], head=hc.tolist(), headTop=H['top'], cut={k_: float(x) for k_, x in cut.items()}, neckZ=float(J[NECK][2]), tail=hp.get('tail'), top=float(max(p.v[:, 1].max() for p in parts)))
    every = parts + low; P_ = np.concatenate([p.v for p in every]); mn, mx = P_.min(0), P_.max(0); meta['min'], meta['ext'] = mn.tolist(), (mx - mn).tolist(); ms = max(max(np.abs(p.morph).max() for p in every), 1e-6); meta['morphScale'] = float(ms); counts = [{}, {}]
    def pack(parts, info, cnt):
        n = sum(len(p.v) for p in parts); X = lambda a: np.concatenate([getattr(p, a) for p in parts]); pos = np.round((X('v') - mn) / (mx - mn) * 65535).astype('<u2'); nor = np.round(X('n') * 127).astype('i1')
        uv = np.round(np.clip(X('uv'), 0, 1) * 65535).astype('<u2'); bw = X('bw'); ix = np.argsort(-bw, 1)[:, :4]; w = np.take_along_axis(bw, ix, 1); w /= w.sum(1, keepdims=True); wi = np.round(w * 255).astype(int); wi[:, 0] += 255 - wi.sum(1)
        mo = np.round(np.concatenate([p.morph for p in parts], 1) / ms * 127).astype('i1'); kind = np.concatenate([np.full(len(p.v), p.kind) for p in parts]); misc = np.stack([kind * 20, X('ao') * 255, X('flex') * 255, np.clip(X('aux'), 0, 1) * 255], 1).round().astype('u1')
        fs, o_ = [], 0
        for p in parts: fs.append(p.f + o_); o_ += len(p.v); cnt[int(p.kind)] = cnt.get(int(p.kind), 0) + len(p.f)
        idx = np.concatenate(fs).astype('<u4' if n > 65535 else '<u2').ravel(); info.update(n=n, tri=len(idx) // 3, cards=0 if parts is low else sum(len(p.f) for p in parts if p.kind == CARD), wide=n > 65535); pad = lambda a: np.concatenate([a, np.zeros((len(a), 1), a.dtype)], 1)
        return [pad(pos), pad(nor), uv, ix.astype('u1'), wi.astype('u1'), misc, pad(mo[0]), pad(mo[1]), pad(mo[2]), pad(mo[3]), idx]
    blobs = pack(parts, meta, counts[0]); meta['lod1'] = {}; blobs += pack(low, meta['lod1'], counts[1])
    head = json.dumps(meta).encode(); head += b' ' * (-(len(head) + 4) % 4); raw = struct.pack('<I', len(head)) + head + b''.join(b.tobytes() + b'\0' * (-len(b.tobytes()) % 4) for b in blobs)
    open(OUT + cid + '.bin', 'wb').write(gzip.compress(raw, 9)); print(cid, 'verts', meta['n'], 'tris', meta['tri'], counts[0], 'LOD1', meta['lod1'], counts[1], 'gz', os.path.getsize(OUT + cid + '.bin'), 'top', round(meta['top'], 3), 'headTop', round(H['top'], 3), 'morph', round(ms, 4), flush=True)
    skin_tex(cid, S, body_f, body_ft, kf, v, LASH.fit(v))

# ---------------------------------------------------------------- textures
AW, AH = 1440, 1024
def skin_uv(bf, bt):  # head island at full res, body at .45, everything else -> dark mouth patch
    px, py = VT[:, 0] * 2048, (1 - VT[:, 1]) * 2048; n = len(VT); c = np.stack([px, py], 1)[bt].mean(1); isH = (c[:, 0] > HEADBOX[0]) & (c[:, 1] > HEADBOX[1] - 30) & (c[:, 1] < HEADBOX[3] + 30) & ((BW[:, HEAD] + BW[:, NECK])[bf].mean(1) > .2); isB = ~isH & (c[:, 0] < 1560)
    u1 = np.stack([(px - HEADBOX[0]) / AW, 1 - (py - HEADBOX[1]) / AH], 1); u2 = np.stack([(734 + px * .45) / AW, 1 - py * .45 / AH], 1); u3 = np.tile([[60 / AW, 1 - 1002 / AH]], (n, 1)); u4 = np.tile([[500 / AW, 1 - 1002 / AH]], (n, 1)); cb_ = V[bf].mean(1); ear = (np.abs(cb_[:, 0]) > .45) | (cb_[:, 2] < .3); return bt + np.where(isH, 0, np.where(isB, n, np.where(ear, 3 * n, 2 * n)))[:, None], np.concatenate([u1, u2, u3, u4])
HEADBOX = (1290, 352, 2016, 1328)  # head island in the 2048 source
def skin_tex(cid, S, bf, bt, kf, v, lash):
    def ld(n): return np.asarray(Image.open(DEB + 'skins/textures/' + n + '.png').convert('RGB'), float) / 255
    im = sum(ld(n) * w for n, w in S['skins'].items())
    # paint over everything clothes cover, keeps only the visible skin
    msk = Image.new('L', (2048, 2048), 0); d = ImageDraw.Draw(msk)
    for f in bt[kf]: d.polygon([(VT[i][0] * 2048, (1 - VT[i][1]) * 2048) for i in f], fill=255)
    msk = msk.filter(ImageFilter.MaxFilter(9)); m = np.asarray(msk, float)[:, :, None] / 255; mean = im[300:420, 200:460].mean((0, 1)); im = im * m + mean * (1 - m)
    pil = Image.fromarray((im * 255).clip(0, 255).astype('u1')); soft = pil.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.6)); im = np.asarray(soft, float) / 255
    # grade towards the fighter's tone, keep hue variation (cheeks, lips, knuckles)
    tone = np.array([int(S['tone'][i:i + 2], 16) for i in (1, 3, 5)]) / 255; ref = im[300:420, 200:460].mean((0, 1)); im = tone * (im / ref) ** S.get('contrast', .85)
    # ink the lash line and lids into the texture, warm the cheeks and lips a touch
    ht = tris(bf[(BW[:, HEAD] > .9)[bf].all(1)]); htt = tris(bt[(BW[:, HEAD] > .9)[bf].all(1)]) if len(ht) == 2 * len(bf[(BW[:, HEAD] > .9)[bf].all(1)]) else None
    if htt is not None:
        hm = trimesh.Trimesh(v, ht, process=False); up = LASH.uv[LASH.ft][:, :, 1].mean(1) > .5; full = Image.fromarray((im * 255).clip(0, 255).astype('u1')); ov = Image.new('RGBA', full.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
        for sel, rad, col in ((~up, 1.6, (70, 30, 34, 150)), (up, S.get('liner', 4.2), (28, 12, 18, 255))):
            e = LASH.f[sel]; q = lash[np.unique(e)]; cp, dd, ti = trimesh.proximity.closest_point(hm, q); ok = dd < .016; bc = trimesh.triangles.points_to_barycentric(v[ht[ti]], cp); p2 = (VT[htt[ti]] * bc[:, :, None]).sum(1) * [2048, -2048] + [0, 2048]
            for (x, y), o_ in zip(p2, ok):
                if o_ and np.isfinite(x): d.ellipse((x - rad, y - rad, x + rad, y + rad), fill=col)
        ov = ov.filter(ImageFilter.GaussianBlur(.9)); full.paste(ov, (0, 0), ov); im = np.asarray(full, float) / 255
        e_ = np.abs(v[RIG['joints'][RIG['bones']['eye.L']['head']]].mean(0)); k = e_[0]; ov = Image.new('RGBA', full.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
        def onface(pts):  # face-on drawing coordinates (half eye distance = 1, eyes at y 0) -> skin pixels
            o = np.array([[x * k, e_[1] + y * k, 50.] for x, y in pts]); loc, ir, ti = hm.ray.intersects_location(o, np.tile([0, 0, -1.], (len(o), 1)), multiple_hits=False); bc = trimesh.triangles.points_to_barycentric(v[ht[ti]], loc); uv = (VT[htt[ti]] * bc[:, :, None]).sum(1) * [2048, -2048] + [0, 2048]; return uv[np.argsort(ir)]
        if S.get('freckles'):
            rs = np.random.RandomState(5); pts = [(x, -.62 - .22 * abs(abs(x) - .8) + rs.normal() * .17) for x in rs.uniform(-1.45, 1.45, 46)]
            for (x, y), q in zip(onface(pts), rs.uniform(1., 2.4, 46)): d.ellipse((x - q, y - q, x + q, y + q), fill=(160, 80, 44, 125))
        if S.get('scar'):
            for a in ([(1.62, -.52), (1.30, -.74), (.98, -.92), (.70, -1.02)],):
                q = [tuple(p) for p in onface(a)]; d.line([(x + 3, y + 1) for x, y in q], fill=(120, 58, 52, 170), width=5); d.line(q, fill=(250, 214, 200, 255), width=5)
        ov = ov.filter(ImageFilter.GaussianBlur(.8)); full.paste(ov, (0, 0), ov); im = np.asarray(full, float) / 255
    H, W = AH, AW; out = Image.new('RGB', (W, H), tuple(int(x * 255) for x in tone)); full = Image.fromarray((im * 255).clip(0, 255).astype('u1'))
    h = full.crop(HEADBOX); out.paste(h, (0, 0)); out.paste((90, 28, 30), (0, 980, 734, 1024)); out.paste(tuple(int(x * 235) for x in tone), (300, 980, 734, 1024)); out.paste(full.crop((0, 0, 1560, 2048)).resize((702, 922), Image.LANCZOS), (734, 0)); out.save(OUT + cid + '_skin.jpg', quality=86, optimize=True)
def shared_tex():
    N = np.asarray(Image.open(DEB + 'clothes/male_casualsuit06/male_casualsuit06_normal.png').convert('RGB').resize((1024, 1024), Image.LANCZOS)).copy(); A = np.asarray(Image.open(DEB + 'clothes/male_casualsuit06/male_casualsuit06_ao.png').convert('L').resize((1024, 1024), Image.LANCZOS)); N[:, :, 2] = A; Image.fromarray(N).save(OUT + 'cloth.jpg', quality=88, subsampling=0, optimize=True)
    shoe_tex()
    e = Image.open(DEB + 'eyes/materials/grey_eye.png').convert('RGB').resize((512, 512), Image.LANCZOS); e.save(OUT + 'eye.jpg', quality=88, optimize=True)
def shoe_tex():  # own colour-blocked upper in the shoe's uv fan: R = main colour, G = shading, B = white laces
    N = 1536; sc = lambda q: [(x * N, y * N) for x, y in q]; R, G, B = (Image.new('L', (N, N), v) for v in (255, 128, 0)); r, g, b = map(ImageDraw.Draw, (R, G, B)); mir = lambda q: [(1.014 - x, y) for x, y in q]
    both = lambda q: (sc(q), sc(mir(q)))
    r.rectangle((0, 0, N, .455 * N), fill=0)
    for q in both([(0, .2), (.26, .2), (.27, .43), (.20, .60), (.13, .66), (0, .4)]): r.polygon(q, fill=0)  # heel counter
    for q in both([(0, .55), (.13, .60), (.235, .80), (.36, .905), (.507, .93), (.507, 1), (0, 1)]): r.polygon(q, fill=0)  # mudguard
    def st(q, w=5, c=88):
        for p_ in both(q): g.line(p_, fill=c, width=w, joint='curve')
    for q in ([(.26, .26), (.27, .43), (.20, .60), (.13, .66)], [(.13, .60), (.235, .80), (.36, .905), (.507, .93)], [(.38, .46), (.385, .70), (.44, .755), (.507, .765)]): st(q); st([(x + .008, y - .008) for x, y in q], 3, 150)
    for q in both([(.415, .47), (.42, .69), (.46, .725), (.507, .73), (.507, .47)]): g.polygon(q, fill=84)  # tongue gap
    for i in range(6):
        y = .50 + i * .040; b.line(sc([(.395, y), (.619, y + .012)]), fill=255, width=26); b.line(sc([(.619, y), (.395, y + .012)]), fill=255, width=22); g.line(sc([(.395, y + .018), (.619, y + .022)]), fill=60, width=9)
    for i in range(7):
        for j in range(5):
            x = .507 + (i - 3) * .026 * (1 + j * .05); y = .79 + j * .022 + abs(i - 3) * -.004; g.ellipse((x * N - 6, y * N - 6, x * N + 6, y * N + 6), fill=66)
    Image.merge('RGB', (R, G, B)).filter(ImageFilter.GaussianBlur(1.6)).resize((768, 768), Image.LANCZOS).save(OUT + 'shoe.jpg', quality=88, subsampling=0, optimize=True)
def card_tex():
    o = Image.new('L', (1024, 512)); g = lambda p: Image.open(DEB + p).convert('RGBA').split()[3].resize((512, 512))
    o.paste(g('eyelashes/eyelashes01/eyelashes01.png').filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1)), (0, 0)); o.paste(g('eyebrows/eyebrow001/eyebrow001.png').filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5)), (512, 0)); o.save(OUT + 'cards.png', optimize=True)

if __name__ == '__main__':
    ids = sys.argv[3:] or list(SPEC); shared_tex(); card_tex()
    for i in ids: build(i)
