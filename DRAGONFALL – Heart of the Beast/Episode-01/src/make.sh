#!/usr/bin/env bash
# Run from Episode-01 after installing the dependencies once with setup.sh.
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
mkdir -p film build
.venv/bin/python src/voices.py
node src/show.js
.venv/bin/python src/score.py
bash src/sound.sh
bash src/render.sh
bash src/finish.sh
.venv/bin/python src/verify.py
