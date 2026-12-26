"""One text source for the open captions and the archived SRTs of Floors 09–11."""

import itertools
import sys
from pathlib import Path

import numpy as np
from scipy import signal

import edit as e
from midnight_edit import audio
from titles import header, line

editions = {
    "bank": ("09", "Piggy-Bank"),
    "brakes": ("10", "Brake-Wire"),
    "lift": ("11", "Balloon-Leak"),
}
# The vertical bar is the line break before the highlighted phrase.
scripts = {
    "bank": [
        (0, 2.14, 1465, "I need two coins|to get out!"),
        (2.19, 4.52, 248, "Which piggy bank|is full?"),
        (4.72, 6.42, 262, "Watch them bounce."),
        (7.99, 9.28, 247, "Missed it?"),
        (9.46, 10.87, 244, "One more time."),
        (10.94, 12.96, 257, "A, B, or C?"),
        (15.99, 17.04, 269, "It's B!"),
        (17.08, 19.03, 318, "It barely|bounced!"),
        (19.15, 20.87, 342, "Two coins!"),
        (20.98, 23.41, 280, "Hey! Who's|driving my car?"),
    ],
    "brakes": [
        (0, 1.98, 301, "A pig stole|my car!"),
        (2.04, 4, 311, "He's heading|for the edge!"),
        (4.1, 6.49, 1532, "One button hits|the brakes."),
        (6.6, 9.08, 213, "Follow the wire|from the stop sign."),
        (9.16, 10.96, 220, "Careful where|they cross."),
        (11, 12.94, 232, "A, B, or C?"),
        (16.01, 17.35, 244, "Hit C!"),
        (18.48, 20.02, 301, "We stopped!"),
        (20.64, 23.44, 1447, "Since when|can pigs fly?"),
    ],
    "lift": [
        (0, 1.93, 303, "My car is|falling!"),
        (2.04, 4.32, 225, "One balloon|has a leak."),
        (4.44, 6.35, 245, "Can you spot it?"),
        (6.55, 8.85, 236, "Look for a|puff of air."),
        (9.31, 10.94, 252, "There it goes again!"),
        (11.01, 12.92, 238, "A, B, or C?"),
        (16.04, 17.1, 272, "It's A!"),
        (17.18, 19.05, 281, "Patch that hole!"),
        (19.35, 20.95, 231, "It worked!"),
        (21.07, 23.46, 293, "Wait. Is that|chewing gum?"),
    ],
}
sounds = {
    "bank": [(6.43, 7.88, "[Three piggy banks bounce]")],
    "brakes": [(17.39, 18.42, "[Tires squeal]")],
    "lift": [(7.74, 8.85, "[Air hisses]"), (18.55, 19.29, "[Splat]")],
}


def captions(mode):
    floor, base = editions[mode]
    cues = [(a, b, tx.replace("|", " ")) for a, b, y, tx in scripts[mode]]
    # End the standalone title cue at the sound cue, leaving the picture unchanged.
    for start, _, _ in sounds[mode]:
        cues = [(a, start if a < start < b else b, tx) for a, b, tx in cues]
    cues.extend(sounds[mode] + [(13, 15.95, "[Three countdown beeps]")])
    ordered = sorted(cues)
    assert all(0 <= a < b <= 24 for a, b, _ in ordered)
    assert all(c[1] <= d[0] for c, d in itertools.pairwise(ordered))
    srt = "\n".join(
        f"{i}\n{e.srt_stamp(a)} --> {e.srt_stamp(b)}\n{cue}\n"
        for i, (a, b, cue) in enumerate(ordered, 1)
    )
    (Path("../Floor-" + floor) / (base + ".en.srt")).write_text(srt, encoding="utf-8")
    ass = header(1080, 1920)
    for a, b, y, tx in scripts[mode]:
        pieces = tx.upper().split("|")
        size = min(161, int(1890 / max(len(s) for s in pieces)))
        if mode == "brakes" and len(pieces) > 1:
            size = min(size, 120)
        tag = (
            r"{\an5\pos(518,"
            + str(y)
            + r")\fad(0,40)\fscx92\fscy92\t(0,98,\fscx103\fscy103)\t(98,173,\fscx100\fscy100)\bord10\shad6\fs"
            + str(round(size * 0.876))
            + "}"
        )
        title = (
            (pieces[0] + r"\N" if len(pieces) == 2 else "")
            + r"{\fs"
            + str(size)
            + r"\c&H23D6FF&}"
            + pieces[-1]
        )
        ass += line(a, b, tag + title)
    y = 257 if mode == "brakes" else 1496
    if mode != "brakes":
        ass += line(13, 15.957, r"{\an5\pos(515,237)\fs138\bord9\shad6}A, B, OR C?")
    for i, at in enumerate([13, 14, 15]):
        ass += line(
            at,
            at + 1,
            r"{\an5\pos(516,"
            + str(y)
            + r")\fscx124\fscy124\t(0,135,\fscx100\fscy100)\fs185\c&H23D6FF&\bord10\shad7}"
            + str(3 - i),
        )
        for side in (-1, 1):
            for j in range(3 - i):
                x = 516 + side * (135 + 79 * j) - 31
                ass += line(
                    at,
                    at + 1,
                    r"{\an7\pos("
                    + str(x)
                    + ","
                    + str(y - 12)
                    + r")\shad3\bord4\p1\c&H23D6FF&}m 10 0 l 68 0 58 26 0 26",
                )
    (e.build / (mode + ".ass")).write_text(ass, encoding="utf-8")


def sound(mode):
    floor, _ = editions[mode]
    e.mix = np.zeros((24 * e.SR, 2, 3), np.float32)
    if mode != "lift":
        read = signal.sosfilt(
            signal.butter(2, 76, fs=e.SR, btype="highpass", output="sos"),
            audio(floor, "read").mean(axis=1),
        )
        for a, b, _, _ in scripts[mode]:
            clip = read[round(e.SR * a) : round(e.SR * b)]
            e.add(
                a,
                e.fade(0.87 * np.tanh(0.155 * clip / clip.std()), 0.01, 0.026),
                channel=0,
            )
    road = audio("06", "fx").mean(axis=1)
    booth = audio("07", "fx").mean(axis=1)
    toys = audio("09", "fx").mean(axis=1)

    def cut(source, at, start, end, level, pan=0):
        clip = source[round(start * e.SR) : round(end * e.SR)]
        e.add(at, e.fade(clip, 0.005, 0.024), level, pan)

    for at in (13, 14, 15):
        cut(road, at - 0.057, 13.217, 13.398, 1.17)
    if mode == "bank":
        cut(road, 0, 0.158, 2.166, 0.81)
        cut(booth, 1.997, 6.015, 6.571, 1.41)
        for at in (4.32, 8.38):
            cut(road, at, 6.79, 7.95, 2.14)
        for at, speed in [(6.36, 1), (9.81, 0.77)]:
            cut(toys, at - 0.083, 4.211, 4.944, 1.44)
            for i, delay in enumerate((0, 0.806, 1.407)):
                cut(
                    toys,
                    at + delay / speed - 0.04,
                    2.077 + (0.451 * i),
                    2.507 + (0.451 * i),
                    1.69 - i * 0.28,
                    0.14 * (-1) ** i,
                )
        cut(booth, 15.88, 6.042, 6.595, 1.21)
        cut(toys, 17.08, 0.03, 0.515, 0.72)
        for i in range(2):
            cut(booth, 18.923 + i * 0.33, 2.586, 3.535, 1.153, -0.26 + 0.52 * i)
        cut(road, 20.871, 18.921, 21.21, 1.44, 0.152)
        cut(road, 23.271, 8.235, 8.925, 1.5)
    elif mode == "brakes":
        cut(road, 0, 18.912, 21.21, 1.35, -0.18)
        cut(road, 1.92, 0.17, 2.26, 0.981)
        cut(booth, 3.861, 6.085, 6.597, 1.33)
        cut(road, 6.177, 6.79, 7.95, 2.11)
        cut(toys, 16.09, 5.977, 6.875, 1.235, 0.291)
        cut(road, 16.684, 6.79, 7.95, 2.08)
        cut(road, 17.44, 10.324, 12.61, 1.87)
        cut(booth, 18.811, 3.908, 4.165, 0.83)
        cut(toys, 19.663, 10.031, 12.673, 1.611)
        cut(road, 23.187, 8.235, 8.925, 1.56)
    else:
        cut(toys, 0, 10.151, 12.08, 1.58)
        cut(road, 1.78, 6.752, 7.95, 2.284)
        for at in (5.244, 7.736, 9.538, 12.077, 14.67, 16.399):
            cut(toys, at - 0.08, 11.882, 12.693, 1.802, -0.366)
        cut(road, 15.915, 6.788, 7.861, 1.37)
        cut(booth, 17.733, 6.036, 6.64, 1.341)
        cut(toys, 18.477, 13.92, 14.596, 1.64)
        cut(booth, 19.262, 2.546, 3.526, 1.42)
        cut(toys, 20.747, 16.171, 18.673, 1.621)
        cut(road, 23.189, 8.249, 8.94, 1.525)
    score = audio(floor, "music")
    assert len(score) == 24 * e.SR
    times = [0, 5, 8, 11, 13, 15.77, 16.11, 18, 19.81, 21, 23, 24]
    gains = {
        "bank": [
            1.25,
            1.24,
            1.22,
            1.18,
            1.31,
            1.11,
            0.561,
            0.61,
            0.695,
            1.043,
            1.13,
            1.26,
        ],
        "brakes": [
            0.897,
            0.997,
            0.847,
            0.883,
            0.985,
            1.061,
            0.709,
            0.865,
            0.619,
            0.818,
            0.95,
            1.042,
        ],
        "lift": [
            1.032,
            1.106,
            1.154,
            1.01,
            1.043,
            1.031,
            0.936,
            0.962,
            0.955,
            1.068,
            1.11,
            1.148,
        ],
    }
    gain = np.interp(np.arange(len(score)) / e.SR, times, gains[mode])
    e.mix[:, :, 2] = score * gain[:, None]
    e.master(e.build / (mode + ".wav"))


if __name__ == "__main__":
    captions(sys.argv[1])
    sound(sys.argv[1])
