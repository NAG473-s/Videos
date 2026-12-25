#!/usr/bin/env bash
set -euo pipefail
function render_cut(){
  set -euo pipefail
  local index=$1 name=Blackout w=1920 start=$((360*($1%21))) peak=1230 buf=2700
  if ((index >= 21)); then name=Island; fi
  if ((index %21 >= 18)); then
    local shorts=(Start Middle Pass Wave Bridge Raft)
    name=${shorts[index%21-18+3*(index/21)]}
    start=0 w=1080 peak=5200 buf=8000
  fi
  echo "Starting $index $(date -u)"
  node src/render.js "$name" render "$start" "$((start+360))" "$w" |
  ffmpeg -y -v error -threads 1 -framerate 12 -f mjpeg -i pipe:0 -filter_threads 1 \
    -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,fps=24' \
    -vcodec libx264 -threads 2 -preset superfast -crf 18 -g 48 -maxrate "${peak}k" -bufsize "${buf}k" -pix_fmt yuv420p \
    -colorspace bt709 -color_trc bt709 -color_primaries bt709 -an "build/part-$index.mp4"
  echo "Finished $index $(date -u)"
}
export -f render_cut
seq "${1:-0}" "${2:-41}" | xargs -P "${JOBS:-3}" -n 1 bash -c 'render_cut "$1"' _
