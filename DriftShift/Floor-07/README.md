# Which Tunnel Saves My Car?

[Watch Floor 07](Toll-Pass.mp4) · [Cover](Toll-Pass.jpg) · [English captions](Toll-Pass.en.srt) · [YouTube copy](YouTube.json)

After [the snowman incident](../Floor-06/README.md), car 47 races into a toll plaza at midnight. All three tunnels show the same symbols. Can you spot the one that takes the bellhop’s pass before the gates slam shut?

The [Three.js scene](../src/tunnel.js) builds the pass and the tunnel signs from one set of symbol sequences. The camera pulls back to hold all three signs and the pass in view for the countdown. The final 12 frames hold a cover illustration generated from three render stills. In YouTube’s mobile app the cover is available at 21.75 seconds.

## Rebuild

Follow the [setup instructions](../README.md#render-from-source). Run these commands from the repository root in the active Python environment.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
python3 midnight_edit.py tunnel
node render.cjs tunnel 1920 0 21.5
bash finish.sh tunnel
```

The [sound edit](../src/midnight_edit.py) combines the [English voice, original music and prop sounds](audio/) generated with OpenAI Sound with [car and timer effects from Floor 06](../Floor-06/audio/fx.flac). The on-screen captions use Barlow Condensed under the [SIL Open Font License](../src/OFL.txt). The finished Short runs for 22 seconds at 1080 × 1920 and 24 fps.
