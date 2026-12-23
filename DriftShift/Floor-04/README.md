# Can You Find My Car by Sound?

[Watch Floor 04](Gift-Horn.mp4) · [Portrait cover](Gift-Horn.jpg) · [English captions](Gift-Horn.en.srt) · [YouTube copy](YouTube.json)

After stealing a steering wheel on [Floor 03](../Floor-03/README.md), the bellhop from *Mop Till Dawn* has wrapped the *Gravel Hearts* rally car as a Christmas present. Listen to the car horn, then choose the gift that plays the same rhythm. The flashing bars let you play along on mute.

The Short runs for 27 seconds at 1080 × 1920 and 24 fps. The first 636 frames use original Three.js animation. The final 12 frames hold a cover illustration generated from three rendered stills. To select the portrait cover in the YouTube mobile app, use the frame at 26.75 seconds.

## Rebuild

Set up the [Drift Shift dependencies](../README.md#render-from-source). Run these commands from the repository root with the Python environment active.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
python3 gift_edit.py
node render.cjs gifts 1920 0 26.5
bash finish.sh gifts
```

[The terrace scene](../src/gifts.js) uses the car and bellhop from [Drift Shift](../src/film.js) and shares the [steering animation](../src/wheel_driver.js) with Floor 03. The [horn timings](../src/horns.json) control the headlights, bouncing gifts, horn sounds, flashing bars and sound cues in the English captions. The first number in each entry is the starting time in seconds. The final three numbers give the duration of each honk in seconds.

[The sound edit](../src/gift_edit.py) combines an original synthesized score and effects with the English Kokoro v1.0 voice `am_michael`. The [script](narration.json) and [lossless clips](narration/) preserve the performance. The animated lettering uses Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).
