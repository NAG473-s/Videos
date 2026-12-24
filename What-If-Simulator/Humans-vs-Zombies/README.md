# What If Simulator · The Last Ferry

![Kit and the horde at the last ferry](film/Ferry.jpg)

The ferry has one seat for every runner. Captain Mara has three gates, one car alarm and a minute to fill them. Follow Kit, the runner in the yellow jacket, through five versions of the same chase.

| English cut | Length | Cover | Captions | Upload copy |
|---|---|---|---|---|
| [100 Humans vs. a Zombie Apocalypse](film/Ferry.mp4) | 9:00 | [16:9](film/Ferry.jpg) | [SRT](film/Ferry.en.srt) | [JSON](film/Ferry.json) |
| [Can 100 People Outrun a Zombie Horde?](film/Gate.mp4) | 0:30 | [9:16](film/Gate.jpg) | [SRT](film/Gate.en.srt) | [JSON](film/Gate.json) |
| [One Exit or Three?](film/Split.mp4) | 0:30 | [9:16](film/Split.jpg) | [SRT](film/Split.en.srt) | [JSON](film/Split.json) |
| [Why Would You Turn the Siren ON?](film/Signal.mp4) | 0:30 | [9:16](film/Signal.jpg) | [SRT](film/Signal.en.srt) | [JSON](film/Signal.json) |

### Film artwork

The default cover leads with the size of the two crowds. The other designs are separate files for optional YouTube Studio use. Only the default is included in the release manifest.

| Artwork | Suggested English title |
|---|---|
| [100 Humans vs 120 Zombies](film/Ferry.jpg) | 100 Humans vs. a Zombie Apocalypse – Who Makes the Last Ferry? |
| [One Seat Left](film/thumbnails/02-one-seat.jpg) | 99 People Made It. Where Is the Last Runner? |
| [Turn It On?](film/thumbnails/03-siren.jpg) | Can a Car Alarm Save 100 People From Zombies? |

### Game rules and results

The engine advances at 10 ticks per second. Runners head for their assigned gates. Each gate takes another ticket every five ticks, in order of arrival. A zombie seeks the nearest active runner. A tag at less than 1.1 metres removes that runner from play. During the 12-second alarm, all zombies head for the car and tagging pauses. Everyone has 60 seconds. The ferry leaves with the people aboard. All five filmed runs resolve before the deadline.

The camera uses time compression, slow motion and replays. The tracking display shows simulated time. Small offsets separate overlapping sprites and dots at queues. The character close-ups and alarm shots dramatize the simulation.

The main seed is 7. The [comparison](src/results.json) replays each plan with the same 30 additional seeds, 100 through 129. Kit always runs at 2.16 metres per second. The other runners and the zombies vary in speed. Zombie starting positions also vary.

| Strategy | Main run | All 100 aboard in rematches |
|---|---:|---:|
| Center gate | 25 | 0 / 30 |
| Three gates | 61 | 0 / 30 |
| Alarm after 18 seconds | 99 | 12 / 30 |
| Alarm after 5 seconds | 89 | 0 / 30 |
| Alarm after 15 seconds | 100 | 29 / 30 |

### Production

The character and harbor artwork is drawn in Canvas with Three.js cameras and projections. The narrator and Mara are separate English Sound performances. The score and sound effects were made with Sound. The mouth animation uses the level of Mara's voice. Each MP4 carries its English mix and selectable English subtitles. Vertical cuts also include visible captions.

Use Node 22 or later, Python 3, FFmpeg and Noto Sans. Run the following in this folder on a fresh checkout.

```bash
bash src/setup.sh
bash src/make.sh
```

The build can reuse the released AAC mixes. Original Sound session files are private working material. The mix scripts document the edit from those recordings. To recalculate just the results, run `node src/report.js`. For a frame sheet, run `node src/cache.js` followed by `node src/render.js Ferry proof '' Ferry 640`. Verification decodes each master, checks frame count and motion, compares captions against the script and checks audio against the mix.
