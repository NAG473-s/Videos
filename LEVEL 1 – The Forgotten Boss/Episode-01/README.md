# Twice the Force

**LEVEL 1 – The Forgotten Boss · Episode 01 · 5 minutes · English**

![Rust, Vale and the Warden](film/Thumbnail.jpg)

Rust runs the world's easiest dungeon encounter. Then the kingdom's strongest knight asks him to defend her against a giant who can copy any sword technique at double strength.

[Watch or download the film](film/Level1-E01.mp4) · [English captions](film/Level1-E01.en.srt) · [YouTube copy](YouTube.md) · [Timed script](src/dialogue.txt)

## The production

The episode uses limited animation, with 12 distinct drawings a second held for two frames each. A Three.js perspective camera follows the action on a tiled bridge. The bodies use joint hierarchies. Ink contours, hair, expressions, armour, cloth, sparks and the sky are drawn procedurally with Canvas. Every close-up uses the same cast as the full bridge shots.

| Role | KittenTTS voice | Visual cue |
| --- | --- | --- |
| Rust | Jasper | Cracked crown, amber eyes, red scarf |
| Lady Vale | Luna | Silver hair, teal accents, sword with a bright edge |
| The Warden | Bruno, pitched down | Bladed wings and a clock behind the mask |

The dialogue is synthesized locally with [KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8). Short amplitude envelopes drive the mouths and the Warden's mask. The soundtrack uses original synthesized notes, bells, impacts and wind. The mix is stereo. No stock footage, prerecorded song or cloned voice is needed.

## Rebuild on Linux

This folder is the working directory. The checked-in MP4 plays without installing any production tools. For a rebuild use Node.js 24 with npm, Python 3.12 with venv and pip, FFmpeg with libx264, ffprobe, Bash, curl, sha256sum and the Noto Sans and Noto Serif Display fonts. The first command downloads the libraries and the three model files. The second runs offline.

```bash
bash src/setup.sh
bash src/make.sh
```

Generated intermediates live in `build/`. The Git folder contains the finished film, subtitles, thumbnail, script and production source. To limit CPU use, set `JOBS=1` for the render.

| Production step | Source |
| --- | --- |
| Dialogue, speech timing and SRT | [dialogue.txt](src/dialogue.txt), [voices.py](src/voices.py) |
| Drawing primitives, perspective, scenery | [ink.js](src/ink.js), [world.js](src/world.js) |
| Cast, rig and facial animation | [rig.js](src/rig.js), [faces.js](src/faces.js) |
| Blocking, cuts and effects | [direction.js](src/direction.js), [film.js](src/film.js) |
| Orchestration, foley and mix | [score.py](src/score.py) |
| Thumbnail, frames, encoding and checks | [thumbnail.js](src/thumbnail.js), [render.js](src/render.js), [render.sh](src/render.sh), [finish.sh](src/finish.sh), [verify.py](src/verify.py) |

To inspect the storyboard after speech generation, run `node src/render.js proof "" proof 640`. The output is `build/proof.jpg`. To inspect specific times in seconds, run `node src/render.js frame 61,87.6,251.2`.

## Technical references

- [Three.js](https://threejs.org/) and [Canvas for Node.js](https://github.com/Brooooooklyn/canvas) render the stages and the characters.
- [KittenML](https://github.com/KittenML/KittenTTS) runs the lightweight ONNX model. The setup script selects the ONNX dependencies only. [Model fingerprints](src/model.sha256) detect changes to the downloaded files.
- [FFmpeg](https://ffmpeg.org/) encodes the result at 1920 × 1080 with H.264 video, 48 kHz AAC audio and optional English timed text. The English SRT is also available separately.
