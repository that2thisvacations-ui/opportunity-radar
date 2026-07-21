#!/usr/bin/env python3
"""Generate the Build Week narration with a local OpenVoice v1 checkout."""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


VIDEO_ROOT = Path(__file__).resolve().parents[1]
PROJECT_ROOT = VIDEO_ROOT.parent
SCRIPT_PATH = VIDEO_ROOT / "src" / "data" / "build-week-final-script.json"
OUTPUT_DIR = VIDEO_ROOT / "output"
CLIP_DIR = OUTPUT_DIR / "openvoice-build-week-final-clips"
FINAL_NARRATION = OUTPUT_DIR / "opportunity-radar-build-week-final-narration.wav"
TIMING_MANIFEST = OUTPUT_DIR / "opportunity-radar-build-week-final-narration-timing.json"
CAPTION_FILE = OUTPUT_DIR / "opportunity-radar-build-week-final-captions.srt"
PUBLIC_AUDIO = VIDEO_ROOT / "public" / "audio" / "opportunity-radar-build-week-final-narration.wav"
PUBLIC_CAPTIONS = VIDEO_ROOT / "public" / "data" / "build-week-final-captions.json"
SOURCE_CAPTIONS = VIDEO_ROOT / "src" / "data" / "build-week-final-captions.json"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--openvoice-root", default=os.getenv("OPENVOICE_ROOT"))
    parser.add_argument("--reference-audio", default=os.getenv("OPENVOICE_REFERENCE_AUDIO"))
    parser.add_argument("--language", default=os.getenv("OPENVOICE_LANGUAGE", "en"))
    parser.add_argument("--speed", type=float, default=float(os.getenv("OPENVOICE_SPEED", "1.0")))
    parser.add_argument(
        "--sample-rate",
        type=int,
        default=int(os.getenv("OPENVOICE_OUTPUT_SAMPLE_RATE", "48000")),
    )
    parser.add_argument("--device", default=os.getenv("OPENVOICE_DEVICE", "cpu"))
    return parser.parse_args()


def first_existing(candidates: list[Path]) -> Path | None:
    return next((candidate.resolve() for candidate in candidates if candidate.exists()), None)


def resolve_openvoice_root(value: str | None) -> Path:
    if value:
        root = Path(value).expanduser().resolve()
    else:
        root = first_existing(
            [
                Path.home() / "AI" / "VoiceLab" / "OpenVoice",
                Path.home() / "OpenVoice",
                PROJECT_ROOT.parent / "OpenVoice",
            ]
        )
        if root is None:
            raise SystemExit(
                "OpenVoice checkout not found. Set OPENVOICE_ROOT or pass --openvoice-root."
            )
    required = [
        root / "openvoice" / "api.py",
        root / "checkpoints" / "base_speakers" / "EN" / "config.json",
        root / "checkpoints" / "base_speakers" / "EN" / "checkpoint.pth",
        root / "checkpoints" / "base_speakers" / "EN" / "en_default_se.pth",
        root / "checkpoints" / "converter" / "config.json",
        root / "checkpoints" / "converter" / "checkpoint.pth",
    ]
    missing = [str(path) for path in required if not path.is_file()]
    if missing:
        raise SystemExit("OpenVoice checkpoints are unavailable:\n- " + "\n- ".join(missing))
    return root


def resolve_reference(root: Path, value: str | None) -> Path:
    if value:
        reference = Path(value).expanduser().resolve()
    else:
        reference = first_existing(
            [
                root / "resources" / "travelbuddy_founder_master.wav",
                root.parent / "VoiceVault" / "01_cleaned" / "founder" / "travelbuddy_founder_master.wav",
            ]
        )
        if reference is None:
            raise SystemExit(
                "OpenVoice reference audio not found. Set OPENVOICE_REFERENCE_AUDIO or pass --reference-audio."
            )
    if not reference.is_file():
        raise SystemExit(f"OpenVoice reference audio does not exist: {reference}")
    return reference


def run(command: list[str]) -> None:
    result = subprocess.run(command, text=True, capture_output=True, check=False)
    if result.returncode != 0:
        rendered = " ".join(command)
        raise RuntimeError(f"Command failed ({result.returncode}): {rendered}\n{result.stderr}")


def tts_text(text: str) -> str:
    """Normalize pronunciation without changing visible canonical copy."""
    return (
        text.replace("GPT-5.6", "G P T five point six")
        .replace("Codex", "co dex")
        .replace("Las Vegas", "Loss Vegas")
        .replace("AI-generated", "AI generated")
        .replace("three-hundred-dollar", "three hundred dollar")
        .replace("Longer-term", "Longer term")
        .replace("$2,500", "twenty-five hundred dollars")
        .replace("$300", "three-hundred dollars")
    )


def srt_timestamp(seconds: float) -> str:
    milliseconds = max(0, round(seconds * 1000))
    hours, remainder = divmod(milliseconds, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    whole_seconds, milliseconds = divmod(remainder, 1_000)
    return f"{hours:02}:{minutes:02}:{whole_seconds:02},{milliseconds:03}"


def two_lines(text: str) -> str:
    words = text.split()
    if len(text) <= 52 or len(words) < 4:
        return text
    target = len(text) / 2
    best = min(
        range(1, len(words)),
        key=lambda index: abs(len(" ".join(words[:index])) - target),
    )
    return " ".join(words[:best]) + "\n" + " ".join(words[best:])


def load_audio(path: Path, expected_rate: int) -> Any:
    import soundfile as sf

    audio, sample_rate = sf.read(path, dtype="float32")
    if sample_rate != expected_rate:
        raise RuntimeError(f"Unexpected sample rate for {path}: {sample_rate}")
    if getattr(audio, "ndim", 1) > 1:
        audio = audio.mean(axis=1)
    return audio


def cached_embedding(root: Path, reference: Path) -> Path | None:
    matches = sorted(
        (root / "processed").glob(f"{reference.stem}_*/se.pth"),
        key=lambda path: path.stat().st_mtime,
        reverse=True,
    )
    return matches[0] if matches else None


def main() -> None:
    args = parse_args()
    if not 0.7 <= args.speed <= 1.2:
        raise SystemExit("OPENVOICE_SPEED must be between 0.7 and 1.2.")
    if args.sample_rate != 48_000:
        raise SystemExit("This production pipeline requires OPENVOICE_OUTPUT_SAMPLE_RATE=48000.")

    root = resolve_openvoice_root(args.openvoice_root)
    reference = resolve_reference(root, args.reference_audio)
    sys.path.insert(0, str(root))

    try:
        import numpy as np
        import soundfile as sf
        import torch
        from openvoice import se_extractor
        from openvoice.api import BaseSpeakerTTS, ToneColorConverter
    except ImportError as error:
        raise SystemExit(
            "OpenVoice Python dependencies are unavailable. Run this script with the OpenVoice virtual environment "
            "or set OPENVOICE_PYTHON. Original error: " + str(error)
        ) from error

    script = json.loads(SCRIPT_PATH.read_text())
    duration_seconds = float(script["durationSeconds"])
    sections: list[dict[str, Any]] = script["sections"]
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    CLIP_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_AUDIO.parent.mkdir(parents=True, exist_ok=True)
    PUBLIC_CAPTIONS.parent.mkdir(parents=True, exist_ok=True)
    SOURCE_CAPTIONS.parent.mkdir(parents=True, exist_ok=True)

    base_root = root / "checkpoints" / "base_speakers" / "EN"
    converter_root = root / "checkpoints" / "converter"
    print(f"Loading OpenVoice from {root}")
    base_tts = BaseSpeakerTTS(str(base_root / "config.json"), device=args.device)
    base_tts.load_ckpt(str(base_root / "checkpoint.pth"))
    converter = ToneColorConverter(str(converter_root / "config.json"), device=args.device)
    converter.load_ckpt(str(converter_root / "checkpoint.pth"))
    source_embedding = torch.load(base_root / "en_default_se.pth", map_location=args.device).to(args.device)

    cached = cached_embedding(root, reference)
    if cached:
        print(f"Using cached reference embedding: {cached}")
        target_embedding = torch.load(cached, map_location=args.device).to(args.device)
    else:
        print("Extracting a new OpenVoice speaker embedding from the configured reference audio")
        target_embedding, _ = se_extractor.get_se(
            str(reference), converter, target_dir=str(root / "processed"), vad=True
        )

    full_audio = np.zeros(round(duration_seconds * args.sample_rate), dtype=np.float32)
    manifest_sections: list[dict[str, Any]] = []
    captions: list[dict[str, Any]] = []

    with tempfile.TemporaryDirectory(prefix="opportunity-radar-openvoice-") as temp_name:
        temp_dir = Path(temp_name)
        for section_index, section in enumerate(sections, start=1):
            print(f"[{section_index:02}/{len(sections):02}] {section['id']}")
            phrase_audio: list[Any] = []
            phrase_timings: list[dict[str, Any]] = []
            cursor = 0.0
            for phrase_index, phrase in enumerate(section["phrases"], start=1):
                stem = f"{section_index:02}-{section['id']}-{phrase_index:02}"
                base_path = temp_dir / f"{stem}-base.wav"
                converted_path = temp_dir / f"{stem}-converted.wav"
                normalized_path = temp_dir / f"{stem}-normalized.wav"
                base_tts.tts(
                    tts_text(phrase["text"]),
                    str(base_path),
                    speaker="default",
                    language="English" if args.language.lower().startswith("en") else args.language,
                    speed=args.speed,
                )
                converter.convert(
                    audio_src_path=str(base_path),
                    src_se=source_embedding,
                    tgt_se=target_embedding,
                    output_path=str(converted_path),
                    message="@OpportunityRadarBuildWeek",
                )
                run(
                    [
                        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                        "-i", str(converted_path), "-ac", "1", "-ar", str(args.sample_rate),
                        "-af", "highpass=f=65,lowpass=f=15500,loudnorm=I=-20:TP=-3:LRA=9",
                        "-c:a", "pcm_s24le", str(normalized_path),
                    ]
                )
                audio = load_audio(normalized_path, args.sample_rate)
                phrase_duration = len(audio) / args.sample_rate
                absolute_start = float(section["start"]) + cursor
                absolute_end = absolute_start + phrase_duration
                phrase_timings.append(
                    {
                        "text": phrase["text"],
                        "ttsText": tts_text(phrase["text"]),
                        "startTime": round(absolute_start, 3),
                        "endTime": round(absolute_end, 3),
                        "duration": round(phrase_duration, 3),
                        "pauseAfter": float(phrase["pauseAfter"]),
                    }
                )
                caption_chunks = phrase.get("captionChunks", [phrase["text"]])
                caption_weights = [max(1, len(chunk.split())) for chunk in caption_chunks]
                total_caption_weight = sum(caption_weights)
                elapsed_caption_weight = 0
                for chunk, chunk_weight in zip(caption_chunks, caption_weights):
                    chunk_start = absolute_start + phrase_duration * elapsed_caption_weight / total_caption_weight
                    elapsed_caption_weight += chunk_weight
                    chunk_end = absolute_start + phrase_duration * elapsed_caption_weight / total_caption_weight
                    captions.append(
                        {
                            "sectionId": section["id"],
                            "text": chunk,
                            "displayText": two_lines(chunk),
                            "startMs": round(chunk_start * 1000),
                            "endMs": round(chunk_end * 1000),
                        }
                    )
                phrase_audio.append(audio)
                pause_samples = round(float(phrase["pauseAfter"]) * args.sample_rate)
                phrase_audio.append(np.zeros(pause_samples, dtype=np.float32))
                cursor += phrase_duration + float(phrase["pauseAfter"])

            section_audio = np.concatenate(phrase_audio)
            section_duration = len(section_audio) / args.sample_rate
            available = float(section["end"]) - float(section["start"])
            if section_duration > available + 0.02:
                raise RuntimeError(
                    f"Narration section {section['id']} is {section_duration:.2f}s but only {available:.2f}s is available. "
                    "Shorten the copy or choose a naturally faster reference delivery; the pipeline will not time-stretch speech."
                )
            clip_path = CLIP_DIR / f"{section_index:02}-{section['id']}.wav"
            sf.write(clip_path, section_audio, args.sample_rate, subtype="PCM_24")
            start_sample = round(float(section["start"]) * args.sample_rate)
            end_sample = start_sample + len(section_audio)
            full_audio[start_sample:end_sample] += section_audio
            manifest_sections.append(
                {
                    "sectionId": section["id"],
                    "scene": section["scene"],
                    "narrationText": section["text"],
                    "clipPath": str(clip_path.relative_to(PROJECT_ROOT)),
                    "duration": round(section_duration, 3),
                    "startTime": float(section["start"]),
                    "endTime": round(float(section["start"]) + section_duration, 3),
                    "visualWindowEnd": float(section["end"]),
                    "phrases": phrase_timings,
                }
            )

        raw_master = temp_dir / "narration-raw.wav"
        normalized_master = temp_dir / "narration-normalized.wav"
        sf.write(raw_master, np.clip(full_audio, -0.98, 0.98), args.sample_rate, subtype="PCM_24")
        run(
            [
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-i", str(raw_master),
                "-af", f"loudnorm=I=-16:TP=-2:LRA=9,apad,atrim=0:{duration_seconds}",
                "-ac", "1", "-ar", str(args.sample_rate), "-c:a", "pcm_s24le",
                str(normalized_master),
            ]
        )
        shutil.copy2(normalized_master, FINAL_NARRATION)
        shutil.copy2(normalized_master, PUBLIC_AUDIO)

    srt_blocks = []
    for index, caption in enumerate(captions, start=1):
        srt_blocks.append(
            f"{index}\n{srt_timestamp(caption['startMs'] / 1000)} --> "
            f"{srt_timestamp(caption['endMs'] / 1000)}\n{caption['displayText']}"
        )
    CAPTION_FILE.write_text("\n\n".join(srt_blocks) + "\n")
    PUBLIC_CAPTIONS.write_text(json.dumps(captions, indent=2) + "\n")
    SOURCE_CAPTIONS.write_text(json.dumps(captions, indent=2) + "\n")
    manifest = {
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "engine": "OpenVoice v1 tone-color conversion",
        "openVoiceRoot": str(root),
        "referenceAudio": str(reference),
        "referenceVoiceConfigured": True,
        "language": args.language,
        "speed": args.speed,
        "sampleRate": args.sample_rate,
        "duration": duration_seconds,
        "narrationPath": str(FINAL_NARRATION.relative_to(PROJECT_ROOT)),
        "captionPath": str(CAPTION_FILE.relative_to(PROJECT_ROOT)),
        "captionCount": len(captions),
        "sections": manifest_sections,
    }
    TIMING_MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Narration: {FINAL_NARRATION}")
    print(f"Timing manifest: {TIMING_MANIFEST}")
    print(f"Captions: {CAPTION_FILE}")


if __name__ == "__main__":
    main()
