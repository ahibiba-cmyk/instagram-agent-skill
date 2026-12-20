"""Original score, synthesized note by note (no samples, no loops from elsewhere).

Arc: tension (hook) -> investigation (7 variations, one per story beat) -> darker (s10)
-> emotional reveal (s11) -> hopeful steps (s12-s13) -> uplifting ending + end card.
Key centre D minor, turning to its relative F major for the hopeful half."""
import numpy as np
from dsp import (SR, nsamp, tax, m2f, db, ramp_in, ramp_out, asr, lp, hp, bp, osc, table, pan,
                 add_at, lufs)

# chord -> (bass MIDI, pad voicing MIDI)
CH = {
    'Dm': (38, [50, 57, 62, 65]), 'Dm9': (38, [50, 57, 64, 65, 69]), 'Dm/C': (36, [48, 57, 62, 65]),
    'Bb': (34, [46, 53, 58, 62]), 'Bbmaj7': (34, [46, 53, 57, 62]), 'Bbmaj9': (34, [46, 53, 57, 60, 62]),
    'F': (41, [48, 53, 57, 60]), 'C': (36, [48, 55, 60, 64]), 'Csus4': (36, [48, 55, 60, 65]),
    'Gm': (43, [50, 55, 58, 62]), 'Gm7': (43, [53, 55, 58, 62]), 'Gm9': (43, [53, 57, 58, 62]),
    'A': (33, [52, 57, 61, 64]), 'A7sus4': (33, [52, 57, 62, 67]),
    'Eb': (39, [51, 55, 58, 63]),
}

# layer -> processing; BAL = loudness of each layer relative to the pad when it plays
PROC = {
    'pad': dict(hp=110, lp=2600), 'pad_dark': dict(hp=90, lp=1100), 'pad_warm': dict(hp=110, lp=2000),
    'strings': dict(hp=170, lp=3400), 'trem': dict(hp=300, lp=4200), 'bass': dict(lp=900),
    'arp': dict(hp=220, lp=7000), 'mallet': dict(hp=160, lp=6000), 'piano': dict(hp=60, lp=4500),
    'kick': dict(), 'perc': dict(hp=3500), 'hb': dict(lp=420), 'drone': dict(lp=650),
    'shim': dict(hp=1200, lp=9000), 'bell': dict(hp=300),
}
BAL = dict(pad=0, pad_dark=0, pad_warm=0, strings=-1, trem=-9, bass=-4, arp=-3, mallet=-4, piano=-1,
           kick=-9, perc=-15, hb=-6, drone=-3, shim=-13, bell=-7)
REF = -30.0


# ================================================================ instruments
def pad_note(m, dur, rng, att=1.5, rel=2.0, voices=3, det=9.0, nh=14, roll=1.25):
    f = float(m2f(m))
    n = nsamp(dur + rel)
    t = tax(n)
    tab = table(int(max(2, min(nh, 9000 // f))), roll)
    out = np.zeros((2, n))
    for v in range(voices):
        c = (v - (voices - 1) / 2) * (2 * det / max(1, voices - 1))
        fm = 1 + 0.0018 * np.sin(2 * np.pi * rng.uniform(0.08, 0.25) * t + rng.uniform(0, 6.3))
        x = osc(tab, f * 2 ** (c / 1200), n, rng.random(), fm=fm)
        out += pan(x, (-0.6 + 1.2 * v / (voices - 1)) if voices > 1 else 0.0)
    return out * asr(n, nsamp(att), nsamp(dur), 0) / voices


def strings_note(m, dur, rng, att=1.8, rel=2.2, voices=5, det=11.0, trem=0.0):
    f = float(m2f(m))
    n = nsamp(dur + rel)
    t = tax(n)
    tab = table(int(max(2, min(24, 10000 // f))), 1.0)
    vib = 1 + 0.0028 * np.sin(2 * np.pi * 5.1 * t + rng.uniform(0, 6.3)) * np.clip((t - 0.7) / 1.0, 0, 1)
    out = np.zeros((2, n))
    for v in range(voices):
        c = (v - (voices - 1) / 2) * (2 * det / (voices - 1))
        fm = vib * (1 + 0.001 * np.sin(2 * np.pi * rng.uniform(0.1, 0.4) * t + rng.uniform(0, 6.3)))
        x = osc(tab, f * 2 ** (c / 1200), n, rng.random(), fm=fm)
        out += pan(x, -0.7 + 1.4 * v / (voices - 1))
    env = asr(n, nsamp(att), nsamp(dur), 0)
    if trem:
        env = env * (0.62 + 0.38 * np.sin(2 * np.pi * trem * t + rng.uniform(0, 6.3)))
    return out * env / voices


def pluck_note(m, vel, rng, bright=0.55, decay=1.0, maxdur=2.2):
    f = float(m2f(m))
    tau0 = decay * (262.0 / f) ** 0.35
    n = nsamp(min(maxdur, tau0 * 6.5))
    t = tax(n)
    x = np.zeros(n)
    for k in range(1, int(max(1, min(14, 9000 // f))) + 1):
        tau = tau0 / (1 + 0.6 * (k - 1))
        x += bright ** (k - 1) / k ** 0.7 * np.sin(2 * np.pi * f * k * t) * np.exp(-t / tau)
    x *= ramp_in(n, nsamp(0.0025)) * ramp_out(n, nsamp(0.04))
    x /= np.max(np.abs(x)) + 1e-9
    return pan(x * vel, float(np.clip((m - 66) / 30, -0.6, 0.6)) + rng.uniform(-0.1, 0.1))


def mallet_note(m, vel, rng, **_):
    f = float(m2f(m))
    tau = 0.5 * (262.0 / f) ** 0.5
    n = nsamp(min(2.0, tau * 7))
    t = tax(n)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / tau)
    if 3.93 * f < 16000:
        x += 0.22 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-t / (tau / 4))
    if 9.2 * f < 16000:
        x += 0.06 * np.sin(2 * np.pi * 9.2 * f * t) * np.exp(-t / (tau / 10))
    x += lp(rng.standard_normal(n), 2000) * np.exp(-t / 0.003) * 0.05
    x *= ramp_in(n, nsamp(0.0015)) * ramp_out(n, nsamp(0.03))
    x /= np.max(np.abs(x)) + 1e-9
    return pan(x * vel, float(np.clip((m - 66) / 30, -0.6, 0.6)) + rng.uniform(-0.1, 0.1))


def piano_note(m, vel, hold, rng, **_):
    f = float(m2f(m))
    ts = 2.6 * (262.0 / f) ** 0.6
    n = nsamp(min(hold + 1.0, ts * 5 + 0.3))
    t = tax(n)
    x = np.zeros(n)
    for k in range(1, int(max(1, min(16, 7000 // f))) + 1):
        fk = f * k * np.sqrt(1 + 0.00035 * k * k)
        if fk > 16000:
            break
        tk = ts / (1 + 0.32 * (k - 1))
        a = vel ** (0.3 * (k - 1)) / k ** 1.1
        x += a * np.sin(2 * np.pi * fk * t) * (0.55 * np.exp(-t / (tk / 6)) + 0.45 * np.exp(-t / tk))
    x += lp(rng.standard_normal(n), 1800) * np.exp(-t / 0.005) * 0.04
    i = nsamp(hold)
    if i < n:
        x[i:] *= np.exp(-(t[i:] - t[i]) / 0.15)
    x *= ramp_in(n, nsamp(0.004)) * ramp_out(n, nsamp(0.02))
    x /= np.max(np.abs(x)) + 1e-9
    return pan(x * vel, float(np.clip((m - 60) / 36, -0.5, 0.5)))


def bass_note(m, dur, rng, att=0.015):
    f = float(m2f(m))
    n = nsamp(dur + 0.3)
    t = tax(n)
    ph = 2 * np.pi * f * t
    x = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph) + 0.05 * np.sin(4 * ph)
    x = np.tanh(1.2 * x) / np.tanh(1.2)
    env = ramp_in(n, nsamp(att)) * (0.75 + 0.25 * np.exp(-t / 0.35))
    i = nsamp(dur)
    env[i:] *= np.exp(-(t[i:] - t[i]) / 0.07)
    return pan(x * env * ramp_out(n, nsamp(0.01)), 0.0)


def kick(vel, rng):
    n = nsamp(0.45)
    t = tax(n)
    ph = 2 * np.pi * np.cumsum(46 + 64 * np.exp(-t / 0.035)) / SR
    x = (np.sin(ph) * np.exp(-t / 0.2) + 0.25 * np.sin(2 * ph) * np.exp(-t / 0.1)) * (1 - np.exp(-t / 0.0015))
    x += lp(rng.standard_normal(n), 3500) * np.exp(-t / 0.002) * 0.12
    return pan(x / np.max(np.abs(x)) * vel, 0.0)


def shaker(vel, rng):
    n = nsamp(0.1)
    t = tax(n)
    x = bp(rng.standard_normal(n), 5000, 12000) * (1 - np.exp(-t / 0.004)) * np.exp(-t / 0.03)
    return pan(x / np.max(np.abs(x)) * vel, 0.3)


def hat(vel, rng):
    n = nsamp(0.06)
    t = tax(n)
    x = hp(rng.standard_normal(n), 7000) * np.exp(-t / 0.012)
    return pan(x / np.max(np.abs(x)) * vel, -0.25)


def thump(rng, amp=1.0):
    n = nsamp(0.5)
    t = tax(n)
    ph = 2 * np.pi * np.cumsum(38 + 24 * np.exp(-t / 0.05)) / SR
    x = (np.sin(ph) + 0.45 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * (1 - np.exp(-t / 0.006)) * np.exp(-t / 0.12)
    return x / np.max(np.abs(x)) * amp


def heartbeat(rng):
    n = nsamp(0.9)
    x = np.zeros(n)
    a = thump(rng, 1.0)
    x[:len(a)] += a
    i = nsamp(0.27)
    b = thump(rng, 0.7)
    x[i:i + len(b)] += b[:n - i]
    return pan(x, 0.0)


def drone(ms, dur, rng, att=3.0, rel=3.0):
    n = nsamp(dur + rel)
    t = tax(n)
    out = np.zeros((2, n))
    for c in range(2):
        for m in ms:
            f = float(m2f(m))
            d = 1.0035 if c == 0 else 0.9968
            out[c] += (np.sin(2 * np.pi * f * t + rng.uniform(0, 6.3)) + np.sin(2 * np.pi * f * d * t + rng.uniform(0, 6.3))
                       + 0.3 * np.sin(4 * np.pi * f * t + rng.uniform(0, 6.3)))
        air = lp(rng.standard_normal(n), 240)
        air *= np.std(out[c]) / (np.std(air) + 1e-9) * 0.35 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t + c))
        out[c] += air
    return out * asr(n, nsamp(att), nsamp(dur), 0)


def shimmer(ms, dur, rng, att=3.0, rel=3.0):
    n = nsamp(dur + rel)
    t = tax(n)
    out = np.zeros((2, n))
    for m in ms:
        for r in (1, 2):
            f = float(m2f(m)) * r
            am = (0.5 + 0.5 * np.sin(2 * np.pi * rng.uniform(0.05, 0.2) * t + rng.uniform(0, 6.3))) ** 2
            out += pan(np.sin(2 * np.pi * f * t + rng.uniform(0, 6.3)) * am / r, rng.uniform(-0.8, 0.8))
    return out * asr(n, nsamp(att), nsamp(dur), 0)


def bell_note(m, vel, rng, **_):
    f = float(m2f(m))
    tau = 1.6 * (1046.0 / f) ** 0.3
    n = nsamp(min(4.0, tau * 5))
    t = tax(n)
    x = np.zeros(n)
    for r, a, k in [(1, 1, 1), (2.76, .3, .35), (5.4, .1, .15), (8.93, .04, .08)]:
        if f * r < 16000:
            x += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / (tau * k))
    x *= (1 - np.exp(-t / 0.0015)) * ramp_out(n, nsamp(0.05))
    return pan(x / np.max(np.abs(x)) * vel, rng.uniform(-0.35, 0.35))


INST = dict(pluck=pluck_note, mallet=mallet_note, piano=piano_note, bell=bell_note)


# ================================================================== sections
class Sec:
    def __init__(self, name, T0, T1, target, fin=None, fout=None, cut=None, bal=None, tail=4.5):
        self.name, self.T0, self.T1, self.target = name, T0, T1, target
        self.fin, self.fout, self.cut, self.bal = fin, fout, cut, bal or {}
        self.end = cut if cut else T1
        self.n = nsamp(T1 - T0 + tail)
        self.L = {}

    def add(self, layer, x, t, g=1.0):
        if t >= self.end:
            return
        if layer not in self.L:
            self.L[layer] = np.zeros((2, self.n))
        add_at(self.L[layer], x, t - self.T0, g)

    def render(self):
        out = np.zeros((2, self.n))
        for name, buf in self.L.items():
            p = PROC[name]
            x = buf
            if 'hp' in p:
                x = hp(x, p['hp'])
            if 'lp' in p:
                x = lp(x, p['lp'])
            l = lufs(x)
            if l < -100:
                continue
            out += x * db(REF + self.bal.get(name, BAL[name]) - l)
        t = self.T0 + np.arange(self.n) / SR
        env = np.ones(self.n)
        if self.fin:
            a, b = self.fin
            u = np.clip((t - a) / max(b - a, 1e-3), 0, 1)
            env *= 0.5 - 0.5 * np.cos(np.pi * u)
        if self.fout:
            a, b = self.fout
            u = np.clip((t - a) / max(b - a, 1e-3), 0, 1)
            env *= 0.5 + 0.5 * np.cos(np.pi * u)
        if self.cut:
            u = np.clip((t - self.cut) / 0.05, 0, 1)
            env *= 0.5 + 0.5 * np.cos(np.pi * u)
        out *= env
        return out * db(self.target - lufs(out))


def cyc(t0, t1, bar, names, bars_each):
    out, t, i = [], t0, 0
    while t < t1 - 1e-6:
        out.append((t, min(bars_each * bar, t1 - t), names[i % len(names)]))
        t += bars_each * bar
        i += 1
    return out


def chords_from(t0, bar, spec):
    out, t = [], t0
    for name, bars in spec:
        out.append((t, bars * bar, name))
        t += bars * bar
    return out


def do_pad(S, chords, rng, layer='pad', att=1.2, rel=1.8, gfn=None, voices=3, shift=0):
    for tc, dc, nm in chords:
        g = gfn(tc) if gfn else 1.0
        for m in CH[nm][1]:
            S.add(layer, pad_note(m + shift, dc, rng, att, rel, voices), tc, g)


def do_strings(S, chords, rng, att=1.6, rel=2.0, gfn=None, shift=12, top_only=False):
    for tc, dc, nm in chords:
        g = gfn(tc) if gfn else 1.0
        ms = sorted(CH[nm][1])[1:]
        for m in (ms[-2:] if top_only else ms):
            S.add('strings', strings_note(m + shift, dc, rng, att, rel), tc, g)


def do_bass(S, chords, rng, beat, mode='whole', gfn=None):
    for tc, dc, nm in chords:
        b = CH[nm][0]
        if mode == 'whole':
            S.add('bass', bass_note(b, dc * 0.97, rng), tc, gfn(tc) if gfn else 1.0)
            continue
        step = {'bar': 4 * beat, 'quarter': beat, 'eighth': beat / 2}[mode]
        k, t = 0, tc
        while t < tc + dc - 1e-6:
            acc = 1.0 if k % (2 if mode == 'eighth' else 1) == 0 else 0.72
            S.add('bass', bass_note(b, step * 0.8, rng), t, acc * (gfn(t) if gfn else 1.0))
            t += step
            k += 1


def pool_for(nm, octave, kind):
    b, pad = CH[nm]
    ps = sorted(pad)
    if kind == 'piano':
        return sorted(set([b + 12] + ps[1:] + [ps[1] + 12, ps[2] + 12]))
    return [m + octave for m in ps] + [ps[1] + octave + 12, ps[2] + octave + 12]


def do_arp(S, chords, rng, beat, sub=2, pattern=(0, 1, 2, 3, 2, 1, 2, 3), octave=12, inst='pluck',
           layer='arp', gfn=None, vel=(0.9, 0.65), velfn=None, t_from=-1, t_to=1e9, bright=0.55, pool='arp'):
    step = beat / sub
    fn = INST[inst]
    for tc, dc, nm in chords:
        ps = pool_for(nm, octave, pool)
        k, t = 0, tc
        while t < tc + dc - 1e-6:
            if t_from <= t < t_to:
                m = ps[pattern[k % len(pattern)] % len(ps)]
                v = (vel[0] if k % sub == 0 else vel[1]) * rng.uniform(0.9, 1.05) * (velfn(t) if velfn else 1.0)
                if inst == 'piano':
                    note = piano_note(m, v, step * 1.8, rng)
                elif inst == 'pluck':
                    note = pluck_note(m, v, rng, bright=bright)
                else:
                    note = fn(m, v, rng)
                S.add(layer, note, t + rng.normal(0, 0.004), gfn(t) if gfn else 1.0)
            t += step
            k += 1


def snap(t0, grid, step):
    """First grid point (grid + i*step) at or after t0, and its index."""
    i = int(np.ceil((t0 - grid) / step - 1e-6))
    return grid + i * step, i


def do_kick(S, t0, t1, beat, beats=(0, 2), gfn=None, rng=None, grid=None):
    t, k = snap(t0, grid, beat) if grid is not None else (t0, 0)
    while t < t1 - 1e-6:
        if k % 4 in beats:
            S.add('kick', kick(1.0 if k % 4 == 0 else 0.8, rng), t, gfn(t) if gfn else 1.0)
        t += beat
        k += 1


def do_perc(S, t0, t1, step, gfn=None, rng=None, kind='shaker', grid=None):
    t, k = snap(t0, grid, step) if grid is not None else (t0, 0)
    f = shaker if kind == 'shaker' else hat
    while t < t1 - 1e-6:
        v = (1.0 if k % 2 == 0 else 0.6) * rng.uniform(0.85, 1.05)
        S.add('perc', f(v, rng), t + rng.normal(0, 0.003), gfn(t) if gfn else 1.0)
        t += step
        k += 1


def ramp(ts, vs):
    return lambda t: float(np.interp(t, ts, vs))


# ---------------------------------------------------------------- the score
def sec_A(rng):
    """Hook + question + title: 2 a.m. dread, heartbeat, swell into the title hit."""
    S = Sec('A tension', 0.0, 36.6, -21, fin=(0.0, 0.05), fout=(35.6, 36.6),
            bal={'piano': -5, 'strings': -2, 'hb': -5})
    beat = 60 / 64
    S.add('drone', drone([38, 45], 33.5, rng, att=3.5, rel=3.0), 0.0)
    S.add('shim', shimmer([81, 86, 88], 15.0, rng, att=4.0, rel=3.0), 0.8)
    do_pad(S, [(3.0, 13.9, 'Dm')], rng, att=5.0, rel=2.5)
    for t in np.arange(9.0, 31.3, beat):
        S.add('hb', heartbeat(rng), t, np.interp(t, [9, 15, 17, 28, 31.3], [.4, 1, .65, .8, 1]))
    ch = [(16.9, 7.5, 'Bbmaj7'), (24.4, 3.75, 'Gm'), (28.15, 2.58, 'A7sus4'), (30.73, 1.6, 'A')]
    do_pad(S, ch, rng, att=1.0, rel=1.6, gfn=lambda t: 0.8)
    do_bass(S, ch, rng, beat, 'whole', gfn=lambda t: 0.8)
    for tc, dc, nm in ch:
        top = sorted(CH[nm][1])[-1]
        S.add('piano', piano_note(top + 12, .45, dc * .9, rng), tc)
        S.add('piano', piano_note(top, .35, dc * .9, rng), tc + 0.02)
    for m in [57, 61, 64, 69]:
        S.add('strings', strings_note(m, 1.6, rng, att=1.4, rel=0.25), 30.73, 0.8)
    tt = 32.33
    for m in [50, 57, 62, 65, 69]:
        S.add('pad', pad_note(m, 3.0, rng, att=0.05, rel=2.6), tt, 1.3)
    for m in [62, 65, 69, 74]:
        S.add('strings', strings_note(m, 3.0, rng, att=0.3, rel=2.4), tt, 1.2)
    S.add('bass', bass_note(38, 3.2, rng), tt, 1.2)
    for m in [38, 50, 57, 62, 65]:
        S.add('piano', piano_note(m, .75, 3.0, rng), tt, 1.0)
    return S


BEAT_B = 60 / 92
BAR_B = 4 * BEAT_B


def sec_B1(rng):
    """s03: the myth of the safe age, curious and light."""
    S = Sec('B1 myth', 35.4, 65.6, -23, fin=(35.4, 36.4), fout=(64.9, 65.6))
    ch = cyc(35.9, 65.6, BAR_B, ['Dm9', 'Bbmaj7', 'Gm7', 'A7sus4'], 2)
    do_pad(S, ch, rng, att=1.5, rel=2.0)
    do_bass(S, ch, rng, BEAT_B, 'whole')
    do_arp(S, ch, rng, BEAT_B, sub=1, pattern=(0, 2, 1, 3), inst='mallet', layer='mallet', t_from=41.1)
    return S


def sec_B2(rng):
    """s04: building pulse, cut dead on the shatter."""
    S = Sec('B2 build', 65.2, 91.62, -21.5, fin=(65.2, 65.9), cut=91.57)
    ch = cyc(65.4, 91.6, BAR_B, ['Dm', 'Bb', 'F', 'C'], 2)
    up = ramp([65.4, 86.3, 91.5], [0.85, 1.0, 1.3])
    do_pad(S, ch, rng, gfn=up)
    do_bass(S, ch, rng, BEAT_B, 'eighth', gfn=up)
    do_arp(S, ch, rng, BEAT_B, sub=2, inst='pluck', layer='arp', gfn=up)
    do_kick(S, 70.62, 91.5, BEAT_B, (0, 2), gfn=up, rng=rng, grid=65.4)
    do_perc(S, 81.05, 91.5, BEAT_B / 2, gfn=up, rng=rng, grid=65.4)
    return S


def sec_B3(rng):
    """s05: the school, steady and neutral, glitches out at the end."""
    S = Sec('B3 school', 92.3, 126.2, -22, fin=(92.3, 92.6), fout=(125.3, 126.2))
    ch = cyc(92.55, 126.2, BAR_B, ['Dm', 'Gm', 'Bb', 'A'], 2)
    do_pad(S, ch, rng)
    do_bass(S, ch, rng, BEAT_B, 'quarter')
    do_arp(S, ch, rng, BEAT_B, sub=2, pattern=(0, 2, 1, 3, 2, 1, 3, 2), inst='mallet', layer='mallet')
    do_perc(S, 97.8, 125.2, BEAT_B / 2, rng=rng, grid=92.55)
    do_kick(S, 97.8, 125.2, BEAT_B, (0,), rng=rng, grid=92.55)
    return S


def sec_B4(rng):
    """s06: 'more dangerous than the first', darker harmony, low arpeggio, ticking hats."""
    S = Sec('B4 danger', 126.5, 161.0, -22.5, fin=(126.5, 127.0), fout=(160.3, 161.0))
    ch = cyc(126.9, 161.0, BAR_B, ['Gm', 'Eb', 'Bb', 'A'], 2)
    do_pad(S, ch, rng, layer='pad_dark')
    do_bass(S, ch, rng, BEAT_B, 'eighth')
    do_arp(S, ch, rng, BEAT_B, sub=2, pattern=(0, 1, 2, 1, 3, 1, 2, 1), octave=0, inst='pluck', bright=0.4)
    do_perc(S, 132.1, 160.2, BEAT_B / 4, rng=rng, kind='hat', grid=126.9)
    do_kick(S, 132.1, 160.2, BEAT_B, (0,), rng=rng, grid=126.9)
    return S


def sec_B5(rng):
    """s07: warning signs, pedal pulse and a high tremolo, rising into s08."""
    S = Sec('B5 signs', 160.9, 192.2, -22, fin=(160.9, 161.6), cut=192.15)
    ch = chords_from(161.4, BAR_B, [('Dm', 2), ('Dm/C', 2), ('Bb', 2), ('A7sus4', 1), ('A', 1)] * 2)
    up = ramp([161.4, 186.5, 192.1], [0.9, 1.0, 1.25])
    do_pad(S, ch, rng, gfn=up)
    do_bass(S, ch, rng, BEAT_B, 'eighth', gfn=up)
    S.add('trem', strings_note(81, 25.5, rng, att=3.0, rel=1.0, trem=7.5), 165.0)
    do_arp(S, ch, rng, BEAT_B, sub=1, pattern=(0, 2, 1, 3), inst='mallet', layer='mallet', gfn=up)
    do_kick(S, 178.0, 192.1, BEAT_B, (0, 2), gfn=up, rng=rng, grid=161.4)
    return S


def sec_B6(rng):
    """s08: the stranger. Drone, slow heartbeat, a dissonant high shimmer."""
    S = Sec('B6 stranger', 192.8, 222.7, -23.5, fin=(192.8, 193.6), fout=(221.9, 222.7),
            bal={'hb': -3, 'drone': -1, 'piano': -4})
    S.add('drone', drone([38, 45], 29.0, rng, att=2.0, rel=1.5), 193.0)
    ch = chords_from(193.4, BAR_B, [('Dm', 3), ('Eb', 3), ('Dm', 3), ('Bbmaj7', 3)])
    do_pad(S, ch, rng, layer='pad_dark', att=2.5, rel=2.5)
    for t in np.arange(193.6, 221.5, 1.0):
        S.add('hb', heartbeat(rng), t, np.interp(t, [193.6, 200, 215, 221.5], [.6, .8, 1.0, .7]))
    for tc, dc, nm in ch:
        b = CH[nm][0]
        S.add('piano', piano_note(b + 12, .55, 3.0, rng), tc)
        S.add('piano', piano_note(b + 19, .45, 3.0, rng), tc + BAR_B * 1.5)
    S.add('shim', shimmer([88, 89], 16.0, rng, att=4.0, rel=2.0), 205.0)
    return S


def sec_B7(rng):
    """s09: 'it whispers', soft piano over a hushed pad, fading."""
    S = Sec('B7 whisper', 222.5, 247.8, -24, fin=(222.5, 223.2), fout=(245.0, 247.8))
    ch = cyc(222.85, 247.8, BAR_B, ['Dm9', 'Bbmaj9', 'Gm9', 'A7sus4'], 2)
    do_pad(S, ch, rng, att=2.0, rel=2.5)
    do_bass(S, ch, rng, BEAT_B, 'whole')
    do_arp(S, ch, rng, BEAT_B, sub=1, pattern=(0, 1, 2, 3, 4, 3, 2, 1), inst='piano', layer='piano',
           vel=(.42, .34), pool='piano')
    return S


def sec_C(rng):
    """s10: his hidden world, dark clusters and heartbeat, then silence before 'afraid to talk'."""
    S = Sec('C darker', 246.9, 288.2, -23, fin=(246.9, 248.5), fout=(285.0, 286.4), bal={'hb': -4})
    S.add('drone', drone([38, 45], 32.6, rng, att=4.0, rel=6.5), 246.9)
    for t, d, ms in [(247.0, 11.0, [50, 51, 57]), (258.0, 10.75, [48, 51, 55]), (268.75, 10.75, [46, 50, 53, 57])]:
        for m in ms:
            S.add('pad_dark', pad_note(m, d, rng, att=2.5, rel=2.5), t)
    for m in [62, 69]:
        S.add('strings', strings_note(m, 4.0, rng, att=2.0, rel=3.0), 279.5, 0.8)
    for t in np.arange(251.0, 279.4, 60 / 56):
        S.add('hb', heartbeat(rng), t, np.interp(t, [251, 260, 272.85, 279.4], [.35, .55, .85, .9]))
    for t in [254.8, 257.8, 268.75, 272.85, 279.5]:
        S.add('piano', piano_note(38, .6, 3.0, rng), t)
        S.add('piano', piano_note(50, .5, 3.0, rng), t + 0.01)
    S.add('trem', strings_note(81, 6.5, rng, att=2.0, rel=1.5, trem=7.5), 262.0)
    return S


def sec_D(rng):
    """s11: the turning point. Flowing piano, warmth growing, resolving to F major on the path."""
    S = Sec('D reveal', 288.4, 331.6, -21.5, fin=(288.4, 288.5), fout=(330.8, 331.6),
            bal={'piano': 0, 'pad_warm': -3, 'strings': -2, 'bell': -8})
    beat = 60 / 70
    bar = 4 * beat
    S.add('piano', piano_note(69, .45, 1.8, rng), 288.9)
    spec = [('Dm', 1), ('Bb', 1), ('F', 1), ('C', 1), ('Dm', 1), ('Bb', 1), ('Gm', 1), ('A', 1),
            ('Bb', 1), ('Csus4', 1), ('F', 1), ('C', 0.5), ('F', 1)]
    ch = chords_from(290.75, bar, spec)
    do_arp(S, ch, rng, beat, sub=2, pattern=(0, 1, 2, 3, 4, 3, 2, 1), inst='piano', layer='piano', pool='piano',
           vel=(.9, .75), velfn=ramp([290.75, 304, 318, 331], [.5, .58, .64, .7]))
    do_pad(S, [c for c in ch if c[0] >= 297.6], rng, layer='pad_warm', att=2.0, rel=2.0)
    do_bass(S, [c for c in ch if c[0] >= 304.4], rng, beat, 'whole')
    do_strings(S, [c for c in ch if c[0] >= 314.7], rng, att=2.0, gfn=ramp([314.75, 331], [.55, 1.0]))
    S.add('shim', shimmer([81, 88], 5.0, rng, att=1.0, rel=1.5), 304.8)
    for i, m in enumerate([77, 81, 84]):
        S.add('bell', bell_note(m, .7 - .1 * i, rng), 325.04 + i * beat)
    return S


def sec_E(rng):
    """s12-s13: the practical steps. Bright F major pulse; a bell counter-line joins in s13."""
    S = Sec('E hopeful', 330.6, 404.6, -21, fin=(330.6, 331.2), fout=(403.8, 404.6), bal={'bell': -9})
    beat = 0.6
    bar = 2.4
    ch = cyc(330.8, 398.0, bar, ['F', 'C', 'Dm', 'Bb'], 2)
    ch += [(398.0, 2.4, 'Bb'), (400.4, 1.2, 'Csus4'), (401.6, 0.6, 'C'), (402.2, 2.4, 'F')]
    groove = [c for c in ch if c[0] < 400.3]
    do_pad(S, ch, rng, att=1.0, rel=1.5)
    do_bass(S, groove, rng, beat, 'quarter')
    do_arp(S, groove, rng, beat, sub=2, inst='pluck', layer='arp', t_from=331.4, bright=0.6)
    do_kick(S, 334.4, 400.4, beat, (0, 2), rng=rng, grid=330.8)
    do_perc(S, 348.85, 400.4, beat / 2, rng=rng, grid=330.8)
    for tc, dc, nm in groove:
        if tc >= 367.6:
            S.add('bell', bell_note(sorted(CH[nm][1])[-1] + 12, .6, rng), tc)
    for m in [60, 65, 67, 72]:
        S.add('strings', strings_note(m, 1.8, rng, att=1.5, rel=0.4), 400.4)
    for i, m in enumerate([77, 81, 84]):
        S.add('bell', bell_note(m, .75, rng), 402.2 + 0.12 * i)
    for m in [41, 53, 57, 60, 65]:
        S.add('piano', piano_note(m, .6, 2.2, rng), 402.2)
    return S


def sec_F(rng):
    """s14 + end card: from 'no safe age' to attentive parents, a lift on 'start today',
    intimacy in the bedroom, the two roads, and a final F major chord under the title."""
    S = Sec('F ending', 403.9, 456.91, -20.5, fin=(403.9, 404.5), fout=(452.6, 456.85),
            bal={'bell': -8, 'kick': -11})
    ch0 = [(404.2, 4.2, 'Dm'), (408.4, 4.2, 'Bb')]
    do_pad(S, ch0, rng, att=1.5, rel=2.0, gfn=lambda t: 0.7)
    do_bass(S, ch0, rng, 1.0, 'whole', gfn=lambda t: 0.7)
    for t, m in [(404.5, 74), (406.4, 77), (408.4, 74), (410.5, 70)]:
        S.add('piano', piano_note(m, .42, 1.8, rng), t)
    beat = 60 / 84
    bar = 4 * beat
    ch1 = chords_from(412.6, bar, [('F', 2), ('C', 2), ('Dm', 2), ('Bb', 2)])
    ch1.append((ch1[-1][0] + ch1[-1][1], 437.2 - (ch1[-1][0] + ch1[-1][1]), 'C'))
    lift = [(437.2, 2.2, 'F')]
    bed = [(439.4, 2.85, 'Dm')]
    roads = [(442.25, 3.35, 'Bb'), (445.6, 1.75, 'C'), (447.35, 2.56, 'Dm')]
    do_pad(S, ch1 + lift + roads, rng, att=1.2, rel=1.8)
    do_pad(S, bed, rng, att=0.8, rel=1.5, gfn=lambda t: 0.6)
    do_strings(S, ch1, rng, gfn=ramp([412.6, 436], [.55, .8]))
    do_strings(S, lift, rng, att=0.6, gfn=lambda t: 0.9)
    do_strings(S, roads, rng, att=1.0, gfn=ramp([442.25, 447.35], [.75, 1.0]))
    do_arp(S, ch1 + lift + roads, rng, beat, sub=2, pattern=(0, 1, 2, 3, 4, 3, 2, 1), inst='piano',
           layer='piano', pool='piano', vel=(.62, .5))
    do_arp(S, bed, rng, beat, sub=1, pattern=(0, 2, 3, 4), inst='piano', layer='piano', pool='piano',
           vel=(.45, .38))
    do_bass(S, ch1 + lift + roads, rng, beat, 'bar')
    do_arp(S, ch1, rng, beat, sub=2, inst='pluck', layer='arp', t_from=428.25, bright=0.5)
    do_kick(S, 428.25, 437.2, beat, (0, 2), rng=rng, grid=412.6)
    for i, m in enumerate([77, 81, 84, 89]):
        S.add('bell', bell_note(m, .7, rng), 437.2 + 0.15 * i)
    tf = 449.91
    for m in [41, 48, 53, 57, 60, 65, 69]:
        S.add('pad', pad_note(m, 5.5, rng, att=0.05, rel=3.0), tf, 1.1)
    for m in [65, 69, 72, 77]:
        S.add('strings', strings_note(m, 5.5, rng, att=0.4, rel=2.5), tf, 1.0)
    for m in [29, 41, 48, 53, 57, 60]:
        S.add('piano', piano_note(m, .62, 5.0, rng), tf)
    S.add('bass', bass_note(41, 5.5, rng), tf, 1.1)
    for i, m in enumerate([77, 81, 84, 89]):
        S.add('bell', bell_note(m, .65, rng), tf + 0.25 + 0.22 * i)
    return S


SECTIONS = [sec_A, sec_B1, sec_B2, sec_B3, sec_B4, sec_B5, sec_B6, sec_B7, sec_C, sec_D, sec_E, sec_F]


def render_music(total, seed=2026, log=print):
    from dsp import make_ir, reverb
    N = nsamp(total)
    bus = np.zeros((2, N + nsamp(8)))
    for i, fn in enumerate(SECTIONS):
        rng = np.random.default_rng(seed + i)
        S = fn(rng)
        x = S.render()
        add_at(bus, x, S.T0)
        log(f'  music {S.name:<14} {S.T0:7.2f}-{S.T1:7.2f}s  layers={sorted(S.L)}')
    ir = make_ir(rt60=2.8, predelay=0.025, damp_hz=(8000, 1500), seed=3)
    wet = reverb(bus, ir, wet=0.28, dry=1.0, hp_hz=200)
    return hp(wet[:, :N], 30)
