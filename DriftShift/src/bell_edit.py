"""Drift Shift, Floor 02. An accelerating shuffle, a false victory and a getaway."""

from pathlib import Path
import json

import numpy as np
import edit as e
from titles import header, line

folder = Path("../Floor-02")
cues = dict(
    key=0.06,
    bet=2.08,
    middle=5.00,
    fast=8.45,
    choose=12.95,
    reveal=16.22,
    saved=17.385,
    engine=19.048,
    spare=22.26,
    hat=24.41,
)


def sound():
    e.mix = np.zeros((27 * e.SR, 2, 3), np.float32)
    script = {k: v for k, v, _ in json.loads((folder / "narration.json").read_text())}
    script["bet"] = "Lose track of it,\nand this ghost gets my car."
    script["engine"] = "[Engine starts]\nWait. Why is my engine running?"
    effects = [
        (6.4, 8.36, "[Bells slide and chime]"),
        (10.02, 12.74, "[The chimes speed up]"),
        (14.47, 15.98, "[Clock ticks]"),
        (21.01, 22.17, "[Tires squeal]"),
    ]
    e.speech(cues, "Floor-02/Which-Bell", folder / "narration", script, effects)
    e.bell(0, 86, 0.132)
    e.score(0.045, 6.34, "sneak")
    e.swoosh(1.86, 0.34, 0.143)
    e.thump(2.07, 0.146)
    e.swoosh(3.022, 0.457)
    e.motor(3.27, 1.53, 0.088)
    e.skid(3.408, 0.783, 0.064)
    e.bell(4.97, 81, 0.097)
    e.bell(5.144, 86, 0.068)
    e.swoosh(5.94, 0.449, 0.1)
    e.thump(6.34, 0.213)
    e.bell(6.35, 74, 0.101)
    # The percussion and bass follow the actual swap times in the animation.
    moves = json.loads(Path("bell_moves.json").read_text())
    for i, (at, a, b, d) in enumerate(moves):
        root = [38, 38, 34, 36, 38, 41, 45][i]
        e.drums(at, "kick", 0.146)
        e.note(at, root, d * 0.47, 0.103, "bass")
        e.note(at + 0.667 * d, root + 12, 0.154, 0.074, "bass")
        e.drums(at + 0.5 * d, "snare", 0.103)
        for k in (0, 1, 2, 3):
            e.drums(at + k * d / 4, "hat", 0.043)
        t = e.timeline(d)
        arc = np.sin(np.pi * t / d)
        # A soft brush against the felt, moving with the nearer bell.
        e.add(
            at,
            e.noise(d, 430, 4400) * arc**3,
            0.189,
            (a - 1) + (b - a) * (0.5 - 0.5 * np.cos(np.pi * t / d)),
        )
        e.note(at + 0.25 * d, root + 31, 0.29, 0.061, "key", (a - 1) * 0.52)
        e.bell(at + d - 0.044, [74, 77, 79, 81, 84, 86, 88][i], 0.091)
        e.thump(at + d - 0.026, 0.103)
    for i, k in enumerate([69, 72, 76]):
        e.note(12.85 + i * 0.547, k, 0.449, 0.147, "key", (i - 1) * 0.6)
    for i in range(6):
        at = 14.465 + i * 0.248
        t = e.timeline(0.082)
        e.add(
            at,
            e.fade(
                (e.sine(960 + (i % 2) * 465, t) + e.noise(0.082, 960, 5900))
                * np.exp(-96 * t),
                0.001,
            ),
            0.151,
        )
        if i % 2 == 0:
            e.drums(at, "kick", 0.151)
    e.swoosh(15.91, 0.411, 0.182)
    e.thump(16.046, 0.23)
    for i, k in enumerate((62, 66, 69, 74, 78, 81, 86)):
        e.note(16.066 + 0.088 * i, k, 0.923, 0.071, "lead", 0.29 * (-1) ** i)
    e.bell(16.56, 86, 0.119)
    for at, root in ((16.08, 38), (17.08, 43), (18.08, 38)):
        e.drums(at, "kick", 0.143)
        e.note(at, root, 0.51, 0.079, "bass")
        for j, k in enumerate((0, 4, 7)):
            e.note(at + 0.18, root + 24 + k, 0.659, 0.046, "stabs", (j - 1) * 0.32)
        e.drums(at + 0.51, "hat", 0.048)
    # Stop the tune for the first engine cough.
    for i in range(4):
        e.thump(18.774 + i * 0.061, 0.091)
    e.motor(18.81, 2.112, 0.105)
    e.swoosh(20.64, 0.558, 0.184)
    e.motor(20.961, 3.376, 0.124)
    e.skid(20.985, 1.29, 0.109)
    e.score(20.96, 24.3, "drive")
    e.swoosh(24.064, 0.413, 0.18)
    e.bell(24.378, 81, 0.111)
    e.note(24.39, 38, 0.521, 0.092, "bass")
    for j, k in enumerate([69, 74, 77, 81]):
        e.note(25.44 + j * 0.145, k, 0.42, 0.072, "key", 0.3 * (-1) ** j)
    e.thump(26.491, 0.155)
    e.bell(26.513, 81, 0.102)
    e.master(e.build / "bells.wav")


def captions():
    text = header(1080, 1920)
    for a, b, y, first, last in [
        (0, 2.05, 1482, "KEEP YOUR EYES", "ON MY CAR KEY."),
        (2.08, 3.28, 1400, "LOSE TRACK", "OF IT..."),
        (3.29, 4.95, 1420, "AND THIS GHOST", "GETS MY CAR."),
        (4.96, 6.41, 280, "IT STARTS IN", "THE MIDDLE."),
        (8.42, 9.82, 222, "THINK YOU CAN", "KEEP UP?"),
        (12.88, 14.48, 180, "", "ONE, TWO, OR THREE?"),
        (14.48, 16.02, 180, "", "LOCK IT IN!"),
        (16.22, 17.29, 254, "", "NUMBER ONE!"),
        (17.35, 18.86, 254, "WE SAVED", "MY CAR!"),
        (19.02, 19.53, 1350, "", "WAIT."),
        (19.53, 20.94, 1350, "WHY IS MY ENGINE", "RUNNING?"),
        (22.22, 23.62, 341, "HE HAD", "A SPARE!"),
        (24.36, 26.43, 246, "IT WAS ON HIS HAT", "THE WHOLE TIME!"),
    ]:
        size = 110 if len(last) > 15 else 124
        tag = (
            r"{\an5\pos(516,"
            + str(y)
            + r")\fad(16,35)\fscx92\fscy92\t(0,95,\fscx103\fscy103)\t(95,164,\fscx100\fscy100)\fs101\bord8\shad6}"
        )
        title = (
            (first + r"\N" if first else "")
            + r"{\fs"
            + str(size)
            + r"\c&H23D6FF&}"
            + last
        )
        text += line(a, b, tag + title)
    for i in range(6):
        x = 248 + i * 96
        for color, end in (("4F3328", 16.02), ("23D6FF", 15.95 - 0.248 * i)):
            text += line(
                14.48,
                end,
                r"{\an7\pos("
                + str(x)
                + r",256)\shad0\bord4\p1\c&H"
                + color
                + r"&}m 6 0 l 85 0 79 21 0 21",
            )
    (e.build / "bells.ass").write_text(text)


if __name__ == "__main__":
    sound()
    captions()
