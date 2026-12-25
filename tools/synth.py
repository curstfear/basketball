"""Tiny offline synth toolkit (numpy/scipy). Everything is 44.1k, stereo arrays are (n,2)."""
import numpy as np
from scipy import signal
from scipy.ndimage import maximum_filter1d, uniform_filter1d
SR = 44100
rng = np.random.default_rng(23)
def T(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def db(x): return 10 ** (x / 20)
def env(d, a=.002, tau=.1, hold=0):
    t = T(d); e = np.exp(-np.maximum(t - a - hold, 0) / tau); return e * np.clip(t / max(a, 1e-5), 0, 1) * endf(len(t))
def endf(n, k=.22): w = np.ones(n); m = max(2, int(n * k)); w[-m:] = np.cos(np.linspace(0, np.pi / 2, m)) ** 2; return w
def fade(x, a=.002, b=.01):
    x = x.copy(); na, nb = int(a * SR), int(b * SR); w = (lambda v: v[:, None]) if x.ndim == 2 else (lambda v: v)
    if na: x[:na] *= w(np.linspace(0, 1, na))
    if nb: x[-nb:] *= w(np.cos(np.linspace(0, np.pi / 2, nb)) ** 2)
    return x
def phase(f, n=None):
    f = np.asarray(f, float); return np.cumsum(f) / SR if f.ndim else np.arange(n) * f / SR
def sine(f, n=None, p0=0): return np.sin(2 * np.pi * (phase(f, n) + p0))
def _blep(ph, dt):
    o = np.zeros_like(ph); m = ph < dt; t = ph / dt; o[m] = (2 * t - t * t - 1)[m]; m = ph > 1 - dt; t = (ph - 1) / dt; o[m] = (t * t + 2 * t + 1)[m]; return o
def saw(f, n=None, p0=0):
    f = np.full(n, float(f)) if np.ndim(f) == 0 else np.asarray(f, float); ph = (phase(f) + p0) % 1; return 2 * ph - 1 - _blep(ph, f / SR)
def square(f, n=None, p0=0, w=.5): return (saw(f, n, p0) - saw(f, n, p0 + w)) * .5 * 2 * .5
def flt(x, kind, fc, order=2):
    sos = signal.butter(order, np.clip(np.asarray(fc, float) / (SR / 2), 1e-4, .99), kind, output='sos'); return signal.sosfilt(sos, x, axis=0)
lp = lambda x, f, o=2: flt(x, 'low', f, o)
hp = lambda x, f, o=2: flt(x, 'high', f, o)
bp = lambda x, a, b, o=2: flt(x, 'band', [a, b], o)
def peak(x, f, q, g):  # rbj peaking eq
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    return signal.lfilter(np.array([1 + al * A, -2 * c, 1 - al * A]) / (1 + al / A), np.array([1 + al / A, -2 * c, 1 - al / A]) / (1 + al / A), x, axis=0)
def reson(x, f, bw): r = np.exp(-np.pi * bw / SR); w = 2 * np.pi * f / SR; return signal.lfilter([(1 - r) * 1.0], [1, -2 * r * np.cos(w), r * r], x)
def sat(x, k=2., asym=0.):  # 4x oversampled tanh
    y = signal.resample_poly(x, 4, 1, axis=0); y = np.tanh(k * y + asym) - np.tanh(asym); return signal.resample_poly(y, 1, 4, axis=0)[:len(x)] / np.tanh(k)
def tv(x, lo, hi, n=1024, soft=.35):
    """time varying band pass via STFT; lo/hi are curves (any length) in Hz"""
    f, t, Z = signal.stft(x, SR, nperseg=n, noverlap=n * 3 // 4); k = Z.shape[1]; g = lambda c: np.interp(np.linspace(0, 1, k), np.linspace(0, 1, len(c)), c) if np.ndim(c) else np.full(k, float(c))
    L, H = g(lo), g(hi); lf = np.log2(np.maximum(f, 20))[:, None]; m = 1 / (1 + np.exp(-(lf - np.log2(np.maximum(L, 20))[None]) / soft * 2)) * 1 / (1 + np.exp((lf - np.log2(np.maximum(H, 25))[None]) / soft * 2))
    y = signal.istft(Z * m, SR, nperseg=n, noverlap=n * 3 // 4)[1]; o = np.zeros(len(x)); o[:min(len(x), len(y))] = y[:len(x)]; return o
def st(x, pan=0):
    if x.ndim == 2: return x
    a = (pan + 1) * np.pi / 4; return np.stack([x * np.cos(a), x * np.sin(a)], 1) * 1.2
def width(l, r): n = min(len(l), len(r)); return np.stack([l[:n], r[:n]], 1)
def haas(x, ms=9, g=.8): d = int(ms * SR / 1000); r = np.concatenate([np.zeros(d), x[:-d]]) * g if len(x) > d else x; return width(x, r)
_ir = {}
def ir(d, bright=6000, pre=.012, seed=1):
    k = (d, bright, pre, seed)
    if k not in _ir:
        r = np.random.default_rng(seed); n = int(d * SR * 1.1); t = np.arange(n) / SR; o = np.zeros((n, 2))
        for a, b, m in [(120, 500, 1.15), (500, 2000, 1.), (2000, bright, .62), (bright, 14000, .3)]:
            o += flt(r.standard_normal((n, 2)), 'band', [a, max(a * 1.3, min(b, 15000))], 1) * np.exp(-6.9 * t / (d * m))[:, None]
        for _ in range(14): i = int(r.uniform(.003, .05) * SR); o[i, r.integers(2)] += r.uniform(-1, 1) * 3
        o /= np.sqrt((o ** 2).sum(0)); _ir[k] = np.concatenate([np.zeros((int(pre * SR), 2)), o])
    return _ir[k]
def verb(x, d=1.2, wet=.25, bright=6000, pre=.012, tail=None, lowcut=180):
    x = st(x); h = ir(d, bright, pre); n = len(x) + int((d if tail is None else tail) * SR); w = np.stack([signal.fftconvolve(hp(x[:, c], lowcut), h[:, c]) for c in (0, 1)], 1)
    o = np.zeros((n, 2)); o[:len(x)] += x; m = min(n, len(w)); o[:m] += w[:m] * wet; return o
def mix(*parts):  # (signal, at seconds, gain db)
    P = [(st(s), int(a * SR), db(g)) for s, a, g in parts]; o = np.zeros((max(a + len(s) for s, a, _ in P), 2))
    for s, a, g in P: o[a:a + len(s)] += s * g
    return o
def norm(x, p=.9): return x * p / (np.abs(x).max() + 1e-9)
def limiter(x, ceil=.95, look=.004, rel=.09):
    a = np.abs(x).max(1); n = int(look * SR); g = np.minimum(1, ceil / np.maximum(maximum_filter1d(a, n * 2 + 1), 1e-6)); red = 1 - g; k = np.exp(-1 / (rel * SR)); r2 = signal.lfilter([1 - k], [1, -k], red)
    red = np.maximum(uniform_filter1d(red, n), 0); red = np.maximum(red, np.minimum(r2 * 1.2, .8)); y = x * (1 - red)[:, None]; return np.clip(y, -ceil, ceil)
def modal(d, parts): return endf(len(T(d))) * sum(a * np.exp(-T(d) / tau) * np.sin(2 * np.pi * f * T(d) + p) for f, a, tau, p in parts)
def rms(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
def klevel(x):
    """rough K weighted loudness (LUFS like, gated by top 400ms blocks)"""
    y = hp(peak(x, 3000, .5, 3.5), 60); b = int(.4 * SR); y = y if len(y) > b else np.pad(y, ((0, b - len(y)), (0, 0))); p = uniform_filter1d((y ** 2).sum(1), b)[b // 2:len(y) - b // 2 + 1]; p = p[p > p.max() * .1]; return -0.691 + 10 * np.log10(p.mean() + 1e-12)
