#!/usr/bin/env python3
"""CMU motion capture (BVH) -> assets/mocap.bin, the pose vectors src/anim.js plays.
usage: python3 -I tools/mocap.py <dir with the .bvh files> [--info]
Source: mocap.cs.cmu.edu, BVH conversion by Bruce Hahne, https://github.com/una-dinosauria/cmu-mocap (data/006/06_02.bvh ...)"""
import sys, os, json, struct, gzip
import numpy as np
from scipy.spatial.transform import Rotation as R, Slerp
from scipy.ndimage import gaussian_filter1d as gf
from scipy.signal import find_peaks
from scipy.interpolate import PchipInterpolator

PN, FPS, U = 45, 30, 0.0564          # pose size, output rate, metres per BVH unit
LEG, ARM, HIPJ, ANK, TOEZ = .901, .489, .98, .084, .136   # average of our fighters (thigh+shin, upper+fore arm, hip joint height, ankle height, ankle->toe)

def load(path):
    names, par, off, order, stack, cur = [], [], [], [], [], -1
    f = open(path, encoding='latin1').read().split('MOTION')
    end = False
    for ln in f[0].splitlines():
        t = ln.split()
        if not t: continue
        if t[0] in ('ROOT', 'JOINT'): names.append(t[1]); par.append(cur); off.append([0, 0, 0]); cur = len(names) - 1
        elif t[0] == 'End': end = True
        elif t[0] == '{': stack.append(cur if not end else None)
        elif t[0] == '}':
            s = stack.pop()
            if s is None: end = False
            else: cur = par[s]
        elif t[0] == 'OFFSET' and not end: off[cur] = [float(x) for x in t[1:4]]
        elif t[0] == 'CHANNELS': order.append((cur, int(t[1])))
    ln = f[1].strip().splitlines(); d = np.array([[float(x) for x in l.split()] for l in ln[2:] if l.strip()])
    n = len(d); P = [None] * len(names); Q = [None] * len(names); k = 0
    for j, c in order:
        if c == 6: root = d[:, k:k + 3]; k += 3
        q = R.from_euler('ZYX', d[:, k:k + 3], degrees=True); k += 3
        if par[j] < 0: Q[j] = q; P[j] = root + np.array(off[j])
        else: Q[j] = Q[par[j]] * q; P[j] = P[par[j]] + Q[par[j]].apply(np.array(off[j]))
    ix = {a: i for i, a in enumerate(names)}
    return {'n': n, 'P': {a: P[i] * U for a, i in ix.items()}, 'Q': {a: Q[i] for a, i in ix.items()}, 'off': {a: np.array(off[i]) * U for a, i in ix.items()}}

def seglen(m, a, b): return float(np.linalg.norm(m['P'][a][0] - m['P'][b][0]))

def info(d):
    for f in sorted(os.listdir(d)):
        if not f.endswith('.bvh'): continue
        m = load(os.path.join(d, f)); h = m['P']['Hips']; v = np.linalg.norm(np.diff(gf(h[:, [0, 2]], 4, axis=0), axis=0), axis=1); n = m['n']; b = np.array_split(np.arange(n - 1), 8)
        lt = m['P']['LeftToeBase'][:, 1].min()
        w = lambda s: (m['P'][s + 'Hand'] - m['P'][s + 'Arm'])[:, 1]
        print(f"{f[:-4]:8s} n={n:5d} leg={seglen(m,'LeftUpLeg','LeftLeg')+seglen(m,'LeftLeg','LeftFoot'):.2f} toe0={lt:.2f} hipY={h[:,1].mean():.2f} speed@120:", ' '.join(f'{v[i].mean()*120:.1f}' for i in b))


# ---------- retarget
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def sm(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def yawq(y): return R.from_euler('Y', np.atleast_1d(y)[:, None])
def euler(q): e = q.as_euler('YXZ'); return np.stack([e[:, 1], e[:, 0], e[:, 2]], 1)   # x, y, z of a three.js 'YXZ' euler
def smooth_euler(e): # past 90 degrees of pitch (falls) keep turning instead of flipping to the other solution
    e = e.copy(); tw = lambda x, r: r + (x - r + np.pi) % (2 * np.pi) - np.pi
    for i in range(1, len(e)):
        r = e[i - 1]; a = tw(e[i], r); b = tw(np.array([np.pi - e[i, 0], e[i, 1] + np.pi, e[i, 2] + np.pi]), r); e[i] = a if np.abs(a - r).sum() <= np.abs(b - r).sum() else b
    return e
cache = {}
def get(d, name):
    if name not in cache:
        m = load(os.path.join(d, name + '.bvh')); P = m['P']; m['k'] = LEG / (seglen(m, 'LeftUpLeg', 'LeftLeg') + seglen(m, 'LeftLeg', 'LeftFoot')); m['flat'] = {}
        toe = np.concatenate([P['LeftToeBase'][:, 1], P['RightToeBase'][:, 1]]); m['gr'] = g = np.percentile(toe, 6)
        for sd in ('Left', 'Right'):
            a, t = P[sd + 'Foot'], P[sd + 'ToeBase']; on = np.abs(t[:, 1] - g) < .025; ay = a[on, 1]; lo = np.percentile(ay, 12); m['flat'][sd] = (lo, np.arcsin(np.clip((t[on, 1] - a[on, 1]) / np.linalg.norm(t[on] - a[on], axis=1), -1, 1))[np.abs(ay - lo) < .012].mean())
        cache[name] = m
    return cache[name]

def pose(m, idx, root, head, lift=None):
    """idx: float frames; root (n,2) xz of the body origin in source metres; head (n,) yaw of the body"""
    n0, sig = m['n'], 1.6; i0 = np.arange(n0); k = m['k']; o = np.zeros((len(idx), PN)); H = yawq(-head)
    lift = np.zeros(len(idx)) if lift is None else lift
    def pt(a): p = gf(m['P'][a], sig, axis=0); q = np.stack([np.interp(idx, i0, p[:, c]) for c in range(3)], 1); q[:, 0] -= root[:, 0]; q[:, 2] -= root[:, 1]; q[:, 1] -= lift; return H.apply(q)
    def rot(a): lo = np.clip(np.floor(idx).astype(int), 0, n0 - 1); return H * m['Q'][a][lo]
    qh, qc, qd = rot('Hips'), rot('Spine1'), rot('Head'); mid = (pt('LeftUpLeg') + pt('RightUpLeg')) / 2; fl = (m['flat']['Left'][0] + m['flat']['Right'][0]) / 2
    o[:, 0] = (mid[:, 1] - fl) * k + ANK - HIPJ; o[:, 1] = mid[:, 0] * k; o[:, 2] = mid[:, 2] * k; o[:, 3:6] = smooth_euler(euler(qh))
    half = R.from_rotvec((qh.inv() * qc).as_rotvec() / 2); o[:, 6:9] = o[:, 9:12] = euler(half); o[:, 12:15] = euler(qc.inv() * qd)
    ci, yi = qc.inv(), yawq(-o[:, 4])
    for sd, i, sg in (('Left', 15, 1), ('Right', 23, -1)):
        S, E, W = pt(sd + 'Arm'), pt(sd + 'ForeArm'), pt(sd + 'Hand'); la = np.linalg.norm(E - S, axis=1).mean() + np.linalg.norm(W - E, axis=1).mean(); t = ci.apply(W - S) / la; o[:, i] = t[:, 0] * sg; o[:, i + 1:i + 3] = t[:, 1:]
        D = unit(W - S); po = (E - S) - D * np.sum((E - S) * D, 1, keepdims=True); b = np.linalg.norm(po, axis=1, keepdims=True); w = sm(.02, .07, b); pl = ci.apply(unit(po)); df = np.array([.5 * sg, -.2, -1]); pl = unit(pl * w + df / np.linalg.norm(df) * (1 - w)); o[:, i + 3] = pl[:, 0] * sg; o[:, i + 4:i + 6] = pl[:, 1:]
        ld = unit(W - E); nn = unit(np.cross(D, qc.apply(pl))); bb = np.cross(ld, nn); palm = rot(sd + 'Hand').apply(np.array([0, -1., 0])); palm = unit(palm - ld * np.sum(palm * ld, 1, keepdims=True)); tw = np.unwrap(np.arctan2(np.sum(np.cross(bb, palm) * ld, 1), np.sum(bb * palm, 1)) * sg); tw -= np.round((np.median(tw) - 1.3) / (2 * np.pi)) * 2 * np.pi
        o[:, i + 6] = .1; o[:, i + 7] = np.clip(gf(tw, 2, mode='nearest'), -.4, 3.4)
    for sd, i, sg in (('Left', 31, 1), ('Right', 38, -1)):
        S, E, W, T = pt(sd + 'UpLeg'), pt(sd + 'Leg'), pt(sd + 'Foot'), pt(sd + 'ToeBase'); y = (W[:, 1] - m['flat'][sd][0]) * k; o[:, i] = W[:, 0] * k * sg; o[:, i + 2] = W[:, 2] * k
        f = unit(T - W); pit = -(np.arcsin(np.clip(f[:, 1], -1, 1)) - m['flat'][sd][1]); sh = unit(W - E); # sagittal plane angles
        aS, aF = np.arctan2(sh[:, 2], -sh[:, 1]), pit; flex = aF + aS                                   # plantar flexion against the shin
        fwd = f[:, 2] < 0; flex = np.where(np.abs(flex) > 1.6, 1.2, flex); air = np.clip((flex - .35) / .5, -1.3, 1.6); yy = y.copy()
        for _ in range(12):
            h = sm(.04, .24, yy); p = pit * (1 - h) + air * h; tip = np.maximum(0, p) * (1 - sm(.05, .3, yy)); yy = .5 * yy + .5 * (y - np.sin(np.minimum(tip, 1.2)) * TOEZ * .55)
        o[:, i + 1] = np.maximum(yy, -.01); o[:, i + 3] = p
        D = unit(W - S); po = (E - S) - D * np.sum((E - S) * D, 1, keepdims=True); b = np.linalg.norm(po, axis=1, keepdims=True); w = sm(.03, .1, b); pl = yi.apply(unit(po)); df = np.array([.2 * sg, 0, 1]); pl = unit(pl * w + df / np.linalg.norm(df) * (1 - w)); o[:, i + 4] = pl[:, 0] * sg; o[:, i + 5:i + 7] = pl[:, 1:]
    return o

def heading(m):
    f = m['Q']['Hips'].apply(np.array([0, 0, 1.])); return np.unwrap(np.arctan2(f[:, 0], f[:, 2]))
def strikes(m, sd): # touch-down: the foot is furthest along the direction of travel
    h = m['P']['Hips'][:, [0, 2]]; v = unit(np.gradient(gf(h, 20, axis=0), axis=0)); x = gf(np.sum((m['P'][sd + 'Foot'][:, [0, 2]] - h) * v, 1), 3); return list(find_peaks(x, prominence=.12, distance=25)[0])
def mirror(o):
    q = o.copy(); q[:, 1] *= -1
    for a in (3, 6, 9, 12): q[:, a + 1] *= -1; q[:, a + 2] *= -1
    q[:, 15:23], q[:, 23:31] = o[:, 23:31], o[:, 15:23]; q[:, 31:38], q[:, 38:45] = o[:, 38:45], o[:, 31:38]; return q

def cycle(d, name, direc, sym=False, rng=None, N=32, mir=False, force=None, want=None, rev=False):
    if rev: direc = {'L': 'R', 'R': 'L', 'F': 'B', 'B': 'F'}[direc]
    m = get(d, name); st = strikes(m, 'Left'); sr = strikes(m, 'Right'); hd = heading(m); h = m['P']['Hips'][:, [0, 2]]; best = None
    pairs = list(zip(st, st[1:])) + list(zip(sr, sr[1:])) if not force else [(force[0], b) for b in range(force[1], force[2])]
    ang = {'F': 0, 'B': np.pi, 'L': np.pi / 2, 'R': -np.pi / 2}[direc if not mir else {'L': 'R', 'R': 'L'}.get(direc, direc)]
    for a, b in pairs:
        if rng and (a < rng[0] or b > rng[1]) or b - a < 30: continue
        dv = h[b] - h[a]; L = np.hypot(*dv); hv = np.arctan2(dv[0], dv[1]); H = hv - ang; off = (hd[a:b].mean() - H + np.pi) % (2 * np.pi) - np.pi
        if direc in 'LR': H = H + 0   # face exactly across the line of travel
        idx = np.linspace(a, b, 65); u = np.linspace(0, 1, 65)[:, None]; c0 = h[a:b + 1].mean(0) - (h[a] + h[b]) / 2; root = h[a] + dv * u + c0; o = pose(m, idx, root, np.full(65, H)); jump = np.abs(o[-1] - o[0]); jump[[21, 22, 29, 30]] = 0; e = jump[[0, 3, 4, 5, 6, 7, 8, 15, 16, 17, 23, 24, 25, 31, 32, 33, 38, 39, 40]].sum() + abs(off) * 1.5; sp = L * m['k'] / ((b - a) / 120)
        if '-v' in sys.argv and not force: print(f'   {name} {a}-{b} T={(b-a)/120:.2f} stride={L*m["k"]:.2f} sp={sp:.2f} facing off={np.degrees(off):.0f} loop err={e:.2f}')
        if want: e += abs(sp - want) * 1.2
        if best is None or e < best[0]: best = (e, o, L * m['k'], sp, a, b, off)
    if best is None: raise SystemExit(f'{name}: no cycle, strikes {st} {sr}')
    e, o, L, sp, a, b, off = best; u = np.linspace(0, 1, 65)[:, None]; o = o - (o[-1] - o[0]) * (u - .5) ; o = o[:-1]
    if mir: o = mirror(o)
    if rev: o = o[::-1].copy(); direc = {'L': 'R', 'R': 'L', 'F': 'B', 'B': 'F'}[direc]
    F = np.fft.rfft(o[:, 33] * {'F': 1, 'B': -1}.get(direc, 0) + o[:, 31] * {'L': 1, 'R': -1}.get(direc, 0)); F[4:] = 0; o = np.roll(o, -int(np.argmax(np.fft.irfft(F, 64))), axis=0) # phase 0 = left foot touches down
    if sym: o = (o + np.roll(mirror(o), 32, axis=0)) / 2
    F = np.fft.rfft(o, axis=0); F[12:] = 0; o = np.fft.irfft(F, 64, axis=0)[::64 // N]
    g = o[:, 3] + o[:, 6] + o[:, 9] + o[:, 12]; o[:, 12] += .04 - g.mean() - (g - g.mean()) * .5; o[:, 13] -= (o[:, 4] + o[:, 7] + o[:, 10] + o[:, 13]).mean() # eyes up, looking where the body faces
    print(f'{name:7s} {direc}{" mir" if mir else ""} frames {a}-{b} stride {L:.2f} m, {sp:.2f} m/s, facing off {np.degrees(off):.0f}, loop err {e:.2f}'); return o, float(L), float(sp)

def write(path, clips):
    q = np.full(PN, 0.); 
    for c in clips: q = np.maximum(q, np.abs(c['a']).max(0))
    q = np.maximum(q, .05) / 4000; o = 0; H = []; B = []
    for c in clips:
        z = np.round(c['a'] / q).astype(int); dl = np.diff(z, axis=0, prepend=0).astype('<i2').T; B.append(dl.tobytes()); H.append({**{k: v for k, v in c.items() if k != 'a'}, 'n': len(z), 'o': o}); o += dl.size
    h = json.dumps({'q': [float(f'{x:.6g}') for x in q], 'clips': H}, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); raw = struct.pack('<I', len(h)) + h + b''.join(B); open(path, 'wb').write(gzip.compress(raw, 9, mtime=0)); print(path, len(raw), os.path.getsize(path))

def loco(d):
    C = []
    def add(set_, dir_, name, src, **k): a, L, sp = cycle(d, src, dir_, **k); C.append({'name': name, 'set': set_, 'dir': dir_, 'loop': 1, 'stride': round(L, 3), 'sp': round(sp, 2), 'fps': 30, 'a': a})
    add('free', 'F', 'walk', '35_01', sym=True); add('free', 'F', 'jog', '16_35', sym=True); add('free', 'F', 'run', '102_10', sym=True, force=(8, 80, 95)); add('free', 'B', 'back', '06_07', sym=True)
    add('drib', 'F', 'dwalk', '06_04'); add('drib', 'F', 'drun', '102_07'); add('drib', 'B', 'dback', '06_07'); add('drib', 'L', 'dsideL', '06_09'); add('drib', 'R', 'dsideR', '06_09', rev=True)
    add('slide', 'R', 'slR', '102_27', rng=(80, 145)); add('slide', 'L', 'slL', '102_27', rng=(80, 145), mir=True)
    return C


def clip(d, name, src, warp, air=None, fps=30, face=None, still=False, gaze=None, rsig=16, hsig=14):
    """warp [[game second, source frame]...]; air (take-off frame, landing frame, peak m): the jump arc is taken out, the game adds its own; face: fixed heading in degrees, else follows the hips"""
    m = get(d, src); w = np.array(warp, float); n = int(round(w[-1, 0] * fps)) + 1; t = np.arange(n) / fps; idx = PchipInterpolator(w[:, 0], w[:, 1])(np.minimum(t, w[-1, 0])); al = np.arange(m['n'])
    hh = heading(m); hh[:9] = hh[9]; hx = m['P']['Hips'][:, [0, 2]].copy(); hx[:9] = hx[9]; hx[-6:] = hx[-7]
    hd = np.interp(idx, al, gf(hh, hsig)) if face is None else np.full(n, np.radians(face)); r = gf(hx, rsig, axis=0); root = np.stack([np.interp(idx, al, r[:, c]) for c in (0, 1)], 1)
    if still: root = np.repeat(hx[int(w[-1, 1]) - 20:int(w[-1, 1])].mean(0)[None], n, 0)
    lift = None
    if air: u = np.clip((idx - air[0]) / (air[1] - air[0]), 0, 1); lift = 4 * u * (1 - u) * air[2]
    o = pose(m, idx, root, hd, lift)
    if gaze is not None: g = o[:, 3] + o[:, 6] + o[:, 9] + o[:, 12]; o[:, 12] += (gaze - g) * .7
    print(f'{name:10s} <- {src} {w[0,1]:.0f}-{w[-1,1]:.0f}, {w[-1,0]:.2f} s, speed x{(w[-1,1]-w[0,1])/120/w[-1,0]:.2f}, feet {o[:,32].min():.2f}/{o[:,39].min():.2f}'); return {'name': name, 'fps': fps, 'a': o}

def still(d, name, src, a, b, fps=15, gaze=.02, minlen=1.2):
    """in-place loop: the pair of frames that match best, the rest of the difference spread over the loop"""
    m = get(d, src); fr = np.arange(a, b, 2); r = m['P']['Hips'][a:b, [0, 2]].mean(0); H = np.full(len(fr), heading(m)[a:b].mean()); o = pose(m, fr.astype(float), np.repeat(r[None], len(fr), 0), H); ix = [0, 1, 2, 3, 4, 5, 6, 8, 15, 16, 17, 23, 24, 25, 31, 33, 38, 40]; f = o[:, ix]; v = np.gradient(f, axis=0) * 4; g = int(minlen * 60); best = min(((np.abs(f[j] - f[i]).sum() + np.abs(v[j] - v[i]).sum() - (j - i) * .002, i, j) for i in range(len(fr) - g) for j in range(i + g, len(fr)))); e, i, j = best
    z = o[i:j + 1]; u = np.linspace(0, 1, len(z))[:, None]; z = (z - (z[-1] - z[0]) * (u - .5))[:-1]; n = int(round(len(z) / 60 * fps)); z = np.stack([np.interp(np.arange(n) / n * len(z), np.arange(len(z) + 1), np.append(z[:, c], z[0, c])) for c in range(PN)], 1)
    G = z[:, 3] + z[:, 6] + z[:, 9] + z[:, 12]; z[:, 12] += gaze - G.mean(); z[:, 13] -= (z[:, 4] + z[:, 7] + z[:, 10] + z[:, 13]).mean(); print(f'{name:10s} <- {src} {fr[i]}-{fr[j]} loop {n / fps:.2f} s err {e:.2f}'); return {'name': name, 'loop': 1, 'fps': fps, 'a': z}

def clips(d):
    return [
        clip(d, 'shoot', '124_05', [[0, 350], [.15, 380], [.3, 397], [.5, 403], [.58, 413], [.75, 426], [.97, 443], [1.1, 456], [1.35, 482]], air=(380, 443, .3), face=80, gaze=-.15),
        clip(d, 'layupR', '124_06', [[0, 318], [.27, 373], [.56, 409], [.84, 453], [1.1, 486]], air=(373, 453, .6), gaze=-.25),
        clip(d, 'cross', '102_19', [[0, 52], [.1, 70], [.2, 90], [.34, 114]]),
        clip(d, 'spin', '102_11', [[0, 28], [.46, 126]]),
        clip(d, 'dashOff', '102_30', [[0, 42], [.38, 106]], gaze=.05),
        clip(d, 'getup', '140_08', [[0, 430], [.5, 545], [1, 625], [1.2, 655]], still=True, face=80),
        clip(d, 'fallRug', '90_18', [[0, 64], [.14, 82], [.42, 126], [.5, 138]], face=2, gaze=None),
        clip(d, 'fallSlip', '90_17', [[0, 330], [.12, 350], [.5, 432], [.62, 462]], face=-8, gaze=None),
        clip(d, 'getup2', '140_03', [[0, 400], [.35, 540], [.7, 660], [1.1, 740]], still=True, face=78),
        still(d, 'idleS', '102_24', 210, 326, minlen=.8, fps=30),
        still(d, 'idleF', '140_06', 200, 1500, minlen=3)]

if __name__ == '__main__':
    d = sys.argv[1]
    if '--try' in sys.argv: # --try dir name...
        k = sys.argv.index('--try'); sys.argv.append('-v')
        for n in sys.argv[k + 2:-1]:
            try: cycle(d, n, sys.argv[k + 1])
            except SystemExit as e: print(e)
        sys.exit()
    if '--info' in sys.argv: info(d)
    else: write(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'mocap.bin'), loco(d) + clips(d))
