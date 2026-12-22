#!/usr/bin/env bash
# Append a selectable cover to the Short while retaining all original video frames.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
short=../Drift-Shift-Short.mp4
output=../Drift-Shift-Short-With-Cover.mp4
ffmpeg -v error -y -i "$short" -map 0:v:0 -c copy build/short-picture.mp4
ffmpeg -v error -y -loop 1 -framerate 24 -i ../One-Drift-Short.jpg -frames:v 12 \
  -vf "scale=1080:1920:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1" \
  -c:v libx264 -preset fast -crf 15 -profile:v high -level:v 4.1 -g 48 \
  -colorspace bt709 -color_trc bt709 -color_primaries bt709 -color_range tv build/short-tail.mp4
printf "file 'short-picture.mp4'\nfile 'short-tail.mp4'\n" > build/short-list.txt
ffmpeg -v error -y -f concat -safe 1 -i build/short-list.txt -i "$short" \
  -map 0:v -map 1:a -c:v copy -af 'apad=whole_dur=29.75,atrim=duration=29.75' \
  -c:a aac -b:a 256k -ar 48000 -metadata:s:a:0 language=eng \
  -metadata title="Drift Shift – One Drift?" -movflags +faststart "$output"
test "$(ffprobe -v error -select_streams v -show_entries stream=nb_frames -of default=nw=1:nk=1 "$output")" = 714
