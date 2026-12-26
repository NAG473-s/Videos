# Which Piggy Bank Is Full?

[Watch Floor 09](Piggy-Bank.mp4) · [Portrait cover](Piggy-Bank.jpg) · [English SRT](Piggy-Bank.en.srt) · [YouTube metadata](Piggy-Bank.json)

The toll just doubled and I’m out of coins. Three piggy banks get the same drop. Only one has the money I need. 🐷

Pick A, B or C. You get one slow-motion replay before the clock runs out. And keep an eye on the driver’s seat!

The [bounce test](../src/bank.js) lifts each ceramic bank to the same height. A second drop plays the same arc at 77% speed. The animated ears, snout and curled tail belong to the [piggy bank model](../src/pig.js).

[Previous episode](../Floor-08/README.md) · [Drift Shift](../README.md)

## Watch and rebuild

The Short runs for 24 seconds at 1080 × 1920 and 24 fps. Each English line is part of the picture. The matching SRT is archived here. The MP4 contains only the H.264 picture and stereo AAC sound. For the portrait cover in the YouTube mobile app, select a frame near 23.75 seconds. The final 12 frames hold a cover illustration generated from scene references.

This episode has English voices, a brass and pizzicato score, and the prop effects used throughout the next two episodes. The [sound edit](../src/arcade_edit.py) combines [this episode’s recordings](audio/) with effects from [Floor 06](../Floor-06/audio/), [Floor 07](../Floor-07/audio/) and [Floor 09](../Floor-09/audio/). OpenAI Sound generated the recordings. The captions use Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).

Follow the [setup instructions](../README.md#render-from-source). Run these commands from the repository root in an active Python environment.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
node --test arcade_motion.test.mjs
python3 arcade_edit.py bank
node render.cjs bank 1920 0 23.5
bash finish.sh bank
python3 check_arcade.py bank
```

The [review tool](../src/check_arcade.py) checks stream layout and caption bounds. Inspect `build/bank-review.jpg` for legibility and clue placement.

## First comment

A, B or C? 🐷 Did you spot it on the first bounce or did the slow-motion replay save you?
