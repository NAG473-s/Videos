# What If Simulator · The River Bell

![Captain Rowan and a river dragon](film/Crossing.jpg)

A thousand knights enter the pass. One pair of boots across the line will ring the bell. Captain Rowan gets three attempts and the dragons reset every time.

| English cut | Length | Art | Captions | Upload copy |
|---|---|---|---|---|
| [1,000 Knights vs 10 Dragons](film/Crossing.mp4) | 9:00 | [16:9](film/Crossing.jpg) | [SRT](film/Crossing.en.srt) | [JSON](film/Crossing.json) |
| [How Many Knights Can One Dragon Hit?](film/Blast.mp4) | 0:30 | [9:16](film/Blast.jpg) | [SRT](film/Blast.en.srt) | [JSON](film/Blast.json) |
| [One Army or Five?](film/Bet.mp4) | 0:30 | [9:16](film/Bet.jpg) | [SRT](film/Bet.en.srt) | [JSON](film/Bet.json) |
| [They Missed More Shots and Saved More Knights](film/Aim.mp4) | 0:30 | [9:16](film/Aim.jpg) | [SRT](film/Aim.en.srt) | [JSON](film/Aim.json) |

## What changes in each battle

[The simulator](src/battle.js) advances in quarter-second steps. Two hundred crossbows get one shot every six seconds when a dragon is in range. An airborne bolt follows its prediction even if the dragon turns. Sixteen hits ground a dragon. A fire strike lands 1.5 seconds after targeting and eliminates everyone inside a five-meter radius. The first runner across the 150 m mark ends the trial.

| Orders | First run survivors | Wins in 30 rematches | Mean survivors in rematches |
|---|---:|---:|---:|
| One shield wall, nearest dragon | 0 | 29 | 113.2 |
| Five companies, nearest dragon | 105 | 30 | 205.6 |
| Five companies, shared targets | 145 | 30 | 221.4 |

Seed 0 drives the film. Seeds 1–30 vary aim and targeting in [the comparison runs](results.json). The rules and parameters were chosen for this fantasy scenario. The first shield wall collapse is an unusual outcome. The film revisits it at 08:05. Re-run the simulation with `node src/report.js`. If you change the rules, update the scripted dialogue and charts before rebuilding.

## Local production

Use Node 24, Python 3.12 with venv, FFmpeg with libx264, ffprobe, curl, sha256sum, eSpeak NG and the Noto Sans and Noto Serif Display fonts. Run from this directory on Linux. Setup downloads pinned dependencies and verifies the local [KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8) model files. The render runs locally.

```bash
bash src/setup.sh
bash src/make.sh
```

- [Shot timing](src/direction.js) maps story time to the simulation clock. Three.js handles projection, scene coordinates and camera motion. Canvas draws the cel layers, weather, procedural river dragons and articulated characters. The masters use 12 drawings per second, encoded at 24 fps with 48 kHz stereo AAC.
- [Voice generation](src/voices.py) uses Luna for the narrator and Jasper for Rowan. It creates the English SRT files and amplitude envelopes for mouth animation. [The score](src/score.py) synthesizes the instruments, river ambience, wing beats and bell sounds.
- [The renderer](src/render.sh) takes inclusive part numbers. Parts 0–17 are the feature. Parts 18–20 are Blast, Bet and Aim. Set JOBS=1 to limit concurrency. Run `bash src/finish.sh` to mux the masters, followed by `.venv/bin/python src/verify.py` to check the decoded frames, sound, title and subtitle timing.
- The vertical cuts carry readable English dialogue in the frame and a separate caption track. Their covers are included for platforms that accept custom Shorts artwork.
