#!/usr/bin/env bash
set -euo pipefail
mkdir -p build film/thumbnails
export OPENBLAS_NUM_THREADS=1
if [[ -f build/audio/chief.wav ]]; then
  bash src/mix.sh
else
  # Restore the four approved mixes before replacing any local MP4.
  for name in Gate Split Signal Ferry; do
    mkdir -p "build/$name"
    ffmpeg -y -v error -i "film/$name.mp4" -map 0:a -c:a copy "build/$name/English.m4a"
    ffmpeg -y -v error -i "build/$name/English.m4a" -ar 24000 -t "$([[ $name == Ferry ]] && echo 540 || echo 30)" "build/$name/mix.wav"
  done
fi
node src/report.js
node src/cache.js
node src/covers.js
bash src/render.sh
bash src/finish.sh
.venv/bin/python src/verify.py
