#!/usr/bin/env bash
set -euo pipefail
: >build/sequence.txt
for part in $(seq 0 23); do
  file="part-$part.mp4"
  frames=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of default=nw=1:nk=1 "build/$file")
  [[ "$frames" = 600 ]] || { echo "Invalid frame count for $file" >&2; exit 1; }
  printf "file '%s'\nduration 25.000\n" "$file" >>build/sequence.txt
done
ffmpeg -v error -y -f concat -safe 0 -i build/sequence.txt -i build/English.m4a -i film/Dragonfall-E01.en.srt \
 -map 0:v -map 1:a -map 2:s -c:v copy -c:a copy -c:s mov_text \
 -metadata title="DRAGONFALL – Heart of the Beast | 01 · The Second Heart" -metadata:s:a:0 language=eng \
 -metadata:s:s:0 language=eng -disposition:s:0 0 -movflags +faststart film/Dragonfall-E01.mp4
