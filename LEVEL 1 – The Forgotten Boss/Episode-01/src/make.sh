#!/usr/bin/env bash
set -euo pipefail
mkdir -p build film
export OPENBLAS_NUM_THREADS=1
.venv/bin/python src/voices.py
.venv/bin/python src/voices.py --story
.venv/bin/python src/score.py
.venv/bin/python src/score.py --story
bash src/sound.sh
node src/thumbnail.js
bash src/render.sh
bash src/conform.sh
bash src/extra.sh
bash src/finish.sh
.venv/bin/python src/verify.py
