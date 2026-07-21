#!/usr/bin/env bash
set -euo pipefail

VIDEO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOCAL_CONFIG="$VIDEO_ROOT/config/openvoice.env"

if [[ -f "$LOCAL_CONFIG" ]]; then
  set -a
  source "$LOCAL_CONFIG"
  set +a
fi

if [[ -n "${OPENVOICE_PYTHON:-}" ]]; then
  PYTHON_BIN="$OPENVOICE_PYTHON"
elif [[ -x "${HOME}/AI/VoiceLab/.venv/bin/python" ]]; then
  PYTHON_BIN="${HOME}/AI/VoiceLab/.venv/bin/python"
elif [[ -x "${HOME}/OpenVoice/.venv/bin/python" ]]; then
  PYTHON_BIN="${HOME}/OpenVoice/.venv/bin/python"
else
  PYTHON_BIN="$(command -v python3)"
fi

exec "$PYTHON_BIN" "$VIDEO_ROOT/scripts/generate_openvoice_narration.py" "$@"
