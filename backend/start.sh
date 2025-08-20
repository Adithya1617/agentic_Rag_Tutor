#!/bin/sh
set -e
# Ensure a dedicated HF cache dir exists
: "${HF_HOME:=/app/.hf-cache}"
mkdir -p "$HF_HOME"
# Remove potentially corrupted model cache before start (idempotent)
rm -rf "$HF_HOME/hub/models--cross-encoder--ms-marco-MiniLM-L-6-v2" 2>/dev/null || true
exec uvicorn app.main:app --host 0.0.0.0 --port 8000
