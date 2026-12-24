"""Drift Shift, Floor 05. Timed dialogue, toy mechanisms, chase score and captions."""

import json
from pathlib import Path

import numpy as np

import edit as e
from titles import header, line

folder = Path("../Floor-05")
plan = json.loads(Path("track_plan.json").read_text())
countdown = [10.746, 11.505, 12.264, 13.023]
cues = {
    "teeth": 0.018,
    "star": 1.698,
    "remote": 3.247,
    "which": 5.412,
    "lanes": 7.30,
    "trace": 9.019,
    "choose": 13.041,
    "over": 14.781,
    "under": 16.012,
    "again": 17.936,
    "got": 19.389,
    "hook": 21.135,
    "tree": 23.419,
}


def clack(at, gain, pan):
    """Two rows of enamel teeth meeting, followed by the spring winding on."""
    t = e.timeline(0.183)
    rattle = e.noise(0.183, 927, 9700) * np.exp(-69 * t)
    wood = sum(
        e.sine(k, t) * np.exp(-b * t) for k, b in [(431, 43), (1345, 75), (2982, 110)]
    )
    e.add(at, e.fade(wood * 0.396 + rattle * 2.39, 0.0006), gain, pan)
    e.add(at + 0.032, e.fade(0.392 * wood + 1.777 * rattle, 0.001), gain * 0.57, pan)
    e.add(
        at + 0.084, e.fade(e.sine(381, t) * np.exp(-28 * t), 0.002), gain * 0.262, pan
    )


def chime(at, key, amp):
    for i, interval in enumerate((0, 4, 7, 12)):
        e.bell(at + i * 0.079, key + interval, amp * (1 - 0.109 * i))


def music():
    # A clockwork waltz in E minor. Drop the high voice for the timed choice.
    for i, key in enumerate((76, 79, 83, 74, 78, 81, 72, 76, 79, 71, 75, 78)):
        time = 0.035 + i * 0.447
        if not i % 3:
            e.note(time, key - 36, 0.628, 0.08, "bass")
            e.drums(time, "kick", 0.156)
        else:
            e.note(time, key - 12, 0.277, 0.047, "stabs", (-1) ** i * 0.284)
            e.jingle(time, 0.016, 0.321 * (-1) ** i)
        e.note(time + 0.155, key, 0.51, 0.052, "key", 0.33 * (-1) ** i)
    for i, key in enumerate((40, 47, 43, 47, 40, 47, 43, 47, 36, 43, 47, 39)):
        time = 5.386 + i * 0.428
        e.note(time, key, 0.327, 0.055, "bass")
        e.note(time + 0.188, key + 24, 0.248, 0.042)
        e.drums(time, "hat", 0.039)
        if i % 2 == 0:
            e.drums(time, "kick", 0.094)
    for i, time in enumerate(countdown[:-1]):
        t = e.timeline(0.226)
        e.add(
            time,
            e.fade(
                (e.sine(1064 + i * 58, t) + 0.27 * e.sine(2134, t)) * np.exp(-9 * t),
                0.005,
            ),
            0.122,
        )
        e.drums(time, "kick", 0.182)
        e.note(time, 35 + 2 * i, 0.446, 0.09, "bass")
        clack(time + 0.378, 0.072, 0.297 * (-1) ** i)
    # The start, three bridge crossings and the pickup share a six-beat motif.
    for i, key in enumerate(
        (40, 43, 45, 47, 40, 43, 45, 47, 48, 47, 43, 45, 48, 47, 42, 47)
    ):
        time = 13.02 + i * 0.386
        e.note(time, key, 0.319, 0.082, "bass")
        e.drums(time, "kick" if i % 2 == 0 else "snare", 0.16 if i % 2 == 0 else 0.094)
        e.drums(time + 0.196, "hat", 0.055)
        e.note(time + 0.18, key + 24, 0.253, 0.057, "stabs", (-1) ** i * 0.32)
        e.note(
            time + 0.27,
            (76, 79, 83, 86, 88, 83, 79, 78)[i % 8],
            0.392,
            0.041,
            "lead",
            0.397 * (-1) ** i,
        )
        if not i % 2:
            e.jingle(time + 0.065, 0.014, 0.51)
    for key in (40, 47, 56, 64, 68):
        e.note(19.25, key, 1.43, 0.054, "stabs")
    for i, key in enumerate((88, 86, 81, 79, 76, 74)):
        e.note(19.748 + i * 0.177, key, 0.549, 0.049, "key", 0.35 * (-1) ** i)
    # A little music-box coda with a wobble on the final two horn notes.
    for i, key in enumerate((76, 79, 83, 88, 86, 83, 79, 76, 74, 78, 81, 86, 83)):
        time = 22.176 + i * 0.258
        e.note(time, key, 0.86, 0.059, "key", (-1) ** i * 0.296)
        if i % 3 == 0:
            e.jingle(time, 0.023, (-1) ** i * 0.389)
            e.note(time, 40 if i < 9 else 47, 0.748, 0.073, "bass")
    for key in (40, 47, 56, 64, 68, 71):
        e.note(26.485, key, 0.5, 0.041, "lead")


def sound():
    e.mix = np.zeros((27 * e.SR, 2, 3), np.float32)
    script = {
        k: text for k, text, _ in json.loads((folder / "narration.json").read_text())
    }
    effects = [
        (10.746, 12.974, "[Three beeps]"),
        (16.838, 17.834, "[Tires squeal]"),
        (22.773, 23.343, "[Bells jingle]"),
        (25.595, 26.788, "[Two honks]"),
    ]
    e.speech(cues, "Floor-05/Star-Track", folder / "narration", script, effects)
    music()
    # Chattering teeth and brass key, in sync with the hinge rotation in tracks.js.
    e.swoosh(-0.223, 0.459, 0.164)
    for i in range(3):
        at = 0.302 + i / 1.86
        clack(at, 0.205, -0.178)
        if i:
            e.thump(at, 0.113)
    clack(1.241, 0.135, 0.416)
    e.swoosh(0.765, 0.645, 0.192)
    e.swoosh(1.479, 0.393, 0.164)
    chime(1.648, 76, 0.081)
    e.swoosh(2.954, 0.366, 0.133)
    for at in (3.399, 3.911, 4.413, 4.899):
        t = e.timeline(0.112)
        e.add(at, e.fade(np.sin(e.phase(810 + 6200 * t)), 0.008, 0.056), 0.045)
    e.motor(4.137, 1.369, 0.074)
    e.swoosh(5.162, 0.491, 0.164)
    e.thump(5.393, 0.116)
    for i, key in enumerate((76, 79, 83)):
        at = 7.319 + i * 0.441
        e.note(at, key, 0.394, 0.071, "lead", 0.42 * (i - 1))
        clack(at + 0.036, 0.074, 0.39 * (i - 1))
    e.swoosh(12.844, 0.621, 0.187)
    e.thump(13.716, 0.153)
    clack(13.778, 0.144, -0.463)
    e.motor(plan["launch"] - 0.541, 5.576, 0.121)
    for at, d in [(14.675, 0.665), (15.704, 0.459), (16.814, 0.74), (18.158, 0.747)]:
        e.skid(at, d, 0.068 if at < 16 else 0.092)
    e.swoosh(14.227, 0.771, 0.149)
    e.swoosh(15.558, 0.449, 0.162)
    e.swoosh(16.255, 0.675, 0.14)
    e.swoosh(17.177, 0.367, 0.145)
    e.swoosh(18.607, 0.629, 0.192)
    e.thump(plan["finish"], 0.211)
    chime(plan["finish"], 76, 0.092)
    e.jingle(19.487, 0.031, -0.396)
    e.swoosh(20.64, 0.471, 0.173)
    e.bell(21.532, 88, 0.079)
    clack(21.563, 0.149, -0.13)
    # A hook creaks while the toy swings.
    for at in (21.609, 22.608, 23.591, 24.608):
        t = e.timeline(0.327)
        y = np.sin(e.phase(594 + 164 * np.sin(np.pi * t / 0.327) + 21 * e.sine(21, t)))
        e.add(at, e.fade(y, 0.092, 0.183), 0.042, 0.39 * np.sin(at * 3.166))
    e.jingle(22.782, 0.044, 0.334)
    chime(22.796, 67, 0.046)
    e.swoosh(25.178, 0.39, 0.148)
    for at, d in [(25.598, 0.171), (25.889, 0.375)]:
        t = e.timeline(d)
        y = sum(
            e.sine(k, t) + 0.35 * e.sine(k * 2, t) + 0.22 * e.sine(k * 3, t)
            for k in (350, 438)
        )
        e.add(at, e.fade(np.tanh(y), 0.009, 0.025), 0.162)
    e.swoosh(26.259, 0.411, 0.189)
    clack(26.516, 0.181, -0.07)
    e.bell(26.518, 88, 0.077)
    e.master(e.build / "tracks.wav")


def captions():
    text = header(1080, 1920)
    for start, stop, y, first, last, size in [
        (0, 1.623, 1401, "TWO TRACKS", "END IN TEETH.", 139),
        (1.666, 3.073, 1446, "ONE GETS", "THE STAR.", 148),
        (3.125, 4.087, 1413, "", "THAT GHOST", 134),
        (4.087, 5.324, 1473, "STILL HAS", "MY REMOTE!", 129),
        (5.383, 6.176, 1420, "", "WHICH TRACK", 128),
        (6.176, 7.157, 1595, "", "SAVES MY CAR?", 115),
        (7.242, 8.805, 1595, "", "A, B, OR C?", 137),
        (8.953, 10.675, 1595, "", "TRACE IT BACKWARDS.", 95),
        (13.033, 14.409, 1595, "", "I PICK TRACK A!", 116),
        (14.69, 15.683, 1442, "", "OVER!", 148),
        (15.924, 16.934, 1445, "", "UNDER!", 154),
        (17.894, 18.963, 259, "", "OVER AGAIN!", 128),
        (19.338, 20.837, 1411, "YES!", "I GOT THE STAR!", 124),
        (21.074, 22.968, 1463, "WAIT. WHAT'S", "THAT HOOK FOR?", 118),
        (23.238, 25.39, 329, "HE HUNG ME ON", "HIS CHRISTMAS TREE!", 101),
    ]:
        tag = (
            r"{\an5\pos(516,"
            + str(y)
            + r")\fad(0,30)\fscx91\fscy91\t(0,95,\fscx104\fscy104)\t(95,164,\fscx100\fscy100)\fs111\bord9\shad6}"
        )
        title = (
            (first + r"\N" if first else "")
            + r"{\fs"
            + str(size)
            + r"\c&H23D6FF&}"
            + last
        )
        text += line(start, stop, tag + title)
    for i, at in enumerate(countdown[:-1]):
        stop = countdown[i + 1]
        text += line(
            at,
            stop,
            r"{\an5\pos(516,1595)\fscx124\fscy124\t(0,135,\fscx100\fscy100)\fs148\c&H23D6FF&\bord10\shad7}"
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
                    + r",1584)\shad3\bord4\p1\c&H23D6FF&}m 10 0 l 68 0 58 26 0 26",
                )
    (e.build / "tracks.ass").write_text(text)


if __name__ == "__main__":
    sound()
    captions()
