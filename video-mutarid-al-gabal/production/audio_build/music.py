"""Original calm score for «مطرود الجبل», synthesized note by note (no samples, no loops from elsewhere).

Bedtime-friendly by design: slow pads, a sparse soft piano, a low drone at night and gentle strings when
the story turns warm. No drums, no hits, no risers, no sudden swells; every section cross-fades over
three seconds into the next. Key centre D minor, turning to F major for the warm moments (the boy on the
bench, the blanket, the return at dawn). The last ten seconds fade out completely.
Also here: the quiet ambience beds (wind, river water, crickets, a small fire)."""
import numpy as np
from dsp import (SR, nsamp, tax, m2f, db, ramp_in, ramp_out, asr, lp, hp, bp, osc, table, pan,
                 add_at, lufs)

# chord -> (bass MIDI, pad voicing MIDI)
CH = {
    'Am': (33, [45, 52, 57, 60]), 'Am9': (33, [48, 52, 55, 59]), 'Asus2': (33, [45, 52, 57, 59]),
    'A': (33, [49, 52, 57, 61]),
    'F': (29, [45, 48, 53, 57]), 'Fmaj7': (29, [45, 48, 52, 57]),
    'Dm': (38, [50, 53, 57, 62]), 'Dm9': (38, [53, 57, 60, 64]), 'Dm7': (38, [50, 53, 57, 60]),
    'E': (40, [52, 56, 59, 64]), 'E7': (40, [50, 56, 59, 62]), 'Esus4': (40, [52, 57, 59, 64]),
    'C': (36, [48, 52, 55, 60]), 'C/E': (40, [48, 52, 55, 60]),
    'G': (31, [47, 50, 55, 59]), 'Gsus4': (31, [48, 50, 55, 60]),
    'Bb': (34, [46, 50, 53, 58]), 'Gm': (43, [50, 55, 58, 62]),
    'Bbmaj7': (34, [45, 50, 53, 58]), 'Dmadd9': (38, [50, 53, 57, 64]), 'Fadd9': (41, [48, 53, 55, 57]), 'Csus2': (36, [48, 50, 55, 60]),
}

# layer -> processing; BAL = loudness of each layer relative to the pad when it plays
PROC = {
    'pad': dict(hp=110, lp=2600), 'pad_dark': dict(hp=90, lp=1100), 'pad_warm': dict(hp=110, lp=2000),
    'strings': dict(hp=170, lp=3400), 'trem': dict(hp=300, lp=4200), 'bass': dict(lp=900),
    'arp': dict(hp=220, lp=7000), 'mallet': dict(hp=160, lp=6000), 'piano': dict(hp=60, lp=4500),
    'kick': dict(), 'perc': dict(hp=3500), 'hb': dict(lp=420), 'drone': dict(lp=650),
    'shim': dict(hp=1200, lp=9000), 'bell': dict(hp=300),
    'pizz': dict(hp=90, lp=5200), 'snap': dict(hp=900, lp=10000), 'tom': dict(lp=2400),
    'brass': dict(hp=120, lp=3000), 'brush': dict(hp=2000, lp=9000), 'rhodes': dict(hp=90, lp=3800),
}
BAL = dict(pad=0, pad_dark=0, pad_warm=0, strings=-1, trem=-9, bass=-4, arp=-3, mallet=-4, piano=-1,
           kick=-9, perc=-15, hb=-6, drone=-3, shim=-13, bell=-7,
           pizz=-3, snap=-13, tom=-7, brass=-3, brush=-17, rhodes=-2)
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


def pizz_note(m, vel, rng, **_):
    """Pizzicato: a short, round pluck for the sneaky walking lines (kept near the centre)."""
    f = float(m2f(m))
    tau0 = 0.38 * (262.0 / f) ** 0.35
    n = nsamp(min(0.9, tau0 * 6.5))
    t = tax(n)
    x = np.zeros(n)
    for k in range(1, int(max(1, min(14, 9000 // f))) + 1):
        tau = tau0 / (1 + 0.6 * (k - 1))
        x += 0.32 ** (k - 1) / k ** 0.7 * np.sin(2 * np.pi * f * k * t) * np.exp(-t / tau)
    x *= ramp_in(n, nsamp(0.004)) * ramp_out(n, nsamp(0.04))
    x /= np.max(np.abs(x)) + 1e-9
    return pan(x * vel, float(np.clip((m - 60) / 40, -0.3, 0.3)) + rng.uniform(-0.05, 0.05))


def rhodes_note(m, vel, hold, rng, **_):
    """A soft electric-piano tone (sine body, a bell partial, gentle tremolo) for the casino lounge."""
    f = float(m2f(m))
    n = nsamp(hold + 0.8)
    t = tax(n)
    x = np.sin(2 * np.pi * f * t) * (0.7 * np.exp(-t / 1.6) + 0.3)
    if 3 * f < 16000:
        x += 0.25 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t / 0.25)
    if 7 * f < 16000:
        x += 0.06 * np.sin(2 * np.pi * 7 * f * t) * np.exp(-t / 0.05)
    x *= 1 + 0.15 * np.sin(2 * np.pi * 4.5 * t + rng.uniform(0, 6.3))
    env = ramp_in(n, nsamp(0.003))
    i = nsamp(hold)
    env[i:] *= np.exp(-(t[i:] - t[i]) / 0.18)
    x *= env * ramp_out(n, nsamp(0.03))
    x /= np.max(np.abs(x)) + 1e-9
    return pan(x * vel, float(np.clip((m - 62) / 30, -0.5, 0.5)) + rng.uniform(-0.1, 0.1))


def fsnap(vel, rng):
    """Finger snap."""
    n = nsamp(0.12)
    t = tax(n)
    x = bp(rng.standard_normal(n), 1800, 6000, 2) * (1 - np.exp(-t / 0.0008)) * np.exp(-t / 0.018)
    x += 0.3 * np.sin(2 * np.pi * 2200 * t) * np.exp(-t / 0.01)
    return pan(x / (np.max(np.abs(x)) + 1e-9) * vel, 0.35)


def tom(m, vel, rng):
    f = float(m2f(m))
    n = nsamp(0.7)
    t = tax(n)
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.5 * np.exp(-t / 0.03))) / SR
    x = np.sin(ph) * np.exp(-t / 0.22) * (1 - np.exp(-t / 0.002))
    x += lp(rng.standard_normal(n), 2500) * np.exp(-t / 0.01) * 0.25
    return pan(x / (np.max(np.abs(x)) + 1e-9) * vel, rng.uniform(-0.3, 0.3))


def brass_note(m, dur, rng, att=0.04, rel=0.5):
    """A soft brass-section chord tone: detuned saw voices, low-passed, quick swell."""
    f = float(m2f(m))
    n = nsamp(dur + rel)
    tab = table(int(max(2, min(30, 9000 // f))), 1.0)
    x = sum(osc(tab, f * 2 ** (c / 1200), n, rng.random()) for c in (-7, 0, 7)) / 3
    x = lp(x, 2600)
    return pan(x * asr(n, nsamp(att), nsamp(dur), 0), rng.uniform(-0.3, 0.3))


def brush(vel, rng):
    n = nsamp(0.22)
    t = tax(n)
    x = bp(rng.standard_normal(n), 2500, 8000, 2) * (1 - np.exp(-t / 0.02)) * np.exp(-t / 0.07)
    return pan(x / (np.max(np.abs(x)) + 1e-9) * vel, -0.2)


INST = dict(pluck=pluck_note, mallet=mallet_note, piano=piano_note, bell=bell_note, pizz=pizz_note)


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


def do_walk(S, chords, rng, beat, layer='pizz', octave=12, gfn=None):
    """Walking bass, one note a beat: root, fifth, octave, and a chromatic step into the next root."""
    for i, (tc, dc, nm) in enumerate(chords):
        b = CH[nm][0] + octave
        nxt = CH[chords[(i + 1) % len(chords)][2]][0] + octave
        steps = max(1, int(round(dc / beat)))
        for j in range(steps):
            m = (nxt - 1 if nxt > b else nxt + 1) if (j == steps - 1 and steps > 2) else b + [0, 7, 12, 7][j % 4]
            t = tc + j * beat
            S.add(layer, pizz_note(m, 0.9 if j % 2 == 0 else 0.72, rng), t + rng.normal(0, 0.004), gfn(t) if gfn else 1.0)


def do_snaps(S, t0, t1, beat, rng, grid, gfn=None):
    t, k = snap(t0, grid, beat)
    while t < t1 - 1e-6:
        if k % 4 in (1, 3):
            S.add('snap', fsnap(rng.uniform(0.85, 1.0), rng), t + rng.normal(0, 0.004), gfn(t) if gfn else 1.0)
        t += beat
        k += 1


def do_brush(S, t0, t1, beat, rng, grid, swing=0.33, gfn=None):
    t, k = snap(t0, grid, beat / 2)
    while t < t1 - 1e-6:
        tt = t + (swing * beat / 2 if k % 2 else 0)
        S.add('brush', brush((1.0 if k % 2 == 0 else 0.6) * rng.uniform(0.8, 1.0), rng), tt, gfn(t) if gfn else 1.0)
        t += beat / 2
        k += 1


def do_comp(S, chords, rng, beat, gfn=None, vel=0.45):
    """Lounge comping on the electric piano: a short chord on the 'and' of two, a longer one on four."""
    for tc, dc, nm in chords:
        for off, hold in ((1.66, 0.5), (3.0, 0.9)):
            t = tc + off * beat
            if t >= tc + dc - 0.05:
                continue
            for m in sorted(CH[nm][1])[1:]:
                S.add('rhodes', rhodes_note(m + 12, vel * rng.uniform(0.9, 1.05), hold * beat, rng),
                      t + rng.normal(0, 0.006), gfn(t) if gfn else 1.0)


def stab(S, t, nm, rng, dur=1.6, g=1.0, strings=True, piano=True, bass=True, brass=False, bell=None):
    """A full-band chord hit at t."""
    b, ps = CH[nm]
    for m in ps:
        S.add('pad', pad_note(m, dur, rng, att=0.03, rel=dur), t, g)
    if strings:
        for m in sorted(ps)[1:]:
            S.add('strings', strings_note(m + 12, dur, rng, att=0.15, rel=dur), t, g)
    if piano:
        for m in [b + 12] + sorted(ps)[1:]:
            S.add('piano', piano_note(m, 0.7, dur, rng), t, g)
    if bass:
        S.add('bass', bass_note(b, dur, rng), t, g)
    if brass:
        for m in sorted(ps)[1:]:
            S.add('brass', brass_note(m, dur * 0.5, rng), t, g)
    if bell:
        for i, m in enumerate(bell):
            S.add('bell', bell_note(m, 0.65, rng), t + 0.12 * i, g)


def at_chord(chords, t):
    return [c for c in chords if c[0] <= t + 1e-6][-1][2]



# ---------------------------------------------------------------- the score
import json
import os

BPM = 52
BEAT = 60 / BPM
BAR = 4 * BEAT
PROG = {
    'night': ['Dm', 'Bbmaj7', 'F', 'Csus2'],
    'dark': ['Dm', 'Gm', 'Dm', 'A'],
    'warm': ['F', 'Csus2', 'Dmadd9', 'Bbmaj7'],
    'dawn': ['Fadd9', 'C', 'Dm', 'Bb'],
}
SCALE = [62, 64, 65, 67, 69, 70, 72, 74, 76, 77]          # D minor / F major, piano register


def calm(name, T0, T1, prog, target, piano=0.35, strings=False, drone_on=False, shim=False, fin=3.0, fout=3.0, seed=0):
    rng = np.random.default_rng(seed)
    S = Sec(name, T0, T1, target, fin=(T0, T0 + fin) if fin else None, fout=(T1 - fout, T1) if fout else None, tail=6.0)
    chords = cyc(T0, T1, BAR, PROG[prog], 2)
    for tc, dc, nm in chords:
        b, ps = CH[nm]
        for m in ps:
            S.add('pad', pad_note(m, dc, rng, att=3.0, rel=4.0, voices=3, det=7.0, nh=8, roll=1.6), tc)
        S.add('pad_dark', pad_note(b + 12, dc, rng, att=3.0, rel=4.0, voices=2, det=5.0, nh=6, roll=1.8), tc)
        if strings:
            for m in sorted(ps)[2:]:
                S.add('strings', strings_note(m + 12, dc, rng, att=3.5, rel=4.0), tc)
        # sparse piano: a few chord or scale tones per chord, gently placed on slow beats
        t = tc + BEAT * rng.integers(0, 2)
        while t < tc + dc - BEAT:
            if rng.random() < piano:
                pool = [m + 12 for m in ps] + SCALE
                m = int(rng.choice(pool))
                while m > 79:
                    m -= 12
                S.add('piano', piano_note(m, rng.uniform(0.28, 0.42), BEAT * 1.8, rng), t + rng.normal(0, 0.01))
                if rng.random() < 0.25:
                    S.add('piano', piano_note(m - (3 if rng.random() < .5 else 4), rng.uniform(0.22, 0.32), BEAT, rng), t + BEAT * .5)
            t += BEAT * (2 if rng.random() < 0.7 else 3)
    if drone_on:
        S.add('drone', drone([38, 45], T1 - T0, rng, att=4.0, rel=4.0), T0)
    if shim:
        S.add('shim', shimmer([74, 81], T1 - T0, rng, att=4.0, rel=4.0), T0)
    return S


def plan(TL):
    st = {s['id']: s['start'] for s in TL['segments']}
    ti = TL['segments'][0]['title']
    ec = TL['end_card']
    X = 1.5
    return [
        ('open', 0.0, ti['start'] + X, 'night', -36, dict(piano=0.25, drone_on=True, fin=2.5)),
        ('title', ti['start'] - X, st['s02'] + X, 'warm', -31, dict(piano=0.6, shim=True)),
        ('mountain', st['s02'] - X, st['s03'] + X, 'night', -36, dict(piano=0.3)),
        ('chase', st['s03'] - X, st['s04'] + X, 'dark', -36, dict(piano=0.2, drone_on=True)),
        ('boy', st['s04'] - X, st['s05'] + X, 'warm', -35, dict(piano=0.4, strings=True)),
        ('call1', st['s05'] - X, st['s06'] + X, 'night', -36, dict(piano=0.35)),
        ('report', st['s06'] - X, st['s07'] + X, 'dark', -36, dict(piano=0.2, drone_on=True)),
        ('river', st['s07'] - X, st['s08'] + X, 'night', -36, dict(piano=0.25, shim=True, drone_on=True)),
        ('race', st['s08'] - X, st['s09'] + X, 'dark', -36, dict(piano=0.2, drone_on=True)),
        ('call2', st['s09'] - X, st['s10'] + X, 'night', -36, dict(piano=0.25, drone_on=True)),
        ('blanket', st['s10'] - X, st['s11'] + X, 'warm', -35, dict(piano=0.4, strings=True, shim=True)),
        ('dawn', st['s11'] - X, st['s12'] + X, 'dawn', -35, dict(piano=0.45, strings=True)),
        ('close', st['s12'] - X, ec['end'], 'warm', -33, dict(piano=0.45, strings=True, shim=True, fout=ec['end'] - ec['start'])),
    ]


def render_music(total, seed=2026, log=print, TL=None):
    from dsp import make_ir, reverb
    if TL is None:
        TL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'timeline.json')))
    N = nsamp(total)
    bus = np.zeros((2, N + nsamp(10)))
    for i, (nm, a, b, prog, target, kw) in enumerate(plan(TL)):
        S = calm(nm, a, min(b, total), prog, target, seed=seed + i, **kw)
        add_at(bus, S.render(), S.T0)
        log(f'  music {nm:<9} {a:7.2f}-{b:7.2f}s  {prog:<5} layers={sorted(S.L)}')
    ir = make_ir(rt60=3.4, predelay=0.03, damp_hz=(7000, 1400), seed=3)
    wet = reverb(bus, ir, wet=0.35, dry=1.0, hp_hz=200)
    out = hp(wet[:, :N], 30)
    # the score is gone by the end: a final 10 s fade to silence
    t = np.arange(N) / SR
    u = np.clip((t - (total - 10.0)) / 10.0, 0, 1)
    return out * (0.5 + 0.5 * np.cos(np.pi * u))


# ---------------------------------------------------------------- ambience beds
def _bed_wind(n, rng):
    from dsp import tv_band
    t = tax(n)
    fc = 300 + 160 * np.sin(2 * np.pi * 0.05 * t + rng.uniform(0, 6)) + 60 * np.sin(2 * np.pi * 0.13 * t)
    x = np.vstack([tv_band(rng.standard_normal(n), fc, bw_oct=1.5), tv_band(rng.standard_normal(n), fc * 1.1, bw_oct=1.5)])
    return x * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t + 1.0) ** 2)


def _bed_water(n, rng):
    from dsp import tv_band
    t = tax(n)
    fc = 650 + 250 * np.sin(2 * np.pi * 0.3 * t) ** 2
    x = np.vstack([tv_band(rng.standard_normal(n), fc, bw_oct=1.1), tv_band(rng.standard_normal(n), fc * 1.15, bw_oct=1.1)])
    return x * (0.55 + 0.45 * np.sin(2 * np.pi * 0.45 * t + rng.uniform(0, 6)) ** 2)


def _bed_crickets(n, rng):
    out = np.zeros((2, n))
    for k in range(4):
        f, p = rng.uniform(3900, 4700), rng.uniform(-0.7, 0.7)
        period, t = rng.uniform(0.9, 1.6), rng.uniform(0, 1)
        m = nsamp(0.14)
        tk = tax(m)
        burst = np.sin(2 * np.pi * f * tk) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * tk - np.pi / 2)) * np.hanning(m)
        while t < n / SR - 0.2:
            i = nsamp(t)
            g = rng.uniform(0.4, 1.0) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.03 * t + k))
            out[:, i:i + m] += pan(burst, p)[:, :n - i] * g
            t += period * rng.uniform(0.85, 1.15)
    return lp(out, 6000)


def _bed_fire(n, rng):
    t = tax(n)
    x = lp(rng.standard_normal((2, n)), 450, 2) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.6 * t))
    for _ in range(int(n / SR * 2.2)):
        i = int(rng.integers(0, n - nsamp(0.04)))
        m = nsamp(0.03)
        x[:, i:i + m] += bp(rng.standard_normal(m), 700, 2400, 2) * np.hanning(m) * rng.uniform(0.6, 1.8)
    return x


BEDS = dict(wind=(_bed_wind, -44), water=(_bed_water, -43), crickets=(_bed_crickets, -50), fire=(_bed_fire, -45))


def amb_ranges(TL):
    st = {s['id']: s['start'] for s in TL['segments']}
    ec = TL['end_card']
    return {
        'crickets': [(0, st['s02'] + 2), (st['s02'] + 14, st['s02'] + 30), (st['s04'] + 6, st['s04'] + 22),
                     (st['s06'] - 1, st['s06'] + 7), (st['s07'] - 1, st['s08'] + 11), (st['s08'] + 20, st['s08'] + 28),
                     (st['s09'] + 25, st['s11'] + 1), (st['s11'] + 18, st['s11'] + 27), (st['s12'] - 1, ec['end'])],
        'wind': [(3, 12), (st['s02'] - 6, st['s02'] + 1), (st['s02'] + 10, st['s02'] + 30), (st['s06'] - 1, st['s06'] + 7),
                 (st['s08'] + 20, st['s08'] + 28), (st['s09'] + 25, st['s09'] + 46), (ec['start'] - 1, ec['end'])],
        'water': [(st['s07'] - 1, st['s08'] + 11), (st['s10'] + 33, st['s10'] + 38), (st['s10'] + 45, st['s11'] + 1),
                  (st['s11'] + 26, st['s12'] + .5)],
        'fire': [(10.5, st['s01'] + 36), (st['s09'] + 46, st['s10'] + 27), (st['s10'] + 39, st['s10'] + 46)],
    }


def render_ambience(total, TL, seed=7, log=print):
    N = nsamp(total)
    bus = np.zeros((2, N))
    for k, rngs in amb_ranges(TL).items():
        fn, level = BEDS[k]
        rng = np.random.default_rng(seed + len(k))
        for a, b in rngs:
            a, b = max(0.0, a), min(total, b)
            n = nsamp(b - a)
            if n <= nsamp(1):
                continue
            x = fn(n, rng)
            x = x * db(level - lufs(x))
            fade = min(2.5, (b - a) / 3)
            e = np.ones(n)
            nf = nsamp(fade)
            e[:nf] = 0.5 - 0.5 * np.cos(np.pi * np.arange(nf) / nf)
            e[n - nf:] *= 0.5 + 0.5 * np.cos(np.pi * np.arange(nf) / nf)
            i = nsamp(a)
            bus[:, i:i + n] += (x * e)[:, :N - i]
        log(f'  ambience {k:<8} {len(rngs)} ranges at {level} LUFS')
    t = np.arange(N) / SR
    u = np.clip((t - (total - 6.0)) / 6.0, 0, 1)
    return bus * (0.5 + 0.5 * np.cos(np.pi * u))
