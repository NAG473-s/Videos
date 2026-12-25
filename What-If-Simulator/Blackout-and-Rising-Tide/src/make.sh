#!/usr/bin/env bash
# Rebuild from session recordings if present, or retain the AAC mixes in Git.
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
mkdir -p build film/thumbnails
if [[ -f build/audio/BlackoutC.wav && -f build/audio/IslandC.wav ]]; then
  bash src/mix.sh
else
  for name in Blackout Start Middle Pass Island Wave Bridge Raft; do
    mkdir -p "build/$name"
    duration=30
    if [[ $name == Blackout || $name == Island ]]; then duration=540; fi
    ffmpeg -y -v error -i "film/$name.mp4" -map 0:a -c:a copy "build/$name/English.m4a"
    ffmpeg -y -v error -i "build/$name/English.m4a" -ar 24000 -t "$duration" "build/$name/mix.wav"
  done
fi
node src/report.js
node src/tides.js
node src/covers.js
bash src/render.sh
bash src/finish.sh
.venv/bin/python src/verify.py
