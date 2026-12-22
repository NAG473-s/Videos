#!/usr/bin/env bash
# Render the three interleaved stories in native HD, two frames per drawing.
set -euo pipefail
function render_story_scene(){
  local index=$1 from=$2 to=$3
  set -euo pipefail
  node src/extra.js render "$((from*12))" "$((to*12))" 1920 |
  ffmpeg -y -v error -threads 1 -framerate 12 -f mjpeg -i pipe:0 -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,fps=24' \
   -c:v libx264 -threads 2 -preset veryfast -crf 18 -g 48 -maxrate 1120k -bufsize 2700k -colorspace bt709 -color_trc bt709 -color_primaries bt709 -an "build/story-$index.mp4"
  echo "Story scene $index ready"
}
export -f render_story_scene
printf '%s\n' '0 0 100' '1 100 225' '2 225 300' | xargs -P "${JOBS:-3}" -n 3 bash -c 'render_story_scene "$@"' _
