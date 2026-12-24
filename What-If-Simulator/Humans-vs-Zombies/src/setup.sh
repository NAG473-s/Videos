#!/usr/bin/env bash
set -euo pipefail
mkdir -p build film/thumbnails
npm ci --no-audit --no-fund
python3 -m venv .venv
.venv/bin/python -m pip install numpy scipy soundfile
