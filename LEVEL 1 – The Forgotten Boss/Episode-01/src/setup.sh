#!/usr/bin/env bash
# Install only KittenML's legacy ONNX runtime for KittenTTS Mini.
set -euo pipefail
mkdir -p build film
npm ci --no-audit --no-fund
python3 -m venv .venv
.venv/bin/python -m pip install -r src/requirements.txt
.venv/bin/python -m pip install --no-deps kittenml==0.9.9
(
 cd build
 for f in config.json voices.npz kitten_tts_mini_v0_8.onnx; do
   curl -fLsS --retry 3 "https://huggingface.co/KittenML/kitten-tts-mini-0.8/resolve/main/$f" -o "$f"
 done
 sha256sum --check ../src/model.sha256
)
