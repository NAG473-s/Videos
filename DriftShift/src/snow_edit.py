"""Drift Shift, Floor 06. Edit the Sound recordings and time the English captions."""

from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

import edit as e
from titles import header, line

folder = Path("../Floor-06")
countdown = [15.0, 16.0, 17.0, 18.0]
dialogue = [
    (0.03, 1.77, "Which snowman ate my car?"),
    (1.84, 4.06, "I parked it for ONE second!"),
    (4.20, 5.85, "A looks guilty."),
    (5.92, 7.98, "B won't even look at me."),
    (8.02, 9.10, "And C..."),
    (9.13, 10.71, "Hey, that's my scarf!"),
    (10.77, 11.67, "Wait."),
    (11.80, 13.62, "Look at the snow behind them."),
    (13.73, 14.91, "Lock it in!"),
    (15.00, 15.90, "Three."),
    (16.00, 16.86, "Two."),
    (16.89, 17.77, "One."),
    (18.00, 18.94, "It's C!"),
    (18.98, 20.82, "Only C left tire tracks!"),
    (21.76, 23.22, "I got my car back!"),
    (23.38, 25.11, "Uh, buddy?"),
    (25.17, 26.32, "Nice nose."),
]


def audio(name, seconds):
    y, rate = sf.read(folder / "audio" / (name + ".flac"), always_2d=True)
    assert rate == e.SR and y.shape == (seconds * e.SR, 2)
    return y


def sound():
    e.mix = np.zeros((27 * e.SR, 2, 3), np.float32)
    read = audio("read", 27).mean(axis=1)
    read = signal.sosfilt(
        signal.butter(2, 76, fs=e.SR, btype="highpass", output="sos"), read
    )
    for start, end, _ in dialogue:
        y = read[round(e.SR * start) : round(e.SR * end)]
        # Level by phrase, allowing the last two words to land more softly.
        gain = 0.138 if start > 23 else 0.154
        e.add(
            start, e.fade(0.875 * np.tanh(gain * y / y.std()), 0.012, 0.032), channel=0
        )
    fx = audio("fx", 23).mean(axis=1)

    def cut(at, start, end, gain, pan=0):
        clip = fx[round(e.SR * start) : round(e.SR * end)]
        e.add(at, e.fade(clip, 0.006, 0.027), gain, pan)

    cut(0, 0.13, 2.26, 0.64, -0.11)
    cut(0.72, 2.55, 4.81, 1.41)
    cut(3.79, 6.78, 8, 2.51, -0.24)
    cut(6.39, 6.87, 8, 2.95, 0.18)
    cut(7.85, 6.87, 8, 2.29, 0.31)
    cut(10.49, 10.02, 12.53, 1.76)
    cut(12.32, 10.32, 12.53, 1.35)
    for at in countdown[:-1]:
        cut(at - 0.11, 13.217, 13.398, 1.02)
    cut(17.65, 6.75, 8.06, 2.15, 0.12)
    cut(20.532, 15.911, 17.86, 0.988, 0.13)
    cut(21.026, 18.912, 21.21, 1.61, -0.149)
    cut(23.208, 21.602, 22.25, 1.79, 0.1)
    cut(26.265, 8.235, 8.925, 1.52)
    score = audio("music", 27)
    # Leave space for the countdown and punchline.
    gain = np.interp(
        np.arange(len(score)) / e.SR,
        [0, 3.8, 5, 11, 14, 15, 17.7, 18.3, 20, 20.8, 23, 24, 27],
        [
            0.43,
            0.39,
            0.69,
            0.74,
            0.57,
            0.37,
            0.45,
            0.332,
            0.36,
            0.484,
            0.378,
            0.66,
            0.55,
        ],
    )
    e.mix[:, :, 2] = score * gain[:, None]
    e.master(e.build / "snow.wav")


def captions():
    cc = dialogue + [
        (20.84, 21.74, "[Engine revs]"),
        (26.34, 27, "[Horn beeps]"),
    ]
    subs = "\n".join(
        f"{i}\n{e.srt_stamp(start)} --> {e.srt_stamp(end)}\n{text}\n"
        for i, (start, end, text) in enumerate(sorted(cc), 1)
    )
    (folder / "Snow-Car.en.srt").write_text(subs, encoding="utf-8")
    text = header(1080, 1920)
    for start, stop, y, first, last, size in [
        (0, 1.67, 1428, "WHICH SNOWMAN", "ATE MY CAR?", 143),
        (1.73, 4.07, 1410, "I PARKED IT FOR", "ONE SECOND!", 136),
        (4.1, 5.87, 1429, "A LOOKS", "GUILTY.", 146),
        (5.91, 7.99, 1435, "B WON'T EVEN", "LOOK AT ME.", 128),
        (8.02, 9.12, 1434, "", "AND C...", 150),
        (9.13, 10.81, 1434, "HEY, THAT'S", "MY SCARF!", 136),
        (10.89, 11.86, 374, "", "WAIT.", 155),
        (11.86, 13.68, 322, "LOOK AT THE SNOW", "BEHIND THEM.", 119),
        (13.71, 14.95, 312, "", "LOCK IT IN!", 143),
        (15, 18, 318, "", "A, B OR C?", 145),
        (18, 18.96, 321, "", "IT'S C!", 157),
        (18.96, 20.69, 318, "ONLY C LEFT", "TIRE TRACKS!", 129),
        (21.78, 23.26, 1410, "I GOT MY", "CAR BACK!", 134),
        (23.32, 25.08, 319, "", "UH, BUDDY?", 139),
        (25.14, 26.45, 337, "", "NICE NOSE.", 141),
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
    for i, at in enumerate(countdown[:-1]):
        stop = countdown[i + 1]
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
    (e.build / "snow.ass").write_text(text)


if __name__ == "__main__":
    sound()
    captions()
