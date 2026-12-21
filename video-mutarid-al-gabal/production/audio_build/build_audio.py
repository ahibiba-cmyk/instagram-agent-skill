#!/usr/bin/env python3
"""Builds the complete soundtrack for the video.

  VO (Vibi, one mature Egyptian narrator) placed at the timeline segment starts
+ the calm original score synthesized in music.py (soft piano and pads), kept 20-25 dB under the voice
  with a slow, shallow duck (no pumping)
+ quiet ambience beds (wind, river water, crickets, a small fire) from music.py
+ soft sound effects synthesized in sfx_synth.py at the cue-sheet times (no hits, whooshes or rings)
-> loudness-normalised to -14 LUFS, limited to about -1 dBTP. Bedtime rules: nothing sudden, nothing loud.

Usage: python3 build_audio.py            (writes ../../audio/mix/*)
"""
import json
import os
import re
import subprocess
import sys
import time

import numpy as np
from numpy.lib.stride_tricks import sliding_window_view
from scipy.io import wavfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from dsp import SR, nsamp, db, hp, lufs, compress, add_at, short_term  # noqa: E402
import sfx_synth as SX  # noqa: E402
import music as MU  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'audio', 'mix')
TARGET_LUFS = -14.0
VO_LUFS = -17.0


def log(*a):
    print(*a, flush=True)


def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def build_vo(TL, N):
    vo = np.zeros(N)
    for seg in TL['segments']:
        # the Vibi take for this segment, placed at its timeline start (word times in timeline.json are absolute)
        x = hp(decode(os.path.join(ROOT, 'audio', 'vo', seg['id'] + '.mp3')), 70)
        l0 = lufs(np.vstack([x, x]))
        x *= db(VO_LUFS - l0)
        i = nsamp(seg['start'])
        n = min(len(x), N - i)
        vo[i:i + n] += x[:n]
        log(f"  vo {seg['id']}  start {seg['start']:7.2f}s  len {len(x) / SR:6.2f}s (timeline {seg['dur']:6.2f})  "
            f"raw {l0:6.1f} LUFS")
    vo = compress(vo, thr_db=-22, ratio=2.0, knee_db=8, tau_env=0.01, tau_gain=0.06)
    vo *= db(VO_LUFS - lufs(np.vstack([vo, vo])))
    return vo


def duck_curve(vo, N, depth_db=4.0, thr_db=-45.0, hold=0.8, look=0.4, att=0.6, rel=1.8):
    hop = nsamp(0.01)
    nf = N // hop + 1
    p = np.pad(vo ** 2, (0, nf * hop - N)).reshape(nf, hop).mean(1)
    p = np.convolve(p, np.ones(3) / 3, mode='same')
    act = (10 * np.log10(p + 1e-12) > thr_db).astype(float)
    H, L = int(hold / 0.01), int(look / 0.01)
    act = sliding_window_view(np.pad(act, (H, L)), H + L + 1).max(1)
    target = -depth_db * act
    g = np.zeros(nf)
    cur = 0.0
    aa, ar = 1 - np.exp(-0.01 / att), 1 - np.exp(-0.01 / rel)
    for i in range(nf):
        cur += (target[i] - cur) * (aa if target[i] < cur else ar)
        g[i] = cur
    return db(np.interp(np.arange(N), np.arange(nf) * hop + hop / 2, g)), act


def build_sfx(cues, N, seed=99):
    rng = np.random.default_rng(seed)
    bus = np.zeros((2, N + nsamp(4)))
    last, k = {}, {}
    for c in sorted(cues, key=lambda c: c['t']):
        nm, t = c['name'], c['t']
        k[nm] = k[nm] + 1 if (nm in last and t - last[nm] < 1.6) else 0
        last[nm] = t
        kw = {'k': k[nm]}
        if nm == 'door':
            kw['close'] = bool(c.get('close'))
        x = SX.GEN[nm](rng, **kw)
        x = x / (np.max(np.abs(x)) + 1e-12) * db(SX.LEVEL[nm]) * c['gain']
        add_at(bus, x, t)
    return bus[:, :N]


def ffmpeg_measure(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    tail = r[r.rfind('Summary:'):]
    I = float(re.search(r'I:\s+(-?[\d.]+) LUFS', tail).group(1))
    LRA = float(re.search(r'LRA:\s+(-?[\d.]+) LU', tail).group(1))
    TP = float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', tail).group(1))
    return I, LRA, TP


def qa_plot(path, TL, vo, music_d, sfx, mix, total):
    from PIL import Image, ImageDraw
    W, lane = 1840, 110
    names = [('VO', vo, (240, 200, 120)), ('MUSIC (ducked)', music_d, (120, 190, 240)),
             ('SFX', sfx, (240, 130, 110)), ('MIX', mix, (210, 210, 210))]
    img = Image.new('RGB', (W + 60, lane * (len(names) + 1) + 40), (18, 18, 22))
    d = ImageDraw.Draw(img)
    for r, (nm, x, col) in enumerate(names):
        m = np.max(np.abs(x), axis=0) if x.ndim == 2 else np.abs(x)
        n = len(m) // W
        env = m[:n * W].reshape(W, n).max(1)
        y0 = 20 + r * lane
        d.text((4, y0), nm, fill=col)
        for i, v in enumerate(env):
            dbv = max(-60.0, 20 * np.log10(v + 1e-9))
            h = (dbv + 60) / 60 * (lane - 24)
            d.line([(50 + i, y0 + lane - 6), (50 + i, y0 + lane - 6 - h)], fill=col)
    y0 = 20 + len(names) * lane
    tt, st = short_term(mix)
    d.text((4, y0), 'ST LUFS', fill=(200, 240, 160))
    for lv in (-14, -20, -30):
        yy = y0 + lane - 6 - (lv + 50) / 45 * (lane - 24)
        d.line([(50, yy), (50 + W, yy)], fill=(60, 60, 70))
        d.text((W + 52, yy - 6), str(lv), fill=(120, 120, 130))
    pts = [(50 + t / total * W, y0 + lane - 6 - (max(-50, v) + 50) / 45 * (lane - 24)) for t, v in zip(tt, st)]
    d.line(pts, fill=(200, 240, 160), width=2)
    for seg in TL['segments']:
        x = 50 + seg['start'] / total * W
        d.line([(x, 14), (x, img.height - 20)], fill=(90, 90, 100))
        d.text((x + 2, img.height - 18), seg['id'], fill=(150, 150, 160))
    img.save(path)


def main():
    t0 = time.time()
    os.makedirs(OUT, exist_ok=True)
    TL = json.load(open(os.path.join(ROOT, 'production', 'timeline.json')))
    sheet = json.load(open(os.path.join(HERE, 'sfx_sheet.json')))
    total = TL['total']
    N = nsamp(total)
    log(f'total {total}s  ({N} samples @ {SR} Hz)')

    log('1/5 voice-over')
    vo = build_vo(TL, N)
    log('2/5 score')
    music = MU.render_music(total, log=log)
    log('3/5 sound effects + ambience')
    sfx = build_sfx(sheet['sfx'], N)
    amb = MU.render_ambience(total, TL, log=log)
    log(f'  {len(sheet["sfx"])} cues placed')

    log('4/5 ducking + mix')
    duck, act = duck_curve(vo, N)
    music_d = music * duck
    vo2 = np.vstack([vo, vo])
    mix = vo2 + music_d + sfx + amb
    g = db(TARGET_LUFS - lufs(mix))
    mix, vo2, music_d, sfx, amb = mix * g, vo2 * g, music_d * g, sfx * g, amb * g
    m_on = music_d[:, np.repeat(act, nsamp(0.01))[:N] > 0.5]
    log(f'  vo {lufs(vo2):.1f} LUFS | music under voice {lufs(m_on):.1f} | music overall {lufs(music_d):.1f} | '
        f'sfx {lufs(sfx):.1f} | ambience {lufs(amb):.1f} | mix {lufs(mix):.1f}')

    log('5/5 limiter + measurement')
    pre = os.path.join(OUT, '_prelimit.wav')
    wavfile.write(pre, SR, mix.T.astype(np.float32))
    final = os.path.join(OUT, 'final_mix.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', pre, '-af',
                    'alimiter=limit=0.84:attack=4:release=60:level=disabled:latency=1',
                    '-c:a', 'pcm_s24le', '-ar', str(SR), final], check=True)
    os.remove(pre)
    I, LRA, TP = ffmpeg_measure(final)
    log(f'  final_mix.wav: {I:.1f} LUFS integrated, LRA {LRA:.1f} LU, true peak {TP:.1f} dBTP')

    for nm, x in [('stem_music.wav', music_d), ('stem_sfx.wav', sfx + amb), ('stem_vo.wav', vo2)]:
        wavfile.write(os.path.join(OUT, nm), SR, x.T.astype(np.float32))
    qa_plot(os.path.join(OUT, 'qa_levels.png'), TL, vo2, music_d, sfx + amb, mix, total)
    json.dump(dict(integrated_lufs=I, lra=LRA, true_peak_dbtp=TP, seconds=total, sample_rate=SR),
              open(os.path.join(OUT, 'loudness.json'), 'w'), indent=1)
    log(f'done in {time.time() - t0:.0f}s')


if __name__ == '__main__':
    main()
