"""Builds assets/audio/*.mp3 and src/audio-map.json.  OMP_NUM_THREADS=1 python3 tools/audio.py [sfx|menu|match|boss|edit ...]
Every file starts with a click marker; the runtime finds it to cancel whatever mp3 padding the browser keeps."""
import sys, os, json, subprocess, tempfile
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(__file__)); from synth import *; from scipy.io import wavfile
OUT = 'assets/audio'; MARK = 2205; LEAD = 6615  # marker at 50 ms, content at 150 ms
PRE = int(.12 * SR) - 0
def head(): h = np.zeros((LEAD, 2)); h[MARK:MARK + 3] = np.array([.9, -.6, .2])[:, None]; return h
def enc(name, x, args):
    t = tempfile.mktemp('.wav'); wavfile.write(t, SR, (np.clip(x + rng.uniform(-1, 1, x.shape) / 65536, -1, 1) * 32767).astype(np.int16)); f = f'{OUT}/{name}.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', t, '-map_metadata', '-1', '-c:a', 'libmp3lame', *args, f], check=True); os.remove(t); return os.path.getsize(f)
def job(n):
    if n == 'sfx':
        import sfx; S = sfx.build(); parts = [head()]; at = LEAD; mp = {}
        for k, v in S.items():
            mp[k] = []
            for x in v: mp[k].append([round((at - MARK) / SR, 5), round(len(x) / SR, 4)]); g = np.zeros((int(.05 * SR), 2)); parts += [x, g]; at += len(x) + len(g)
        sz = enc('sfx', np.concatenate(parts), ['-b:a', '112k', '-joint_stereo', '1']); return n, mp, sz
    import tracks; x = tracks.TR[n](); L = len(x); loop0 = tracks.BEAT if n == 'edit' else 0
    # wrap audio around both loop points so interpolation / codec blocks never see an edge
    pre = np.zeros((LEAD, 2)) + head(); w = int(.06 * SR)
    if n != 'edit': pre[-w:] += x[-w:] * np.linspace(0, 1, w)[:, None]
    post = x[loop0:loop0 + int(.4 * SR)]; y = np.concatenate([pre, x, post]); sz = enc(n, y, ['-b:a', dict(menu='112k', edit='192k').get(n, '160k'), '-joint_stereo', '1'])
    return n, dict(at=round((LEAD - MARK) / SR, 6), dur=round(L / SR, 6), loop=round(loop0 / SR, 6)), sz
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); mf = 'src/audio-map.json'; M = json.load(open(mf)) if os.path.exists(mf) else dict(bpm=140, tracks={}, sfx={})
    names = sys.argv[1:] or ['sfx', 'menu', 'match', 'boss', 'edit']; tot = 0
    with ProcessPoolExecutor(min(4, len(names))) as ex:
        for n, d, sz in ex.map(job, names):
            if n == 'sfx': M['sfx'] = d
            elif n in M['tracks'] or n in ('menu', 'match', 'boss', 'edit'): M['tracks'][n] = d
            print(n, sz)
    json.dump(M, open(mf, 'w'), separators=(',', ':'))
