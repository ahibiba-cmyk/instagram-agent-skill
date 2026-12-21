"""Small DSP toolkit for the soundtrack (numpy + scipy only, 48 kHz).

Everything in the soundtrack is synthesized from scratch by these helpers,
so there are no third-party samples and no licensing questions.
"""
import numpy as np
from scipy import signal as sg
from scipy.ndimage import maximum_filter1d

SR = 48000


def secs(n):
    return n / SR


def nsamp(d):
    return int(round(d * SR))


def tax(n):
    return np.arange(n) / SR


def m2f(m):
    return 440.0 * 2.0 ** ((np.asarray(m, dtype=float) - 69.0) / 12.0)


def db(x):
    return 10.0 ** (x / 20.0)


# ---------------------------------------------------------------- envelopes
def ramp_in(n, a):
    """Raised-cosine fade-in of a samples applied to length n."""
    e = np.ones(n)
    a = min(int(a), n)
    if a > 0:
        e[:a] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    return e


def ramp_out(n, r):
    e = np.ones(n)
    r = min(int(r), n)
    if r > 0:
        e[n - r:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, r))
    return e


def asr(n, a, hold, r):
    """Attack (raised cosine) / sustain until `hold` samples / release (exp-ish cosine)."""
    e = ramp_in(n, a)
    hold = min(int(hold), n)
    tail = n - hold
    if tail > 0:
        x = np.linspace(0, 1, tail)
        e[hold:] *= (0.5 + 0.5 * np.cos(np.pi * x)) * np.exp(-2.0 * x)
    return e


def expdec(n, tau):
    return np.exp(-np.arange(n) / (tau * SR))


def curve(times, values, n, t0=0.0):
    """Piecewise-linear automation sampled at n samples starting at time t0."""
    t = t0 + np.arange(n) / SR
    return np.interp(t, times, values)


# ------------------------------------------------------------------ filters
def _sos(kind, f, order=2):
    return sg.butter(order, f, kind, fs=SR, output='sos')


def lp(x, fc, order=2):
    return sg.sosfilt(_sos('low', min(fc, SR * 0.45), order), x, axis=-1)


def hp(x, fc, order=2):
    return sg.sosfilt(_sos('high', fc, order), x, axis=-1)


def bp(x, lo, hi, order=2):
    return sg.sosfilt(_sos('band', [lo, min(hi, SR * 0.45)], order), x, axis=-1)


def peaking(x, f0, q, gain_db):
    A = 10 ** (gain_db / 40)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]
    a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return sg.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=-1)


def reson(x, f0, q):
    """Constant-peak resonator (band-pass biquad, 0 dB at f0)."""
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    b = [al, 0, -al]
    a = [1 + al, -2 * np.cos(w), 1 - al]
    return sg.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=-1)


def onepole(x, tau):
    """Symmetric one-pole smoother with time constant tau (s)."""
    a = np.exp(-1.0 / (tau * SR))
    return sg.lfilter([1 - a], [1, -a], x, axis=-1)


def tv_band(x, fc, bw_oct=1.0, nfft=1024, hop=128, lowpass=False):
    """Time-varying band-pass (or low-pass) for noise sources, done in the STFT domain.
    fc: array of centre frequencies, one per sample of x."""
    n = len(x)
    f, tt, Z = sg.stft(x, fs=SR, nperseg=nfft, noverlap=nfft - hop, boundary='even')
    idx = np.clip((tt * SR).astype(int), 0, n - 1)
    c = np.maximum(fc[idx], 20.0)[None, :]
    ff = np.maximum(f, 1.0)[:, None]
    if lowpass:
        M = 1.0 / np.sqrt(1.0 + (ff / c) ** 4)
    else:
        oc = np.log2(ff / c)
        M = np.exp(-0.5 * (oc / (bw_oct / 2.0)) ** 2)
    _, y = sg.istft(Z * M, fs=SR, nperseg=nfft, noverlap=nfft - hop, boundary=True)
    y = y[:n]
    if len(y) < n:
        y = np.pad(y, (0, n - len(y)))
    return y


# --------------------------------------------------------------- oscillators
_TABLES = {}
TL = 4096


def table(nh, rolloff=1.0, odd=False):
    key = (nh, round(rolloff, 3), odd)
    if key not in _TABLES:
        k = np.arange(1, nh + 1)
        amp = 1.0 / k ** rolloff
        if odd:
            amp[k % 2 == 0] = 0
        ph = np.arange(TL) / TL
        tab = (amp[:, None] * np.sin(2 * np.pi * k[:, None] * ph[None, :])).sum(0)
        _TABLES[key] = tab / np.max(np.abs(tab))
    return _TABLES[key]


def osc(tab, f, n, phase0=0.0, fm=None):
    """Wavetable oscillator. f: Hz (scalar); fm: optional per-sample frequency multiplier."""
    inc = f / SR
    if fm is None:
        ph = phase0 + inc * np.arange(n)
    else:
        ph = phase0 + np.cumsum(inc * fm)
    idx = (ph % 1.0) * TL
    i0 = idx.astype(np.int64)
    fr = idx - i0
    i1 = (i0 + 1) % TL
    return tab[i0] + fr * (tab[i1] - tab[i0])


def sine_sweep(f, n):
    """Sine with per-sample frequency array f (Hz)."""
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


# -------------------------------------------------------------------- stereo
def pan(x, p):
    """Equal-power pan of a mono signal; p in [-1, 1]."""
    a = (p + 1) * np.pi / 4
    return np.vstack([x * np.cos(a), x * np.sin(a)])


def add_at(buf, x, t, gain=1.0):
    """Mix x (mono or stereo) into stereo buf at time t (s)."""
    if x.ndim == 1:
        x = np.vstack([x, x])
    i = nsamp(t)
    if i >= buf.shape[1]:
        return
    j0 = max(0, -i)
    i = max(0, i)
    n = min(x.shape[1] - j0, buf.shape[1] - i)
    if n > 0:
        buf[:, i:i + n] += gain * x[:, j0:j0 + n]


# -------------------------------------------------------------------- reverb
def make_ir(rt60=2.4, length=None, predelay=0.018, damp_hz=(9000.0, 1800.0), seed=1,
            early=True, width=1.0):
    """Synthetic stereo hall impulse response: decorrelated noise, exponential decay,
    high frequencies dying faster than lows, plus a handful of early reflections."""
    rng = np.random.default_rng(seed)
    length = length or rt60 * 1.15
    n = nsamp(length)
    t = tax(n)
    env = 10 ** (-3.0 * t / rt60)
    ir = rng.standard_normal((2, n)) * env
    if width < 1.0:
        m = ir.mean(0)
        ir = m + width * (ir - m)
    fc = np.geomspace(damp_hz[0], damp_hz[1], n)
    ir = np.vstack([tv_band(ir[c], fc, lowpass=True) for c in range(2)])
    ir *= ramp_in(n, nsamp(0.004))
    pd = nsamp(predelay)
    ir = np.pad(ir, ((0, 0), (pd, 0)))
    if early:
        for k in range(9):
            d = nsamp(predelay + 0.006 + 0.075 * rng.random())
            g = 0.55 * (0.82 ** k)
            ir[0, d] += g * rng.choice([-1, 1])
            ir[1, d + nsamp(0.0013 * rng.random())] += g * rng.choice([-1, 1])
    ir /= np.sqrt((ir ** 2).sum() / 2)
    return ir


def reverb(x, ir, wet=0.3, dry=1.0, hp_hz=180.0):
    """x: stereo (2, n). Returns (2, n + len(ir) - 1) with dry + wet."""
    src = hp(x, hp_hz) if hp_hz else x
    w = np.vstack([sg.oaconvolve(src[c], ir[c], mode='full') for c in range(2)])
    out = w * wet
    out[:, :x.shape[1]] += dry * x
    return out


# ------------------------------------------------------------------ loudness
def k_weight(x):
    b1 = [1.53512485958697, -2.69169618940638, 1.19839281085285]
    a1 = [1.0, -1.69065929318241, 0.73248077421585]
    b2 = [1.0, -2.0, 1.0]
    a2 = [1.0, -1.99004745483398, 0.99007225036621]
    return sg.lfilter(b2, a2, sg.lfilter(b1, a1, x, axis=-1), axis=-1)


def lufs(x, gate=True):
    """Integrated loudness (ITU-R BS.1770-4). x: (ch, n) or mono (n,)."""
    if x.ndim == 1:
        x = x[None, :]
    y = k_weight(x) ** 2
    blk, hop = nsamp(0.4), nsamp(0.1)
    if y.shape[1] < blk:
        return -120.0
    cs = np.concatenate([np.zeros((y.shape[0], 1)), np.cumsum(y, axis=1)], axis=1)
    starts = np.arange(0, y.shape[1] - blk + 1, hop)
    z = ((cs[:, starts + blk] - cs[:, starts]) / blk).sum(0)
    l = -0.691 + 10 * np.log10(np.maximum(z, 1e-20))
    if not gate:
        return float(-0.691 + 10 * np.log10(max(z.mean(), 1e-20)))
    z1 = z[l > -70]
    if len(z1) == 0:
        return -120.0
    rel = -0.691 + 10 * np.log10(z1.mean()) - 10
    z2 = z[(l > -70) & (l > rel)]
    return float(-0.691 + 10 * np.log10(z2.mean()))


def short_term(x, win=3.0, hop=0.5):
    """Short-term loudness curve (times, LUFS)."""
    if x.ndim == 1:
        x = x[None, :]
    y = k_weight(x) ** 2
    blk, h = nsamp(win), nsamp(hop)
    cs = np.concatenate([np.zeros((y.shape[0], 1)), np.cumsum(y, axis=1)], axis=1)
    starts = np.arange(0, max(1, y.shape[1] - blk + 1), h)
    z = ((cs[:, starts + blk] - cs[:, starts]) / blk).sum(0)
    return (starts + blk / 2) / SR, -0.691 + 10 * np.log10(np.maximum(z, 1e-20))


def true_peak_db(x):
    up = sg.resample_poly(x, 4, 1, axis=-1)
    return 20 * np.log10(np.max(np.abs(up)) + 1e-12)


def compress(x, thr_db=-24.0, ratio=2.5, knee_db=6.0, tau_env=0.012, tau_gain=0.05, makeup_db=0.0):
    """Feed-forward RMS compressor (mono or stereo-linked)."""
    mono = x if x.ndim == 1 else np.max(np.abs(x), axis=0)
    env = np.sqrt(onepole(mono ** 2, tau_env) + 1e-12)
    lv = 20 * np.log10(env)
    over = lv - thr_db
    gr = np.where(over <= -knee_db / 2, 0.0,
                  np.where(over >= knee_db / 2, over * (1 - 1 / ratio),
                           (1 - 1 / ratio) * (over + knee_db / 2) ** 2 / (2 * knee_db)))
    g = db(-onepole(gr, tau_gain) + makeup_db)
    return x * g


def peak_hold_env(x, hold):
    return maximum_filter1d(np.abs(x), size=max(1, int(hold)))
