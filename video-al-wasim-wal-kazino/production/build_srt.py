#!/usr/bin/env python3
"""Arabic subtitles (SRT + WebVTT) for the final video.

Text comes from script.json (what the voice actually reads), split at punctuation into short
cues. Timing comes from the narration audio itself, not from a transcript: the VO file is cut
into speech runs at its pauses (10 ms energy frames), and the script's words are laid onto those
runs by dynamic programming. The voice pauses at punctuation, so a pause wants a punctuation
mark before it, a run's length should match the length of the words in it, and a full stop or
an ellipsis inside a run costs extra. Each cue then starts on the run (or the word) its first
word was placed on. Where a cue starts in the middle of a run (the voice did not pause at that
comma), its start is spread by word length, or taken from the word-level transcript when the
transcript has that word inside the same run with a believable length. Diacritics are removed
for readability."""
import difflib
import json
import os
import re
import subprocess

import numpy as np

PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 16000
DIAC = re.compile('[\u064B-\u0652\u0670\u0640]')
MAXLINE = 42
# Words whose start is pinned to the speech run that starts at this local time (s, in the VO
# file). s19: the voice draws «تيت تيت» out like the car alarm itself, two tonal chirps at
# 26.58 and 27.32 s (checked on a spectrogram; the chirp sound effects sit on them), far longer
# than three letters each, so on durations alone «عربية» would be pulled onto the second chirp.
ANCHORS = {'s19': {'عربية مرسيدس': 27.95}}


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
        # a sentence end closes a cue; a trailing ellipsis («أسبوع... واتنين...») does not
        closed = re.search(r'[\!\?؟]$', out[-1]) or (out[-1].endswith('.') and not out[-1].endswith('..')) \
            if out else True
        if out and (len(out[-1]) < 14 or len(p) < 8) and not closed and len(out[-1]) + len(p) < 2 * MAXLINE:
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


def spoken(tok):
    """Expected length of a word in letter units: its letters, a little per word, and more for a
    word the voice stops on (phrase-final lengthening). Fitted on this narration's clean runs:
    the spread of run length against prediction drops from 13 % to 11.5 %."""
    return weight(tok) + 0.5 + (2.5 if strength(tok) else 0.0)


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


def strength(tok):
    """How surely the voice pauses after this word: 2 sentence end / ellipsis / colon, 1 comma."""
    tok = tok.rstrip('»"\')')
    if re.search(r'(\.|[\!\?؟…:])$', tok):
        return 2
    if re.search(r'[،؛,]$', tok):
        return 1
    return 0


def align(toks, sp, anchors=None):
    """Lay the words onto the speech runs. A group of 1-3 consecutive runs takes a group of
    consecutive words; cost = duration mismatch + a pause after a word with no punctuation (less
    for a short pause) + a sentence end or ellipsis followed by almost no pause + strong
    punctuation left inside the group + runs merged across a pause (less across a short one).
    A run under 0.35 s may take no word (a breath or a click). anchors {words: local time} make
    the first word of that phrase (first occurrence) start the run that starts there. Returns (start, end) per word,
    local seconds, and the groups (first run, end run, first word, end word) for checking."""
    K, M = len(toks), len(sp)
    w = [spoken(t) for t in toks]
    st = [strength(t) for t in toks]
    cw = np.concatenate([[0], np.cumsum(w)])
    dur = [e - s for s, e in sp]
    cd = np.concatenate([[0], np.cumsum(dur)])
    rate = cd[-1] / cw[-1]
    inner = np.concatenate([[0], np.cumsum([{2: 1.0, 1: 0.15, 0: 0.0}[x] for x in st])])
    gap = [sp[i + 1][0] - sp[i][1] for i in range(M - 1)] + [1.0]   # pause after each run
    bare = [re.sub(r'[^\u0621-\u064A0-9]', '', t) for t in toks]
    pin = {}
    for phrase, t in (anchors or {}).items():
        ph = phrase.split()
        pin[next(i for i in range(K) if bare[i:i + len(ph)] == ph)] = t

    def soft(p):                                                    # 0.25 for a 0.16 s pause, 1 from 0.4 s
        return float(np.clip((p - 0.1) / 0.3, 0.25, 1.0))
    INF = 1e18
    dp = np.full((M + 1, K + 1), INF)
    back = {}
    dp[0][0] = 0.0
    for m in range(M):
        for k in range(K + 1):
            c0 = dp[m][k]
            if c0 >= INF:
                continue
            if dur[m] < 0.35 and c0 + 1.5 < dp[m + 1][k]:        # junk run
                dp[m + 1][k] = c0 + 1.5
                back[(m + 1, k)] = (m, k)
            if k in pin and abs(sp[m][0] - pin[k]) > 0.08:
                continue
            for m2 in range(m + 1, min(M, m + 3) + 1):
                D = cd[m2] - cd[m]
                for k2 in range(k + 1, min(K, k + 30) + 1):
                    if k2 - 1 in pin and k2 - 1 > k:                # a pinned word must start its group
                        break
                    E = rate * (cw[k2] - cw[k])
                    c = 3.0 * np.log((D + 0.3) / (E + 0.3)) ** 2
                    if k2 < K:
                        p = gap[m2 - 1]
                        c += {2: 0.8 * float(np.clip((0.3 - p) / 0.15, 0, 1)), 1: 0.3, 0: 2.0 * soft(p)}[st[k2 - 1]]
                    c += inner[k2 - 1] - inner[k]                  # punctuation inside, not at the end
                    c += 1.2 * (m2 - m - 1)                       # rather split the words at the pause
                    if E > 2.5 * D + 1.0:
                        break
                    if c0 + c < dp[m2][k2]:
                        dp[m2][k2] = c0 + c
                        back[(m2, k2)] = (m, k)
    if dp[M][K] >= INF:
        raise RuntimeError('no alignment')
    times = [None] * K
    groups = []
    m2, k2 = M, K
    while (m2, k2) != (0, 0):
        m, k = back[(m2, k2)]
        groups.append((m, m2, k, k2))
        if k2 > k:                                                 # spread the words over the runs' speech time
            runs = sp[m:m2]
            tot = sum(e - s for s, e in runs)
            W = cw[k2] - cw[k]

            def at(f):
                left = f * tot
                for s, e in runs:
                    if left <= e - s + 1e-9:
                        return s + left
                    left -= e - s
                return runs[-1][1]
            for i in range(k, k2):
                a, b = (cw[i] - cw[k]) / W, (cw[i + 1] - cw[k]) / W
                times[i] = (runs[0][0] if i == k else at(a), runs[-1][1] if i == k2 - 1 else at(b))
        m2, k2 = m, k
    return times, groups[::-1]


def norm(w):
    w = re.sub('[^\u0621-\u064A0-9]', '', DIAC.sub('', w))
    for a, b in (('أ', 'ا'), ('إ', 'ا'), ('آ', 'ا'), ('ى', 'ي'), ('ة', 'ه'), ('ؤ', 'و'), ('ئ', 'ي'), ('ء', ''),
                 ('ض', 'ظ'), ('ذ', 'د')):
        w = w.replace(a, b)
    return w


def place(cs, sp, stt, anchors=None):
    """Start/end (local seconds) of each chunk: from its first word's start to its last word's end.
    A chunk that starts inside a run takes the transcript's time for its first word when that word
    is matched, lies inside the same run, lasts a believable time and is near the spread estimate."""
    toks = [t for c in cs for t in c.split()]
    tw, groups = align(toks, sp, anchors)
    starts = {k for _, _, k, k2 in groups if k2 > k}
    words = [(norm(w['text']), w['start'], w['end']) for w in stt]
    tr = {}
    sm = difflib.SequenceMatcher(None, [norm(t) for t in toks], [w[0] for w in words], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for d in range(n):
            tr[a + d] = words[b + d]
    out, k = [], 0
    for c in cs:
        n = len(c.split())
        a = tw[k][0]
        if k not in starts and k in tr:
            _, ws, we = tr[k]
            run = next((r for r in sp if r[0] <= a <= r[1]), None)
            ok_len = 0.04 * weight(toks[k]) <= we - ws <= 0.2 * weight(toks[k]) + 0.15
            if run and ok_len and run[0] + 0.1 <= ws <= run[1] - 0.1 and abs(ws - a) < 0.6:
                a = ws
        out.append((a, tw[k + n - 1][1]))
        k += n
    for i in range(1, len(out)):                    # the previous cue ends where this one starts, at the latest
        out[i - 1] = (out[i - 1][0], min(out[i - 1][1], out[i][0]))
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
        # pause map of the narration take itself (placed at the segment start, as in the mix)
        x = decode(f'{PROJ}/audio/vo/{sid}.mp3')
        sp = speech_map(x)
        cs = chunks(seg['text'])
        stt = [w for w in json.load(open(f'{PROJ}/audio/stt/{sid}.json'))['result']['words'] if w['type'] == 'word']
        seg_cues = [[a, b, c] for c, (a, b) in zip(cs, place(cs, sp, stt, ANCHORS.get(sid)))]
        i = 0
        while i < len(seg_cues) - 1:          # a cue spoken in under 0.8 s joins the next one (too short to read)
            a, b, c = seg_cues[i]
            if b - a < 0.8 and len(c) + 1 + len(seg_cues[i + 1][2]) <= 2 * MAXLINE:
                seg_cues[i + 1] = [a, seg_cues[i + 1][1], c + ' ' + seg_cues[i + 1][2]]
                del seg_cues[i]
            else:
                i += 1
        for a, b, c in seg_cues:
            cues.append([tl[sid]['start'] + a - 0.05, tl[sid]['start'] + b + 0.25, c])
    for i in range(len(cues) - 1):
        cues[i][1] = min(cues[i][1], cues[i + 1][0] - 0.04)
        if cues[i][1] - cues[i][0] < 0.9:
            cues[i][1] = min(cues[i][0] + 0.9, cues[i + 1][0] - 0.04)
    os.makedirs(f'{PROJ}/final', exist_ok=True)
    with open(f'{PROJ}/final/al-wasim-wal-kazino.ar.srt', 'w', encoding='utf-8') as f:
        for i, (a, b, c) in enumerate(cues, 1):
            f.write(f'{i}\n{fmt(a)} --> {fmt(b)}\n{two_lines(c)}\n\n')
    with open(f'{PROJ}/final/al-wasim-wal-kazino.ar.vtt', 'w', encoding='utf-8') as f:
        f.write('WEBVTT\n\n')
        for i, (a, b, c) in enumerate(cues, 1):
            f.write(f'{fmt(a, ".")} --> {fmt(b, ".")}\n{two_lines(c)}\n\n')
    print(len(cues), 'cues;', 'longest line', max(len(l) for c in cues for l in two_lines(c[2]).split('\n')),
          'chars; shortest cue %.2fs' % min(b - a for a, b, _ in cues))


if __name__ == '__main__':
    main()
