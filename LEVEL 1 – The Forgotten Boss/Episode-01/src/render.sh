#!/usr/bin/env bash
# Twelve drawings per second, held for two film frames. Split up the work for restarts.
set -euo pipefail
mkdir -p build film
width=${WIDTH:-1920}
part(){
 local p=$1
 node src/render.js movie "$((p*300))" "$(((p+1)*300))" "$width" |
 ffmpeg -y -v error -threads 1 -framerate 12 -f mjpeg -i pipe:0 -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,fps=24' -vcodec libx264 -threads 2 -preset veryfast -crf 18 -g 48 -colorspace bt709 -color_trc bt709 -color_primaries bt709 -an "build/part-$p.mp4"
 echo "Part $p ready"
}
export width
export -f part
seq 0 11 | xargs -P "${JOBS:-3}" -n 1 bash -c 'part "$1"' _
