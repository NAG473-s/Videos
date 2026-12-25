# Which Cup Hides My Last Coin?

[Watch Floor 08](Last-Coin.mp4) · [Cover](Last-Coin.jpg) · [English captions](Last-Coin.en.srt) · [YouTube copy](YouTube.json)

I made it through [the tunnel](../Floor-07/README.md). Now the bellhop has hidden my last coin, and the gate won’t open without it. Start in the middle and follow the cup through six swaps. Watch the toll sign after the barrier goes up.

The [scene](../src/coin.js) uses three identical cups on a rooftop table. The camera stays above the table through every swap. The [path test](../src/cup_path.test.mjs) samples the motion every millisecond to check the clearance between rims and the position of the final reveal.

## Rebuild

Follow the [setup instructions](../README.md#render-from-source). Run these commands from the repository root in the active Python environment.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
node --test cup_path.test.mjs
python3 midnight_edit.py coin
node render.cjs coin 1920 0 21.5
bash finish.sh coin
```

The [sound edit](../src/midnight_edit.py) combines a new [English voice track and original score](audio/) with [prop sounds from Floor 07](../Floor-07/audio/fx.flac) and [car and timer effects from Floor 06](../Floor-06/audio/fx.flac), all generated with OpenAI Sound. The on-screen captions use Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).

The finished Short runs for 22 seconds at 1080 × 1920 and 24 fps. The last 12 frames hold a cover illustration generated from three render stills and the previous cover. In YouTube’s mobile app the cover is available at 21.75 seconds.
