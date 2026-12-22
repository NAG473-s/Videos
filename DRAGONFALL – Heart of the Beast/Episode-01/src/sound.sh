#!/usr/bin/env bash
set -euo pipefail
ffmpeg -v error -y -i build/mix.wav -af volume=1.0dB -ar 48000 -b:a 160k -c:a aac build/English.m4a
