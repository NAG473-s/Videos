# Drift Shift

[Watch the film](Drift-Shift.mp4) · [Watch the Short](Drift-Shift-Short.mp4) · [Thumbnail](One-Drift.jpg) · [YouTube titles and descriptions](YouTube.md)

![A ghostly bellhop chasing a brush-equipped rally car across the hotel lobby](One-Drift.jpg)

A clean strip of parquet stops the bellhop in *Mop Till Dawn*. Could a driver from *Gravel Hearts* trap him in a single drift with help from the dwarves in *Forge Defense*?

Both cuts use original Three.js models and animation. The fictional crossover includes a mop launcher created for the film. No gameplay clips or game assets are embedded. The music and effects are synthesized in the project. The English narration uses the synthetic Kokoro v1.0 voice `am_michael`. The included FLAC files preserve the performance for subsequent edits.

| Cut | Picture | Duration | English captions |
| --- | --- | --- | --- |
| Main film | 1920 × 1080 at 24 fps | 70 seconds | [SRT](Drift-Shift.en.srt) |
| Short | 1080 × 1920 at 24 fps | 29.25 seconds | [SRT](Drift-Shift-Short.en.srt) and animated on-screen text |

[Play Floor 02 — Which Bell Hides My Car Key?](Floor-02/README.md) Follow the key through seven swaps in the second Short.

[Play Floor 03 — Which Car Is Real?](Floor-03/README.md) Pick a lane before the ghost gets away.

[Play Floor 04 — Can You Find My Car by Sound?](Floor-04/README.md) Match the horn to one of three Christmas presents.

[Play Floor 05 — Which Track Saves My Tiny Car?](Floor-05/README.md) Trace the toy track to the star before the clock runs out.

[Play Floor 06 — Which Snowman Ate My Car?](Floor-06/README.md) Pick a snowman before the countdown ends.

[Play Floor 07 — Which Tunnel Saves My Car?](Floor-07/README.md) Match the symbols before the gates close.

[Play Floor 08 — Which Cup Hides My Last Coin?](Floor-08/README.md) Track the last toll coin through six swaps.

[Play Floor 09 — Which Piggy Bank Is Full?](Floor-09/README.md) Compare the rebounds in slow motion.

[Play Floor 10 — Which Button Stops My Car?](Floor-10/README.md) Trace a brake wire before the bridge runs out.

[Play Floor 11 — Which Balloon Is Leaking?](Floor-11/README.md) Spot the escaping air high above the islands.

## Shorts thumbnail

The [portrait cover](One-Drift-Short.jpg) is a 1080 × 1920 illustration generated from the Three.js cover art. For YouTube, use the [Short with the cover at the end](Drift-Shift-Short-With-Cover.mp4). In the YouTube mobile app, select a frame around 29.5 seconds as the thumbnail. This version keeps the original 702 video frames and adds 12 frames of cover art. Run `bash short-cover.sh` from `DriftShift/src` to rebuild it.

## Render from source

Use Node.js 22 or newer, Chromium with WebGL 2, Python 3.12 and FFmpeg with libx264 and libass. Set the `CHROME` environment variable if Chromium is installed outside `/usr/bin/chromium`. Run the following in a fresh checkout with a Python virtual environment active.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
python3 edit.py
node render.cjs wide 1920 0 70
node render.cjs short 1920 0 29.25
node render.cjs cover 1920 1
cp build/cover1920/shot1.jpg ../One-Drift.jpg
bash finish.sh wide
bash finish.sh short
```

The renderer resumes an interrupted sequence by skipping existing numbered frames. Move the relevant folder under `src/build` aside before rendering revised animation. To review a few frames without encoding, use `node render.cjs wide 960 0,14.54,24,49,66.8`. The render helper serves the project on a temporary loopback port and closes it when done.

- `film.js` builds the geometry, shaders, particle effects, camera moves, short edit and cover.
- `narration.json` contains the spoken lines and original synthesis speed values. Replace the matching FLAC clips to change the speech.
- `edit.py` times the voices, generates the score and effects, mixes the audio and writes SRT subtitles.
- `titles.py` creates the animated lettering. The Barlow Condensed font is distributed under the [SIL Open Font License](src/OFL.txt).
- `finish.sh` produces the two H.264 and AAC masters with BT.709 video and 48 kHz stereo audio.
