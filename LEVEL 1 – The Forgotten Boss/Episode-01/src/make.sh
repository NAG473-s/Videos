#!/usr/bin/env bash
set -euo pipefail
mkdir -p build film
export OPENBLAS_NUM_THREADS=1
.venv/bin/python src/voices.py
.venv/bin/python src/score.py
node src/thumbnail.js
bash src/render.sh
bash src/finish.sh
.venv/bin/python src/verify.py
