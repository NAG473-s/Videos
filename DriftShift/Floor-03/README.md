# A Ghost Cloned My Car! Which One Is Real?

[Watch Floor 03](Real-Car.mp4) · [Portrait cover](Real-Car.jpg) · [English captions](Real-Car.en.srt) · [YouTube copy](YouTube.json)

After his [getaway on Floor 02](../Floor-02/README.md), the bellhop from *Mop Till Dawn* conjures two copies of the *Gravel Hearts* rally car. You have one gate. Choose a lane before the countdown ends.

The Short runs for 27 seconds at 1080 × 1920 and 24 fps. The first 636 frames use original Three.js animation. The last 12 frames hold a cover illustration generated from three rendered stills. The YouTube mobile app can select the frame at 26.75 seconds as a thumbnail.

## Rebuild

Set up the [Drift Shift dependencies](../README.md#render-from-source). Run these commands from the repository root with the Python environment active.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
python3 race_edit.py
node render.cjs cars 1920 0 26.5
bash finish.sh cars
```

[The chase](../src/cars.js) reuses the car and bellhop from [Drift Shift](../src/film.js). The driver grips the wheel with two articulated arms. A [procedural floor shader](../src/race_floor.js) uses the positions of the spinning brushes to uncover the tiles beneath the dust.

[The sound edit](../src/race_edit.py) combines an original synthesized score and effects with the English Kokoro v1.0 voice `am_michael`. The [script](narration.json) and [lossless clips](narration/) preserve the performance. The animated lettering uses Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).
