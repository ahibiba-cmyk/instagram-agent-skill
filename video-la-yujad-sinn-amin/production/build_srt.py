#!/usr/bin/env python3
"""Arabic subtitles (SRT + WebVTT) for the final video.

Text comes from script.json (what the voice actually reads), split at punctuation into short
cues. Timing comes from the narration audio itself: a pause map (10 ms energy frames) of each
VO file; cue boundaries are snapped to the pause nearest to where the text says they should be.
Diacritics are removed for readability."""
import json
import os
import re
import subprocess

import numpy as np

PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 16000
DIAC = re.compile('[\u064B-\u0652\u0670\u0640]')
MAXLINE = 42


def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def speech_map(x, hop=0.01, min_pause=0.16):
    """Speech intervals (s): energy frames above (95th percentile - 32 dB); silences shorter
    than min_pause are treated as part of the speech."""
    h = int(SR * hop)
    n = len(x) // h
    e = 10 * np.log10((x[:n * h].reshape(n, h) ** 2).mean(1) + 1e-12)
    on = e > (np.percentile(e, 95) - 32)
    idx = np.nonzero(on)[0]
    if len(idx) == 0:
        return []
    first, last = idx[0], idx[-1] + 1
    sp, start, i = [], first, first
    while i < last:
        if on[i]:
            i += 1
            continue
        j = i
        while j < last and not on[j]:
            j += 1
        if (j - i) * hop >= min_pause:
            sp.append([start * hop, i * hop])
            start = j
        i = j
    sp.append([start * hop, last * hop])
    return sp


def chunks(text):
    t = re.sub(r'\[[^\]]*\]\s*', '', DIAC.sub('', text)).replace('…', '… ').replace('  ', ' ')
    parts = re.split(r'(?<=[\.\!\?؟:،؛…])\s+', t.strip())
    out = []
    for p in parts:
        p = p.strip()
        if not p:
            continue
        if out and (len(out[-1]) < 14 or len(p) < 8) and not re.search(r'[\.\!\?؟]$', out[-1]) \
                and len(out[-1]) + len(p) < 2 * MAXLINE:
            out[-1] += ' ' + p
        else:
            out.append(p)
    merged = []
    for p in out:  # never split inside a «quotation»
        if merged and merged[-1].count('«') > merged[-1].count('»'):
            merged[-1] += ' ' + p
        else:
            merged.append(p)
    out = merged
    final = []
    for p in out:
        while len(p) > 2 * MAXLINE:
            words = p.split(' ')
            acc, k = 0, 0
            for k, w in enumerate(words):
                acc += len(w) + 1
                if acc > len(p) / 2:
                    break
            final.append(' '.join(words[:k + 1]))
            p = ' '.join(words[k + 1:])
        final.append(p)
    return final


def weight(s):
    return max(1, len(re.sub(r'[^\u0621-\u064A0-9a-zA-Z]', '', s)))


def two_lines(s):
    if len(s) <= MAXLINE:
        return s
    words = s.split(' ')
    best, cut = 1e9, 1
    for k in range(1, len(words)):
        a, b = ' '.join(words[:k]), ' '.join(words[k:])
        cost = abs(len(a) - len(b)) + (0 if re.search(r'[،:…]$', a) else 6)
        if cost < best:
            best, cut = cost, k
    return ' '.join(words[:cut]) + '\n' + ' '.join(words[cut:])


def place(cs, sp):
    """Start/end (local seconds) for each chunk. Walk the boundaries in order: the expected
    position of the next boundary is re-estimated from the text still to be read and the speech
    time still left, then snapped to the best nearby pause (longer pauses preferred)."""
    dur = np.array([b - a for a, b in sp])
    cum = np.concatenate([[0], np.cumsum(dur)])
    T = cum[-1]

    def s2t(s):
        i = min(np.searchsorted(cum, s, side='right') - 1, len(sp) - 1)
        return sp[i][0] + (s - cum[i])

    pauses = [(cum[i + 1], sp[i][1], sp[i + 1][0]) for i in range(len(sp) - 1)]  # speech-pos, t_end, t_next
    w = [weight(c) for c in cs]
    pos, used, done = 0.0, -1, 0
    times = [(sp[0][0], None)]
    for i in range(len(cs) - 1):
        left_w = sum(w[i:])
        exp = pos + w[i] / left_w * (T - pos)
        tol = max(1.0, 0.5 * (exp - pos))
        best, bj = None, None
        for j in range(used + 1, len(pauses)):
            d = pauses[j][0] - exp
            if pauses[j][0] <= pos + 0.25 or abs(d) > tol:
                continue
            plen = pauses[j][2] - pauses[j][1]
            score = abs(d) - 1.2 * min(plen, 0.6)
            if best is None or score < best:
                best, bj = score, j
        if bj is not None:
            used, pos = bj, pauses[bj][0]
            times.append((pauses[bj][2], pauses[bj][1]))
        else:
            pos = exp
            t = s2t(exp)
            times.append((t, t))
    out = []
    for i in range(len(cs)):
        out.append((times[i][0], times[i + 1][1] if i + 1 < len(cs) else sp[-1][1]))
    return out


def fmt(t, sep=','):
    t = max(0.0, t)
    h, r = divmod(t, 3600)
    m, s = divmod(r, 60)
    return f'{int(h):02d}:{int(m):02d}:{int(s):02d}{sep}{int(round((s - int(s)) * 1000)) % 1000:03d}'


def main():
    script = json.load(open(f'{PROJ}/production/script.json'))
    tl = {s['id']: s for s in json.load(open(f'{PROJ}/production/timeline.json'))['segments']}
    cues = []
    for seg in script['segments']:
        sid = seg['id']
        # pause map of the guide take: the heard narration is conformed to it (voice/align_vo.py pins phrase
        # starts to the guide's), and its own louder breaths would otherwise pull cue starts early
        x = decode(f'{PROJ}/audio/vo_guide/{sid}.mp3')
        sp = speech_map(x)
        cs = chunks(seg['text'])
        for c, (a, b) in zip(cs, place(cs, sp)):
            cues.append([tl[sid]['start'] + a - 0.05, tl[sid]['start'] + b + 0.25, c])
    for i in range(len(cues) - 1):
        cues[i][1] = min(cues[i][1], cues[i + 1][0] - 0.04)
        if cues[i][1] - cues[i][0] < 0.9:
            cues[i][1] = min(cues[i][0] + 0.9, cues[i + 1][0] - 0.04)
    os.makedirs(f'{PROJ}/final', exist_ok=True)
    with open(f'{PROJ}/final/la-yujad-sinn-amin.ar.srt', 'w', encoding='utf-8') as f:
        for i, (a, b, c) in enumerate(cues, 1):
            f.write(f'{i}\n{fmt(a)} --> {fmt(b)}\n{two_lines(c)}\n\n')
    with open(f'{PROJ}/final/la-yujad-sinn-amin.ar.vtt', 'w', encoding='utf-8') as f:
        f.write('WEBVTT\n\n')
        for i, (a, b, c) in enumerate(cues, 1):
            f.write(f'{fmt(a, ".")} --> {fmt(b, ".")}\n{two_lines(c)}\n\n')
    print(len(cues), 'cues;', 'longest line', max(len(l) for c in cues for l in two_lines(c[2]).split('\n')),
          'chars; shortest cue %.2fs' % min(b - a for a, b, _ in cues))


if __name__ == '__main__':
    main()
