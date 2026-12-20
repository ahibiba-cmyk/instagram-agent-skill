#!/usr/bin/env python3
"""Conform a new narration take to the timing of the guide take.

The picture, the score, the 238 sound effects and the subtitles were all timed to the first narration take (the
"guide": audio/vo_guide/*.mp3, word times in audio/stt/). A re-voiced take says the same words at a slightly different
pace and pauses in slightly different places. Instead of re-timing the film, this script moves the new voice onto the
guide's timing, segment by segment:

 1. Phrases. Find the phrases (speech between silences of 100 ms or more) of both takes from the waveform, in 10 ms
    frames, with each phrase's core (from the first to the last frame within 22 dB of the take's speech level).
 2. Alignment. Align the two takes acoustically with dynamic time warping: MFCC 1-16 + deltas normalised per take,
    a speech/silence channel and a loudness channel (so breaths meet breaths and pauses meet pauses). This says, for
    every moment of the new take, the matching moment of the guide. (The STT word times are too coarse for this:
    they drift by up to a second in places.)
 3. Splits. Where the guide pauses (200 ms or more) inside a phrase of the new take, and the alignment lands that
    pause on a silence of the new take (30 ms or more), the phrase is split there. Never anywhere else: a cut inside
    continuous speech could fall inside a word.
 4. Timing curve. For each phrase, a time map on a 50 ms grid is fitted to the alignment by bounded least squares:
    in speech the local stretch stays within 0.88-1.12 and changes smoothly; in breaths (quiet stretches of 200 ms
    or more, median level 30 dB under the speech level) it may go from 0.5 to 2 (that is where a pause of a
    different length is absorbed). The phrase
    start is pinned to the guide's phrase start when one is within 150 ms (and its end, more loosely, to the guide's
    phrase end within 200 ms). Phrases never overlap: a start comes at least 50 ms after the previous end.
 5. Render. Each phrase is stretched along its time map with Rubber Band (R3 engine, key-frame map), with the breath
    before it and the decay after it at natural speed, and laid at its place; silence between phrases.
 6. Check. The output is aligned with the guide again; the report gives, over the guide's speech frames, how far
    each one is from its match in the output.

Output: audio/vo/{sid}.flac (48 kHz, exactly as long as the decoded guide take, so build_audio.py places it where the
guide was) and production/voice/align_report.json.
Needs ffmpeg and the rubberband command-line tool (apt-get install rubberband-cli).
usage: python3 production/voice/align_vo.py [s01 s02 ...]
"""
import json, os, subprocess, sys, tempfile, warnings
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from scipy.fft import dct
from scipy.io import wavfile
from scipy.optimize import lsq_linear
from scipy.signal import resample_poly

warnings.filterwarnings('ignore', category=wavfile.WavFileWarning)

PROJ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GUIDE_DIR = f'{PROJ}/audio/vo_guide'      # first take: the timing reference (not heard in the film)
RAW_DIR = f'{PROJ}/audio/vo_raw'          # new take, as generated
OUT_DIR = f'{PROJ}/audio/vo'              # new take conformed to the guide timing (what the mix uses)
REPORT = f'{PROJ}/production/voice/align_report.json'

SR = 48000
HOP = SR // 100                 # 10 ms frames
EXT_DB = -45.0                  # phrase extent: frames above (speech level + EXT_DB)
CORE_DB = -22.0                 # phrase core / speech: frames above (speech level + CORE_DB)
MIN_PAUSE = 0.10                # a silence shorter than this does not end a phrase (s)
SNAP_ON, SNAP_OFF = 0.15, 0.20  # pin a phrase start / end to a guide phrase edge this close (s)
W_ON, W_OFF = 400.0, 25.0       # weights of those pins in the fit
MIN_GAP = 0.05                  # minimum silence between two phrases (s)
SPLIT_MIN_PAUSE = 0.20          # guide pause long enough to split a new-take phrase for (s)...
SPLIT_MIN_SIL = 0.03            # ...at a silence of the new take at least this long (s)...
SPLIT_REACH = 0.15              # ...within this distance of the point the alignment indicates (s)...
SPLIT_RATIO = (0.88, 1.13)      # ...that leaves each side needing an average stretch in this range
WEAK_MIN = 0.20                 # quiet stretch inside a phrase that may absorb timing differences (s)...
WEAK_DB = -30.0                 # ...if its median level is below (speech level + this): a breath, not a consonant
R_SPEECH = (0.88, 1.12)         # local stretch allowed in speech
R_WEAK = (0.50, 2.00)           # local stretch allowed in breaths / quiet stretches
GRID = 0.05                     # time-map grid (s)
SMOOTH = 0.2                    # weight of the stretch-smoothness terms
DTW_BAND = 250                  # frames (2.5 s) either side of the diagonal
FADE = int(0.008 * SR)


# ---------------------------------------------------------------------------------------------------- analysis
def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def frame_db(x):
    n = len(x) // HOP
    e = (x[:n * HOP].reshape(n, HOP) ** 2).mean(1)
    e = np.convolve(e, np.ones(3) / 3, 'same')          # 30 ms window, 10 ms hop
    return 10 * np.log10(e + 1e-12)


def speech_level(d):
    return float(np.percentile(d[d > -70], 95))


def runs_of(mask, min_len=1):
    """(start, end) frame index pairs of the runs of True in mask, at least min_len frames long."""
    idx = np.nonzero(np.diff(np.concatenate([[0], mask.astype(np.int8), [0]])))[0]
    return [(a, b) for a, b in zip(idx[::2], idx[1::2]) if b - a >= min_len]


def find_islands(d, lvl):
    """Phrases: runs of frames above the extent threshold, merged across silences shorter than MIN_PAUSE, with
    their core (first/last frame above the core threshold). Islands without a core (lone breaths) are dropped."""
    merged = []
    for a, b in runs_of(d > lvl + EXT_DB):
        if merged and (a - merged[-1][1]) * 0.01 < MIN_PAUSE:
            merged[-1][1] = b
        else:
            merged.append([a, b])
    out = []
    for a, b in merged:
        core = np.nonzero(d[a:b] > lvl + CORE_DB)[0]
        if (b - a) * 0.01 >= 0.04 and len(core):
            out.append({'s': a * 0.01, 'e': b * 0.01, 'on': (a + core[0]) * 0.01, 'off': (a + core[-1] + 1) * 0.01})
    return out


def _melfb(nfft=512, sr=16000, n=40, fmin=50, fmax=7000):
    mel = lambda f: 2595 * np.log10(1 + f / 700)
    imel = lambda m: 700 * (10 ** (m / 2595) - 1)
    bins = np.floor((nfft + 1) * imel(np.linspace(mel(fmin), mel(fmax), n + 2)) / sr).astype(int)
    fb = np.zeros((n, nfft // 2 + 1))
    for k in range(1, n + 1):
        l, c, r = bins[k - 1], bins[k], bins[k + 1]
        fb[k - 1, l:c] = (np.arange(l, c) - l) / max(c - l, 1)
        fb[k - 1, c:r] = (r - np.arange(c, r)) / max(r - c, 1)
    return fb


MELFB = _melfb()


def features(x48, d, lvl):
    """One vector per 10 ms frame: MFCC 1-16 + deltas, normalised over the take's speech frames (zero in silence),
    a speech/silence channel and a smoothed loudness channel."""
    x = resample_poly(x48, 1, 3)
    x = np.append(x[0], x[1:] - 0.97 * x[:-1])
    n = len(d)
    x = np.concatenate([np.zeros(120), x, np.zeros(800)])
    fr = x[np.arange(400)[None, :] + 160 * np.arange(n)[:, None]] * np.hamming(400)
    c = dct(np.log((np.abs(np.fft.rfft(fr, 512)) ** 2) @ MELFB.T + 1e-10), type=2, norm='ortho', axis=1)[:, 1:17]
    cp = np.pad(c, ((4, 4), (0, 0)), mode='edge')
    dl = sum(k * (cp[4 + k:4 + k + n] - cp[4 - k:4 - k + n]) for k in range(1, 5)) / 60.0
    F = np.hstack([c, dl])
    sp = d > lvl + EXT_DB
    F = (F - F[sp].mean(0)) / (F[sp].std(0) + 1e-6)
    F[~sp] = 0
    loud = np.clip((np.convolve(d, np.ones(5) / 5, 'same') - lvl + 25) / 10, -2, 2)
    return np.hstack([F, np.where(sp, 2.5, -2.5)[:, None], loud[:, None]])


def dtw(Fa, Fb, W=DTW_BAND):
    """Banded DTW (symmetric steps) between frame sequences a and b. Returns the path as (i, j) pairs."""
    n, m = len(Fa), len(Fb)
    slope = (m - 1) / max(n - 1, 1)
    prev = np.full(m, np.inf); dirs, los = [], []
    for i in range(n):
        c = int(round(i * slope)); lo = max(0, c - W); hi = min(m, c + W + 1)
        d = np.sqrt(((Fa[i] - Fb[lo:hi]) ** 2).sum(1))
        if i == 0:
            tmp = np.full(hi - lo, np.inf)
            if lo == 0:
                tmp[0] = d[0]
            dg = np.zeros(hi - lo, np.int8)
        else:
            diag = np.full(hi - lo, np.inf)
            if lo > 0:
                diag[:] = prev[lo - 1:hi - 1]
            else:
                diag[1:] = prev[0:hi - 1]
            diag += 2 * d
            vert = prev[lo:hi] + d
            dg = (vert < diag).astype(np.int8)
            tmp = np.minimum(diag, vert)
        S = np.cumsum(d)
        with np.errstate(invalid='ignore'):
            acc = np.minimum.accumulate(tmp - S) + S
        dg[acc < tmp - 1e-9] = 2
        cur = np.full(m, np.inf)
        cur[lo:hi] = np.minimum(acc, tmp)
        dirs.append(dg); los.append(lo); prev = cur
    i, j = n - 1, m - 1
    path = [(i, j)]
    while i > 0 or j > 0:
        dd = dirs[i][j - los[i]]
        if dd == 0:
            i, j = i - 1, j - 1
        elif dd == 1:
            i -= 1
        else:
            j -= 1
        path.append((i, j))
    return path[::-1]


def path_maps(path, n, m):
    """Mean matching frame of b for every frame of a, and of a for every frame of b."""
    ab, ca = np.zeros(n), np.zeros(n)
    ba, cb = np.zeros(m), np.zeros(m)
    for i, j in path:
        ab[i] += j; ca[i] += 1; ba[j] += i; cb[j] += 1
    return ab / ca, ba / cb


def smooth(v, k):
    return np.convolve(np.pad(v, (k // 2, k // 2), mode='edge'), np.ones(k) / k, 'valid')


def at(mapping, t):
    """Value of a frame mapping at time t (s), linearly interpolated; result in seconds."""
    return float(np.interp(np.clip(t * 100, 0, len(mapping) - 1), np.arange(len(mapping)), mapping)) / 100


def nearest(t, cands, lim):
    best = None
    for c in cands:
        if abs(c - t) <= lim and (best is None or abs(c - t) < abs(best - t)):
            best = c
    return best


# ---------------------------------------------------------------------------------------------------- timing
def time_map(p, dN, lN, n2g, lb):
    """Fit the phrase's time map: grid times ts (new take) -> g (guide timeline), bounded least squares."""
    on, off = p['on'], p['off']
    if off - on < 0.1:                                   # click-sized: just place it
        g0 = max(p['pin_on'] if p['pin_on'] is not None else at(n2g, on), lb)
        return np.array([on, off]), np.array([g0, g0 + off - on]), np.array([False])
    M = max(2, int(round((off - on) / GRID)))
    ts = np.linspace(on, off, M + 1); h = np.diff(ts)
    a0 = int(round(on * 100))
    weak_f = np.zeros(int(round(off * 100)) - a0 + 1, bool)
    for a, b in runs_of(dN[a0:a0 + len(weak_f)] < lN + CORE_DB, int(WEAK_MIN * 100)):
        if np.median(dN[a0 + a:a0 + b]) < lN + WEAK_DB:   # breath-quiet, not a soft consonant
            weak_f[a:b] = True
    weak = np.array([weak_f[min(len(weak_f) - 1, int(round(((ts[k] + ts[k + 1]) / 2 - on) * 100)))] for k in range(M)])
    lo = np.where(weak, R_WEAK[0], R_SPEECH[0]) * h
    hi = np.where(weak, R_WEAK[1], R_SPEECH[1]) * h
    D = np.array([at(n2g, t) for t in ts])
    A = np.tril(np.ones((M + 1, M + 1))); A[:, 0] = 1          # g_k = g0 + sum of the first k steps
    A[0, 1:] = 0
    rows, rhs = [A], [D]
    if p['pin_on'] is not None:
        rows.append(np.sqrt(W_ON) * A[:1]); rhs.append([np.sqrt(W_ON) * p['pin_on']])
    if p['pin_off'] is not None:
        rows.append(np.sqrt(W_OFF) * A[-1:]); rhs.append([np.sqrt(W_OFF) * p['pin_off']])
    sm = []
    for k in range(1, M):
        if weak[k] == weak[k - 1]:
            r = np.zeros(M + 1); r[1 + k] = SMOOTH / h[k]; r[k] = -SMOOTH / h[k - 1]; sm.append(r)
    if sm:
        rows.append(np.array(sm)); rhs.append(np.zeros(len(sm)))
    g0_guess = p['pin_on'] if p['pin_on'] is not None else D[0]
    lbv = np.concatenate([[lb], lo]); ubv = np.concatenate([[max(lb, g0_guess) + 5.0], hi])
    res = lsq_linear(np.vstack(rows), np.concatenate(rhs), bounds=(lbv, ubv), method='bvls')
    return ts, A @ res.x, weak


# ---------------------------------------------------------------------------------------------------- render
def stretch(x, keys, total):
    """Rubber Band R3 along a key-frame map (source, target sample pairs); returns exactly `total` samples."""
    with tempfile.TemporaryDirectory() as td:
        fi, fo, fm = f'{td}/in.wav', f'{td}/out.wav', f'{td}/map.txt'
        wavfile.write(fi, SR, x.astype(np.float32))
        cmd = ['rubberband', '-3', '-q', '-D', f'{total / SR:.6f}']
        if keys:
            with open(fm, 'w') as f:
                f.write(''.join(f'{a} {b}\n' for a, b in keys))
            cmd += ['-M', fm]
        r = subprocess.run(cmd + [fi, fo], capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError(r.stderr)
        _, y = wavfile.read(fo)
    y = y.astype(np.float64)
    return y[:total] if len(y) >= total else np.concatenate([y, np.zeros(total - len(y))])


def conform(sid):
    G, N = decode(f'{GUIDE_DIR}/{sid}.mp3'), decode(f'{RAW_DIR}/{sid}.mp3')
    dG, dN = frame_db(G), frame_db(N)
    lG, lN = speech_level(dG), speech_level(dN)
    iG, iN = find_islands(dG, lG), find_islands(dN, lN)
    FG, FN = features(G, dG, lG), features(N, dN, lN)
    n2g, g2n = path_maps(dtw(FN, FG), len(FN), len(FG))
    n2g = smooth(n2g, 15)
    g_on = [i['on'] for i in iG]; g_off = [i['off'] for i in iG]

    # -- pins: a phrase start / end that lands near a guide phrase edge is pinned to it
    for p in iN:
        p['pin_on'] = nearest(at(n2g, p['on']), g_on, SNAP_ON)
        p['pin_off'] = nearest(at(n2g, p['off']), g_off, SNAP_OFF)

    # -- 3. splits: a guide pause that the alignment lands on (or near) a silence inside a new-take phrase. The
    #       silence must also divide the phrase consistently: each side, laid between the guide's edges, must need
    #       only a moderate stretch. A silence that fails this is most likely a stop consonant inside a word.
    splits = []
    for k in range(len(iG) - 1):
        gp = (iG[k]['off'], iG[k + 1]['on'])
        if gp[1] - gp[0] < SPLIT_MIN_PAUSE:
            continue
        m = at(g2n, (gp[0] + gp[1]) / 2)
        j = next((j for j, p in enumerate(iN) if p['on'] + 0.05 < m < p['off'] - 0.05), None)
        if j is None:
            continue                                     # the new take pauses here too
        p = iN[j]
        gs = p['pin_on'] if p['pin_on'] is not None else at(n2g, p['on'])
        ge = p['pin_off'] if p['pin_off'] is not None else at(n2g, p['off'])
        a0, b0 = int(round(p['on'] * 100)), int(round(p['off'] * 100))
        sp = {'guide_pause': [round(gp[0], 2), round(gp[1], 2)], 'matching_point': round(m, 2), 'done': False}
        splits.append(sp)
        best = None
        for ra, rb in runs_of(dN[a0:b0] < lN + EXT_DB, int(SPLIT_MIN_SIL * 100)):
            ra, rb = a0 + ra, a0 + rb
            dist = 0.0 if ra * 0.01 <= m <= rb * 0.01 else min(abs(m - ra * 0.01), abs(m - rb * 0.01))
            cl = np.nonzero(dN[a0:ra] > lN + CORE_DB)[0]; cr = np.nonzero(dN[rb:b0] > lN + CORE_DB)[0]
            if dist > SPLIT_REACH or not len(cl) or not len(cr):
                continue
            l_off, r_on = (a0 + cl[-1] + 1) * 0.01, (rb + cr[0]) * 0.01
            rl, rr = (gp[0] - gs) / (l_off - p['on']), (ge - gp[1]) / (p['off'] - r_on)
            cand = {'cut_at': round((ra + rb) / 2 * 0.01, 2), 'silence_ms': int((rb - ra) * 10),
                    'stretch_left': round(rl, 3), 'stretch_right': round(rr, 3)}
            sp.setdefault('candidates', []).append(cand)
            if not (SPLIT_RATIO[0] <= rl <= SPLIT_RATIO[1] and SPLIT_RATIO[0] <= rr <= SPLIT_RATIO[1]):
                continue
            score = abs(np.log(rl)) + abs(np.log(rr)) + 2 * dist
            if best is None or score < best[0]:
                best = (score, (ra + rb) / 2 * 0.01, l_off, r_on)
        if best is None:
            sp['why_not'] = ('no silence near the matching point (the new take speaks through it)'
                             if 'candidates' not in sp else 'no silence there divides the phrase consistently')
            continue
        _, t, l_off, r_on = best
        iN[j:j + 1] = [dict(p, e=t, off=l_off, cut_r=True, pin_off=gp[0]),
                       dict(p, s=t, on=r_on, cut_l=True, pin_on=gp[1])]
        sp.update(done=True, cut_at=round(t, 2))

    # -- 4. time maps, phrase by phrase
    prev_end = None
    for p in iN:
        lb = 0.0 if prev_end is None else prev_end + MIN_GAP
        p['ts'], p['g'], p['weak'] = time_map(p, dN, lN, n2g, lb)
        prev_end = p['g'][-1]

    # -- 5. render
    out = np.zeros(len(G))
    for k, p in enumerate(iN):
        s, on, off, e = (int(round(p[v] * SR)) for v in ('s', 'on', 'off', 'e'))
        pad_l = 0 if p.get('cut_l') else min(int(0.04 * SR), s)
        pad_r = 0 if p.get('cut_r') else min(int(0.04 * SR), len(N) - e)
        x = N[s - pad_l:e + pad_r].copy()
        if p.get('cut_l'):
            x[:FADE] *= np.linspace(0, 1, FADE)
        if p.get('cut_r'):
            x[-FADE:] *= np.linspace(1, 0, FADE)
        pre, post = on - (s - pad_l), (e + pad_r) - off
        g, ts = p['g'], p['ts']
        core_out = int(round((g[-1] - g[0]) * SR))
        keys = []
        for kk in range(len(ts)):
            if (kk == 0 and pre <= 0) or (kk == len(ts) - 1 and post <= 0):
                continue
            src, dst = pre + int(round((ts[kk] - p['on']) * SR)), pre + int(round((g[kk] - g[0]) * SR))
            if not keys or (src > keys[-1][0] and dst > keys[-1][1]):
                keys.append((src, dst))
        y = stretch(x, keys, pre + core_out + post)
        t0 = int(round(g[0] * SR)) - pre                 # output sample where y starts
        lim_lo = int(round((iN[k - 1]['g'][-1] + 0.02) * SR)) if k and not p.get('cut_l') else 0
        lim_hi = int(round((iN[k + 1]['g'][0] - 0.02) * SR)) if k + 1 < len(iN) and not p.get('cut_r') else len(out)
        lo, hi = max(t0, lim_lo, 0), min(t0 + len(y), lim_hi, len(out))
        if hi <= lo:
            continue
        seg = y[lo - t0:hi - t0].copy()
        f = min(FADE, len(seg) // 2)
        if lo > t0 and f:
            seg[:f] *= np.linspace(0, 1, f)
        if hi < t0 + len(y) and f:
            seg[-f:] *= np.linspace(1, 0, f)
        out[lo:hi] += seg
    peak = float(np.max(np.abs(out)))
    if peak > 0.999:
        out *= 0.999 / peak

    # -- 6. check: align the output with the guide; offset of the guide's speech frames from their match
    dO = frame_db(out); lO = speech_level(dO)
    _, g2o = path_maps(dtw(features(out, dO, lO), FG), len(dO), len(FG))
    core_g = dG > lG + CORE_DB
    off_ms = np.abs(g2o - np.arange(len(g2o)))[core_g] * 10
    covered = float(np.mean((dO > lO + EXT_DB)[:len(core_g)][core_g]))

    os.makedirs(OUT_DIR, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        wavfile.write(f'{td}/o.wav', SR, out.astype(np.float32))
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{td}/o.wav', '-c:a', 'flac', '-sample_fmt', 's16',
                        '-compression_level', '8', f'{OUT_DIR}/{sid}.flac'], check=True)
    phrases = []
    speech_t = speech_t5 = 0.0
    for p in iN:
        r = np.diff(p['g']) / np.diff(p['ts'])
        rs = r[~p['weak']] if (~p['weak']).any() else r
        hh = np.diff(p['ts'])[~p['weak']]
        speech_t += float(hh.sum()); speech_t5 += float(hh[np.abs(r[~p['weak']] - 1) <= 0.05].sum())
        phrases.append({'src': [round(p['on'], 3), round(p['off'], 3)],
                        'dst': [round(p['g'][0], 3), round(p['g'][-1], 3)],
                        'speech_stretch': [round(float(rs.min()), 3), round(float(rs.max()), 3)],
                        'quiet_stretch': ([round(float(r[p['weak']].min()), 3), round(float(r[p['weak']].max()), 3),
                                           round(float(np.diff(p['ts'])[p['weak']].sum()), 2)]
                                          if p['weak'].any() else None),
                        'pinned': [p['pin_on'] is not None, p['pin_off'] is not None],
                        'start_slip': round(p['g'][0] - p['pin_on'], 3) if p['pin_on'] is not None else None})
    return {'sid': sid, 'guide_len': round(len(G) / SR, 3), 'raw_len': round(len(N) / SR, 3),
            'phrases': phrases, 'splits': splits,
            'speech_seconds': round(speech_t, 2), 'speech_seconds_within_5pct': round(speech_t5, 2),
            'check': {'offset_ms_median': round(float(np.median(off_ms)), 1),
                      'offset_ms_p95': round(float(np.percentile(off_ms, 95)), 1),
                      'offset_ms_max': round(float(off_ms.max()), 1),
                      'guide_speech_covered': round(covered, 4)}}


def main():
    script = json.load(open(f'{PROJ}/production/script.json'))
    sids = [s['id'] for s in script['segments'] if len(sys.argv) < 2 or s['id'] in sys.argv[1:]]
    with ProcessPoolExecutor(max_workers=os.cpu_count() or 2) as ex:
        reps = list(ex.map(conform, sids))
    old = {}
    if len(sys.argv) > 1 and os.path.exists(REPORT):
        old = {r['sid']: r for r in json.load(open(REPORT))['segments']}
    old.update({r['sid']: r for r in reps})
    allr = [old[k] for k in sorted(old)]
    st = [v for r in allr for p in r['phrases'] for v in p['speech_stretch']]
    slips = [abs(p['start_slip']) for r in allr for p in r['phrases'] if p['start_slip'] is not None]
    summary = {
        'phrases': sum(len(r['phrases']) for r in allr),
        'speech_stretch_range': [min(st), max(st)],
        'starts_pinned': f"{len(slips)}/{sum(len(r['phrases']) for r in allr)}",
        'pinned_start_slip_ms_max': round(1000 * max(slips), 1) if slips else None,
        'speech_time_stretched_under_5pct': round(sum(r['speech_seconds_within_5pct'] for r in allr) /
                                                  sum(r['speech_seconds'] for r in allr), 3),
        'splits_done': sum(s['done'] for r in allr for s in r['splits']),
        'splits_declined': sum(not s['done'] for r in allr for s in r['splits']),
        'offset_ms_median_worst_segment': max(r['check']['offset_ms_median'] for r in allr),
        'offset_ms_p95_worst_segment': max(r['check']['offset_ms_p95'] for r in allr),
    }
    json.dump({'summary': summary, 'segments': allr}, open(REPORT, 'w'), ensure_ascii=False, indent=1)
    for r in reps:
        c = r['check']
        print(f"{r['sid']}: {len(r['phrases']):2d} phrases  splits {sum(s['done'] for s in r['splits'])}/"
              f"{len(r['splits'])}  offset median {c['offset_ms_median']:.0f} ms  p95 {c['offset_ms_p95']:.0f} ms  "
              f"max {c['offset_ms_max']:.0f} ms  covered {c['guide_speech_covered']:.3f}")
    print('summary', json.dumps(summary))


if __name__ == '__main__':
    main()
