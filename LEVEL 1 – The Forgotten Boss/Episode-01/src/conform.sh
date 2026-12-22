#!/usr/bin/env bash
# Four pieces of the bridge story. All edit points lie on drawing boundaries.
set -euo pipefail
for p in {0..11}; do echo "file 'part-$p.mp4'"; done > build/masters.txt
ffmpeg -v error -y -threads 2 -f concat -safe 0 -i build/masters.txt -map 0:v:0 -an \
 -threads 3 -c:v libx264 -preset veryfast -crf 18 -g 48 -maxrate 1120k -bufsize 2700k \
 -pix_fmt yuv420p -colorspace bt709 -color_trc bt709 -color_primaries bt709 \
 -force_key_frames 36.5,150,283.5 -f segment -segment_times 36.5,150,283.5 -reset_timestamps 1 \
 -segment_format_options movflags=+faststart build/bridge-%d.mp4
