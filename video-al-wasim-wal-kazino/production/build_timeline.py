"""Builds production/timeline.json (and engine/timeline.js): absolute placement of every narration segment,
the title sting and the end card, plus each spoken word's absolute start/end time.

Word times start from the word-level transcript (audio/stt), which is right inside a phrase but
often wrong at pauses: the word before a pause swallows the silence, or the words around it are
squeezed to nothing. So every word is checked against the narration audio itself, laid onto its
speech runs by build_srt.align: a word that opens a run starts at the run's onset, a word that
closes a run ends at the run's end, and any other word keeps the transcript's time only when it
lies inside the same run with a believable length (else the spread estimate). The transcript's
own times are kept as stt0/stt1."""
import difflib
import json, subprocess, os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_srt import ANCHORS, align, chunks, decode, norm, speech_map, weight  # noqa: E402
PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def refine(stt, text, sp, anchors):
    """stt: transcript words (local s). Returns [(t0, t1)] per transcript word, local seconds."""
    toks = [t for c in chunks(text) for t in c.split()]
    tw, groups = align(toks, sp, anchors)
    first = {k for _, _, k, k2 in groups if k2 > k}
    last = {k2 - 1 for _, _, k, k2 in groups if k2 > k}
    match = {}
    sm = difflib.SequenceMatcher(None, [norm(w['text']) for w in stt], [norm(t) for t in toks], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for d in range(n):
            match[a + d] = b + d
    out = []
    for i, w in enumerate(stt):
        s0, s1 = w['start'], w['end']
        k = match.get(i)
        if k is None:
            out.append([s0, s1])
            continue
        run = next((r for r in sp if r[0] - 1e-6 <= tw[k][0] <= r[1] + 1e-6), sp[0])
        good = 0.04 * weight(toks[k]) <= s1 - s0 <= 0.2 * weight(toks[k]) + 0.15
        inside = lambda x: run[0] + 0.05 <= x <= run[1] - 0.05  # noqa: E731
        t0 = tw[k][0] if k in first or not (good and inside(s0) and abs(s0 - tw[k][0]) < 0.6) else s0
        t1 = tw[k][1] if k in last or not (good and inside(s1) and abs(s1 - tw[k][1]) < 0.6) else s1
        out.append([t0, max(t1, t0)])
    for i in range(1, len(out)):                    # keep the order of the words
        out[i][0] = max(out[i][0], out[i - 1][0])
        out[i][1] = max(out[i][1], out[i][0])
    return out

script = json.load(open(f'{PROJ}/production/script.json'))
# silence (seconds) inserted AFTER each segment: longer at act breaks, short inside a running scene
GAP_AFTER = {'s01': 0.6, 's02': 0.8, 's03': 0.6, 's04': 0.8, 's05': 0.9, 's06': 1.0, 's07': 0.9, 's08': 0.7,
             's09': 0.8, 's10': 1.3, 's11': 0.8, 's12': 0.6, 's13': 1.4, 's14': 0.9, 's15': 0.6, 's16': 1.3,
             's17': 0.8, 's18': 1.0, 's19': 0.8, 's20': 1.3, 's21': 1.0, 's22': 0.8}
TITLE_AFTER = 's03'  # title sting after the set-up ("...أغرب قضايا مكافحة المخدرات")
TITLE_LEN = 3.6
END_CARD = 8.0
t = 0.5             # first line starts half a second in (hook lands inside 5 s)
segs = []
for s in script['segments']:
    sid = s['id']
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                f'{PROJ}/audio/vo/{sid}.mp3'], capture_output=True, text=True).stdout)
    stt = [w for w in json.load(open(f'{PROJ}/audio/stt/{sid}.json'))['result']['words'] if w['type'] == 'word']
    sp = speech_map(decode(f'{PROJ}/audio/vo/{sid}.mp3'))
    times = refine(stt, s['text'], sp, ANCHORS.get(sid))
    words = [{'w': w['text'], 't0': round(t + a, 3), 't1': round(t + b, 3),
              'stt0': round(t + w['start'], 3), 'stt1': round(t + w['end'], 3)} for w, (a, b) in zip(stt, times)]
    segs.append({'id': sid, 'name': s['name'], 'start': round(t, 3), 'dur': round(dur, 3),
                 'end': round(t + dur, 3), 'speech_end': words[-1]['t1'], 'words': words})
    t += dur + GAP_AFTER[sid]
    if sid == TITLE_AFTER:
        segs[-1]['title'] = {'start': round(t, 3), 'end': round(t + TITLE_LEN, 3)}
        t += TITLE_LEN
end_card = {'start': round(t, 3), 'end': round(t + END_CARD, 3)}
total = round(t + END_CARD, 3)
TL = {'fps': 30, 'width': 1920, 'height': 1080, 'total': total, 'segments': segs, 'end_card': end_card}
json.dump(TL, open(f'{PROJ}/production/timeline.json', 'w'), ensure_ascii=False, indent=1)
# the same data for the animation engine
with open(f'{PROJ}/production/engine/timeline.js', 'w') as f:
    f.write('const TIMELINE = ' + json.dumps(TL, ensure_ascii=False) + ';\n')
for s in segs:
    print(s['id'], f"{s['start']:7.2f} → {s['end']:7.2f}  ({s['dur']:.1f}s)  {s['name']}")
print('end card', end_card, ' TOTAL', total, f"= {int(total//60)}:{total%60:04.1f}")
