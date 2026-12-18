"""Shared sound design kit for the Mick and Dave B-roll.

Synthesised effects plus Paul's real recordings (public/sfx), placed on exact
animation frames. Levels are kept deliberately subtle: the editor will sit
these under Paul's voice.
"""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
FPS = 30

# global trim applied to every effect, plus final master peak
TRIM_DB = -6.0
MASTER_PEAK_DB = -9.0


class Mix:
    def __init__(self, frames, seed=1):
        self.frames = frames
        self.n = int(frames / FPS * SR) + SR // 5
        self.L = np.zeros(self.n)
        self.R = np.zeros(self.n)
        self.rng = np.random.default_rng(seed)

    def fs(self, frame):
        return int(frame / FPS * SR)

    def add(self, sig, frame, gain_db=0.0, pan=0.0):
        g = 10 ** ((gain_db + TRIM_DB) / 20)
        a = (np.clip(pan, -1, 1) + 1) * np.pi / 4
        s = max(0, self.fs(frame))
        e = min(self.n, s + len(sig))
        if e <= s:
            return
        self.L[s:e] += sig[: e - s] * g * np.cos(a)
        self.R[s:e] += sig[: e - s] * g * np.sin(a)

    # ---------- helpers ----------
    def noise(self, n):
        return self.rng.standard_normal(n)

    def u(self, a, b):
        return self.rng.uniform(a, b)

    # ---------- write ----------
    def write(self, path, room_db=-58, night=False):
        n = self.n
        room = norm(lp(self.noise(n), 900)) * 10 ** (room_db / 20)
        self.L += room
        self.R += norm(lp(self.noise(n), 900)) * 10 ** (room_db / 20)
        if night is not False:
            t = np.arange(n) / SR
            hum = (np.sin(2 * np.pi * 50 * t) + 0.4 * np.sin(2 * np.pi * 100 * t)) * 10 ** (-60 / 20)
            fade = np.clip((t - night / FPS) / 0.6, 0, 1)
            self.L += hum * fade
            self.R += hum * fade
        ir_n = int(0.35 * SR)
        ir = self.noise(ir_n) * np.exp(-np.arange(ir_n) / SR / 0.07)
        ir = lp(ir, 5000)
        ir /= np.sqrt(np.sum(ir ** 2))
        wl = signal.fftconvolve(self.L, ir)[:n]
        wr = signal.fftconvolve(self.R, np.roll(ir, 97))[:n]
        L = self.L + wl * 0.14
        R = self.R + wr * 0.14
        mix = np.stack([hp(L, 30), hp(R, 30)], axis=1)
        mix = mix / np.max(np.abs(mix)) * 10 ** (MASTER_PEAK_DB / 20)
        mix = mix[: int(self.frames / FPS * SR)]
        wavfile.write(path, SR, (mix * 32767).astype(np.int16))


def bp(x, lo, hi, order=2):
    return signal.sosfilt(signal.butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)


def hp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype='high', fs=SR, output='sos'), x)


def lp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype='low', fs=SR, output='sos'), x)


def norm(x):
    m = np.max(np.abs(x))
    return x / m if m > 0 else x


def env_ad(n, attack, tau):
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    return a * np.exp(-np.maximum(t - attack, 0) / tau)


# ================= sources =================

def paper_slide(m, frames, heavy=1.0):
    n = int(frames / FPS * SR)
    t = np.linspace(0, 1, n)
    v = np.sin(np.pi * t ** 0.75) ** 1.6
    z = m.noise(n)
    s = bp(z, 350, 2400) * 0.9 + bp(z, 2500, 9000) * 0.4
    flutter = 0.65 + 0.35 * norm(lp(m.noise(n), 60))
    grit = bp((m.rng.random(n) < 0.0009 * v) * m.noise(n) * 3, 1500, 6000)
    s = s * flutter * v + grit * v * 0.6
    ln = int(0.12 * SR)
    lift = lp(m.noise(ln), 300) * env_ad(ln, 0.03, 0.04) * 2.2 * heavy
    sn = int(0.09 * SR)
    settle = bp(m.noise(sn), 200, 1800) * env_ad(sn, 0.002, 0.018) * 1.4
    out = np.zeros(n + sn)
    out[:ln] += lift
    out[:n] += s
    out[n - sn // 3 : n - sn // 3 + sn] += settle
    return norm(out)


def paper_drop(m):
    """A cut-out landing on paper: small air puff and flap."""
    n = int(0.25 * SR)
    puff = lp(m.noise(n), 400) * env_ad(n, 0.01, 0.03) * 1.5
    flap = bp(m.noise(n), 800, 5000) * env_ad(n, 0.002, 0.02)
    return norm(puff + flap)


def letter_tick(m, weight=1.0):
    n = int(0.05 * SR)
    f = m.u(2200, 3600)
    click = bp(m.noise(n), f * 0.7, f * 1.3) * env_ad(n, 0.0008, 0.006)
    body = np.sin(2 * np.pi * m.u(380, 520) * np.arange(n) / SR) * env_ad(n, 0.001, 0.012) * 0.6 * weight
    return norm(click + body)


def pencil(m, frames, intensity=1.0):
    n = int(frames / FPS * SR)
    t = np.linspace(0, 1, n)
    v = np.sin(np.pi * t) ** 0.6
    s = bp(m.noise(n), 1800, 7500)
    grain = 0.45 + 0.55 * norm(np.abs(lp(m.noise(n), 140)))
    return norm(s * grain * v * intensity)


def scribble(m, frames):
    """Fast back-and-forth pencil scribble."""
    n = int(frames / FPS * SR)
    t = np.arange(n) / SR
    s = bp(m.noise(n), 1500, 6500) * (0.3 + np.abs(np.sin(2 * np.pi * 6 * t)))
    return norm(s * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.4)


def glass_tap(m):
    """Finger tap on a phone screen."""
    n = int(0.08 * SR)
    hit = bp(m.noise(n), 1200, 5000) * env_ad(n, 0.0005, 0.006)
    body = np.sin(2 * np.pi * 180 * np.arange(n) / SR) * env_ad(n, 0.001, 0.02) * 0.7
    return norm(hit + body)


def ui_ping(m, f0=1320):
    """Very soft two-note notification."""
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    a = np.sin(2 * np.pi * f0 * t) * env_ad(n, 0.004, 0.18)
    b = np.zeros(n)
    k = int(0.09 * SR)
    b[k:] = np.sin(2 * np.pi * f0 * 1.5 * t[: n - k]) * env_ad(n - k, 0.004, 0.22)
    return norm(a + b * 0.8)


def ratchet(m, frames, ticks):
    """Clock hands spinning: a run of small ticks."""
    n = int(frames / FPS * SR)
    out = np.zeros(n + SR // 10)
    for i in range(ticks):
        p = i / max(1, ticks - 1)
        pos = int((1 - (1 - p) ** 1.6) * n)
        k = int(0.02 * SR)
        out[pos : pos + k] += bp(m.noise(k), 2500, 7000) * env_ad(k, 0.0003, 0.003)
    return norm(out)


def swish(m, frames):
    n = int(frames / FPS * SR)
    v = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return norm(bp(m.noise(n), 500, 4500) * v)


def highlighter(m, frames):
    n = int(frames / FPS * SR)
    t = np.linspace(0, 1, n)
    v = np.sin(np.pi * t) ** 0.5
    s = bp(m.noise(n), 900, 3800) * (0.7 + 0.3 * np.sin(2 * np.pi * 18 * t * frames / FPS))
    return norm(s * v)


def stamp(m):
    pre_n = int(0.12 * SR)
    pre = bp(m.noise(pre_n), 400, 3000) * np.linspace(0, 1, pre_n) ** 3 * 0.35
    n = int(0.6 * SR)
    t = np.arange(n) / SR
    f = 95 * np.exp(-t / 0.08) + 55
    thud = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(n, 0.002, 0.11)
    slap = bp(m.noise(n), 500, 2600) * env_ad(n, 0.0008, 0.025) * 1.3
    knock = bp(m.noise(n), 120, 600) * env_ad(n, 0.001, 0.05) * 0.8
    rattle = bp(m.noise(n), 2000, 7000) * env_ad(n, 0.004, 0.04) * 0.25
    out = np.zeros(pre_n + n)
    out[:pre_n] += pre
    out[pre_n:] += thud * 1.1 + slap + knock + rattle
    return norm(out), pre_n / SR * FPS


def lens_motor(m, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 1900 + 250 * np.sin(2 * np.pi * 7 * t)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR)
    buzz = np.sign(np.sin(2 * np.pi * 140 * t)) * 0.15
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 0.5
    return norm(bp((tone + buzz) * e, 900, 5000))


def pen_tick(m):
    """Pen ticking a box: two quick strokes."""
    n = int(0.16 * SR)
    out = np.zeros(n)
    a = int(0.05 * SR)
    out[:a] += bp(m.noise(a), 2000, 7000) * np.sin(np.pi * np.linspace(0, 1, a))
    b = int(0.09 * SR)
    out[a // 2 : a // 2 + b] += bp(m.noise(b), 1800, 6500) * np.sin(np.pi * np.linspace(0, 1, b)) * 0.9
    return norm(out)


# ================= common placements =================

def place_pans(m, pans, gain=-12):
    for i, p in enumerate(pans):
        a, b = p[0], p[1]
        side = p[2] if len(p) > 2 else 0
        s = paper_slide(m, b - a, 1.3 if i in (0, len(pans) - 1) else 1.0)
        if side:
            m.add(s * np.linspace(0.3, 1.0, len(s)), a, gain - 1, pan=0.35 * side)
            m.add(s * np.linspace(1.0, 0.3, len(s)), a, gain - 1, pan=-0.35 * side)
        else:
            m.add(s, a, gain, pan=m.u(-0.1, 0.1))


def place_word(m, text, start, dur=12, weight=1.0, gain=-25):
    step = min(dur / len(text), 1.6)
    for i, c in enumerate(text):
        if c != ' ':
            m.add(letter_tick(m, weight), start + i * step, gain + m.u(-2, 1), pan=m.u(-0.25, 0.25))


def place_focus(m, starts):
    for s0 in starts:
        m.add(lens_motor(m, 0.2), s0, -42, pan=0.1)
        m.add(lens_motor(m, 0.12), s0 + 11, -44, pan=0.1)


def crunch(m):
    """Paper crushed: a short burst of crackles."""
    n = int(0.3 * SR)
    out = np.zeros(n)
    for _ in range(60):
        p = int(m.rng.random() ** 1.8 * (n - 2000))
        k = int(m.u(0.002, 0.008) * SR)
        out[p : p + k] += bp(m.noise(k), 1500, 8000) * env_ad(k, 0.0003, k / SR / 4) * m.u(0.3, 1)
    body = lp(m.noise(n), 500) * env_ad(n, 0.005, 0.05) * 0.8
    return norm(out + body)


# ================= real recordings =================
# Paul's sound effects in public/sfx, resampled to 48 kHz mono and normalised.
import warnings as _warnings
from scipy.signal import resample_poly as _resample_poly

_SAMPLES = {}


def sample(name):
    if name not in _SAMPLES:
        with _warnings.catch_warnings():
            _warnings.simplefilter('ignore')
            sr, d = wavfile.read(f'public/sfx/{name}.wav')
        d = d.astype(np.float64)
        if d.ndim > 1:
            d = d.mean(axis=1)
        d = d - d.mean()
        if sr != SR:
            g = np.gcd(SR, sr)
            d = _resample_poly(d, SR // g, sr // g)
        _SAMPLES[name] = d / (np.max(np.abs(d)) + 1e-12)
    return _SAMPLES[name]


def clip(name, start_s, dur_s, fade_s=0.012):
    d = sample(name)
    a = int(start_s * SR)
    s = d[a:a + int(dur_s * SR)].copy()
    f = min(int(fade_s * SR), len(s) // 2)
    if f > 0:
        s[:f] *= np.linspace(0, 1, f)
        s[-f:] *= np.linspace(1, 0, f)
    return norm(s)


def pencil_take(m, frames, name='Writing_With_A_Pencil'):
    """A stretch of real pencil writing as long as the line being written, picked from the busiest parts."""
    d = sample(name)
    n = int(frames / FPS * SR)
    hop = SR // 20
    starts = np.arange(0, len(d) - n, hop)
    energy = np.array([np.sqrt(np.mean(d[s:s + n] ** 2)) for s in starts])
    top = starts[np.argsort(energy)[-12:]]
    s0 = int(m.rng.choice(top))
    return clip(name, s0 / SR, frames / FPS, fade_s=0.02)


def typed(m, frames):
    """Real typewriter keys for a label typing on over this many frames."""
    dur = min(frames / FPS, 0.95)
    return clip('Typewriter_Key_Multiple_2', 0.0, dur)


def curve_whoosh(m, pre, post):
    """Cutting the curve: air builds as the move accelerates into the cut, then falls away after it."""
    a = int(pre / FPS * SR)
    b = int(post / FPS * SR)
    z = m.noise(a + b)
    env = np.concatenate([np.linspace(0, 1, a) ** 3, np.exp(-np.arange(b) / (b / 4))])
    lo = bp(z, 300, 1800)
    hi = bp(z, 1800, 7000)
    tilt = np.concatenate([np.linspace(0.2, 1, a), np.linspace(1, 0.3, b)])
    return norm((lo * (1 - 0.5 * tilt) + hi * tilt) * env)


def real_stamp(m, which=None):
    """One of Paul's rubber stamp recordings."""
    name = which or ('Old_Rubber_Stamp_01' if m.rng.random() < 0.5 else 'Old_Rubber_Stamp_02')
    return clip(name, 0.0, 0.6)


def place_real_stamp(m, start, pan=0.0, gain=-16):
    """Stamp lands five frames after it starts (matches Stamp in shared.tsx). Synth thump underneath for weight."""
    m.add(real_stamp(m), start + 4, gain, pan=pan)
    s, pre = stamp(m)
    m.add(s, start + 5 - pre, gain - 8, pan=pan)


def phone_tap(m):
    """The first tap in Paul's phone tap recording."""
    return clip('EFX_EXT_Phone_Tap_02', 0.32, 0.2)


def drop_tick(m):
    """A small real drop for a cut-out landing."""
    return clip('Objects_Office_Dropping_Pencil_on_Table_03_VADI', 0, 0.24)


def land(m, start, pan=0.0, gain=-27):
    """A cut-out lands: soft synth flap plus a quiet real tick."""
    m.add(paper_drop(m), start, gain, pan=pan)
    m.add(drop_tick(m), start, gain - 9, pan=pan)
