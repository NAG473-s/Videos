# Which Bell Hides My Car Key?

[Watch the Short](Which-Bell.mp4) · [Portrait cover](Which-Bell.jpg) · [English captions](Which-Bell.en.srt) · [YouTube copy](YouTube.json)

The bellhop from *Mop Till Dawn* wants the rally car from *Gravel Hearts*. Keep an eye on the key through seven swaps. The whole shuffle plays out in one unbroken shot.

This second [Drift Shift](../README.md) Short runs for 27 seconds at 1080 × 1920 and 24 fps. The last half second holds the cover illustration, generated from three frames of the animation. In the YouTube mobile app, the frame at 26.75 seconds is available for thumbnail selection.

## Build the Short

Use the [Drift Shift dependencies](../README.md#render-from-source). Run these commands from the repository root with the Python environment active.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
python3 bell_edit.py
node render.cjs bells 1920 0 26.5
bash finish.sh bells
```

[The Three.js scene](../src/bells.js) and [the sound edit](../src/bell_edit.py) use the same [swap times](../src/bell_moves.json). Each entry gives the start time in seconds, two zero-based positions and the duration in seconds. The key moves with the middle bell. The animation uses the original models and lighting from Drift Shift.

The soundtrack combines original synthesized music and effects with the English Kokoro v1.0 voice `am_michael`. [The script](narration.json) includes the speed of each line. The [voice clips](narration/) preserve the recorded timing.
