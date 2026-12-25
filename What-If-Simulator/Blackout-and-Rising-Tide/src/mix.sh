#!/usr/bin/env bash
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
.venv/bin/python src/lines.py
.venv/bin/python src/mix.py
for r in Start Middle Pass Blackout Wave Bridge Raft Island; do
  ffmpeg -y -v error -i "build/$r/mix.wav" -ar 48000 -b:a 160k -c:a aac "build/$r/English.m4a"
done
