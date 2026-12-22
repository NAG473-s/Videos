#!/usr/bin/env bash
set -euo pipefail
mkdir -p film
for p in {0..11}; do
  while ! ffprobe -v error -show_entries stream=nb_frames -of default=nw=1:nk=1 "build/part-$p.mp4" 2>/dev/null | grep -x 600 >/dev/null; do
    if [[ "${WAIT_FOR_RENDER:-0}" == 0 ]]; then echo "Missing or incomplete part $p" >&2; exit 1; fi
    sleep 4
  done
  if ! [[ -e build/online-$p.mp4 && build/online-$p.mp4 -nt build/part-$p.mp4 ]]; then
    ffmpeg -y -v error -threads 2 -i "build/part-$p.mp4" -an -c:v libx264 -preset veryfast -crf 18 -g 48 -threads 3 -maxrate 2340k -bufsize 4800k -pix_fmt yuv420p -colorspace bt709 -color_trc bt709 -color_primaries bt709 "build/online-$p.mp4"
  fi
  echo "Conformed part $p"
done
for p in {0..11}; do echo "file 'online-$p.mp4'"; done > build/sequence.txt
ffmpeg -v error -y -f concat -safe 0 -i build/sequence.txt -i build/mix.wav -i film/Level1-E01.en.srt \
 -map 0:v -map 1:a -map 2:s -c:v copy -c:a aac -ar 48000 -b:a 192k -c:s mov_text \
 -metadata title="LEVEL 1 – The Forgotten Boss | Twice the Force" -metadata:s:a:0 language=eng \
 -metadata:s:s:0 language=eng -disposition:s:0 0 -movflags +faststart film/Level1-E01.mp4
