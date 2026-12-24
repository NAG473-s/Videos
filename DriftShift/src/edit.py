"""Edit timing, English closed captions and the stereo soundtrack."""

import json
import math
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal
from scipy.io.wavfile import write

lines = {k: line for k, line, _ in json.loads(Path("narration.json").read_text())}
main = {
    "hook": 0.11,
    "guy": 3.24,
    "job": 5.29,
    "rule": 10.16,
    "line": 12.43,
    "stop": 15.28,
    "bet": 16.78,
    "car": 21.14,
    "forge": 24.14,
    "order": 27.54,
    "cannon": 30.56,
    "why": 33.24,
    "race": 35.1,
    "slide": 38.37,
    "close": 44.43,
    "oops": 47.12,
    "spot": 48.29,
    "found": 50.04,
    "idea": 52.66,
    "mop": 55.01,
    "yes": 60.33,
    "ding": 64.16,
    "final": 67.42,
}
short = {
    "sh1": 0.07,
    "sh2": 2.62,
    "sh3": 5.24,
    "close": 8.379,
    "spot": 10.59,
    "found": 12.31,
    "sh4": 13.72,
    "sh5": 16.38,
    "yes": 21.733,
    "ding": 24.08,
    "final": 26.87,
}
SR = 48000
PI = math.pi
rng = np.random.default_rng(479)
build = Path("build")
build.mkdir(exist_ok=True)


def timeline(d):
    return np.arange(round(d * SR)) / SR


def fade(x, attack=0.005, release=0.01):
    return (
        x
        * np.minimum(1, np.arange(len(x)) / (SR * attack))
        * np.minimum(1, np.arange(len(x), 0, -1) / (SR * release))
    )


def freq(n):
    return 440 * 2 ** ((n - 69) / 12)


def sine(hz, t):
    return np.sin(2 * PI * hz * t)


def phase(f):
    return 2 * PI * np.cumsum(f) / SR


def noise(d, lo=80, hi=10000):
    y = signal.sosfilt(
        signal.butter(2, [lo, hi], fs=SR, btype="bandpass", output="sos"),
        rng.standard_normal(len(timeline(d))),
    )
    return y / (y.std() * 3)


def add(at, y, gain=1, pan=0, channel=1):
    i = round(at * SR)
    start = max(0, -i)
    end = min(len(y), len(mix) - i)
    if start >= end:
        return
    pan = np.asarray(pan)
    if pan.ndim:
        pan = pan[start:end]
    x = y[start:end] * gain
    mix[i + start : i + end, 0, channel] += x * np.sqrt(1 - pan)
    mix[i + start : i + end, 1, channel] += x * np.sqrt(1 + pan)


def note(at, key, d, amp, instrument="key", pan=0):
    t = timeline(d)
    f = freq(key)
    a = 2 * PI * f * t
    if instrument == "key":
        y = (
            np.sin(a + 0.86 * np.sin(a * 2.013) * np.exp(-13 * t))
            + 0.21 * np.sin(3.993 * a)
            + 0.088 * np.sin(6.31 * a)
        ) * np.exp(-4.4 * t / d)
    elif instrument == "bass":
        y = np.tanh(
            1.38 * np.sin(a)
            + 0.371 * np.sin(2 * a)
            + 0.23 * np.sin(3 * a)
            + 0.126 * np.sin(5 * a)
        )
        y *= 1 - 0.62 * t / d
    elif instrument == "stabs":
        y = (
            (
                np.sin(a)
                + 0.7 * np.sin(a * 1.005)
                + 0.24 * np.sin(2 * a)
                + 0.16 * np.sin(3 * a)
                + 0.068 * np.sin(4 * a)
            )
            * 0.548
            * np.exp(-1.95 * t / d)
        )
    else:
        y = (
            np.sin(a + 1.132 * np.exp(-8 * t) * np.sin(2 * a))
            + 0.342 * np.sin(a * 0.996)
            + 0.28 * np.sin(2 * a)
        ) * np.exp(-2.39 * t / d)
    add(at, fade(y, 0.004 if instrument != "stabs" else 0.023, 0.028), amp, pan, 2)
    if instrument in ["key", "lead"]:
        add(at + 0.19, fade(y), 0.17 * amp, -pan, 2)


def drums(at, kind, g):
    if kind == "kick":
        t = timeline(0.39)
        y = np.sin(2 * PI * (49 * t + 2.92 * (1 - np.exp(-43 * t)))) * np.exp(
            -11 * t
        ) + 0.34 * noise(0.39, 234, 5200) * np.exp(-91 * t)
    elif kind == "snare":
        t = timeline(0.314)
        y = (
            0.52 * sine(193, t) * np.exp(-26 * t)
            + noise(0.314, 870, 12500) * np.exp(-14 * t) * 1.51
        )
        y += 0.43 * noise(0.314, 2300, 8800) * np.exp(-65 * np.abs(t - 0.034))
    else:
        t = timeline(0.164)
        y = 1.36 * noise(0.164, 6400, 15800) * np.exp(-29 * t)
    add(at, fade(y, 0.0008), g, 0.231 if kind == "hat" else 0, 2)


def score(start, end, style):
    # A syncopated four-note theme that follows the bellhop between worlds.
    action = style == "drive"
    for b in range(math.ceil((end - start) / 2)):
        base = start + b * 2
        root = [38, 34, 41, 36][b % 4]
        chord = [0, 3 if b % 4 == 0 else 4, 7, 10 if b % 4 == 0 else 12]
        for j in range(16):
            at = base + j * 0.125
            if at > end - 0.05:
                break
            if j in ([0, 3, 6, 8, 11, 14] if action else [0, 6, 10]):
                note(
                    at,
                    root + (12 if j in (3, 10, 11) else 0),
                    0.21 if action else 0.345,
                    0.089 if action else 0.066,
                    "bass",
                )
            if j in (2, 7, 10, 14) and style != "sneak":
                for i, n in enumerate(chord[:3]):
                    note(
                        at,
                        root + 24 + n,
                        0.213 if action else 0.349,
                        0.031 if action else 0.026,
                        "stabs",
                        -0.36 + i * 0.31,
                    )
            if j in (0, 3, 6, 9, 10, 14):
                k = [0, 3, 6, 9, 10, 14].index(j)
                if style != "sneak" or j in (0, 6, 9):
                    key = (
                        root + 36 + chord[[2, 3, 2, 1, 0, 1][k]] - (12 if b % 2 else 0)
                    )
                    note(
                        at,
                        key,
                        0.362 if j != 10 else 0.53,
                        0.043 if action else 0.049,
                        "lead" if action else "key",
                        0.277 * (-1) ** k,
                    )
            if action:
                if j in [0, 6, 8, 11]:
                    drums(at, "kick", 0.139)
                if j in [4, 12]:
                    drums(at, "snare", 0.112)
                if j % 2 == 0 or j in [11, 15]:
                    drums(at, "hat", 0.046 if j % 4 else 0.025)
            elif j in (4, 12):
                drums(at, "hat", 0.031)


def swoosh(at, d=0.44, vol=0.16):
    t = timeline(d)
    f = phase(2100 * np.exp(-4 * t / d) + 140)
    add(
        at,
        (noise(d, 210, 4100) + 0.225 * np.sin(f)) * np.sin(PI * t / d) ** 2,
        vol,
        0.78 * (t / d - 0.5),
    )
    add(at, sine(70, t) * np.sin(PI * t / d) ** 3, vol * 0.43)


def thump(at, vol=0.25):
    t = timeline(0.69)
    add(
        at,
        fade(
            (np.sin(phase(47 + 109 * np.exp(-31 * t))) + 0.54 * noise(0.69, 80, 540))
            * np.exp(-8.1 * t),
            0.001,
        ),
        vol,
    )
    add(at, fade(noise(0.69, 750, 6380) * np.exp(-27 * t), 0.0005), vol * 1.31)


def jingle(at, gain, pan):
    """Three small metal bells ringing at slightly different times."""
    t = timeline(0.25)
    for i, f in enumerate((2374, 2791, 3523)):
        y = sine(f, t) + 0.5 * sine(1.639 * f, t) + 3 * noise(0.25, 6700, 13000)
        add(at + 0.026 * i, fade(y * np.exp(-25 * t), 0.002), gain, pan, 2)


def bell(at, key=86, g=0.145):
    t = timeline(1.71)
    f = freq(key)
    y = sum(
        sine(f * a, t) * v * np.exp(-k * t)
        for a, v, k in [
            (1, 1, 3.8),
            (2.01, 0.31, 5.64),
            (2.66, 0.19, 7.88),
            (4.13, 0.14, 9.21),
        ]
    )
    add(at, fade(y, 0.001), g, -0.114)
    add(at + 0.13, fade(y), g * 0.241, 0.67)


def skid(at, d, v=0.097):
    t = timeline(d)
    y = phase(
        817
        + 196 * sine(0.643, t)
        + 66 * sine(3.73, t)
        + 24 * sine(21.3, t)
        + noise(d, 12, 126) * 104
    )
    add(
        at,
        fade(
            (np.sin(y) + 0.29 * np.sin(y * 2.23) + 2.07 * noise(d, 1179, 6400))
            * (0.693 + 0.239 * sine(2.4, t)),
            0.064,
            0.143,
        ),
        v,
    )


def motor(at, d, amp=0.105):
    t = timeline(d)
    rpm = (
        65
        + 98 * (1 - np.exp(-1.94 * t))
        + 17 * sine(0.627, t)
        - 34 * np.exp(-5 * np.mod(t, 1.49))
    )
    a = phase(rpm + noise(d, 10, 122) * 4.81)
    y = np.tanh(
        0.94 * np.sin(a)
        + 0.46 * np.sin(a / 2)
        + 0.32 * np.sin(2 * a)
        + 0.34 * np.sin(3 * a)
        + 0.14 * np.sin(5 * a)
    )
    add(at, fade(y + noise(d, 92, 519) * 0.571, 0.128, 0.21), amp, 0.31 * sine(0.33, t))
    add(at, fade(noise(d, 600, 4900), 0.237, 0.3), amp * 0.511)


def roll(at, d):
    t = timeline(d)
    add(at, fade(noise(d, 110, 740) * (0.4 + 0.25 * sine(15.3, t))), 0.125)
    for k, i in enumerate(np.arange(at, at + d, 0.163)):
        z = timeline(0.081)
        add(
            i,
            fade(
                (sine(313 + 43 * (k % 2), z) + noise(0.081, 264, 3900))
                * np.exp(-53 * z),
                0.0008,
            ),
            0.048,
            0.25,
        )


def splat(at, d=0.9):
    t = timeline(d)
    add(at, fade(noise(d, 415, 11200) * np.exp(-4.65 * t), 0.002), 0.296)
    for _ in range(26):
        t = timeline(0.066)
        y = (
            np.sin(phase(rng.uniform(193, 1131) * (1 + t * 16)))
            * np.sin(PI * t / 0.066) ** 2
        )
        add(
            at + rng.random() * 0.643,
            y,
            rng.uniform(0.016, 0.052),
            rng.uniform(-0.58, 0.58),
        )


def clang(at):
    thump(at, 0.193)
    bell(at, 79, 0.092)
    bell(at + 0.018, 85, 0.069)


def srt_stamp(t):
    ms = round(t * 1000)
    return f"00:{ms // 60000:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def speech(cues, target, folder=Path("narration"), script=lines, effects=()):
    timed = list(effects)
    for name, at in cues.items():
        y, sr = sf.read(folder / (name + ".flac"))
        if name == "yes" and cues is short:
            y = y[round(sr * 1.04) :]
        y = signal.resample_poly(y, SR, sr)
        y = signal.sosfilt(
            signal.butter(2, 74, fs=SR, btype="highpass", output="sos"), y
        )
        y *= 0.159 / y.std()
        y = 0.855 * np.tanh(y * 1.28)
        add(at, y, 1.0, 0, 0)
        line = (
            script[name]
            .replace(" the bellhop hunts", "\nthe bellhop hunts")
            .replace("in a circle, with", "in a circle,\nwith")
        )
        if name == "yes" and cues is short:
            line = "I love those dwarves."
        end = min(len(mix) / SR, at + len(y) / SR + 0.079)
        timed.append((at, end, line))
    captions = [
        f"{i}\n{srt_stamp(at)} --> {srt_stamp(end)}\n{text}\n"
        for i, (at, end, text) in enumerate(sorted(timed), 1)
    ]
    Path("../" + target + ".en.srt").write_text("\n".join(captions), encoding="utf-8")


def sound(short_mode):
    global mix
    length = 29.25 if short_mode else 70.0
    mix = np.zeros((round(length * SR), 2, 3), np.float32)
    if short_mode:
        speech(short, "Drift-Shift-Short")
        score(0, 10.43, "drive")
        score(11.57, 18.05, "sneak")
        score(21, 23.89, "keys")
        motor(0, 2.52)
        skid(1.07, 1.398, 0.053)
        roll(2.55, 2.52)
        thump(5.11)
        clang(6.26)
        motor(6.497, 4.18)
        skid(7.074, 2.83, 0.061)
        swoosh(10.21, 0.48)
        swoosh(12.05, 0.42, 0.103)
        roll(12.798, 1.13)
        swoosh(15.023, 0.689, 0.111)
        bell(17.459, 86, 0.092)
        shot, impact, end = 18.583, 20, 24
    else:
        speech(main, "Drift-Shift")
        score(0, 3.18, "drive")
        score(5.234, 14.29, "keys")
        score(16.665, 20.93, "keys")
        score(21, 33, "drive")
        score(35, 46.94, "drive")
        score(49.55, 56.84, "sneak")
        score(60, 63.766, "keys")
        motor(0, 3.222)
        skid(0.92, 1.62, 0.054)
        swoosh(2.899, 0.532)
        thump(3.253, 0.187)
        bell(4.786, 74, 0.078)
        roll(5.43, 9.05)
        skid(14.218, 0.33, 0.083)
        clang(14.54)
        swoosh(17.61, 0.71, 0.097)
        swoosh(20.614, 0.551)
        motor(20.986, 3.02)
        skid(22.423, 1.136, 0.056)
        thump(24.003, 0.217)
        t = timeline(10.57)
        add(24.1, fade(noise(10.57, 63, 425) + 0.27 * noise(10.57, 1690, 9700)), 0.089)
        for a in [28.87, 31.322]:
            swoosh(a - 0.398, 0.401)
            clang(a)
        bell(34.388, 78, 0.091)
        roll(35, 3.42)
        motor(37.19, 10.149, 0.104)
        for s, d in [(38.055, 1.609), (41.185, 1.66), (45.681, 1.435)]:
            skid(s, d, 0.058)
        swoosh(46.662, 0.422)
        thump(47.05, 0.158)
        bell(49.845, 81, 0.073)
        roll(50.57, 2.112)
        swoosh(53.092, 0.913, 0.093)
        bell(55.85, 91, 0.084)
        shot, impact, end = 57.083, 58.5, 64
    thump(shot, 0.196)
    swoosh(shot - 0.066, 0.665, 0.211)
    t = timeline(0.963)
    add(
        shot,
        fade(
            np.sin(phase(176 + 439 * np.exp(-11 * t)) + 0.73 * sine(33, t))
            * np.exp(-5.4 * t)
        ),
        0.153,
    )
    thump(impact, 0.233)
    splat(impact)
    clang(impact + 0.248)
    for i, key in enumerate((74, 78, 81, 86)):
        bell(impact + 0.647 + 0.129 * i, key, 0.065)
    bell(end + 0.06, 83, 0.145)
    bell(end + 0.227, 79, 0.097)
    swoosh(end + 1.511, 0.81, 0.106)
    thump(end + 2.677, 0.231)
    roll(end + 2.836, length - end - 2.893)
    for f in (38, 45, 50, 53, 60):
        note(end + 2.691, f, 1.636, 0.094, "stabs", rng.uniform(-0.418, 0.418))
    thump(length - 0.332, 0.241)
    master(build / ("short.wav" if short_mode else "wide.wav"))


def master(output):
    # Duck the score beneath the voice and keep a little stereo room ambience.
    envelope = signal.fftconvolve(
        np.abs(mix[:, 0, 0]), np.ones(13200) / 13200, mode="same"
    )
    duck = np.clip(envelope * 8, 0, 1)[:, None]
    y = (
        mix[:, :, 0]
        + mix[:, :, 1] * (0.934 - 0.227 * duck)
        + mix[:, :, 2] * (1.11 - 0.389 * duck)
    )
    for dt, a in [(0.059, 0.045), (0.116, 0.032), (0.178, 0.019)]:
        n = int(SR * dt)
        y[n:] += a * y[:-n, ::-1]
    y = np.tanh(y * 1.043)
    y[-4800:] *= np.linspace(1, 0, 4800)[:, None]
    write(
        output,
        SR,
        (y * 31600).astype("int16"),
    )


if __name__ == "__main__":
    sound(False)
    sound(True)
