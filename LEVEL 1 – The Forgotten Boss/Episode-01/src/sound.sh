#!/usr/bin/env bash
set -euo pipefail
.venv/bin/python src/assemble.py
ffmpeg -v error -y -i build/episode.wav -filter:a volume=1.2dB -c:a aac -b:a 160k -ar 48000 -metadata:s:a:0 language=eng build/English.m4a
