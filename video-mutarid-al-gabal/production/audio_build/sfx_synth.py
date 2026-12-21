"""Procedural sound effects. Every cue name in sfx_sheet.json has a generator here.
Each generator returns a stereo array (2, n) peak-normalised to 1.0."""
import numpy as np
from dsp import (SR, nsamp, tax, m2f, lp, hp, bp, reson, tv_band, osc, table, pan, onepole,
                 sine_sweep, make_ir, reverb, ramp_in, ramp_out, asr)

PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]


def norm(x):
    p = np.max(np.abs(x))
    return x / p if p > 0 else x


def st(x, p=0.0):
    return x if x.ndim == 2 else pan(x, p)


def moving_pan(x, p0, p1):
    a = (np.linspace(p0, p1, len(x)) + 1) * np.pi / 4
    return np.vstack([x * np.cos(a), x * np.sin(a)])


def impulse(n, rng, ms=1.0):
    e = np.zeros(n)
    k = max(1, nsamp(ms / 1000))
    e[:k] = rng.standard_normal(k) * np.hanning(k + 2)[1:-1]
    return e


def partials(t, f, ratios, amps, taus, rng, att=0.001):
    x = np.zeros_like(t)
    for r, a, tau in zip(ratios, amps, taus):
        x += a * np.sin(2 * np.pi * f * r * t + rng.uniform(0, 2 * np.pi)) * np.exp(-t / tau)
    return x * (1 - np.exp(-t / att))


_ROOM = None


def room():
    global _ROOM
    if _ROOM is None:
        _ROOM = make_ir(rt60=0.9, predelay=0.008, damp_hz=(8000, 2500), seed=11)
    return _ROOM


def with_room(x, wet=0.2):
    x = st(x)
    x = x * ramp_out(x.shape[1], nsamp(0.08))
    return reverb(x, room(), wet=wet, hp_hz=250)


# ------------------------------------------------------------------- UI set
def pop(rng, k=0, **_):
    n = nsamp(0.14)
    t = tax(n)
    f0 = 360 * 2 ** ((PENTA[k % len(PENTA)] + rng.uniform(-0.4, 0.4)) / 12)
    f = f0 * (1 + 1.1 * (1 - np.exp(-t / 0.016)))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - np.exp(-t / 0.0015)) * np.exp(-t / 0.03)
    body += 0.18 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.015)
    clk = hp(rng.standard_normal(n), 2500) * np.exp(-t / 0.0018) * 0.12
    return st(norm(body + clk), rng.uniform(-0.25, 0.25))


def swipe(rng, **_):
    d = 0.34
    n = nsamp(d)
    t = tax(n)
    u = t / d
    up = rng.random() < 0.5
    fc = 1500 * 5.0 ** (u if up else 1 - u)
    x = tv_band(rng.standard_normal(n), fc, bw_oct=1.5)
    env = u ** 0.55 * (1 - u) ** 1.3
    x = norm(x * env)
    p = rng.choice([-1, 1]) * 0.55
    return moving_pan(x, -p, p)


def click(rng, k=0, **_):
    n = nsamp(0.05)
    t = tax(n)
    f = 2300 * 2 ** (PENTA[k % 5] / 24)
    tone = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.0035)
    nz = bp(rng.standard_normal(n), 1500, 7000) * np.exp(-t / 0.002)
    return st(norm(0.7 * tone + 0.6 * nz), rng.uniform(-0.2, 0.2))


def whoosh(rng, **_):
    d = rng.uniform(0.7, 0.85)
    n = nsamp(d)
    t = tax(n)
    u = t / d
    pk = 0.58
    shape = np.where(u < pk, (u / pk) ** 1.6, ((1 - u) / (1 - pk)) ** 1.1)
    fc = 300 + 2600 * shape
    a = tv_band(rng.standard_normal(n), fc, bw_oct=1.7)
    b = tv_band(rng.standard_normal(n), fc * 1.06, bw_oct=1.7)
    rum = lp(rng.standard_normal(n), 260) * 0.5
    env = shape ** 1.2
    p = rng.choice([-1, 1]) * 0.7
    L = (a + rum) * env
    R = (b + rum) * env
    x = moving_pan(L, -p, p)
    y = moving_pan(R, -p, p)
    return norm(np.vstack([x[0] + 0.3 * y[0], y[1] + 0.3 * x[1]]))


def clink(rng, k=0, **_):
    n = nsamp(1.0)
    t = tax(n)
    f = 2250 * 2 ** ((PENTA[k % 6] + rng.uniform(-0.3, 0.3)) / 12)
    x = partials(t, f, [1, 1.52, 2.33, 3.17, 4.12], [1, .6, .45, .3, .2], [.26, .18, .12, .08, .05], rng)
    x += hp(rng.standard_normal(n), 4000) * np.exp(-t / 0.0012) * 0.25
    return with_room(norm(x), 0.18)


def ding(rng, k=0, **_):
    n = nsamp(3.0)
    t = tax(n)
    f = m2f(84 + PENTA[k % 7])
    x = partials(t, f, [1, 2.0, 3.0, 4.2, 5.4], [1, .32, .18, .1, .07], [.95, .5, .3, .2, .12], rng, 0.0012)
    return with_room(st(norm(x), rng.uniform(-0.2, 0.2)), 0.22)


def chime(rng, **_):
    notes = [81, 84, 86, 89, 93]
    n = nsamp(3.6)
    out = np.zeros((2, n))
    for i, m in enumerate(notes):
        t0 = 0.06 * i
        m_n = n - nsamp(t0)
        t = tax(m_n)
        x = partials(t, m2f(m), [1, 2.76, 5.4], [1, .28, .1], [1.1, .35, .14], rng, 0.0015)
        x *= 0.85 ** i
        p = -0.45 + 0.9 * i / (len(notes) - 1)
        out[:, nsamp(t0):] += pan(x, p)
    t = tax(n)
    sp = hp(rng.standard_normal(n), 7500) * np.exp(-t / 0.35) * (1 - np.exp(-t / 0.08)) * 0.05
    out += np.vstack([sp, np.roll(sp, 37)])
    return with_room(norm(out), 0.25)


def tick(rng, **_):
    n = nsamp(0.07)
    ex = impulse(n, rng, 0.6)
    x = reson(ex, 3300, 14) + 0.5 * reson(ex, 5200, 12) + 0.4 * reson(ex, 950, 6)
    return st(norm(x), 0.15)


def notif(rng, **_):
    n = nsamp(1.2)
    out = np.zeros(n)
    for t0, m, tau in [(0.0, 88, 0.1), (0.12, 93, 0.28)]:
        i = nsamp(t0)
        t = tax(n - i)
        f = m2f(m)
        x = (np.sin(2 * np.pi * f * t) + 0.22 * np.sin(4 * np.pi * f * t) + 0.08 * np.sin(6 * np.pi * f * t))
        out[i:] += x * (1 - np.exp(-t / 0.002)) * np.exp(-t / tau)
    return with_room(st(norm(out), 0.1), 0.15)


def clack(rng, **_):
    n = nsamp(0.12)
    ex = impulse(n, rng, 1.5)
    f = rng.uniform(0.9, 1.1)
    x = reson(ex, 1150 * f, 7) + 0.5 * reson(ex, 2700 * f, 9) + 0.7 * reson(ex, 280 * f, 4)
    return with_room(st(norm(x), rng.uniform(-0.3, 0.3)), 0.12)


# -------------------------------------------------------------- cinematic
def riser(rng, **_):
    d = 1.55
    n = nsamp(d)
    t = tax(n)
    u = t / d
    fc = 380 * (6500 / 380) ** u
    L = tv_band(rng.standard_normal(n), fc, bw_oct=1.3)
    R = tv_band(rng.standard_normal(n), fc, bw_oct=1.3)
    f = 110 * 4 ** (u ** 1.3)
    tab = table(18, 1.0)
    tone = sum(osc(tab, 1.0, n, rng.random(), fm=f * 2 ** (c / 1200)) for c in (-9, 0, 9)) / 3
    tone = lp(tone, 2500)
    env = u ** 2.3 * ramp_out(n, nsamp(0.035))
    x = np.vstack([L + 0.6 * tone, R + 0.6 * tone]) * env
    return norm(x)


def hit(rng, **_):
    n = nsamp(2.4)
    t = tax(n)
    f = 41 + 75 * np.exp(-t / 0.06)
    ph = 2 * np.pi * np.cumsum(f) / SR
    boom = (np.sin(ph) * np.exp(-t / 0.6) + 0.32 * np.sin(2 * ph) * np.exp(-t / 0.3)) * (1 - np.exp(-t / 0.002))
    crk = bp(rng.standard_normal(n), 700, 6000) * np.exp(-t / 0.028) * 0.55
    body = lp(rng.standard_normal(n), 1100) * np.exp(-t / 0.22) * 0.28
    x = norm(boom + crk + body)
    ir = make_ir(rt60=2.0, predelay=0.012, damp_hz=(7000, 1200), seed=5)
    return norm(reverb(st(x), ir, wet=0.22, hp_hz=120)[:, :n + nsamp(1.5)])


def crack(rng, **_):
    n = nsamp(0.7)
    t = tax(n)
    x = bp(rng.standard_normal(n), 500, 5500) * np.exp(-t / 0.018)
    x += 0.6 * np.sin(2 * np.pi * 150 * t) * np.exp(-t / 0.045)
    times = np.sort(rng.exponential(0.09, 14))
    for tt in times[times < 0.5]:
        i = nsamp(tt)
        m = n - i
        tl = tax(m)
        burst = bp(rng.standard_normal(m), 1500, 7000) * np.exp(-tl / rng.uniform(0.002, 0.008))
        burst += 0.4 * np.sin(2 * np.pi * rng.uniform(2500, 6000) * tl) * np.exp(-tl / 0.03)
        x[i:] += burst * rng.uniform(0.25, 0.7) * np.exp(-tt / 0.25)
    return with_room(st(norm(x), rng.uniform(-0.2, 0.2)), 0.18)


def thud(rng, **_):
    n = nsamp(0.6)
    t = tax(n)
    f = 46 + 52 * np.exp(-t / 0.04)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.exp(-t / 0.16) * (1 - np.exp(-t / 0.003))
    x += lp(rng.standard_normal(n), 450) * np.exp(-t / 0.05) * 0.35
    return with_room(st(norm(x)), 0.12)


def glitch(rng, **_):
    d = 0.4
    n = nsamp(d)
    out = np.zeros((2, n))
    i = 0
    while i < n:
        m = min(n - i, nsamp(rng.uniform(0.018, 0.06)))
        t = tax(m)
        kind = rng.integers(0, 4)
        if kind == 0:
            seg = np.sign(np.sin(2 * np.pi * rng.uniform(180, 1800) * t)) * 0.6
        elif kind == 1:
            hold = rng.integers(8, 60)
            seg = np.repeat(rng.standard_normal(m // hold + 1), hold)[:m] * 0.7
        elif kind == 2:
            seg = np.sin(2 * np.pi * rng.uniform(60, 120) * t) * 0.9
        else:
            seg = np.zeros(m)
        seg = seg * ramp_in(m, nsamp(0.001)) * ramp_out(m, nsamp(0.002))
        out[:, i:i + m] += pan(seg, rng.uniform(-0.8, 0.8))
        i += m
    out = np.vstack([lp(out[c], 9000) for c in range(2)])
    return norm(out * ramp_out(n, nsamp(0.03)))


def page(rng, **_):
    d = 0.45
    n = nsamp(d)
    t = tax(n)
    u = t / d
    x = bp(rng.standard_normal(n), 900, 7000)
    flutter = 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * rng.uniform(22, 32) * t))
    env = u ** 0.7 * (1 - u) ** 1.6
    x = x * flutter * env
    i = nsamp(0.31)
    tl = tax(n - i)
    x[i:] += lp(rng.standard_normal(n - i), 1800) * np.exp(-tl / 0.018) * 0.6
    return moving_pan(norm(x), 0.35, -0.35)


def buzz(rng, **_):
    d = 0.38
    n = nsamp(d)
    t = tax(n)
    f = 172 + 6 * np.sin(2 * np.pi * 9 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    motor = np.tanh(3 * np.sin(ph))
    rattle = bp(rng.standard_normal(n), 180, 900) * (0.5 + 0.5 * np.sin(ph))
    x = (0.8 * motor + 0.5 * rattle) * ramp_in(n, nsamp(0.012)) * ramp_out(n, nsamp(0.03))
    x = lp(x, 2500)
    return st(norm(x), -0.1)


def stamp(rng, **_):
    n = nsamp(0.5)
    t = tax(n)
    f = 70 + 75 * np.exp(-t / 0.03)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.07)
    x += bp(rng.standard_normal(n), 400, 4500) * np.exp(-t / 0.012) * 0.9
    x += lp(rng.standard_normal(n), 320) * np.exp(-t / 0.05) * 0.4
    return with_room(st(norm(x)), 0.15)


def _metal_click(n, rng, fs, q=18, tau=0.012):
    ex = impulse(n, rng, 0.4)
    t = tax(n)
    return sum(reson(ex, f, q) for f in fs) * np.exp(-t / tau)


def lock(rng, **_):
    n = nsamp(0.6)
    x = np.zeros(n)
    x += 0.6 * _metal_click(n, rng, [2900, 4700, 6800])
    i = nsamp(0.075)
    x[i:] += _metal_click(n - i, rng, [1800, 3500, 5200], q=14, tau=0.02)
    t = tax(n - i)
    x[i:] += 0.15 * np.sin(2 * np.pi * 2600 * t) * np.exp(-t / 0.08)
    return with_room(st(norm(x), 0.1), 0.15)


def unlock(rng, **_):
    n = nsamp(1.1)
    x = np.zeros(n)
    x += _metal_click(n, rng, [2500, 4300, 6100], q=16, tau=0.015)
    i = nsamp(0.06)
    x[i:] += 0.8 * _metal_click(n - i, rng, [1700, 3300], q=12, tau=0.02)
    j = nsamp(0.1)
    t = tax(n - j)
    ch = partials(t, 2200, [1, 1.55, 2.32], [1, .5, .3], [.22, .14, .08], rng, 0.004)
    ch *= 1 + 0.01 * t
    x[j:] += 0.35 * ch
    return with_room(st(norm(x), 0.05), 0.18)


def door(rng, close=False, **_):
    d = 0.42 if close else 0.85
    n = nsamp(d + (0.4 if close else 0.15))
    nc = nsamp(d)
    t = tax(nc)
    u = t / d
    rate = 34 + 55 * np.sin(np.pi * u) ** 0.8 + 6 * rng.standard_normal(nc).cumsum() / np.sqrt(nc)
    ph = np.cumsum(rate) / SR
    ex = np.zeros(nc)
    idx = np.nonzero(np.diff(np.floor(ph)) > 0)[0]
    ex[idx] = rng.uniform(0.5, 1.0, len(idx))
    cr = reson(ex, 540, 7) + 0.8 * reson(ex, 1250, 9) + 0.45 * reson(ex, 2450, 11)
    cr = cr * np.sin(np.pi * u) ** 0.6
    x = np.zeros(n)
    x[:nc] += cr / (np.max(np.abs(cr)) + 1e-9) * 0.7
    if close:
        i = nsamp(d + 0.02)
        tl = tax(n - i)
        f = 52 + 40 * np.exp(-tl / 0.03)
        x[i:] += (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tl / 0.09)
                  + lp(rng.standard_normal(n - i), 600) * np.exp(-tl / 0.03) * 0.5)
        k = nsamp(d + 0.07)
        x[k:] += 0.5 * _metal_click(n - k, rng, [2100, 3900], q=12, tau=0.015)
    return with_room(st(norm(x), -0.2), 0.25)


def knock(rng, **_):
    n = nsamp(0.65)
    x = np.zeros(n)
    for t0, v in [(0.0, 0.9), (0.17, 1.0), (0.33, 0.85)]:
        i = nsamp(t0)
        ex = impulse(n - i, rng, 2.5)
        tl = tax(n - i)
        k = reson(ex, 185, 5) + 0.6 * reson(ex, 410, 6) + 0.25 * reson(ex, 1100, 4)
        x[i:] += v * k * np.exp(-tl / 0.05)
    return with_room(st(norm(x), -0.15), 0.2)


def shatter(rng, **_):
    n = nsamp(1.8)
    t = tax(n)
    out = np.zeros((2, n))
    f = 60 + 60 * np.exp(-t / 0.04)
    imp = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12) * 0.7
    imp += hp(rng.standard_normal(n), 1200) * np.exp(-t / 0.045)
    out += pan(imp, 0)
    onsets = np.sort(np.concatenate([rng.exponential(0.12, 70), rng.uniform(0.2, 1.2, 20)]))
    for tt in onsets[onsets < 1.3]:
        i = nsamp(tt)
        m = min(n - i, nsamp(0.25))
        tl = tax(m)
        fr = rng.uniform(2500, 10500)
        sh = sum(np.sin(2 * np.pi * fr * r * tl + rng.uniform(0, 6.28)) * a
                 for r, a in [(1, 1), (1.47, .5), (2.09, .3)])
        sh *= np.exp(-tl / rng.uniform(0.015, 0.1)) * (0.9 * np.exp(-tt / 0.35) + 0.08)
        out[:, i:i + m] += pan(sh, rng.uniform(-0.9, 0.9)) * rng.uniform(0.15, 0.5)
    sp = hp(rng.standard_normal(n), 4000) * np.exp(-t / 0.4) * 0.25
    out += np.vstack([sp, np.roll(sp, 53)])
    return with_room(norm(out), 0.25)


def gate(rng, **_):
    n = nsamp(3.6)
    t = tax(n)
    fr = np.array([196, 311, 467, 623, 834, 1102, 1490]) * rng.uniform(0.97, 1.03, 7)
    x = partials(t, 1.0, fr, [1, .8, .6, .45, .32, .22, .15], [1.1, .85, .65, .5, .35, .25, .15], rng, 0.002)
    x += bp(rng.standard_normal(n), 900, 5000) * np.exp(-t / 0.012) * 0.8
    i = nsamp(0.33)
    for k in range(4):
        j = i + nsamp(0.045 * k + 0.01 * rng.random())
        x[j:] += 0.25 * _metal_click(n - j, rng, [1900 + 400 * k, 3300], q=10, tau=0.02)
    x = lp(x, 6000)
    return with_room(st(norm(x), 0.2), 0.3)


def murmur(rng, **_):
    """Indistinct low voice behind a closed door: buzz source + moving vowel formants, muffled."""
    d = 2.6
    n = nsamp(d)
    t = tax(n)
    f0 = 118 * (1 + 0.07 * np.sin(2 * np.pi * 0.7 * t + 1) + 0.03 * np.sin(2 * np.pi * 2.3 * t))
    src = osc(table(40, 1.0), 1.0, n, 0.0, fm=f0)
    src += 0.08 * rng.standard_normal(n)
    vowels = [(700, 1220, 2600), (300, 2250, 3000), (360, 820, 2400), (520, 1750, 2550), (600, 1000, 2500)]
    syl = []
    tt = 0.05
    while tt < d - 0.1:
        dur = rng.uniform(0.16, 0.3)
        syl.append((tt, dur, vowels[rng.integers(len(vowels))]))
        tt += dur + (rng.uniform(0.25, 0.45) if rng.random() < 0.18 else rng.uniform(0.0, 0.05))
    F = np.zeros((3, n)) + np.array([[500], [1500], [2500]])
    amp = np.zeros(n)
    for s0, sd, v in syl:
        i, j = nsamp(s0), min(n, nsamp(s0 + sd))
        F[:, i:j] = np.array(v)[:, None]
        amp[i:j] += np.sin(np.linspace(0, np.pi, j - i)) ** 0.8
    for c in range(3):
        F[c] = np.convolve(F[c], np.ones(nsamp(0.04)) / nsamp(0.04), mode='same')
    from scipy import signal as sg
    nfft, hop = 1024, 128
    f, tt2, Z = sg.stft(src, fs=SR, nperseg=nfft, noverlap=nfft - hop, boundary='even')
    idx = np.clip((tt2 * SR).astype(int), 0, n - 1)
    M = np.zeros((len(f), len(idx)))
    for c, (a, bw) in enumerate([(1.0, 110), (0.55, 140), (0.25, 200)]):
        M += a * np.exp(-0.5 * ((f[:, None] - F[c][idx][None, :]) / bw) ** 2)
    _, y = sg.istft(Z * M, fs=SR, nperseg=nfft, noverlap=nfft - hop, boundary=True)
    y = y[:n]
    y = lp(y * amp, 950, 4)
    return with_room(st(norm(y), -0.35), 0.3)


def shh(rng, **_):
    d = 0.8
    n = nsamp(d)
    t = tax(n)
    u = t / d
    x = bp(rng.standard_normal(n), 2200, 7500, 3)
    x = x * (u ** 0.5 * (1 - u) ** 1.1)
    return with_room(st(norm(x), 0.0), 0.2)


# ------------------------------------------------------------------- street and action set
def engine(rng, **_):
    """A car pulling past: a low harmonic engine note that revs and settles, plus tyre and road noise."""
    d = 2.8
    n = nsamp(d)
    t = tax(n)
    rpm = 1 + 0.55 * np.exp(-((t - 0.9) / 0.45) ** 2) + 0.2 * (t / d)
    f0 = 34 * rpm * (1 + 0.012 * np.sin(2 * np.pi * 7 * t))
    tone = osc(table(14, 1.2), 1.0, n, rng.random(), fm=f0)
    tone += 0.5 * osc(table(8, 1.0, odd=True), 1.0, n, rng.random(), fm=f0 * 2.01)
    tone = lp(tone, 900, 4)
    road = lp(rng.standard_normal(n), 380, 2) * 0.6
    env = asr(n, nsamp(0.35), nsamp(d - 0.9), nsamp(0.8))
    return with_room(moving_pan(norm((tone + road) * env), -0.45, 0.45), 0.1)


def hiss(rng, **_):
    """Air rushing through a tyre valve."""
    d = 1.4
    n = nsamp(d)
    t = tax(n)
    x = bp(rng.standard_normal(n), 2500, 9000, 3) + 0.3 * bp(rng.standard_normal(n), 900, 2200, 2)
    env = (1 - np.exp(-t / 0.02)) * np.exp(-t / 0.7) * (1 + 0.15 * np.sin(2 * np.pi * 9 * t))
    return with_room(st(norm(x * env), 0.15), 0.1)


def rustle(rng, **_):
    """Banknotes or paper handled: a cluster of short, crisp noise bursts."""
    d = 0.8
    n = nsamp(d)
    x = np.zeros(n)
    for _ in range(int(rng.integers(9, 15))):
        i = nsamp(rng.uniform(0, d - 0.12))
        m = nsamp(rng.uniform(0.02, 0.09))
        b = bp(rng.standard_normal(m), rng.uniform(1800, 3500), rng.uniform(6500, 11000), 2)
        x[i:i + m] += (b * np.hanning(m) ** 0.6 * rng.uniform(0.3, 1.0))[:n - i]
    return with_room(st(norm(hp(x, 900)), rng.uniform(-0.2, 0.2)), 0.12)


def step(rng, **_):
    """One footstep on pavement: heel thump and a short scuff of the sole."""
    n = nsamp(0.3)
    t = tax(n)
    x = lp(rng.standard_normal(n), 300, 2) * np.exp(-t / 0.025) * 1.2
    x += np.sin(2 * np.pi * 85 * t) * np.exp(-t / 0.03) * 0.6
    x += bp(rng.standard_normal(n), 1500, 6000, 2) * np.exp(-np.maximum(t - 0.03, 0) / 0.04) * (t > 0.02) * 0.35
    return with_room(st(norm(x * (1 - np.exp(-t / 0.002))), rng.uniform(-0.3, 0.3)), 0.1)


def horn(rng, **_):
    """A short two-tone car horn."""
    d = 0.55
    n = nsamp(d)
    tab = table(24, 0.9, odd=True)
    x = sum(osc(tab, f, n, rng.random()) for f in (392, 494)) / 2
    x = np.tanh(2.0 * bp(x, 300, 3500, 2))
    x *= asr(n, nsamp(0.01), nsamp(d - 0.07), nsamp(0.07))
    return with_room(st(norm(x), 0.35), 0.15)


def chirp(rng, **_):
    """A car alarm's lock chirp (the «تيت»): a bright square beep with a tiny pitch dip."""
    d = 0.24
    n = nsamp(d)
    t = tax(n)
    f = 2650 * (1 - 0.03 * t / d)
    x = osc(table(9, 1.0, odd=True), 1.0, n, 0.0, fm=f)
    x = reson(x, 2650, 4) + 0.3 * x
    env = np.where(t < 0.15, 1 - np.exp(-t / 0.003), np.exp(-(t - 0.15) / 0.012))
    return with_room(st(norm(x * env), 0.25), 0.25)


def whistle(rng, **_):
    """A human two-note whistle (up, then down) with a little breath."""
    d = 0.62
    n = nsamp(d)
    t = tax(n)
    f = np.where(t < 0.2, 1400 + 1200 * (t / 0.2) ** 0.7, 2600 - 1000 * np.clip((t - 0.25) / 0.35, 0, 1) ** 1.3)
    f = f * (1 + 0.01 * np.sin(2 * np.pi * 6 * t))
    x = sine_sweep(f, n) + 0.05 * bp(rng.standard_normal(n), 1500, 4500)
    env = np.clip(t / 0.03, 0, 1) * (1 - 0.85 * np.exp(-((t - 0.225) / 0.025) ** 2)) * np.clip((d - t) / 0.08, 0, 1)
    return with_room(st(norm(x * env), rng.uniform(-0.3, 0.3)), 0.2)


def punch(rng, **_):
    """A heavy cartoon punch: a low body thump with a cracking slap on top."""
    n = nsamp(0.9)
    t = tax(n)
    f = 50 + 140 * np.exp(-t / 0.03)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12) * (1 - np.exp(-t / 0.001))
    x += bp(rng.standard_normal(n), 900, 6000, 2) * np.exp(-t / 0.015) * 0.7
    x += hp(rng.standard_normal(n), 2500) * np.exp(-t / 0.006) * 0.5
    return with_room(st(norm(x)), 0.14)


# ------------------------------------------------------------------- bedtime set (soft, slow attacks, no hits)
def soft_env(n, a, r):
    """raised-cosine attack and release: nothing starts or stops abruptly"""
    e = np.ones(n)
    na, nr = min(n, nsamp(a)), min(n, nsamp(r))
    e[:na] = 0.5 - 0.5 * np.cos(np.pi * np.arange(na) / max(1, na))
    e[n - nr:] *= 0.5 + 0.5 * np.cos(np.pi * np.arange(nr) / max(1, nr))
    return e


def cloth(rng, **_):
    """Fabric moved: a soft, breathy brush of filtered noise."""
    d = rng.uniform(0.7, 1.0)
    n = nsamp(d)
    t = tax(n)
    x = bp(rng.standard_normal(n), 500, 3000, 2) * (0.6 + 0.4 * np.sin(2 * np.pi * rng.uniform(3, 6) * t) ** 2)
    return with_room(st(norm(x * soft_env(n, 0.15, 0.4)), rng.uniform(-0.2, 0.2)), 0.12)


def chimeSoft(rng, **_):
    """A distant, gentle bell tone (a fifth), slow decay."""
    d = 3.5
    n = nsamp(d)
    t = tax(n)
    x = np.zeros(n)
    for f, a in ((587.3, 1.0), (880.0, 0.5), (1174.7, 0.18)):
        x += a * np.sin(2 * np.pi * f * t) * np.exp(-t / 1.3)
    x = lp(x, 3000) * soft_env(n, 0.03, 0.6)
    return with_room(st(norm(x), 0.0), 0.35)


def windSoft(rng, **_):
    """A long soft gust: low filtered noise swelling and settling."""
    d = 6.0
    n = nsamp(d)
    t = tax(n)
    x = tv_band(rng.standard_normal(n), 380 + 220 * np.sin(np.pi * t / d), bw_oct=1.4)
    return with_room(moving_pan(norm(x * soft_env(n, 2.2, 2.6)), -0.4, 0.4), 0.1)


def hoof(rng, k=0, **_):
    """A hoof on soft earth, far off: a dull low thud."""
    n = nsamp(0.22)
    t = tax(n)
    x = lp(rng.standard_normal(n), 260, 2) * np.exp(-t / 0.03) + 0.5 * np.sin(2 * np.pi * rng.uniform(70, 95) * t) * np.exp(-t / 0.04)
    x *= 1 - np.exp(-t / 0.006)
    return with_room(st(norm(x), rng.uniform(-0.3, 0.3)), 0.08)


def engineLow(rng, **_):
    """A distant pickup idling and rolling: a low, steady hum."""
    d = 4.0
    n = nsamp(d)
    t = tax(n)
    f0 = 30 * (1 + 0.04 * np.sin(2 * np.pi * 0.4 * t))
    tone = lp(osc(table(10, 1.3), 1.0, n, rng.random(), fm=f0), 420, 4)
    road = lp(rng.standard_normal(n), 260, 2) * 0.5
    return with_room(st(norm((tone + road) * soft_env(n, 1.2, 1.6)), 0.0), 0.08)


def paper(rng, **_):
    """A sheet of paper laid down: a short, soft slide."""
    n = nsamp(0.5)
    x = bp(rng.standard_normal(n), 1200, 5000, 2)
    return with_room(st(norm(x * soft_env(n, 0.06, 0.3)), rng.uniform(-0.2, 0.2)), 0.12)


def phoneSoft(rng, **_):
    """A muted old phone purr: two close low tones, soft attack (never a sharp ring)."""
    d = 1.1
    n = nsamp(d)
    t = tax(n)
    x = (np.sin(2 * np.pi * 420 * t) + np.sin(2 * np.pi * 452 * t)) * (0.55 + 0.45 * np.sin(2 * np.pi * 16 * t))
    x = lp(x, 1400) * soft_env(n, 0.18, 0.35)
    return with_room(st(norm(x), 0.15), 0.3)


def handset(rng, **_):
    """The receiver lifted or set down, gently: a muffled plastic tap."""
    n = nsamp(0.25)
    t = tax(n)
    x = lp(rng.standard_normal(n), 900, 2) * np.exp(-t / 0.02) + 0.3 * np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.03)
    x *= 1 - np.exp(-t / 0.004)
    return with_room(st(norm(x), 0.1), 0.15)


def pen(rng, **_):
    """A pen writing: soft, quick scratchy strokes."""
    d = 2.6
    n = nsamp(d)
    t = tax(n)
    strokes = (np.sin(2 * np.pi * 3.1 * t) > -0.2).astype(float)
    x = bp(rng.standard_normal(n), 2500, 7000, 2) * onepole(strokes, 0.02)
    return with_room(st(norm(x * soft_env(n, 0.1, 0.4)), 0.1), 0.1)


def clockRun(rng, **_):
    """Time passing: a soft, slowing run of muted wooden ticks."""
    d = 3.6
    n = nsamp(d)
    x = np.zeros(n)
    tt, step_ = 0.0, 0.16
    while tt < d - 0.1:
        m = nsamp(0.05)
        tk = tax(m)
        b = bp(rng.standard_normal(m), 900, 2600, 2) * np.exp(-tk / 0.008)
        i = nsamp(tt)
        x[i:i + m] += b[:n - i]
        tt += step_
        step_ *= 1.06
    return with_room(st(norm(x * soft_env(n, 0.3, 1.2)), 0.0), 0.2)


def fire(rng, **_):
    """A small fire: low roar and a few soft crackles (no snaps)."""
    d = 5.0
    n = nsamp(d)
    t = tax(n)
    x = lp(rng.standard_normal(n), 500, 2) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t))
    for _ in range(int(rng.integers(10, 16))):
        i = nsamp(rng.uniform(0.2, d - 0.3))
        m = nsamp(0.03)
        x[i:i + m] += bp(rng.standard_normal(m), 600, 2400, 2) * np.hanning(m) * rng.uniform(0.6, 1.5)
    return with_room(st(norm(x * soft_env(n, 1.4, 2.0)), rng.uniform(-0.2, 0.2)), 0.1)


def waterSoft(rng, **_):
    """River water lapping at the bank."""
    d = 6.0
    n = nsamp(d)
    t = tax(n)
    x = tv_band(rng.standard_normal(n), 700 + 300 * np.sin(2 * np.pi * 0.35 * t) ** 2, bw_oct=1.2)
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.5 * t + rng.uniform(0, 6)) ** 2
    return with_room(moving_pan(norm(x * soft_env(n, 2.0, 2.5)), -0.3, 0.3), 0.1)


def oar(rng, **_):
    """An oar dipping into still water: a soft swish and a small gurgle."""
    d = 1.6
    n = nsamp(d)
    t = tax(n)
    x = bp(rng.standard_normal(n), 400, 2000, 2) * np.exp(-((t - 0.35) / 0.18) ** 2)
    x += 0.4 * np.sin(2 * np.pi * (300 + 200 * np.exp(-t / 0.1)) * t) * np.exp(-((t - 0.45) / 0.08) ** 2)
    return with_room(st(norm(x), 0.2), 0.2)


def cupFall(rng, **_):
    """A tea glass tipping onto sand: a soft dull tap and a short pour (no shatter)."""
    n = nsamp(1.2)
    t = tax(n)
    x = lp(rng.standard_normal(n), 700, 2) * np.exp(-t / 0.03) * 0.8
    x += bp(rng.standard_normal(n), 800, 3000, 2) * np.exp(-((t - 0.4) / 0.25) ** 2) * 0.35
    x *= 1 - np.exp(-t / 0.005)
    return with_room(st(norm(x), -0.1), 0.15)


GEN = dict(pop=pop, swipe=swipe, click=click, whoosh=whoosh, clink=clink, ding=ding, chime=chime,
           tick=tick, notif=notif, clack=clack, riser=riser, hit=hit, crack=crack, thud=thud,
           glitch=glitch, page=page, buzz=buzz, stamp=stamp, lock=lock, unlock=unlock, door=door,
           knock=knock, shatter=shatter, gate=gate, murmur=murmur, shh=shh, engine=engine, hiss=hiss,
           rustle=rustle, step=step, horn=horn, chirp=chirp, whistle=whistle, punch=punch,
           cloth=cloth, chimeSoft=chimeSoft, windSoft=windSoft, hoof=hoof, engineLow=engineLow, paper=paper, phoneSoft=phoneSoft,
           handset=handset, pen=pen, clockRun=clockRun, fire=fire, waterSoft=waterSoft, oar=oar, cupFall=cupFall)

# Peak level of each type in dBFS before the per-cue gain from the sheet.
LEVEL = dict(pop=-15, swipe=-17, click=-16, whoosh=-14, clink=-17, ding=-15, hit=-7, chime=-15,
             tick=-17, notif=-12, clack=-15, riser=-13, crack=-11, thud=-10, glitch=-15, page=-16,
             buzz=-12, stamp=-9, lock=-12, door=-11, knock=-11, shatter=-8, gate=-10, murmur=-20,
             shh=-17, unlock=-12, engine=-14, hiss=-17, rustle=-17, step=-17, horn=-14,
             chirp=-11, whistle=-14, punch=-8,
             cloth=-15, chimeSoft=-16, windSoft=-12, hoof=-15, engineLow=-12, paper=-15, phoneSoft=-14, handset=-15,
             pen=-16, clockRun=-15, fire=-12, waterSoft=-12, oar=-14, cupFall=-14)
