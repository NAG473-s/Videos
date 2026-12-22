"""Drift Shift, Floor 03. Original score, sound design and English captions."""

import json
from pathlib import Path

import numpy as np
import edit as e
from titles import header, line

folder = Path("../Floor-03")
cues = dict(
    stole=0.037,
    copies=1.757,
    gate=3.341,
    which=5.173,
    pick=6.91,
    look=9.404,
    real=13.64,
    dust=14.831,
    drop=17.833,
    win=20.073,
    wait=22.343,
    wheel=23.812,
)
countdown = [11.013, 11.86, 12.701, 13.55]


def chase(start, stops):
    # Four bass turns. The eight-beat pattern runs up to the first countdown tick.
    pattern = [(38, 65, 69, 72), (34, 65, 70, 74), (41, 65, 69, 72), (36, 64, 67, 72)]
    for bar in range(8):
        root, third, fifth, high = pattern[bar % 4]
        for j in range(16):
            at = start + (0.1118 * (bar * 16 + j))
            if at >= stops:
                return
            if j in (0, 3, 6, 8, 11, 14):
                e.note(at, root + (12 if j in (3, 11) else 0), 0.196, 0.092, "bass")
            if j in (2, 7, 10, 14):
                for h, k in enumerate([root + 24, third, fifth]):
                    e.note(at, k, 0.245, 0.031, "stabs", (h - 1) * 0.52)
            if j in (0, 6, 8, 11):
                e.drums(at, "kick", 0.152)
            if j in (4, 12):
                e.drums(at, "snare", 0.118)
            if j % 2 == 0 or j == 15:
                e.drums(at, "hat", 0.043)
            if j in (0, 2, 6, 9, 10, 14):
                note = [high, fifth, third, fifth, high, fifth + 12][
                    (0, 2, 6, 9, 10, 14).index(j)
                ]
                e.note(
                    at,
                    note,
                    0.381,
                    0.052,
                    "lead" if bar % 2 == 0 else "key",
                    0.27 * np.cos(j),
                )


def sweep(at, duration, reverse=False):
    t = e.timeline(duration)
    fraction = t / duration
    hz = 147 + 781 * (1 - fraction if reverse else fraction) ** 2
    for direction in [-1, 1]:
        phase = e.phase(hz * (1 + 0.012 * direction))
        y = np.sin(phase + 0.54 * e.sine(19, t)) + 0.3 * np.sin(phase * 2.013)
        e.add(
            at,
            y * np.sin(np.pi * fraction) ** 2,
            0.056,
            direction * (0.58 - 0.396 * fraction),
        )
    e.swoosh(at, duration, 0.174)


def sound():
    e.mix = np.zeros((27 * e.SR, 2, 3), np.float32)
    script = {
        k: line for k, line, _ in json.loads((folder / "narration.json").read_text())
    }
    script["dust"] = "Only the real brushes\nwipe away the dust."
    effects = [
        (8.238, 9.309, "[Engines rev]"),
        (10.974, 13.455, "[Three beeps]"),
        (18.988, 19.982, "[Gate slams. Tires squeal.]"),
        (25.512, 26.787, "[Two short honks]"),
    ]
    e.speech(cues, "Floor-03/Real-Car", folder / "narration", script, effects)
    # Bell, gear change and a stereo sweep as two doubles appear.
    e.bell(0, 81, 0.088)
    e.thump(0.007, 0.147)
    e.motor(-0.13, 3.456, 0.09)
    e.skid(0.68, 0.801, 0.058)
    sweep(1.315, 0.67)
    e.thump(1.857, 0.205)
    for i, k in enumerate((62, 69, 74, 81)):
        e.note(1.907 + i * 0.089, k, 0.78, 0.062, "lead", -0.64 + i * 0.41)
    chase(2.07, 10.88)
    e.thump(3.275, 0.171)
    e.roll(3.777, 1.142)
    e.swoosh(4.777, 0.582, 0.119)
    e.motor(5.117, 5.984, 0.086)
    e.skid(5.164, 0.887, 0.061)
    e.swoosh(5.963, 0.965, 0.088)
    for i, k in enumerate([74, 77, 81]):
        e.bell(6.928 + 0.408 * i, k, 0.085)
        e.note(6.928 + 0.408 * i, k - 24, 0.28, 0.103, "key", (i - 1) * 0.72)
    e.motor(8.083, 1.337, 0.078)
    e.swoosh(9.198, 0.43, 0.083)
    for i, at in enumerate(countdown[:-1]):
        t = e.timeline(0.259)
        e.drums(at, "kick", 0.186)
        e.add(
            at,
            e.fade((e.sine(742, t) + 0.28 * e.sine(1484, t)) * np.exp(-13 * t), 0.001),
            0.136,
        )
        e.drums(at + 0.417, "hat", 0.047)
    sweep(13.224, 0.724, True)
    e.thump(13.638, 0.211)
    for i, k in enumerate([74, 78, 81, 86]):
        e.bell(13.617 + i * 0.109, k, 0.087)
    e.motor(13.972, 5.784, 0.085)
    chase(14.135, 18.43)
    # Fine rotating hiss when the lens passes the real brush.
    t = e.timeline(2.79)
    hiss = e.noise(2.79, 790, 7850) * (0.77 + 0.225 * e.sine(13, t))
    e.add(14.74, e.fade(hiss, 0.07, 0.29), 0.156, 0.51 * np.cos(t * 2.7))
    e.swoosh(15.85, 0.523, 0.104)
    e.bell(16.431, 86, 0.079)
    e.bell(16.58, 90, 0.06)
    e.swoosh(17.536, 0.441, 0.168)
    e.roll(18.132, 0.605)
    e.swoosh(18.46, 0.356, 0.185)
    e.clang(18.781)
    e.thump(18.872, 0.247)
    e.skid(18.821, 1.168, 0.147)
    for i, k in enumerate((62, 66, 69, 74, 78)):
        e.note(19.949 + 0.079 * i, k, 0.882, 0.064, "lead", 0.3 * (-1) ** i)
    for at, k in ((20.12, 38), (20.584, 43), (21.057, 45), (21.53, 38)):
        e.drums(at, "kick", 0.139)
        e.note(at, k, 0.364, 0.088, "bass")
        for h in (0, 4, 7):
            e.note(at + 0.09, k + h + 24, 0.42, 0.033, "stabs")
    sweep(21.845, 0.622)
    e.note(22.248, 50, 0.688, 0.085, "bass")
    e.swoosh(22.968, 0.609, 0.103)
    for i, k in enumerate((76, 73, 70, 66, 62)):
        e.note(23.6 + i * 0.202, k, 0.364, 0.071, "key", 0.37 * (-1) ** i)
    # Two comic, slightly out-of-tune car horn blasts.
    for at, d in [(25.542, 0.155), (25.804, 0.368)]:
        t = e.timeline(d)
        y = sum(
            e.sine(k, t) + 0.35 * e.sine(k * 2, t) + 0.22 * e.sine(k * 3, t)
            for k in (350, 438)
        )
        e.add(at, e.fade(np.tanh(y), 0.009, 0.041), 0.149)
    e.swoosh(26.137, 0.497, 0.163)
    e.thump(26.491, 0.179)
    e.bell(26.523, 86, 0.088)
    e.master(e.build / "cars.wav")


def captions():
    text = header(1080, 1920)
    for a, b, y, first, last in [
        (0, 1.688, 1446, "THIS GHOST", "STOLE MY CAR."),
        (1.744, 3.226, 1380, "AND MADE", "TWO COPIES!"),
        (3.291, 5.058, 1384, "I'VE ONLY GOT", "ONE GATE."),
        (5.131, 6.818, 322, "WHICH CAR", "DO I STOP?"),
        (6.882, 8.48, 305, "", "A, B, OR C?"),
        (9.304, 10.857, 301, "WATCH", "THE FLOOR."),
        (13.587, 14.677, 298, "", "IT'S C!"),
        (14.791, 16.116, 291, "ONLY THE REAL", "BRUSHES"),
        (16.116, 17.704, 324, "WIPE AWAY", "THE DUST."),
        (17.769, 18.918, 1428, "", "DROP THE GATE!"),
        (20.035, 21.905, 312, "HA! I GOT", "MY CAR BACK!"),
        (22.272, 23.445, 306, "", "WAIT A SECOND."),
        (23.756, 25.485, 219, "HE TOOK THE", "STEERING WHEEL!"),
    ]:
        size = 130 if len(last) < 12 else 116
        if a == 13.587:
            size = 159
        tag = (
            r"{\an5\pos(516,"
            + str(y)
            + r")\fad(16,35)\fscx91\fscy91\t(0,95,\fscx104\fscy104)\t(95,164,\fscx100\fscy100)\fs105\bord9\shad6}"
        )
        title = (
            (first + r"\N" if first else "")
            + r"{\fs"
            + str(size)
            + r"\c&H23D6FF&}"
            + last
        )
        text += line(a, b, tag + title)
    for i in range(3):
        at, end = countdown[i : i + 2]
        text += line(
            at,
            end,
            r"{\an5\pos(518,337)\fscx135\fscy135\t(0,134,\fscx100\fscy100)\fs185\c&H23D6FF&\bord10\shad8}"
            + str(3 - i),
        )
        for j in range(3 - i):
            x = 348 + 119 * j
            text += line(
                at,
                end,
                r"{\an7\pos("
                + str(x)
                + r",471)\shad0\bord4\p1\c&H23D6FF&}m 7 0 l 110 0 103 23 0 23",
            )
    (e.build / "cars.ass").write_text(text)


if __name__ == "__main__":
    sound()
    captions()
