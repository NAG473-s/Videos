# Which Track Saves My Tiny Car?

[Watch Floor 05](Star-Track.mp4) · [Portrait cover](Star-Track.jpg) · [English captions](Star-Track.en.srt) · [YouTube copy](YouTube.json)

The bellhop from *Mop Till Dawn* still has the remote he built on [Floor 04](../Floor-04/README.md). Now the miniature *Gravel Hearts* rally car is at the starting line of a tabletop race. Two tracks lead to wind-up teeth. Which one takes the car to the star?

The Short runs for 27 seconds at 1080 × 1920 and 24 fps. The first 636 frames use original Three.js animation. The last 12 frames hold a cover illustration generated from four rendered stills. To select the cover in the YouTube mobile app, use the frame at 26.75 seconds.

## Rebuild

Set up the [Drift Shift dependencies](../README.md#render-from-source). Run these commands from the repository root with the Python environment active.

```sh
cd DriftShift/src
npm ci
python3 -m pip install -r requirements.txt
node --test track_path.test.mjs
python3 track_edit.py
node render.cjs tracks 1920 0 26.5
bash finish.sh tracks
```

[The track plan](../src/track_plan.json) specifies which two lanes swap at each bridge and which one goes over the other. [The path solver](../src/track_path.js) follows each start to its exit. It measures distance along the curve to keep the car moving smoothly through the bends. [The Three.js scene](../src/tracks.js) samples that same curve to build the road, orient the car and draw its gold trail. [The tests](../src/track_path.test.mjs) check the winning lane, clearances and timing against the narration.

[The sound edit](../src/track_edit.py) combines an original score with synthesized toy jaws, a racing motor, sleigh bells and a two-tone horn. The English narration uses Kokoro v1.0 voice `am_michael`. The [script](narration.json) and [lossless clips](narration/) preserve the performance. The animated lettering uses Barlow Condensed under the [SIL Open Font License](../src/OFL.txt).
