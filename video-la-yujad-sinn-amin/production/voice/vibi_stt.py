"""Word check / word timings: Vibi speech-to-text on each narration file.
Usage: python3 vibi_stt.py s01,s02,... [raw|guide]
  raw   (default) the takes in audio/vo_raw/   -> audio/stt_raw/<id>.json  (word check of the narration heard)
  guide the guide take in audio/vo_guide/      -> audio/stt/<id>.json      (word times used by build_timeline.py)"""
import json, subprocess, sys, time, os
PROJ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
# The key comes from VIBI_API_KEY; in the production environment a proxy injected it, so the default is a placeholder.
H = 'xi-api-key: ' + os.environ.get('VIBI_API_KEY', 'sk_dummy_replaced_by_proxy')
def curl(args):
    return subprocess.run(['curl', '-s', '-m', '180'] + args, capture_output=True, text=True).stdout
ids = sys.argv[1].split(',')
SRC, DST = ('vo_guide', 'stt') if len(sys.argv) > 2 and sys.argv[2] == 'guide' else ('vo_raw', 'stt_raw')
os.makedirs(f'{PROJ}/audio/{DST}', exist_ok=True)
tasks = {}
for sid in ids:
    r = curl(['-X', 'POST', 'https://api.vibi.pro/v1/speech-to-text', '-H', H,
              '-F', f'file=@{PROJ}/audio/{SRC}/{sid}.mp3', '-F', 'language_code=ar',
              '-F', 'timestamps_granularity=word', '-F', 'tag_audio_events=false'])
    try: d = json.loads(r)
    except Exception: print(sid, 'bad', r[:300]); continue
    tasks[sid] = d.get('task_id') or d.get('id'); print(sid, 'submitted', d.get('status'), flush=True)
for sid, tid in tasks.items():
    while True:
        d = json.loads(curl([f'https://api.vibi.pro/v1/speech-to-text/{tid}', '-H', H]))
        if d.get('status') in ('completed', 'failed'): break
        time.sleep(3)
    json.dump(d, open(f'{PROJ}/audio/{DST}/{sid}.json', 'w'), ensure_ascii=False, indent=1)
    res = d.get('result') or {}
    print(sid, d.get('status'), '|', (res.get('text') or d.get('detail_error') or '')[:400], flush=True)
