"""Real tracks by other authors -> seamless loops at one loudness. python3 -I tools/tunes.py <folder with the downloads> [id ...]
Finds the exact tempo, keeps ready-made loops whole, cuts a loop out of longer pieces where two moments sound alike, writes assets/audio/t_<id>.mp3 and src/audio-map.json"""
import sys, os, json, subprocess, tempfile, numpy as np
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 44100; MARK, LEAD = 2205, 6615; LUFS = -12.8
O = 'Of Far Different Nature'; B4, B3, C0 = 'CC BY 4.0', 'CC BY 3.0', 'CC0'
# id, file, title, author, licence, page, where it plays, rough tempo, whole file is a loop
T = [
 ('notime', 'y06/**/*No Time*', 'No Time', O, B4, 'huge-loop-box-2-heavy-bass-music-for-action-racing-shooters-platformers', 'match', 130, 1),
 ('whatwedo', 'y06/**/*What We Do*', 'What We Do', O, B4, '', 'match', 140, 1),
 ('wragh', 'y06/**/*Wraghstep*', 'Wraghstep', O, B4, '', 'match boss', 140, 1),
 ('timeflies', 'y06/**/*Time Flies*', 'Time Flies', O, B4, '', 'match', 125, 1),
 ('frank', 'y06/**/*Frankenstein*', 'Frankenstein', O, B4, '', 'boss', 130, 1),
 ('veng', 'y09/**/*Vengeance*', 'Vengeance Electro', O, B4, '', 'match', 128, 1),
 ('summer', 'y09/**/*Summer House*', 'Summer House', O, B4, '', 'match', 128, 1),
 ('friendly', 'x01/**/*Friendly Trap*', 'Friendly Trap', O, B4, '', 'match', 140, 1),
 ('unruly', 'x01/**/*Unruly Beat*', 'Unruly Beat', O, B4, '', 'menu', 82, 1),
 ('ganxta', 'x01/**/*Ganxta*', 'Ganxta', O, B4, '', 'match menu', 94, 0),
 ('awake', 'dl/03.mp3', 'Awake!', 'cynicmusic', C0, '', 'match', 134, 128),
 ('hyper', 'dl/04.wav', 'Hyper Ultra-Racing', 'cynicmusic', C0, '', 'match', 168, 0),
 ('diamond', 'dl/05.mp3', 'Black Diamond', 'Joth', C0, '', 'match', 143, 0),
 ('determ', 'dl/08.mp3', 'Determination', 'HydroGene', C0, '', 'match', 112, 128),
 ('jrpg', 'dl/10.mp3', 'Epic Rock Battle', 'HydroGene', C0, '', 'boss', 152, 0),
 ('achilles', 'dl/11.mp3', 'Achilles', 'Zane Little Music', C0, '', 'boss', 144, 0),
 ('gang', 'dl/22.ogg', 'Gang$tazz', 'Alexandr Zhelanov', B4, '', 'match menu', 90, 0),
 ('orbital', 'dl/23.mp3', 'Orbital Colossus', 'Matthew Pablo', B3, '', 'boss', 164, 0),
 ('chill', 'dl/21.mp3', 'Chill Lofi Inspired', 'omfgdude', C0, '', 'menu', 105, -96),
 ('pause', 'x02/**/*.wav', 'Offline', 'Cleyton Kauffman', C0, '', 'menu', 100, 1),
]
def load(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)
def feats(x):
    m = x.mean(1); n, h = 2048, 256; W = np.lib.stride_tricks.sliding_window_view(np.pad(m, (n // 2, n // 2)), n)[::h]; f = np.fft.rfftfreq(n, 1 / SR); e = np.geomspace(40, 14000, 49); bi = np.digitize(f, e); Q = []
    for i in range(0, len(W), 4000): S = np.abs(np.fft.rfft(W[i:i + 4000] * np.hanning(n), axis=1)); Q.append(np.stack([S[:, bi == k].sum(1) for k in range(1, 49)], 1))
    L = np.log1p(np.concatenate(Q) * 2); d = np.maximum(0, np.diff(L, axis=0, prepend=L[:1])).sum(1); d = np.maximum(0, d - np.convolve(d, np.ones(80) / 80, 'same')); return L, d, SR / h
def tempo(env, fps, hint, dur=None):  # long lags pin the tempo to a hundredth
    z = np.fft.rfft(env - env.mean(), 2 ** int(np.ceil(np.log2(len(env) * 2)))); ac = np.fft.irfft(np.abs(z) ** 2); ac /= ac[0]; ks = [k for k in (1, 2, 4, 8, 16, 32, 64) if k * 60 / hint * fps < len(env) * .6]; idx = np.arange(len(ac)); best = (-9, 0)
    R = np.arange(hint * .955, hint * 1.045, .02) if not dur else [60 * n / dur for n in range(4, 2000, 4) if .955 < 60 * n / dur / hint < 1.045]
    for b in R:
        s = np.mean([np.interp(k * 60 / b * fps, idx, ac) for k in ks]) + (.004 if abs(b - round(b)) < .03 else 0)
        if s > best[0]: best = (s, b)
    return best
def cut(x, L, env, fps, bpm):
    bt = 60 / bpm; ph = max(np.arange(0, bt, .004), key=lambda p: np.interp((p + np.arange(int((len(x) / SR - p) / bt)) * bt) * fps, np.arange(len(env)), env).sum()); nb = int((len(x) / SR - ph) / bt) - 1; F = np.stack([L[int((ph + i * bt / 2) * fps):int((ph + (i + 1) * bt / 2) * fps) + 1].mean(0) for i in range(nb * 2)]); F -= F.mean(0); en = np.array([np.sqrt((x[int((ph + i * bt) * SR):int((ph + (i + 1) * bt) * SR)] ** 2).mean()) for i in range(nb)]); best = (9e9,)
    for N in range(32, nb, 8):
        if not 50 <= N * bt <= 100: continue
        for a in range(4, nb - N - 8):
            A, B = F[(a - 4) * 2:(a + 8) * 2], F[(a + N - 4) * 2:(a + N + 8) * 2]; c = np.sqrt(((A - B) ** 2).sum(1)).mean() / (np.sqrt((A ** 2).sum(1)).mean() + 1e-6); e = en[a:a + N].mean() / en.mean(); c = c - .01 * (N * bt - 50) / 10 - .25 * min(0, e - 1) * -1 * -1 + (0 if N % 16 == 0 else .04); lowp = np.percentile(en[a:a + N], 8) / en.mean(); c += .15 * max(0, .4 - lowp)
            if c < best[0]: best = (c, a, N)
    c, a, N = best; i0 = int((ph + a * bt) * SR); i1 = int((ph + (a + N) * bt) * SR); w = int(.4 * SR); s = int(.03 * SR); A = x[i0:i0 + w].mean(1); sc = [(float(np.dot(A, x[i1 + d:i1 + d + w].mean(1)) / (np.linalg.norm(x[i1 + d:i1 + d + w].mean(1)) * np.linalg.norm(A) + 1e-9)), d) for d in range(-s, s, 2)]; k, d = max(sc); i1 += d if k > .35 else 0
    y = x[i0:i1].copy(); f = int(.03 * SR); r = np.linspace(0, 1, f)[:, None]; y[:f] = y[:f] * r + x[i1:i1 + f] * (1 - r); return y, N, round(c, 3), round(k, 2), round(i0 / SR, 1)
def job(a):
    import glob; (i, f, title, au, lic, page, use, hint, whole), src = a; p = sorted(glob.glob(os.path.join(src, f), recursive=True))[0]; x = load(p); L, env, fps = feats(x); info = ''
    if whole > 1: # known number of beats, the file only has codec padding around them
        sc, bpm = tempo(env, fps, hint); n = int(whole * 60 / bpm * SR); m = np.abs(x).max(1); a0 = int(np.argmax(m > .05)); c = [(np.corrcoef(L[a:a + 90].ravel(), L[a:a + 90].ravel())[0, 1], a) for a in (0,)]; y = x[a0:a0 + n].copy(); info = f'{whole} beats of {len(x) / SR * bpm / 60:.1f}, start {a0 / SR:.3f}'
        if len(y) < n: y = np.concatenate([y, np.zeros((n - len(y), 2))])
    elif whole < 0: # a played piece without a grid: leave it by a fade and start again
        sc, bpm = tempo(env, fps, hint); a0 = int(np.argmax(np.abs(x).max(1) > .02)); y = x[a0:a0 - whole * SR].copy(); k = int(3.5 * SR); y[-k:] *= np.cos(np.linspace(0, np.pi / 2, k))[:, None] ** 1.5; info = 'fade'
    elif whole: sc, bpm = tempo(env, fps, hint, len(x) / SR); y = x; info = 'whole'
    else: sc, bpm = tempo(env, fps, hint); y, N, *info = cut(x, L, env, fps, bpm); bpm = 60 * N / (len(y) / SR)
    t = tempfile.mktemp('.wav'); raw = lambda z: subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', t], input=z.astype(np.float32).tobytes(), check=True); raw(y)
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', t, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; I = float(e.split('I:')[-1].split('LUFS')[0]); y = y * 10 ** ((LUFS - (1.9 if use == 'menu' else 0) - I) / 20); pk = np.abs(y).max()
    if pk > .97: y = np.where(np.abs(y) > .8, np.sign(y) * (.8 + .17 * np.tanh((np.abs(y) - .8) / .17)), y)
    pre = np.zeros((LEAD, 2)); pre[MARK:MARK + 3] = np.array([.9, -.6, .2])[:, None]; w = int(.06 * SR); pre[-w:] += y[-w:] * np.linspace(0, 1, w)[:, None]; raw(np.concatenate([pre, y, y[:int(.4 * SR)]])); out = f'{ROOT}/assets/audio/t_{i}.mp3'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', t, '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k', '-joint_stereo', '1', out], check=True); os.remove(t); d = 6; ed = np.sqrt((y[-int(.3 * SR):] ** 2).mean()) / np.sqrt((y ** 2).mean()), np.sqrt((y[:int(.3 * SR)] ** 2).mean()) / np.sqrt((y ** 2).mean())
    return i, dict(at=.1, dur=round(len(y) / SR, 6), loop=0, bpm=round(bpm, 3)), dict(id=f't_{i}', name=title, author=au, credit=lic, use=use.split()), f'{len(y) / SR:6.1f}s bpm {bpm:7.2f} score {sc:.2f} {info} was {I} LUFS peak {pk:.2f} ends {ed[0]:.2f} {ed[1]:.2f} {os.path.getsize(out) // 1024} KB'
if __name__ == '__main__':
    src, only = sys.argv[1], sys.argv[2:]; J = [(t, src) for t in T if not only or t[0] in only]; mf = f'{ROOT}/src/audio-map.json'; res = {}
    with ProcessPoolExecutor(4) as ex:
        for i, m, l, s in ex.map(job, J): res[i] = (m, l); print(i.ljust(10), s, flush=True)
    M = json.load(open(mf)); ids = {f't_{i}' for i in res}; M['list'] = [q for q in M['list'] if q['id'] not in ids] + [l for m, l in res.values()]; [M['tracks'].__setitem__(f't_{i}', m) for i, (m, l) in res.items()]; json.dump(M, open(mf, 'w'), separators=(',', ':'), ensure_ascii=False)
