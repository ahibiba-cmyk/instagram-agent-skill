"""Narration: one Vibi text-to-speech job per script segment (voice, model, speed and stability from script.json).
Usage: python3 vibi_tts.py s01,s02,...   (env SPEED overrides the speed)
Writes the raw takes to audio/vo_raw/<id>.mp3; voice/align_vo.py then conforms them to the timeline (audio/vo/)."""
import json, subprocess, sys, time, os
PROJ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
# The key comes from VIBI_API_KEY; in the production environment a proxy injected it, so the default is a placeholder.
H = 'xi-api-key: ' + os.environ.get('VIBI_API_KEY', 'sk_dummy_replaced_by_proxy')
def curl(args):
    out = subprocess.run(['curl', '-s', '-m', '120'] + args, capture_output=True, text=True)
    return out.stdout
def submit(seg, voice, model, speed, stability):
    body = {"text": seg['text'], "model_id": model, "provider": "elevenlabs", "language_code": "ar",
            "voice_settings": {"stability": stability, "speed": speed}}
    r = curl(['-X', 'POST', f'https://api.vibi.pro/v1/text-to-speech/{voice}', '-H', H,
              '-H', 'Content-Type: application/json', '--data-binary', json.dumps(body, ensure_ascii=False)])
    return json.loads(r)
def poll(tid):
    while True:
        d = json.loads(curl([f'https://api.vibi.pro/v1/history/{tid}', '-H', H]))
        if d.get('status') in ('completed', 'failed'):
            return d
        time.sleep(3)
if __name__ == '__main__':
    ids = sys.argv[1].split(',')
    cfg = json.load(open(f'{PROJ}/production/script.json'))
    v = cfg['voice']
    segs = [s for s in cfg['segments'] if s['id'] in ids]
    tasks = {}
    for s in segs:
        r = submit(s, v['voice_id'], v['model_id'], float(os.environ.get('SPEED', v.get('speed', 0.9))),
                   v.get('stability', 0.5))
        print(s['id'], 'submit', r, flush=True)
        tasks[s['id']] = r.get('id')
    os.makedirs(f'{PROJ}/audio/vo_raw', exist_ok=True)
    for sid, tid in tasks.items():
        if not tid: continue
        d = poll(tid)
        print(sid, d.get('status'), d.get('error'), d.get('credits_deducted'), flush=True)
        if d.get('status') == 'completed':
            url = d['result']['audio_url']
            subprocess.run(['curl', '-s', '-m', '120', '-L', url, '-H', H, '-o', f'{PROJ}/audio/vo_raw/{sid}.mp3'])
            dur = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{PROJ}/audio/vo_raw/{sid}.mp3'], capture_output=True, text=True).stdout.strip()
            print(sid, 'saved', dur, url, flush=True)
