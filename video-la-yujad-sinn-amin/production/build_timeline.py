"""Builds production/timeline.json (and engine/timeline.js): absolute placement of every narration segment,
the title sting and the end card, plus each spoken word's absolute start/end time."""
import json, subprocess, os
PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
script = json.load(open(f'{PROJ}/production/script.json'))
# silence (seconds) inserted AFTER each segment
GAP_AFTER = {'s01': 0.9, 's02': 0.5, 's03': 1.0, 's04': 1.2, 's05': 1.2, 's06': 1.2, 's07': 1.3,
             's08': 0.9, 's09': 1.3, 's10': 1.6, 's11': 1.4, 's12': 0.9, 's13': 1.4, 's14': 1.4}
TITLE_LEN = 3.6     # title sting after s02
END_CARD = 7.0
t = 0.5             # first line starts half a second in (hook lands inside 5 s)
segs = []
for s in script['segments']:
    sid = s['id']
    # the timeline is fixed by the guide take (the first recording); later takes are conformed to it
    # (production/voice/align_vo.py), so the picture, music, effects and subtitles never move
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0',
                                f'{PROJ}/audio/vo_guide/{sid}.mp3'], capture_output=True, text=True).stdout)
    stt = json.load(open(f'{PROJ}/audio/stt/{sid}.json'))['result']['words']
    words = [{'w': w['text'], 't0': round(t + w['start'], 3), 't1': round(t + w['end'], 3)}
             for w in stt if w['type'] == 'word']
    segs.append({'id': sid, 'name': s['name'], 'start': round(t, 3), 'dur': round(dur, 3),
                 'end': round(t + dur, 3), 'speech_end': words[-1]['t1'], 'words': words})
    t += dur + GAP_AFTER[sid]
    if sid == 's02':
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
