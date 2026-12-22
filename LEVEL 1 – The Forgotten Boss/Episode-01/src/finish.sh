#!/usr/bin/env bash
# Mux without re-encoding the drawings. Pin the exact duration of each segment.
set -euo pipefail
mkdir -p film
test -s build/English.m4a
ffmpeg -v error -y -f concat -safe 0 -i build/sequence.txt -i build/English.m4a -i film/Level1-E01.en.srt \
 -map 0:v -map 1:a -map 2:s -c:v copy -c:a copy -c:s mov_text \
 -metadata title="LEVEL 1 – The Forgotten Boss | Twice the Force" -metadata:s:a:0 language=eng \
 -metadata:s:s:0 language=eng -disposition:s:0 0 -movflags +faststart film/Level1-E01.mp4
