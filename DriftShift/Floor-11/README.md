# Which Balloon Is Leaking?

[Watch Floor 11](Balloon-Leak.mp4) · [Portrait cover](Balloon-Leak.jpg) · [English SRT](Balloon-Leak.en.srt) · [YouTube metadata](Balloon-Leak.json)

Three balloons are holding my car above the ocean. One has a hole. And my pilot is a piggy bank. 🎈

Pick A, B or C before we lose too much air. Watch what the pig uses to patch the hole!

In the [flight scene](../src/lift.js), the ropes follow the moving car and each balloon. Every puff lowers the leaking balloon’s volume until the pilot improvises a repair.

[Previous episode](../Floor-10/README.md) · [Drift Shift](../README.md)

## Watch and rebuild

The Short runs for 24 seconds at 1080 × 1920 and 24 fps. Each English line is part of the picture. The matching SRT is archived here. The MP4 contains only the H.264 picture and stereo AAC sound. For the portrait cover in the YouTube mobile app, select a frame near 23.75 seconds. The final 12 frames hold a cover illustration generated from scene references.

This is a music and effects episode. On-screen English text guides the viewer through the puzzle. The sound edit synchronizes the pressure releases and the final bubble pop to the animation. The [sound edit](../src/arcade_edit.py) combines [this episode’s recordings](audio/) with effects from [Floor 06](../Floor-06/audio/), [Floor 07](../Floor-07/audio/) and [Floor 09](../Floor-09/audio/). OpenAI Sound generated the recordings. The captions use Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).

Follow the [setup instructions](../README.md#render-from-source). Run these commands from the repository root in an active Python environment.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
node --test arcade_motion.test.mjs
python3 arcade_edit.py lift
node render.cjs lift 1920 0 23.5
bash finish.sh lift
python3 check_arcade.py lift
```

The [review tool](../src/check_arcade.py) checks stream layout and caption bounds. Inspect `build/lift-review.jpg` for legibility and clue placement.

## First comment

What gave it away first, the tiny puff of air or the change in size? 🎈 And would you trust that patch?
