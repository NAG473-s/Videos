#!/usr/bin/env bash
# Run from the Knights-vs-Dragons directory, after setup.sh.
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
node src/report.js
for name in Crossing Blast Bet Aim; do .venv/bin/python src/voices.py "$name"; done
bash src/mix.sh
node src/covers.js
bash src/render.sh
bash src/finish.sh
.venv/bin/python src/verify.py
