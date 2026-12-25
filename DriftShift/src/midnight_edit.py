"""Score, dialogue, sound effects and English captions at the midnight toll plaza."""

import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

import edit as e
from titles import header, line

names = {"tunnel": ("07", "Toll-Pass"), "coin": ("08", "Last-Coin")}
lines = {
    "tunnel": [
        (
            0,
            2.00,
            "Two of these tunnels crush cars!",
            1451,
            "TWO TUNNELS",
            "CRUSH CARS!",
            135,
        ),
        (2.05, 4.07, "Only one takes my pass.", 292, "ONLY ONE TAKES", "MY PASS.", 129),
        (4.22, 4.99, "Star.", 315, "", "STAR", 169),
        (5.00, 5.84, "Diamond.", 315, "", "DIAMOND", 164),
        (5.91, 6.93, "Triangle.", 315, "", "TRIANGLE", 164),
        (6.98, 8.15, "Can you find them", 324, "", "CAN YOU FIND THEM", 103),
        (8.16, 9.66, "in that exact order?", 324, "IN THAT", "EXACT ORDER?", 142),
        (9.74, 11.83, "A, B, or C?", 327, "", "A, B OR C?", 169),
        (15.01, 15.91, "It's A!", 316, "", "IT'S A!", 184),
        (16.01, 16.91, None, 282, "", "FLOOR IT!", 168),
        (18.00, 19.56, "Wait, a toll?", 305, "", "WAIT, A TOLL?", 135),
        (
            19.64,
            21.43,
            "I've got one coin left.",
            1441,
            "I'VE GOT",
            "ONE COIN LEFT.",
            128,
        ),
    ],
    "coin": [
        (0, 2, "This is my last coin!", 1422, "THIS IS MY", "LAST COIN!", 146),
        (2.06, 3.93, "I need it to get out!", 1426, "I NEED IT TO", "GET OUT!", 153),
        (4.09, 5.79, "Watch the middle cup.", 315, "WATCH THE", "MIDDLE CUP.", 144),
        (7.42, 9.47, "Oh, that was sneaky!", 317, "OH, THAT WAS", "SNEAKY!", 151),
        (9.82, 11.85, "Left, middle, or right?", 327, "LEFT, MIDDLE", "OR RIGHT?", 143),
        (15.01, 15.93, "On the right!", 311, "", "ON THE RIGHT!", 128),
        (16, 16.89, "Got it!", 312, "", "GOT IT!", 163),
        (17.40, 18.68, "We're free!", 307, "", "WE'RE FREE!", 139),
        (19.15, 21.43, "Now he wants two?!", 1440, "NOW HE WANTS", "TWO?!", 168),
    ],
}
countdown = [12, 13, 14]
swaps = [5.26, 6.09, 6.88, 7.61, 8.36, 9.08]


def audio(floor, name):
    data, rate = sf.read(
        Path("../Floor-" + floor) / "audio" / (name + ".flac"), always_2d=True
    )
    assert rate == e.SR and data.shape[1] == 2
    return data


def sound(mode):
    floor, _ = names[mode]
    e.mix = np.zeros((22 * e.SR, 2, 3), np.float32)
    read = signal.sosfilt(
        signal.butter(2, 76, fs=e.SR, btype="highpass", output="sos"),
        audio(floor, "read").mean(axis=1),
    )
    for start, end, spoken, *_ in lines[mode]:
        if not spoken:
            continue
        clip = read[round(e.SR * start) : round(e.SR * end)]
        e.add(
            start,
            e.fade(0.87 * np.tanh(0.155 * clip / clip.std()), 0.012, 0.028),
            channel=0,
        )
    road = audio("06", "fx").mean(axis=1)
    props = audio("07", "fx").mean(axis=1)

    def cut(source, at, start, end, level, pan=0):
        clip = source[round(start * e.SR) : round(end * e.SR)]
        e.add(at, e.fade(clip, 0.005, 0.023), level, pan)

    for at in countdown:
        cut(road, at - 0.05, 13.217, 13.398, 1.05)
    if mode == "tunnel":
        cut(road, 0, 0.13, 2.26, 0.94, -0.09)
        cut(props, -0.13, 0.14, 2.01, 1.14)
        cut(props, 2.04, 6.09, 6.61, 1.1)
        for t, pan in [(4.28, -0.35), (5.09, 0), (6, 0.35)]:
            cut(props, t, 3.92, 4.2, 0.47, pan)
        cut(road, 6.58, 6.79, 8, 2.27)
        for t, pan in [(9.79, -0.49), (10.47, 0), (11.13, 0.49)]:
            cut(road, t, 8.25, 8.59, 0.66, pan)
        cut(props, 14.79, 0.62, 2.03, 1.29, 0.34)
        cut(road, 15.46, 18.912, 21.21, 1.83, -0.31)
        cut(road, 17.74, 10.38, 11.72, 1.26)
        cut(props, 19.69, 2.55, 3.58, 1.25)
        cut(road, 21.35, 8.235, 8.875, 1.48)
    else:
        cut(props, 0, 2.61, 3.58, 1.11)
        cut(road, 1.82, 0.21, 2.21, 0.68)
        cut(props, 3.73, 6.09, 6.61, 1.04)
        cut(props, 4.85, 3.92, 4.2, 1.04)
        for i, t in enumerate(swaps):
            cut(props, t, 6.09, 6.61, 1.55, (-1) ** i * 0.26)
            cut(props, t + 0.52, 3.92, 4.2, 0.71)
        cut(road, 14.82, 6.74, 7.77, 1.84, 0.22)
        cut(props, 15.27, 2.61, 3.58, 1.39, 0.31)
        cut(props, 16.58, 7.76, 8.62, 1.69, -0.27)
        cut(road, 17.04, 18.912, 20.72, 1.29)
        cut(props, 18.61, 0.71, 2.02, 1.24)
        cut(props, 19.27, 11.11, 12.48, 0.61)
        cut(road, 21.34, 8.235, 8.875, 1.4)
    score = audio(floor, "music")
    gain = np.interp(
        np.arange(len(score)) / e.SR,
        [0, 3.9, 5.1, 7.45, 11.95, 14.8, 15.07, 17.25, 18.02, 21.28, 22],
        [0.64, 0.63, 0.77, 0.71, 0.64, 0.65, 0.38, 0.55, 0.49, 0.59, 0.65],
    )
    e.mix[:, :, 2] = score * gain[:, None]
    e.master(e.build / (mode + ".wav"))


def captions(mode):
    floor, name = names[mode]
    cues = [(a, b, spoken) for a, b, spoken, *_ in lines[mode] if spoken]
    cues.extend([(12, 14.96, "[Three countdown beeps]"), (21.46, 22, "[Horn beeps]")])
    if mode == "tunnel":
        cues.append((16.01, 17.95, "[Engine revs]"))
    else:
        cues.extend(
            [(5.82, 7.39, "[Cups slide and clack]"), (16.93, 17.36, "[Coin clinks]")]
        )
    srt = "\n".join(
        f"{i}\n{e.srt_stamp(a)} --> {e.srt_stamp(b)}\n{cue}\n"
        for i, (a, b, cue) in enumerate(sorted(cues), 1)
    )
    (Path("../Floor-" + floor) / (name + ".en.srt")).write_text(srt, encoding="utf-8")
    text = header(1080, 1920)
    for start, stop, _, y, first, last, size in lines[mode] + [
        (
            12,
            14.99,
            "",
            322,
            "",
            "A, B OR C?" if mode == "tunnel" else "WHICH CUP?",
            146,
        )
    ]:
        tag = (
            r"{\an5\pos(516,"
            + str(y)
            + r")\fad(0,30)\fscx91\fscy91\t(0,95,\fscx104\fscy104)\t(95,164,\fscx100\fscy100)\fs130\bord10\shad6}"
        )
        title = (
            (first + r"\N" if first else "")
            + r"{\fs"
            + str(round(size * 1.18))
            + r"\c&H23D6FF&}"
            + last
        )
        text += line(start, stop, tag + title)
    for i, at in enumerate(countdown):
        stop = at + 1
        text += line(
            at,
            stop,
            r"{\an5\pos(516,1494)\fscx124\fscy124\t(0,135,\fscx100\fscy100)\fs175\c&H23D6FF&\bord10\shad7}"
            + str(3 - i),
        )
        for side in (-1, 1):
            for j in range(3 - i):
                x = 516 + side * (135 + 79 * j) - 31
                text += line(
                    at,
                    stop,
                    r"{\an7\pos("
                    + str(x)
                    + r",1482)\shad3\bord4\p1\c&H23D6FF&}m 10 0 l 68 0 58 26 0 26",
                )
    (e.build / (mode + ".ass")).write_text(text)


if __name__ == "__main__":
    sound(sys.argv[1])
    captions(sys.argv[1])
