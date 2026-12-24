# Which Snowman Ate My Car?

[Watch Floor 06](Snow-Car.mp4) · [Portrait cover](Snow-Car.jpg) · [English captions](Snow-Car.en.srt) · [YouTube copy](YouTube.json)

I parked for one second. A snowball rolled through the village, my car disappeared, and one of the three snowmen is wearing my scarf. Pick A, B or C before the countdown ends. Watch the bellhop's nose on the way out.

This Christmas Eve episode of *Drift Shift* pairs the bellhop from *Mop Till Dawn* with car 47 from *Gravel Hearts*. Catch up with [Floor 05](../Floor-05/README.md).

The Short runs for 27 seconds at 1080 × 1920 and 24 fps. The first 636 frames use original Three.js animation. The last 12 frames hold a cover illustration generated from five render stills. To select the portrait cover in the YouTube mobile app, use the frame at 26.75 seconds.

## Rebuild

Set up the [Drift Shift dependencies](../README.md#render-from-source). Run these commands from the repository root with the Python environment active.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
python3 snow_edit.py
node render.cjs snow 1920 0 26.5
bash finish.sh snow
```

[The scene](../src/snow.js) builds the village, a separate face rig for each suspect, the paths in the snow and the car's escape. The camera rises as the three snowmen move so all the clues remain visible during the countdown. Preview individual shots with `node render.cjs snow 810 0,2.7,5.6,7.2,9.9,14.8,19,21.2,25.9`.

[The sound edit](../src/snow_edit.py) mixes three lossless recordings generated with OpenAI Sound. The English narration, instrumental score and effects are included in [audio](audio/). The edit levels each spoken line, cuts the engine, snow and horn sounds to picture and lowers the music under speech. The rendered lettering uses Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).
