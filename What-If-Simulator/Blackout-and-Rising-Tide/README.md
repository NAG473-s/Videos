# What If Simulator · Blackout and Rising Tide

Two English anime simulations on NAG. The second chase at the harbor answers the closing question from [The Last Ferry](../Humans-vs-Zombies/README.md). Mara then takes the ferry out to an island where the tide decides which paths are still open.

## 03 · Blackout

[![Blackout film cover](film/Blackout.jpg)](film/Blackout.mp4)

The siren has stopped distracting the zombies. Kit has his ticket, but his lane is barely moving. Would you give him eight seconds alone or put him in the middle?

| English release | Length | Artwork | Subtitles | Description |
|---|---|---|---|---|
| [100 Humans vs. 120 Zombies](film/Blackout.mp4) | 9:00 | [16:9](film/Blackout.jpg) | [English](film/Blackout.en.srt) | [Copy](film/Blackout.json) |
| [Can a Head Start Save the Slowest Runner?](film/Start.mp4) | 0:30 | [9:16](film/Start.jpg) | [English](film/Start.en.srt) | [Copy](film/Start.json) |
| [Is the Middle of the Crowd Safer?](film/Middle.mp4) | 0:30 | [9:16](film/Middle.jpg) | [English](film/Middle.en.srt) | [Copy](film/Middle.json) |
| [The One Thing That Slowed Everyone Down](film/Pass.mp4) | 0:30 | [9:16](film/Pass.jpg) | [English](film/Pass.en.srt) | [Copy](film/Pass.json) |

Optional artwork and title ideas for Studio

- [8 Sec Head Start](film/thumbnails/Blackout-02-Lead.jpg) · Can the Slowest Runner Beat 120 Zombies?
- [One Tap to Live](film/thumbnails/Blackout-03-Tap.jpg) · How Much Is Half a Second Worth in a Zombie Chase?

Each of the three gates accepts a ticket every half second. A wristband changes the interval to one tenth. The slowest runner gets an eight-second lead in two plans. The middle plan switches his position with runner 45. A zombie chases the nearest active runner. A tag takes one runner out of the game. [Results with 30 follow-up races per plan](src/blackout.json)

## 04 · Rising Tide

[![Rising Tide film cover](film/Island.jpg)](film/Island.mp4)

A hundred people are on the beach. The wooden bridge is shorter, the rocks stay dry longer, and the raft can only make one trip.

| English release | Length | Artwork | Subtitles | Description |
|---|---|---|---|---|
| [100 Humans vs. a Sinking Island](film/Island.mp4) | 9:00 | [16:9](film/Island.jpg) | [English](film/Island.en.srt) | [Copy](film/Island.json) |
| [Can 100 People Outrun the Tide?](film/Wave.mp4) | 0:30 | [9:16](film/Wave.jpg) | [English](film/Wave.en.srt) | [Copy](film/Wave.json) |
| [Short Bridge or Long Way?](film/Bridge.mp4) | 0:30 | [9:16](film/Bridge.jpg) | [English](film/Bridge.en.srt) | [Copy](film/Bridge.json) |
| [Who Gets the Last Raft?](film/Raft.mp4) | 0:30 | [9:16](film/Raft.jpg) | [English](film/Raft.en.srt) | [Copy](film/Raft.json) |

Optional artwork and title ideas for Studio

- [12 Seats, 100 People](film/thumbnails/Island-02-Raft.jpg) · The Island Is Sinking. Who Gets the Last 12 Seats?
- [Pick a Path](film/thumbnails/Island-03-Path.jpg) · Would You Take the Shorter Bridge Before the Tide Comes In?

The wooden route takes 70 metres and admits one runner every 0.6 seconds. It closes at 41 seconds. The rocky route takes 96 metres and admits one runner every 0.2 seconds. It closes at 47.5 seconds. The last two plans send a raft with twelve people at 14 seconds, arriving at 39 seconds. [Results with 30 follow-up races per plan](src/island.json)

## Reproduction

The engines use fixed 100 ms steps. The main seeds are 7 and 19. In both comparisons seeds 100 through 129 are matched across all five plans. Averages are calculated before rounding. Camera shots use replays, compression and pauses. The fleet and character cutaways illustrate the story. The counters and maps follow the simulation. The runner highlighted in yellow on the pier appears as a yellow marker on the route diagrams.

Both narrations, Mara's radio takes, the original music and the sound effects were produced with Sound. The two feature films include selectable English subtitles. Shorts show the full English captions in the picture. New Short masters contain only video and stereo sound. Keep their English SRT files in Git for review and reuse. The archived Start, Middle and Pass masters retain their original subtitle streams. The private Sound recording sessions stay outside Git. The repository build retains the master mixes and the measured mouth motion.

Use Node 22 or later, Python 3, FFmpeg and Noto Sans. Run these commands from this directory on a fresh checkout.

```bash
bash src/setup.sh
bash src/make.sh
```

To run just the simulations, use `node src/report.js` and `node src/tides.js` after creating the build directory. To review the scene sequence, run `node src/render.js Island proof '' Island 640`. The last step in the full build verifies the frame counts, motion, audio, metadata and English SRT files against their sources, including embedded tracks when present.
