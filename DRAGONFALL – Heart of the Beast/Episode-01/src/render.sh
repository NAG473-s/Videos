#!/usr/bin/env bash
set -euo pipefail
function render_dragonfall(){
  local index=$1 from to
  set -euo pipefail
  from=$((index*25)); to=$((from+25))
  echo "Rendering $from to $to"
  node src/render.js render "$((from*12))" "$((to*12))" 1920 |
  ffmpeg -y -v error -threads 1 -framerate 12 -f mjpeg -i pipe:0 -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,fps=24' \
   -c:v libx264 -threads 2 -preset veryfast -crf 18 -g 48 -maxrate 1100k -bufsize 2700k -colorspace bt709 -color_trc bt709 -color_primaries bt709 -an "build/part-$index.mp4"
  echo "Scene $index finished"
}
export -f render_dragonfall
seq "${1:-0}" "${2:-23}" | xargs -P "${JOBS:-3}" -n 1 bash -c 'render_dragonfall "$1"' _
