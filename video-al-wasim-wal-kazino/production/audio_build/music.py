"""Original score for «الوسيم والكازينو», synthesized note by note (no samples, no loops from elsewhere).

Arc: an ironic hook -> a sneaky pizzicato walk for the too-handsome officer -> the strange report rising
into the neon title -> a mystery groove for the taxi driver's story -> the shock in the boot -> a
sleepless night -> the inquiry -> the first raid and the warehouse -> the confession -> planning the
impossible raid -> fog at dawn, seconds of action and a triumphant haul -> the casino lounge (the big
fish, the secret source, a month of Thursdays) -> the dealer's testimony -> zero hour, the taxi scare,
the cool dealer -> three hours pressing a remote, silence, the chirp -> joy and a dance -> the verdict,
the rule and the knockout -> a warm outro and the neon end card.
Key centre A minor; the joyful and triumphant moments turn to C major."""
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
def sec_hook(rng):
    """s01: ironic and sneaky: a low drone and a ticking pizzicato figure; the beat lands after the shatter."""
    S = Sec('hook', 0.0, 12.4, -22.5, fin=(0.0, 0.05), fout=(11.7, 12.4))
    beat, bar = 0.6, 2.4
    S.add('drone', drone([33, 45], 10.5, rng, att=1.2, rel=1.5), 0.0)
    ch = chords_from(0.3, bar, [('Am', 2), ('F', 1), ('E7', 1)]) + [(9.9, 1.15, 'Am')]
    do_pad(S, ch, rng, att=0.8, rel=1.2, gfn=lambda t: 0.75)
    for k, t in enumerate(np.arange(0.3, 11.0, beat / 2)):
        ps = pool_for(at_chord(ch, t), 12, 'arp')
        m = ps[[0, 2, 1, 2, 3, 2, 1, 2][k % 8] % len(ps)]
        S.add('pizz', pizz_note(m, 0.85 if k % 2 == 0 else 0.6, rng), t, float(np.interp(t, [0.3, 4.8, 11], [0.55, 0.8, 1.0])))
    do_bass(S, ch[1:], rng, beat, 'quarter')
    do_kick(S, 5.1, 11.0, beat, (0, 2), rng=rng, grid=0.3)
    do_perc(S, 7.5, 11.0, beat / 2, rng=rng, kind='hat', grid=0.3)
    stab(S, 11.06, 'Am', rng, dur=1.2, g=0.8)
    return S


def sec_officer(rng):
    """s02: the too-handsome officer: a sneaky pizzicato walk with finger snaps; a comic stop on the dealer's line."""
    S = Sec('officer', 11.9, 32.1, -23, fin=(11.9, 12.6), fout=(31.2, 32.1))
    beat = 60 / 104
    ch = cyc(12.5, 31.5, 4 * beat, ['Am', 'Am', 'Dm', 'E7'], 1)
    stop = lambda t: 0.0 if 22.95 <= t < 24.3 else 1.0  # noqa: E731  «اتكل على الله يا واد من هنا!»
    do_pad(S, ch, rng, att=0.6, rel=1.0, gfn=lambda t: 0.55 * stop(t))
    do_walk(S, ch, rng, beat, gfn=stop)
    do_snaps(S, 12.5, 31.0, beat, rng, grid=12.5, gfn=stop)
    do_arp(S, ch, rng, beat, sub=1, pattern=(3, 2, 1, 0), inst='mallet', layer='mallet', t_from=17.7, gfn=stop, vel=(0.7, 0.5))
    S.add('pizz', pizz_note(45, 1.0, rng), 24.25)
    S.add('pizz', pizz_note(33 + 12, 1.0, rng), 24.25)
    return S


def sec_office(rng):
    """s03: a bored officer at his desk; the informant comes in; the strange report rises into the title."""
    S = Sec('office', 31.6, 49.4, -23.5, fin=(31.6, 32.5), cut=49.32, bal={'piano': -2})
    ch1 = chords_from(32.2, 3.0, [('Dm9', 1), ('Am9', 1), ('Fmaj7', 1), ('E7', 1)])
    do_pad(S, ch1, rng, layer='pad_warm', att=1.4, rel=1.8)
    for tc, dc, nm in ch1:
        S.add('piano', piano_note(sorted(CH[nm][1])[-1] + 12, 0.42, dc * 0.8, rng), tc + 0.02)
        S.add('piano', piano_note(CH[nm][0] + 12, 0.38, dc * 0.8, rng), tc)
    S.add('trem', strings_note(76, 6.3, rng, att=2.5, rel=0.6, trem=7.0), 37.7)
    do_bass(S, [(40.4, 3.8, 'Am')], rng, 0.5, 'eighth', gfn=ramp([40.4, 44.2], [0.45, 0.8]))
    ch2 = [(44.2, 2.4, 'Bb'), (46.6, 2.7, 'E')]
    up = ramp([44.2, 49.3], [0.8, 1.3])
    do_pad(S, ch2, rng, att=0.4, rel=0.8, gfn=up)
    do_strings(S, ch2, rng, att=1.2, rel=0.5, gfn=up)
    do_bass(S, ch2, rng, 0.5, 'eighth', gfn=up)
    do_kick(S, 44.3, 49.25, 0.5, (0, 1, 2, 3), rng=rng, grid=44.3)
    return S


def sec_title(rng):
    """Title card: a wide A minor hit under the neon, ringing out into the taxi story."""
    S = Sec('title', 49.3, 55.0, -20.5, fin=(49.3, 49.32), fout=(53.6, 55.0), bal={'bell': -6})
    stab(S, 49.49, 'Am', rng, dur=3.8, bell=[69, 76, 81])
    S.add('drone', drone([33, 45], 3.5, rng, att=0.05, rel=2.0), 49.49)
    S.add('shim', shimmer([81, 88], 3.5, rng, att=0.6, rel=2.0), 49.6)
    return S


def sec_driver(rng):
    """s04: the taxi driver's strange story: a curious, steady mystery groove."""
    S = Sec('driver', 52.7, 73.0, -23, fin=(52.7, 53.7), fout=(72.3, 73.0))
    beat = 60 / 92
    ch = cyc(53.0, 73.0, 4 * beat, ['Am', 'F', 'Dm', 'E'], 2)
    do_pad(S, ch, rng, att=1.2, rel=1.6)
    do_bass(S, ch, rng, beat, 'quarter', gfn=lambda t: 0.85)
    do_arp(S, ch, rng, beat, sub=1, pattern=(0, 2, 1, 3), inst='mallet', layer='mallet', t_from=55.6)
    do_kick(S, 58.2, 72.4, beat, (0,), rng=rng, grid=53.0)
    do_perc(S, 63.4, 72.4, beat / 2, rng=rng, grid=53.0)
    return S


def sec_petrol(rng):
    """s05: a week, two, three... fate steps in; the flat tyre; the shock in the boot."""
    S = Sec('petrol', 72.5, 96.3, -22, fin=(72.5, 72.6), cut=96.2, bal={'hb': -4, 'drone': -2})
    for t, m in [(72.8, 57), (73.15, 60), (74.4, 64)]:
        S.add('pizz', pizz_note(m, 0.9, rng), t)
        S.add('piano', piano_note(m + 12, 0.5, 0.8, rng), t)
    S.add('trem', strings_note(70, 3.2, rng, att=2.0, rel=0.3, trem=7.5), 74.5)
    S.add('pad_dark', pad_note(46, 3.2, rng, att=2.0, rel=0.4), 74.5)
    beat, bar = 0.475, 1.9
    ch = chords_from(77.73, bar, [('Am', 1), ('Bb', 1), ('Am', 1), ('Bb', 1), ('E', 1)])
    up = ramp([77.73, 87.2], [0.75, 1.15])
    do_pad(S, ch, rng, layer='pad_dark', att=0.4, rel=0.6, gfn=up)
    do_bass(S, ch, rng, beat, 'eighth', gfn=up)
    do_perc(S, 81.6, 87.2, beat / 4, rng=rng, kind='hat', grid=77.73, gfn=up)
    do_kick(S, 79.6, 87.2, beat, (0, 2), rng=rng, grid=77.73, gfn=up)
    for m in (45, 46, 52):
        S.add('pad_dark', pad_note(m, 7.6, rng, att=0.05, rel=1.2), 87.31)
    S.add('drone', drone([33, 34], 8.0, rng, att=0.1, rel=1.0), 87.31)
    for t in np.arange(88.0, 95.4, 0.85):
        S.add('hb', heartbeat(rng), t, float(np.interp(t, [88, 92, 95.4], [0.6, 0.9, 1.0])))
    return S


def sec_night(rng):
    """s06: the terrified driver; a sleepless night; next morning he runs to the anti-narcotics office."""
    S = Sec('night', 95.9, 112.3, -23, fin=(95.9, 96.7), fout=(111.5, 112.3), bal={'hb': -5})
    ch = chords_from(96.6, 2.5, [('Dm', 1), ('Bb', 1), ('Gm', 1), ('A', 1)])
    do_pad(S, ch, rng, layer='pad_dark', att=1.0, rel=1.5)
    do_bass(S, ch, rng, 1.0, 'whole', gfn=lambda t: 0.75)
    for t in np.arange(97.0, 106.4, 1.05):
        S.add('hb', heartbeat(rng), t, 0.8)
    S.add('piano', piano_note(74, 0.4, 2.0, rng), 104.5)
    S.add('piano', piano_note(70, 0.35, 2.0, rng), 105.7)
    beat = 0.5
    ch2 = chords_from(106.6, 2.0, [('F', 1), ('C', 1), ('Dm', 1), ('E', 1)])
    up = ramp([106.6, 111.5], [0.75, 1.05])
    do_pad(S, ch2, rng, att=0.3, rel=0.8, gfn=up)
    do_bass(S, ch2, rng, beat, 'eighth', gfn=up)
    do_arp(S, ch2, rng, beat, sub=2, inst='pluck', layer='arp', gfn=up, t_from=107.0)
    do_kick(S, 108.0, 111.9, beat, (0, 2), rng=rng, grid=106.6, gfn=up)
    return S


def sec_inquiry(rng):
    """s07: Wael's chance, the inquiries... and the second surprise: a poor family man with no record."""
    S = Sec('inquiry', 111.6, 129.0, -23, fin=(111.6, 112.1), fout=(128.2, 129.0))
    beat = 0.6
    ch = chords_from(112.0, 2.4, [('Am', 1), ('C', 1), ('G', 1), ('E', 1)])
    do_pad(S, ch, rng, att=0.6, rel=1.0)
    do_bass(S, ch, rng, beat, 'quarter')
    do_arp(S, ch, rng, beat, sub=2, inst='pluck', layer='arp', bright=0.55)
    do_kick(S, 112.0, 121.4, beat, (0, 2), rng=rng, grid=112.0)
    do_perc(S, 116.8, 121.4, beat / 2, rng=rng, grid=112.0)
    ch2 = chords_from(121.75, 1.6, [('F', 1), ('C/E', 1), ('Dm7', 1), ('E7', 1)])
    do_pad(S, ch2, rng, layer='pad_warm', att=0.5, rel=1.0, gfn=lambda t: 0.8)
    do_walk(S, ch2, rng, 0.4)
    S.add('bell', bell_note(76, 0.5, rng), 127.3)
    return S


def sec_raid1(rng):
    """s08-s09: the warrant and the wait; the taxi; officers on every side; then the warehouse, find by find."""
    S = Sec('raid1', 128.8, 155.1, -21.5, fin=(128.8, 129.4), fout=(154.2, 155.1), bal={'tom': -6})
    bar = 2.26
    beat = bar / 4
    ch = chords_from(129.1, bar, [('Dm', 1), ('Bb', 1), ('Gm', 1), ('Esus4', 1), ('A', 1)])
    up = ramp([129.1, 140.3], [0.7, 1.1])
    do_pad(S, ch, rng, layer='pad_dark', att=0.8, rel=0.8, gfn=up)
    do_bass(S, ch, rng, beat, 'eighth', gfn=up)
    S.add('trem', strings_note(74, 5.8, rng, att=2.0, rel=0.3, trem=8.0), 134.5)
    do_kick(S, 136.5, 140.3, beat, (0, 2), rng=rng, grid=129.1, gfn=up)
    b2 = 0.45
    ch2 = chords_from(140.4, 4 * b2, [('Dm', 1), ('Bb', 1)])
    do_pad(S, ch2, rng, att=0.05, rel=0.5)
    do_strings(S, ch2, rng, att=0.1, rel=0.4)
    do_bass(S, ch2, rng, b2, 'eighth')
    do_kick(S, 140.4, 144.0, b2, (0, 1, 2, 3), rng=rng, grid=140.4)
    for i, t in enumerate(np.arange(140.4, 144.0, b2 / 2)):
        if i % 4 in (1, 3):
            S.add('tom', tom([45, 43, 40][i % 3], 0.7, rng), t)
    finds = [(144.59, 'Dm'), (145.78, 'Bb'), (147.2, 'Gm'), (148.6, 'C'), (150.6, 'A'), (152.2, 'Dm')]
    for i, (t, nm) in enumerate(finds):
        d = (finds[i + 1][0] - t) if i + 1 < len(finds) else 2.6
        stab(S, t, nm, rng, dur=d, g=0.85, piano=(i % 2 == 0))
        S.add('kick', kick(1.0, rng), t)
    return S


def sec_confess(rng):
    """s10: the confession: a calm narrative; the Alexandrian dealer and his casino bring the lounge in."""
    S = Sec('confess', 154.9, 184.6, -23.5, fin=(154.9, 155.7), fout=(183.4, 184.5), bal={'piano': -1})
    ch = chords_from(155.2, 3.2, [('Am9', 1), ('Fmaj7', 1), ('Dm9', 1), ('E7', 1), ('Am9', 1)])
    do_pad(S, ch, rng, layer='pad_warm', att=1.2, rel=1.6)
    do_bass(S, ch, rng, 0.8, 'whole', gfn=lambda t: 0.8)
    do_arp(S, ch, rng, 0.8, sub=1, pattern=(0, 2, 1, 3), inst='piano', layer='piano', pool='piano', vel=(0.45, 0.36))
    beat = 60 / 84
    ch2 = chords_from(171.7, 4 * beat, [('Am9', 1), ('Dm9', 1), ('Fmaj7', 1), ('E7', 1)])
    do_pad(S, ch2, rng, att=0.8, rel=1.2, gfn=lambda t: 0.8)
    do_walk(S, ch2, rng, beat, gfn=lambda t: 0.9)
    do_brush(S, 174.0, 182.8, beat, rng, grid=171.7)
    do_comp(S, ch2, rng, beat)
    return S


def sec_plan(rng):
    """s11: a raid inside a crowded market is a security impossibility; three agencies; the dawn plan."""
    S = Sec('plan', 184.2, 209.6, -22.5, fin=(184.2, 184.45), fout=(208.7, 209.6), bal={'hb': -5})
    beat, bar = 0.6, 2.4
    ch = chords_from(184.4, bar, [('Dm', 1), ('Bb', 1), ('Dm', 1), ('A', 1)])
    do_pad(S, ch, rng, layer='pad_dark', att=0.4, rel=0.8)
    do_bass(S, ch, rng, beat, 'eighth')
    do_perc(S, 186.0, 194.4, beat / 4, rng=rng, kind='hat', grid=184.4)
    do_kick(S, 186.8, 194.4, beat, (0,), rng=rng, grid=184.4)
    S.add('trem', strings_note(81, 4.0, rng, att=0.3, rel=0.6, trem=8), 194.6)
    S.add('drone', drone([38, 45], 4.0, rng, att=0.1, rel=1.0), 194.6)
    for t in (195.2, 196.1, 197.0, 197.9):
        S.add('hb', heartbeat(rng), t, 0.9)
    ch2 = chords_from(198.8, bar, [('Dm', 1), ('F', 1), ('C', 1)])
    up = ramp([198.8, 206.0], [0.75, 1.1])
    do_pad(S, ch2, rng, att=0.3, rel=0.8, gfn=up)
    do_strings(S, ch2, rng, att=0.5, rel=0.8, gfn=up)
    do_bass(S, ch2, rng, beat, 'eighth', gfn=up)
    do_kick(S, 198.8, 205.9, beat, (0, 2), rng=rng, grid=198.8, gfn=up)
    do_perc(S, 201.2, 205.9, beat / 2, rng=rng, grid=198.8, gfn=up)
    stab(S, 206.07, 'A', rng, dur=2.6, g=0.9)
    return S


def sec_fog(rng):
    """s12: fog at dawn and a long wait; a lorry, whistling kids, bags thrown; silence on «اصبروا»."""
    S = Sec('fog', 208.9, 231.0, -23, fin=(208.9, 210.0), cut=229.95, bal={'hb': -6, 'shim': -10})
    S.add('drone', drone([33, 40], 6.5, rng, att=2.0, rel=1.5), 209.0)
    S.add('shim', shimmer([76, 81, 83], 6.5, rng, att=2.0, rel=1.5), 209.3)
    for t in np.arange(210.0, 214.8, 1.2):
        S.add('hb', heartbeat(rng), t, 0.7)
    beat = 0.5
    ch = chords_from(214.9, 2.0, [('Am', 1), ('F', 1), ('Am', 1), ('E', 1)] * 2)
    up = ramp([214.9, 229.9], [0.65, 1.15])
    do_pad(S, ch, rng, layer='pad_dark', att=0.3, rel=0.6, gfn=up)
    do_bass(S, ch, rng, beat, 'eighth', gfn=up)
    do_perc(S, 219.0, 229.9, beat / 4, rng=rng, kind='hat', grid=214.9, gfn=up)
    do_kick(S, 222.9, 229.9, beat, (0, 2), rng=rng, grid=214.9, gfn=up)
    S.add('trem', strings_note(76, 6.0, rng, att=3.0, rel=0.2, trem=8), 224.0, 0.9)
    return S


def sec_haul(rng):
    """s13: «اصبروا... واضبط!»: seconds of action, then the haul: more than a ton in one strike."""
    S = Sec('haul', 231.4, 247.4, -21, fin=(231.4, 231.45), fout=(246.6, 247.35), bal={'tom': -5})
    beat = 60 / 128
    ch = chords_from(231.55, 4 * beat, [('Am', 1), ('F', 1), ('G', 1), ('E', 1)])
    do_pad(S, ch, rng, att=0.03, rel=0.4)
    do_strings(S, ch, rng, att=0.08, rel=0.3)
    do_bass(S, ch, rng, beat, 'eighth')
    do_kick(S, 231.55, 238.5, beat, (0, 1, 2, 3), rng=rng, grid=231.55)
    do_perc(S, 231.55, 238.5, beat / 2, rng=rng, kind='hat', grid=231.55)
    for i, t in enumerate(np.arange(231.55, 238.5, beat)):
        if i % 4 == 3:
            S.add('tom', tom(41, 0.8, rng), t + beat / 2)
    S.add('trem', strings_note(76, 4.5, rng, att=1.5, rel=0.2, trem=9), 238.6)
    do_pad(S, [(238.5, 4.6, 'Esus4')], rng, att=1.0, rel=0.3, gfn=lambda t: 0.8)
    do_kick(S, 239.5, 243.0, beat, (0, 2), rng=rng, grid=238.5)
    stab(S, 243.14, 'C', rng, dur=1.9, brass=True, bell=[72, 76, 79, 84])
    stab(S, 245.1, 'C', rng, dur=2.0, g=0.9, brass=True)
    return S


def sec_fish(rng):
    """s14 opening: the big fish from Alexandria glides in under water."""
    S = Sec('fish', 247.0, 258.2, -23, fin=(247.0, 247.3), fout=(257.2, 258.2))
    S.add('drone', drone([33, 45], 9.5, rng, att=0.6, rel=2.0), 247.09)
    S.add('shim', shimmer([69, 76, 81], 9.0, rng, att=1.0, rel=2.0), 247.3)
    for t, m in [(249.1, 57), (250.3, 60), (251.9, 64), (253.0, 63), (254.3, 62), (255.7, 60)]:
        S.add('mallet', mallet_note(m, 0.55, rng), t)
    return S


LB = 60 / 84


def sec_lounge(rng):
    """s14-s15: the casino lounge: the secret source, the instructions, a month of Thursdays,
    his boasting, the two cartons and his unforgettable price list."""
    S = Sec('lounge', 256.9, 299.8, -22.5, fin=(256.9, 257.6), fout=(299.0, 299.8), bal={'strings': -4})
    ch = cyc(257.3, 298.4, 4 * LB, ['Am9', 'Dm9', 'Fmaj7', 'E7'], 1)
    do_pad(S, ch, rng, att=0.8, rel=1.2, gfn=lambda t: 0.7)
    do_walk(S, ch, rng, LB)
    do_brush(S, 257.3, 298.2, LB, rng, grid=257.3)
    do_snaps(S, 262.5, 298.2, LB, rng, grid=257.3)
    do_comp(S, ch, rng, LB)
    for i, m in enumerate([76, 74, 72, 71]):
        S.add('rhodes', rhodes_note(m, 0.5, 0.6, rng), 259.3 + 0.36 * i)
    do_strings(S, [c for c in ch if c[0] >= 276.0], rng, att=1.5, top_only=True)
    for m in CH['Am9'][1]:
        S.add('rhodes', rhodes_note(m + 12, 0.55, 1.4, rng), 298.21)
    S.add('bell', bell_note(81, 0.5, rng), 298.3)
    return S


def sec_testimony(rng):
    """s16: «ليه؟» — he swears (the music stops dead), then a quiet salute to the officers at night checkpoints."""
    S = Sec('testimony', 299.6, 319.2, -23, fin=(299.6, 300.0), fout=(318.3, 319.2))
    S.add('rhodes', rhodes_note(64, 0.5, 0.8, rng), 300.2)
    S.add('rhodes', rhodes_note(71, 0.45, 0.5, rng), 300.95)
    ch = chords_from(303.3, 2.4, [('F', 1), ('C/E', 1), ('Dm', 1), ('Bb', 1), ('F', 1)])
    do_pad(S, ch, rng, layer='pad_warm', att=1.0, rel=1.4)
    do_strings(S, ch, rng, att=1.2, gfn=ramp([303.3, 314.6], [0.5, 0.9]))
    do_bass(S, ch, rng, 0.6, 'whole', gfn=lambda t: 0.8)
    do_arp(S, ch, rng, 0.6, sub=2, pattern=(0, 1, 2, 3, 4, 3, 2, 1), inst='piano', layer='piano', pool='piano',
           vel=(0.5, 0.4), t_from=307.7)
    stab(S, 314.61, 'C', rng, dur=2.3, g=0.9, bell=[72, 76, 79])
    stab(S, 316.9, 'F', rng, dur=2.0, g=0.8)
    return S


def sec_zero(rng):
    """s17: zero hour: a ticking heist groove; a dead stop on the one problem; two officers posing as
    customers; the briefcase; «تمام... هقوم أحط الفلوس في العربية»."""
    S = Sec('zero', 318.9, 346.2, -22.5, fin=(318.9, 319.0), fout=(345.4, 346.2))
    stab(S, 319.06, 'Am', rng, dur=2.0, g=0.8)
    beat, bar = 0.625, 2.5
    g1 = [(319.7, 2.5, 'Am'), (322.2, 1.2, 'E')]
    do_pad(S, g1, rng, layer='pad_dark', att=0.3, rel=0.5)
    do_bass(S, g1, rng, beat, 'eighth')
    do_perc(S, 319.7, 323.3, beat / 4, rng=rng, kind='hat', grid=319.7)
    S.add('pad_dark', pad_note(53, 4.6, rng, att=0.4, rel=0.6), 323.43)
    S.add('pad_dark', pad_note(57, 4.6, rng, att=0.4, rel=0.6), 323.43)
    for t, m in [(324.6, 69), (325.3, 72), (326.1, 76), (326.9, 77)]:
        S.add('mallet', mallet_note(m, 0.5, rng), t)
    g2 = cyc(328.1, 337.0, bar, ['Am', 'F', 'Dm', 'E7'], 1)
    do_pad(S, g2, rng, layer='pad_dark', att=0.3, rel=0.6)
    do_walk(S, g2, rng, beat)
    do_perc(S, 328.1, 336.9, beat / 4, rng=rng, kind='hat', grid=328.1)
    do_kick(S, 328.1, 336.9, beat, (0, 2), rng=rng, grid=328.1)
    S.add('trem', strings_note(76, 3.4, rng, att=0.8, rel=0.3, trem=8), 337.0)
    S.add('pad_dark', pad_note(45, 3.4, rng, att=0.8, rel=0.4), 337.0)
    g3 = chords_from(340.5, bar, [('Dm9', 1), ('E7', 1)])
    do_pad(S, g3, rng, att=0.5, rel=0.8, gfn=lambda t: 0.8)
    do_walk(S, g3, rng, beat)
    return S


def sec_taxi(rng):
    """s18: he spots the officers; he waves at a taxi (if he gets in, it's all ruined); they jump him;
    then he plays it cool, with nothing in his pocket but a Mercedes key."""
    S = Sec('taxi', 345.6, 372.8, -21.5, fin=(345.6, 346.0), fout=(371.9, 372.8), bal={'tom': -5})
    stab(S, 347.34, 'Dm', rng, dur=1.0, g=0.8)
    beat = 60 / 132
    ch = chords_from(347.9, 4 * beat, [('Dm', 1), ('Bb', 1), ('Dm', 1), ('Bb', 1), ('Gm', 1)])
    up = ramp([347.9, 356.6], [0.75, 1.2])
    do_pad(S, ch, rng, att=0.1, rel=0.4, gfn=up)
    do_strings(S, ch, rng, att=0.15, rel=0.3, gfn=up)
    do_bass(S, ch, rng, beat, 'eighth', gfn=up)
    do_kick(S, 349.5, 356.5, beat, (0, 1, 2, 3), rng=rng, grid=347.9, gfn=up)
    do_perc(S, 350.6, 356.5, beat / 2, rng=rng, kind='hat', grid=347.9, gfn=up)
    stab(S, 357.5, 'A', rng, dur=1.2)
    b2 = 60 / 90
    ch2 = chords_from(361.7, 4 * b2, [('Am9', 1), ('Dm9', 1), ('Am9', 1)])
    do_walk(S, ch2, rng, b2)
    do_snaps(S, 362.0, 369.3, b2, rng, grid=361.7)
    do_comp(S, ch2, rng, b2)
    for i, m in enumerate([81, 76, 84, 83]):
        S.add('bell', bell_note(m, 0.55, rng), 369.4 + 0.35 * i)
    do_pad(S, [(369.3, 3.0, 'E7')], rng, layer='pad_dark', att=0.6, rel=1.0)
    return S


def sec_search(rng):
    """s19: three hours of dark, narrow streets pressing the remote; everyone gives up; a side street;
    the press... then silence (the chirps are sound effects)."""
    S = Sec('search', 372.3, 398.4, -23, fin=(372.3, 373.2), cut=398.3, bal={'hb': -5})
    beat = 60 / 72
    ch = chords_from(372.9, 4 * beat, [('Am', 1), ('G', 1), ('F', 1), ('E', 1)])
    do_pad(S, ch, rng, layer='pad_dark', att=1.0, rel=1.2)
    do_bass(S, ch, rng, beat, 'whole', gfn=lambda t: 0.8)
    do_arp(S, ch, rng, beat, sub=2, pattern=(0, 2, 1, 2, 3, 2, 1, 2), inst='pluck', layer='arp', bright=0.4, t_from=374.0)
    do_kick(S, 377.96, 386.2, beat, (0, 2), rng=rng, grid=372.9)
    do_pad(S, [(386.98, 3.3, 'Dm')], rng, layer='pad_dark', att=0.5, rel=1.0, gfn=lambda t: 0.8)
    for i, m in enumerate([76, 74, 72, 69]):
        S.add('piano', piano_note(m, 0.4, 0.9, rng), 387.0 + 0.8 * i)
    ch3 = chords_from(390.28, 3.3, [('C', 1), ('G', 1)])
    do_pad(S, ch3, rng, att=0.8, rel=1.0)
    do_arp(S, ch3, rng, 3.3 / 4, sub=2, inst='pluck', layer='arp', bright=0.6)
    do_pad(S, [(396.92, 1.4, 'Esus4')], rng, layer='pad_dark', att=0.3, rel=0.2)
    for t in (397.0, 397.75):
        S.add('hb', heartbeat(rng), t, 0.9)
    return S


def sec_chirp(rng):
    """s19 end + s20: «عربية مرسيدس صفّرت!» — joy; Wael laughing; Maher's dance; the two lines;
    «وفعلًا... فتحوا العربية... لقوها مليانة حشيش!»"""
    S = Sec('chirp', 400.8, 426.6, -21.5, fin=(400.8, 400.85), fout=(425.8, 426.6), bal={'bell': -6, 'snap': -11})
    stab(S, 400.89, 'C', rng, dur=2.4, brass=True, bell=[72, 76, 79, 84])
    beat = 60 / 112
    ch = chords_from(403.4, 4 * beat, [('C', 1), ('Am', 1), ('F', 1), ('G', 1), ('C', 1), ('Am', 1), ('F', 1), ('G', 1),
                                       ('Am', 1)])
    dance = lambda t: 1.0 if 407.6 <= t < 412.5 else 0.0  # noqa: E731
    soft = lambda t: 0.75 if t >= 412.5 else 1.0  # noqa: E731
    do_pad(S, ch, rng, att=0.4, rel=0.8, gfn=lambda t: 0.7 * soft(t))
    do_walk(S, ch, rng, beat, gfn=soft)
    do_arp(S, ch, rng, beat, sub=2, pattern=(0, 2, 1, 3), inst='mallet', layer='mallet', vel=(0.6, 0.45), t_to=407.6)
    do_snaps(S, 405.5, 421.5, beat, rng, grid=403.4)
    do_kick(S, 407.69, 412.4, beat, (0, 1, 2, 3), rng=rng, grid=403.4)
    do_perc(S, 407.69, 412.4, beat / 2, rng=rng, grid=403.4)
    do_arp(S, ch, rng, beat, sub=2, inst='pluck', layer='arp', bright=0.65, gfn=dance)
    do_perc(S, 421.66, 424.4, beat / 4, rng=rng, kind='hat', grid=403.4, gfn=ramp([421.66, 424.4], [0.3, 1.0]))
    S.add('trem', strings_note(76, 2.8, rng, att=1.5, rel=0.2, trem=9), 421.7)
    stab(S, 424.54, 'C', rng, dur=1.8, brass=True, bell=[72, 76, 79])
    return S


def sec_verdict(rng):
    """s21: patience pays: the smartest man in the world falls, life sentence, money to the state;
    a rule that never changes («الحق أذكى وأقوى»); a round or two... then the knockout."""
    S = Sec('verdict', 426.3, 453.9, -21.5, fin=(426.3, 427.0), fout=(453.0, 453.9), bal={'tom': -4})
    do_strings(S, [(426.6, 2.1, 'Am')], rng, att=1.0, rel=0.6)
    do_pad(S, [(426.6, 2.1, 'Am')], rng, att=1.0, rel=0.6, gfn=lambda t: 0.7)
    for i, m in enumerate([57, 60, 64, 68, 69, 64, 60, 59]):
        S.add('pizz', pizz_note(m, 0.85, rng), 428.8 + 0.37 * i)
    stab(S, 431.89, 'Dm', rng, dur=1.9, g=0.9)
    stab(S, 433.87, 'E', rng, dur=0.9)
    ch = chords_from(434.75, 1.08, [('Am', 1), ('F', 1)])
    do_pad(S, ch, rng, att=0.2, rel=0.6)
    for t in (434.75, 435.29, 435.83, 436.37):
        S.add('tom', tom(40, 0.8, rng), t)
    ch3 = chords_from(436.9, 1.45, [('F', 1), ('C/E', 1), ('Dm', 1)])
    do_pad(S, ch3, rng, att=0.5, rel=0.8)
    do_strings(S, ch3, rng, att=0.8, gfn=ramp([436.9, 441.2], [0.6, 1.0]))
    do_bass(S, ch3, rng, 0.725, 'whole')
    stab(S, 441.25, 'C', rng, dur=1.7, brass=True, bell=[72, 76, 79, 84])
    ch4 = chords_from(442.95, 2.0, [('Am', 1), ('F', 1)])
    do_pad(S, ch4, rng, att=0.4, rel=0.6, gfn=lambda t: 0.8)
    for t in (444.53, 446.37):
        S.add('kick', kick(1.0, rng), t)
    beat = 0.5
    ch5 = chords_from(447.2, 2.0, [('Am', 1), ('F', 1)]) + [(451.2, 0.75, 'E')]
    up = ramp([447.2, 451.9], [0.7, 1.2])
    do_pad(S, ch5, rng, att=0.05, rel=0.3, gfn=up)
    do_strings(S, ch5, rng, att=0.1, rel=0.3, gfn=up)
    do_bass(S, ch5, rng, beat, 'eighth', gfn=up)
    do_kick(S, 447.2, 451.9, beat, (0, 2), rng=rng, grid=447.2, gfn=up)
    for t in (447.81, 448.95):
        S.add('tom', tom(43, 0.9, rng), t)
    stab(S, 451.95, 'C', rng, dur=1.8, brass=True, bell=[72, 79, 84, 88])
    return S


def sec_outro(rng):
    """s22 + end card: a warm send-off; the neon title returns on an A minor ninth that fades out."""
    S = Sec('outro', 453.4, 475.281, -22.5, fin=(453.4, 454.0), fout=(473.4, 475.2), bal={'snap': -13})
    beat = LB
    ch = cyc(453.8, 467.2, 4 * beat, ['C', 'G', 'Am', 'F'], 1)
    do_pad(S, ch, rng, layer='pad_warm', att=0.8, rel=1.2)
    do_walk(S, ch, rng, beat, gfn=lambda t: 0.85)
    do_comp(S, ch, rng, beat)
    do_brush(S, 456.6, 466.9, beat, rng, grid=453.8)
    do_snaps(S, 458.5, 466.9, beat, rng, grid=453.8)
    do_arp(S, ch, rng, beat, sub=2, pattern=(0, 1, 2, 3, 4, 3, 2, 1), inst='piano', layer='piano', pool='piano',
           vel=(0.45, 0.36), t_from=458.5)
    t = 467.48
    for m in CH['Am9'][1]:
        S.add('pad', pad_note(m, 6.0, rng, att=0.05, rel=2.0), t)
    for m in [64, 67, 71, 72]:
        S.add('strings', strings_note(m, 6.0, rng, att=0.4, rel=1.8), t, 0.9)
    S.add('bass', bass_note(33, 6.0, rng), t)
    for m in [45, 52, 57, 60, 64, 71]:
        S.add('piano', piano_note(m, 0.6, 5.0, rng), t)
    for i, m in enumerate([76, 79, 83, 84]):
        S.add('bell', bell_note(m, 0.6, rng), t + 0.3 + 0.25 * i)
    return S


SECTIONS = [sec_hook, sec_officer, sec_office, sec_title, sec_driver, sec_petrol, sec_night, sec_inquiry, sec_raid1,
            sec_confess, sec_plan, sec_fog, sec_haul, sec_fish, sec_lounge, sec_testimony, sec_zero, sec_taxi,
            sec_search, sec_chirp, sec_verdict, sec_outro]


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
