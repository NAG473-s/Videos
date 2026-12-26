"""Check the caption area at every frame and make a review sheet from each final export."""

import json
import subprocess
import sys
from pathlib import Path

import numpy as np

from arcade_edit import editions, scripts


def samples(mode):
    frames = [int((a + b) * 12) for a, b, *_ in scripts[mode]]
    return sorted(set(frames + [321, 347, 370, 569]))


def check_area(mode):
    # Check every frame of the animated text separately, including its initial overshoot.
    source = f"color=black:size=1080x1920:rate=24:duration=24,ass=build/{mode}.ass:fontsdir=fonts,scale=270:480,format=gray"
    data = subprocess.check_output(
        [
            "ffmpeg",
            "-v",
            "error",
            "-f",
            "lavfi",
            "-i",
            source,
            "-threads",
            "1",
            "-c:v",
            "rawvideo",
            "-f",
            "rawvideo",
            "-",
        ]
    )
    ink = np.frombuffer(data, dtype=np.uint8).reshape((576, 480, 270)) > 90
    _, y, x = np.nonzero(ink)
    print(
        mode,
        "caption bounds in pixels",
        (int(x.min() * 4), int(y.min() * 4), int(x.max() * 4), int(y.max() * 4)),
        flush=True,
    )
    for t in samples(mode):
        if t < 564:
            assert ink[t].any(), f"Missing open captions at frame {t}"
    assert x.min() > 5 and x.max() < 265 and y.min() > 15 and y.max() < 411


def review(mode):
    floor, base = editions[mode]
    movie = Path("../Floor-" + floor) / (base + ".mp4")
    data = json.loads(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_streams",
                "-show_format",
                "-of",
                "json",
                str(movie),
            ]
        )
    )
    video, sound = data["streams"]
    assert (
        video["codec_name"] == "h264"
        and video["width"] == 1080
        and video["height"] == 1920
    )
    assert (
        video["nb_frames"] == "576"
        and video["r_frame_rate"] == "24/1"
        and video["color_space"] == "bt709"
    )
    assert sound["codec_name"] == "aac" and sound["channels"] == 2
    assert all(float(s["duration"]) == 24.0 for s in (video, sound))
    assert movie.with_suffix(".jpg").stat().st_size < 2000000
    srt = movie.with_suffix(".en.srt").read_text()
    assert all(text.replace("|", " ") in srt for _, _, _, text in scripts[mode])
    frames = samples(mode)
    expr = "+".join(f"eq(n\\,{n})" for n in frames)
    vf = f"select={expr},scale=225:400,tile=5x3:padding=2:margin=2"
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-xerror",
            "-threads",
            "2",
            "-i",
            str(movie),
            "-vf",
            vf,
            "-frames:v",
            "1",
            "-q:v",
            "2",
            "build/" + mode + "-review.jpg",
        ],
        check=True,
    )
    print(
        mode,
        "1080×1920, 24 s, video and audio only,",
        srt.count(" --> "),
        "SRT cues archived",
    )


if __name__ == "__main__":
    check_area(sys.argv[1])
    if "--text-only" not in sys.argv:
        review(sys.argv[1])
