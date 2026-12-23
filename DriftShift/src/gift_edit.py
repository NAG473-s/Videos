"""Drift Shift, Floor 04. Score, sound puzzle, closed captions and lettering."""

import json
from pathlib import Path

import numpy as np

import edit as e
from titles import header, line

folder = Path("../Floor-04")
horns = json.loads(Path("horns.json").read_text())
countdown = [14.214, 14.789, 15.364, 15.96]
cues = {
    "listen": 0.025,
    "hide": 2.675,
    "which": 5.17,
    "red": 6.548,
    "green": 8.623,
    "blue": 10.82,
    "pick": 12.947,
    "yes": 16.058,
    "pattern": 17.032,
    "size": 19.026,
    "wait": 21.281,
    "remote": 23.21,
}


def jingle(at, gain, pan):
    """Three small metal bells ringing at slightly different times."""
    t = e.timeline(0.25)
    for i, f in enumerate((2374, 2791, 3523)):
        y = e.sine(f, t) + 0.5 * e.sine(1.639 * f, t) + 3 * e.noise(0.25, 6700, 13000)
        e.add(at + 0.026 * i, e.fade(y * np.exp(-25 * t), 0.002), gain, pan, 2)


def music():
    # A rising celesta figure introduces the car. Leave space for the horn.
    for i, k in enumerate([74, 78, 81, 86, 83, 81]):
        e.note(0.015 + i * 0.168, k, 0.61, 0.053, "key", (-1) ** i * 0.29)
    e.note(0, 38, 1.14, 0.071, "bass")
    jingle(0.029, 0.022, -0.36)
    # Each gift lands on a note in the same chord.
    for i, k in enumerate((71, 74, 78, 81, 79, 78, 74, 69)):
        at = 2.61 + i * 0.48
        if not i % 2:
            e.drums(at, "kick", 0.125)
            e.note(at, [35, 43, 38, 45][i // 2], 0.473, 0.073, "bass")
        else:
            e.drums(at, "snare", 0.062)
        e.note(at + 0.142, k, 0.553, 0.06, "key", 0.33 * (-1) ** i)
        e.note(at + 0.24, k - 12, 0.351, 0.046, "stabs")
        jingle(at + 0.228, 0.016, 0.549 * (-1) ** i)
    # Identical musical lead-ins, with silence behind all three samples.
    for at, name, _ in horns[1:4]:
        for k in (47, 54, 62):
            e.note(at - 0.74, k, 0.528, 0.043, "stabs")
        e.note(at - 0.47, 78, 0.292, 0.052)
    e.note(12.866, 35, 1.27, 0.073, "bass")
    for i, k in enumerate([71, 73, 74, 78, 81, 83]):
        e.note(12.877 + i * 0.19, k, 0.43, 0.051)
    for i, at in enumerate(countdown[:-1]):
        t = e.timeline(0.119)
        y = e.sine(1200 + 120 * i, t) * np.exp(-22 * t) + 0.96 * e.noise(
            0.119, 3200, 6900
        ) * np.exp(-74 * t)
        e.add(at, e.fade(y, 0.001), 0.145)
        e.note(at, 45 + i, 0.338, 0.089, "bass")
        e.drums(at, "kick", 0.161)
    for i, k in enumerate((74, 78, 81, 86)):
        e.bell(16.037 + i * 0.101, k, 0.071)
    e.note(16.011, 38, 0.794, 0.089, "bass")
    # Bring the theme back in double time for the toy-car gag.
    for i, k in enumerate(
        [74, 78, 81, 86, 83, 81, 78, 74, 71, 79, 83, 86, 88, 85, 81, 73]
    ):
        at = 18.94 + i * 0.47
        bass = [38, 35, 43, 45][i // 4]
        if i % 2:
            e.drums(at, "snare", 0.096)
        else:
            e.drums(at, "kick", 0.161)
            e.note(at, bass, 0.396, 0.091, "bass")
            e.note(at + 0.493, bass + 7, 0.258, 0.052, "bass")
        e.note(at, k, 0.442, 0.057, "key", (-1) ** i * 0.274)
        e.note(at + 0.233, k - 12, 0.224, 0.049, "stabs")
        jingle(at + 0.217, 0.017, (-1) ** i * 0.49)
    for n in (50, 57, 62, 66, 74):
        e.note(26.477, n, 0.51, 0.061, "lead")


def sound():
    e.mix = np.zeros((27 * e.SR, 2, 3), np.float32)
    script = {
        k: text for k, text, _ in json.loads((folder / "narration.json").read_text())
    }
    script["hide"] = script["hide"].replace(" in a", "\nin a")
    script["remote"] = script["remote"].replace(" into", "\ninto")
    effects = [
        (14.214, 15.947, "[Clock ticks]"),
        (25.57, 26.83, "[Tires squeal. Bells jingle.]"),
    ]
    # Use one horn, including its envelope and gain, for all of the choices.
    # horns.json also drives the headlamps, bouncing gifts and rhythm graphics.
    for at, name, pattern in horns:
        t0 = at
        for d in pattern:
            t = e.timeline(d)
            y = sum(
                e.sine(k, t) + 0.35 * e.sine(k * 2, t) + 0.22 * e.sine(k * 3, t)
                for k in (350, 438)
            )
            e.add(
                at,
                e.fade(np.tanh(y), 0.009, 0.025),
                0.117 if name == "replay" else 0.167,
            )
            at += d + 0.149
        if name != "replay":
            rhythm = ", ".join("long" if d > 0.3 else "short" for d in pattern)
            effects.append((t0, at - 0.052, "[Horn: " + rhythm + "]"))
    e.speech(cues, "Floor-04/Gift-Horn", folder / "narration", script, effects)
    music()
    e.motor(-0.2, 1.421, 0.073)
    e.swoosh(2.437, 0.37, 0.179)
    e.swoosh(3.233, 0.694, 0.141)
    for i, k in enumerate([78, 81, 86]):
        at = 4.154 + 0.193 * i
        e.thump(at, 0.151)
        e.bell(at, k, 0.04)
    for at in (6.522, 8.61, 10.777, 12.842):
        e.swoosh(at - 0.076, 0.222, 0.108)
    e.swoosh(15.704, 0.599, 0.224)
    e.thump(16.057, 0.202)
    e.swoosh(18.292, 0.627, 0.139)
    e.thump(18.945, 0.139)
    e.note(19.047, 93, 0.53, 0.079)
    e.note(19.23, 88, 0.44, 0.069)
    e.swoosh(19.627, 0.814, 0.086)
    e.motor(21.026, 2.074, 0.091)
    e.skid(21.152, 0.468, 0.077)
    e.skid(22.479, 0.622, 0.085)
    e.swoosh(22.894, 0.314, 0.121)
    for at in (23.161, 23.681, 24.193, 24.707):
        t = e.timeline(0.104)
        e.add(at, e.fade(np.sin(e.phase(810 + 6200 * t)), 0.008, 0.056), 0.041)
    e.motor(24.771, 1.761, 0.12)
    e.skid(25.59, 0.827, 0.096)
    e.swoosh(26.248, 0.382, 0.181)
    e.bell(26.51, 86, 0.088)
    jingle(26.534, 0.032, 0.33)
    e.master(e.build / "gifts.wav")


def rhythm(at, end, pattern, y):
    """Draw the horn as a sequence of short and long lights, even on mute."""
    text = ""
    widths = [294 if d > 0.3 else 92 for d in pattern]
    x = 516 - (sum(widths) + 74) // 2
    for d, w in zip(pattern, widths):
        tag = r"{\an7\pos(" + str(x) + "," + str(y) + r")\shad6\bord9\p1"
        path = f"m 14 0 l {w} 0 {w - 14} 79 0 79"
        text += line(at, at + d, tag + r"\c&HFFFFFF&}" + path)
        text += line(at + d, end, tag + r"\c&H23D6FF&}" + path)
        at += d + 0.149
        x += w + 37
    return text


def captions():
    text = header(1080, 1920)
    for a, b, y, first, last, size in [
        (0, 1.311, 1412, "REMEMBER", "MY HORN.", 150),
        (2.628, 3.795, 1400, "THIS GHOST", "HID MY CAR", 134),
        (3.795, 5.08, 1444, "IN A CHRISTMAS", "PRESENT.", 143),
        (5.107, 6.52, 1444, "WHICH ONE", "SOUNDS RIGHT?", 125),
        (6.522, 8.61, 1130, "", "RED", 156),
        (8.61, 10.777, 1130, "", "GREEN", 156),
        (10.777, 12.842, 1130, "", "BLUE", 156),
        (12.842, 14.173, 1449, "LOCK IN", "YOUR PICK!", 131),
        (15.98, 16.963, 1423, "", "GREEN!", 159),
        (17.016, 17.886, 1321, "", "TWO SHORT HONKS,", 105),
        (17.886, 18.897, 1321, "", "THEN A LONG ONE.", 105),
        (18.912, 21.027, 1418, "WHY IS MY CAR", "SO TINY?", 130),
        (21.142, 22.932, 1422, "WAIT.", "IT'S MOVING!", 126),
        (23.129, 24.743, 1446, "HE TURNED MY", "STEERING WHEEL", 117),
        (24.743, 26.335, 262, "INTO A", "REMOTE!", 132),
    ]:
        tag = (
            r"{\an5\pos(516,"
            + str(y)
            + r")\fad(0,30)\fscx91\fscy91\t(0,95,\fscx104\fscy104)\t(95,164,\fscx100\fscy100)\fs113\bord9\shad6}"
        )
        title = (
            (first + r"\N" if first else "")
            + r"{\fs"
            + str(size)
            + r"\c&H23D6FF&}"
            + last
        )
        text += line(a, b, tag + title)
    for i, at in enumerate(countdown[:-1]):
        text += line(
            at,
            countdown[i + 1],
            r"{\an5\pos(516,1452)\fscx135\fscy135\t(0,134,\fscx100\fscy100)\fs199\c&H23D6FF&\bord10\shad8}"
            + str(3 - i),
        )
    for (at, name, pattern), end in zip(horns, [2.628, 8.604, 10.775, 12.84, 18.895]):
        text += rhythm(at, end, pattern, 1416 if name in ("car", "replay") else 1245)
    (e.build / "gifts.ass").write_text(text)


if __name__ == "__main__":
    sound()
    captions()
