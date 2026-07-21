#!/usr/bin/env bash
set -euo pipefail

VIDEO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT_ROOT="$(cd "$VIDEO_ROOT/.." && pwd)"
OUTPUT_DIR="$VIDEO_ROOT/output"
SOURCE="$OUTPUT_DIR/opportunity-radar-build-week-judge-cut.mp4"
DESTINATION="$OUTPUT_DIR/opportunity-radar-build-week-judge-cut-cleanmix.mp4"
NARRATION="$OUTPUT_DIR/opportunity-radar-build-week-judge-cut-narration.wav"
CAPTIONS="$OUTPUT_DIR/opportunity-radar-build-week-judge-cut-captions.srt"
BUILD_TMP="$(mktemp -d "${TMPDIR:-/tmp}/opportunity-radar-judge-cleanmix.XXXXXX")"
trap 'rm -rf "$BUILD_TMP"' EXIT

for required in "$SOURCE" "$NARRATION" "$CAPTIONS"; do
  if [[ ! -f "$required" ]]; then
    echo "Required source is missing: $required" >&2
    exit 1
  fi
done

if [[ -f "$DESTINATION" ]]; then
  archive_dir="$OUTPUT_DIR/archive/cleanmix-$(date -u +%Y%m%dT%H%M%SZ)"
  mkdir -p "$archive_dir"
  mv "$DESTINATION" "$archive_dir/"
  echo "Preserved previous clean-mix output in $archive_dir"
fi

NARRATION_SHA_BEFORE="$(shasum -a 256 "$NARRATION" | awk '{print $1}')"
CAPTIONS_SHA_BEFORE="$(shasum -a 256 "$CAPTIONS" | awk '{print $1}')"
AUDIO_MASTER="$BUILD_TMP/judge-cut-cleanmix.wav"

# Audio-only rebuild. The continuous music-180.wav procedural bed is deliberately
# absent. Narration and the seven discrete Judge Cut effects retain their original
# files, gain settings, and timestamps.
ffmpeg -hide_banner -loglevel error -y \
  -i "$NARRATION" \
  -i "$VIDEO_ROOT/public/audio/ping.wav" \
  -i "$VIDEO_ROOT/public/audio/reveal.wav" \
  -i "$VIDEO_ROOT/public/audio/scan.wav" \
  -i "$VIDEO_ROOT/public/audio/confirm.wav" \
  -i "$VIDEO_ROOT/public/audio/click.wav" \
  -i "$VIDEO_ROOT/public/audio/ping.wav" \
  -i "$VIDEO_ROOT/public/audio/identity.wav" \
  -filter_complex "\
    [0:a]highpass=f=75,aformat=sample_rates=48000:channel_layouts=mono,loudnorm=I=-16:TP=-2:LRA=9[narr];\
    [1:a]atrim=0:0.8,adelay=700:all=1,volume=0.3[p1];\
    [2:a]atrim=0:1.0,adelay=10000:all=1,volume=0.34[reveal];\
    [3:a]atrim=0:1.1,adelay=37000:all=1,volume=0.2[scan];\
    [4:a]atrim=0:0.9,adelay=51000:all=1,volume=0.22[result];\
    [5:a]atrim=0:0.5,adelay=90000:all=1,volume=0.18[action];\
    [6:a]atrim=0:0.8,adelay=105000:all=1,volume=0.24[p2];\
    [7:a]atrim=0:1.2,adelay=140000:all=1,volume=0.3[resolve];\
    [narr][p1][reveal][scan][result][action][p2][resolve]amix=inputs=8:duration=longest:normalize=0,alimiter=limit=0.88:attack=5:release=65,loudnorm=I=-16:TP=-1.2:LRA=9,apad,atrim=0:147[mix]" \
  -map "[mix]" -ar 48000 -c:a pcm_s24le "$AUDIO_MASTER"

# Stream-copying video preserves every encoded frame, including burned captions.
ffmpeg -hide_banner -loglevel error -y \
  -i "$SOURCE" -i "$AUDIO_MASTER" \
  -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 256k -ar 48000 -t 147 \
  -movflags +faststart "$DESTINATION"

export NARRATION_SHA_BEFORE CAPTIONS_SHA_BEFORE
cd "$VIDEO_ROOT"
npx tsx scripts/validate-judge-cut-cleanmix.ts

echo "STATUS: GO"
echo "1. New output path: $DESTINATION"
echo "2. Runtime: 147 seconds"
echo "3. Audio changes performed: removed the continuous procedural ambience; retained existing narration and seven timed effects; applied a transparent 75 Hz narration high-pass"
echo "4. Loudness: see $OUTPUT_DIR/opportunity-radar-build-week-cleanmix-report.json"
echo "5. Validation status: passed"

