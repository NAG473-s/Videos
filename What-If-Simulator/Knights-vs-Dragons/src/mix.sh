#!/usr/bin/env bash
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
for r in Blast Bet Aim Crossing; do
  .venv/bin/python src/score.py "$r"
  ffmpeg -v error -y -i "build/$r/mix.wav" -af volume=1.0dB -ar 48000 -b:a 160k -c:a aac "build/$r/English.m4a"
  echo "Mixed $r"
done
