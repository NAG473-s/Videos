# The Second Heart

**DRAGONFALL – Heart of the Beast · Episode 01 · 10:00 · English**

[![Kael and the last dragon](film/Thumbnail.jpg)](film/Dragonfall-E01.mp4)

[Film](film/Dragonfall-E01.mp4) · [English captions](film/Dragonfall-E01.en.srt) · [Timed script](src/script.txt) · [YouTube copy](YouTube.md) · [Show artwork](../YouTube-Show/)

Mira wants her brother to put her scar back into her portrait. She earned it getting him down from a tree. By the time the sun rises over the harbor, he’ll need her to tell him the story again.

## Cast

| Script | Character | KittenTTS voice | Visual cue |
| --- | --- | --- | --- |
| K | Kael | Jasper | Red scarf, black hair and a sketchbook |
| M | Mira | Luna | Copper braid, cheek scar and teal coat |
| O | Captain Orin | Hugo | Gilded visor and a sword that beats |
| D | The last dragon | Rosie | A luminous eye and long gold horns |

The [script](src/script.txt) gives the start time in seconds, role, English caption and optional phonetic spelling used for speech. Four synthetic voices from [KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8) run locally. Per-character amplitude drives jaw and mouth motion. The repeated signal in the score is two short A notes followed by a longer E.

## Picture and sound

This is limited animation with 7,200 drawings, each held for two frames in a 24 fps file. The 161 shots combine a Three.js camera and articulated skeletons with custom inked 2D faces, hands, costumes, wing surfaces and scenery. The scene uses several depth layers and five skies. The final HD file has H.264 video at 1920 × 1080, 48 kHz stereo AAC and an optional English subtitle track.

| Time | Sequence |
| --- | --- |
| 00:00 | The old story and the first page |
| 00:38 | A portrait on the west tower |
| 02:15 | The hunter and the coal from the forge |
| 03:49 | Between two beats |
| 05:31 | The sword and the signal |
| 06:41 | A door under the waves |
| 08:25 | Flight |
| 09:02 | A name under a drawing |

## Local production

The finished movie needs only an MP4 player. To rebuild it from this directory, install Node.js 24 and npm, Python 3.12 with pip and venv, FFmpeg with libx264 and ffprobe, Bash, curl, sha256sum, Noto Sans and Noto Serif Display. Setup downloads packages and checks the model files against [the pinned hashes](src/model.sha256). Rendering, voice synthesis, mixing and verification then run locally.

```bash
bash src/setup.sh
bash src/make.sh
```

Set `JOBS=1` for one rendering worker. The default is three. Intermediate files go into `build/`. Run `node src/render.js proof "" proof 480` after speech generation for a contact sheet. Use `node src/render.js frame 34,67,252,512 0 1920` for individual frames. To replace one 25-second part after an edit, run `bash src/render.sh 7 7` for part 7, then `bash src/finish.sh` and `.venv/bin/python src/verify.py`.

| Component | Source |
| --- | --- |
| Voices, captions and performance timing | [voices.py](src/voices.py) |
| Ink, projection and coastal scenery | [ink.js](src/ink.js), [coast.js](src/coast.js) |
| Cast, hands, expressions and dragon | [actors.js](src/actors.js), [portraits.js](src/portraits.js), [wyrm.js](src/wyrm.js) |
| Shots, blocking, editing and effects | [film.js](src/film.js) |
| Series artwork and thumbnail | [show.js](src/show.js), [mark.js](src/mark.js) |
| Instruments, music, effects and stereo mix | [score.py](src/score.py), [sound.sh](src/sound.sh) |
| Rendering and export | [render.js](src/render.js), [render.sh](src/render.sh), [finish.sh](src/finish.sh) |
| Timing, full decode and audio checks | [verify.py](src/verify.py) |
