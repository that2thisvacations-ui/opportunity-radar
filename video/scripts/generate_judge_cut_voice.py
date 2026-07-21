#!/usr/bin/env python3
"""Generate the Build Week Judge Cut with the verified OpenVoice pipeline."""

from __future__ import annotations

import os
from pathlib import Path

import generate_openvoice_narration as openvoice


VIDEO_ROOT = Path(__file__).resolve().parents[1]
PROJECT_ROOT = VIDEO_ROOT.parent
STEM = "opportunity-radar-build-week-judge-cut"

openvoice.SCRIPT_PATH = VIDEO_ROOT / "src" / "data" / "build-week-judge-cut-script.json"
openvoice.CLIP_DIR = VIDEO_ROOT / "output" / "openvoice-build-week-judge-cut-clips"
openvoice.FINAL_NARRATION = VIDEO_ROOT / "output" / f"{STEM}-narration.wav"
openvoice.TIMING_MANIFEST = VIDEO_ROOT / "output" / f"{STEM}-narration-timing.json"
openvoice.CAPTION_FILE = VIDEO_ROOT / "output" / f"{STEM}-captions.srt"
openvoice.PUBLIC_AUDIO = VIDEO_ROOT / "public" / "audio" / f"{STEM}-narration.wav"
openvoice.PUBLIC_CAPTIONS = VIDEO_ROOT / "public" / "data" / f"{STEM}-captions.json"
openvoice.SOURCE_CAPTIONS = VIDEO_ROOT / "src" / "data" / f"{STEM}-captions.json"

os.environ.setdefault("OPENVOICE_SPEED", "1.2")


if __name__ == "__main__":
    openvoice.main()
