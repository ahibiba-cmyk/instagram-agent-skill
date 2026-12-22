"""Cuts vertical 1080x1920 Shorts/Reels from the finished «مطرود الجبل» video.

Layout: blurred full-frame background, the 16:9 picture in the middle (slightly cropped at the sides),
a title above it, burned Arabic subtitles below it, and a call to action at the bottom.
Text is drawn by libass (each line wrapped in RLM marks so punctuation sits on the Arabic side) (HarfBuzz + FriBiDi) with the Cairo font that the main video uses.
Usage: python3 shorts/make_shorts.py [id ...]   (default: all)
"""
import os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROD = os.path.dirname(HERE); ROOT = os.path.dirname(PROD)
SRC = os.path.join(ROOT, 'final/mutarid-al-gabal_1080p30.mp4')
SRT = os.path.join(ROOT, 'final/mutarid-al-gabal.ar.srt')
FONTS = os.path.join(PROD, 'engine/fonts/cairo')
OUT = os.path.join(ROOT, 'final/shorts'); os.makedirs(OUT, exist_ok=True)
TMP = os.path.join(PROD, 'out/shorts'); os.makedirs(TMP, exist_ok=True)

# id, start, end (s), title (two lines max), call to action
SHORTS = [
    ('01_ya-basha', 0.6, 36.7, 'أخطر مطلوب في الجبل\\Nبيكلم الظابط بعد نص الليل', 'الحكاية كاملة على القناة'),
    ('02_al-mutarada', 83.9, 136.4, 'مطاردة في الجبل..\\Nوطفل صغير في النص', 'إيه اللي حصل للطفل؟ الحكاية كاملة على القناة'),
    ('03_al-mukalma', 193.8, 232.8, 'مكالمة من أبو الطفل..\\Nأخطر المطاريد', 'الحكاية كاملة على القناة'),
    ('04_shat-al-nil', 283.8, 341.0, 'ليلة برد على شط النيل..\\Nوالطفل اختفى', 'مين اللي رجّعه؟ الحكاية كاملة على القناة'),
    ('05_radd-al-gamil', 432.2, 486.1, 'المجرم اللي أنقذ الطفل', 'الحكاية كاملة على القناة'),
]

def ts(x):
    h, m, r = x.split(':'); s, ms = r.split(','); return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000
def assT(x):
    x = max(0, x); return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"

cues = []
for b in open(SRT, encoding='utf-8').read().strip().split('\n\n'):
    L = b.strip().split('\n'); a, e = [ts(v.strip()) for v in L[1].split('-->')]
    cues.append((a, e, '\\N'.join(L[2:])))

HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,Cairo,66,&H0072D2F5,&H000000FF,&H00141418,&H80000000,1,0,0,0,100,100,0,0,1,5,0,8,70,70,330,1
Style: Sub,Cairo,54,&H00FFFFFF,&H000000FF,&H00101014,&H99000000,1,0,0,0,100,100,0,0,1,4,1,8,80,80,1300,1
Style: Cta,Cairo,40,&H00E6E6E6,&H000000FF,&H00101014,&H80000000,1,0,0,0,100,100,0,0,1,3,0,2,90,90,350,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

RLM = '\u200f'
def rtl(t):
    return '\\N'.join(RLM + x + RLM for x in t.split('\\N'))

def make(sid, t0, t1, title, cta):
    title, cta = rtl(title), rtl(cta)
    dur = t1 - t0
    ev = [f"Dialogue: 0,{assT(0)},{assT(dur)},Title,,0,0,0,,{{\\fad(400,0)}}{title}",
          f"Dialogue: 0,{assT(2.5)},{assT(dur)},Cta,,0,0,0,,{{\\fad(600,0)}}{cta}"]
    for a, e, txt in cues:
        if e <= t0 + .15 or a >= t1 - .15: continue
        ev.append(f"Dialogue: 1,{assT(a - t0)},{assT(min(e, t1) - t0)},Sub,,0,0,0,,{rtl(txt)}")
    ass = os.path.join(TMP, sid + '.ass'); open(ass, 'w', encoding='utf-8').write(HEAD + '\n'.join(ev) + '\n')
    fo = dur - .6
    vf = (f"[0:v]split[a][b];"
          f"[a]scale=-2:1920,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.18:saturation=0.8[bg];"
          f"[b]scale=1200:-2,crop=1080:ih[fg];"
          f"[bg][fg]overlay=0:(H-h)/2-40,subtitles='{ass}':fontsdir='{FONTS}',"
          f"fade=in:st=0:d=0.4,fade=out:st={fo:.2f}:d=0.6,format=yuv420p[v]")
    af = f"afade=in:st=0:d=0.4,afade=out:st={fo:.2f}:d=0.6"
    out = os.path.join(OUT, f'mutarid-al-gabal_short_{sid}.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t0:.3f}', '-t', f'{dur:.3f}', '-i', SRC,
                    '-filter_complex', vf, '-map', '[v]', '-map', '0:a', '-af', af,
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-profile:v', 'high', '-level', '4.2',
                    '-r', '30', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', out], check=True)
    print(sid, f'{dur:.1f}s', f'{os.path.getsize(out) / 1e6:.1f} MB')

want = sys.argv[1:]
for s in SHORTS:
    if not want or any(s[0].startswith(w) for w in want): make(*s)
