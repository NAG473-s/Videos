# Which Button Stops My Car?

[Watch Floor 10](Brake-Wire.mp4) · [Portrait cover](Brake-Wire.jpg) · [English SRT](Brake-Wire.en.srt) · [YouTube metadata](Brake-Wire.json)

A piggy bank stole my rally car and the bridge ends in midair. 🛑 One button hits the brakes. The others just honk the horn or switch on the lights.

Follow the yellow wire from STOP. Can you pick A, B or C before the car reaches the edge?

The [switchboard](../src/brakes.js) uses three continuous tubes with raised sections at each crossing. The green trace runs back along the same path as the brake wire. The car races across the [coastal bridge](../src/coast.js).

[Previous episode](../Floor-09/README.md) · [Drift Shift](../README.md)

## Watch and rebuild

The Short runs for 24 seconds at 1080 × 1920 and 24 fps. Each English line is part of the picture. The matching SRT is archived here. The MP4 contains only the H.264 picture and stereo AAC sound. For the portrait cover in the YouTube mobile app, select a frame near 23.75 seconds. The final 12 frames hold a cover illustration generated from scene references.

English voices and an electronic chase score play over engine, switch and brake sounds. The [sound edit](../src/arcade_edit.py) combines [this episode’s recordings](audio/) with effects from [Floor 06](../Floor-06/audio/), [Floor 07](../Floor-07/audio/) and [Floor 09](../Floor-09/audio/). OpenAI Sound generated the recordings. The captions use Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).

Follow the [setup instructions](../README.md#render-from-source). Run these commands from the repository root in an active Python environment.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
node --test arcade_motion.test.mjs
python3 arcade_edit.py brakes
node render.cjs brakes 1920 0 23.5
bash finish.sh brakes
python3 check_arcade.py brakes
```

The [review tool](../src/check_arcade.py) checks stream layout and caption bounds. Inspect `build/brakes-review.jpg` for legibility and clue placement.

## First comment

Which button did you pick? 🛑 I kept losing the wire at the last crossing. Did you start at STOP or work backwards?
