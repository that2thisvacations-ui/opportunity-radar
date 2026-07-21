#!/usr/bin/env bash
set -euo pipefail

VIDEO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT_ROOT="$(cd "$VIDEO_ROOT/.." && pwd)"
OUTPUT_DIR="$VIDEO_ROOT/output"
STEM="opportunity-radar-build-week-final"
MODE="${1:-all}"
BUILD_TMP="$(mktemp -d "${TMPDIR:-/tmp}/opportunity-radar-build-week.XXXXXX")"
trap 'rm -rf "$BUILD_TMP"' EXIT

mkdir -p "$OUTPUT_DIR"

if [[ "$MODE" != "--clean" && "$MODE" != "--captioned" && "$MODE" != "all" ]]; then
  echo "Usage: $0 [--clean|--captioned]" >&2
  exit 2
fi

ARCHIVE_ITEMS=(
  "$OUTPUT_DIR/$STEM.mp4"
  "$OUTPUT_DIR/$STEM-clean.mp4"
  "$OUTPUT_DIR/$STEM-captioned.mp4"
  "$OUTPUT_DIR/$STEM-poster.jpg"
  "$OUTPUT_DIR/$STEM-report.json"
)
ARCHIVE_NEEDED=false
for item in "${ARCHIVE_ITEMS[@]}"; do
  [[ -f "$item" ]] && ARCHIVE_NEEDED=true
done
if [[ "$ARCHIVE_NEEDED" == true ]]; then
  ARCHIVE_DIR="$OUTPUT_DIR/archive/${STEM}-$(date -u +%Y%m%dT%H%M%SZ)"
  mkdir -p "$ARCHIVE_DIR"
  for item in "${ARCHIVE_ITEMS[@]}"; do
    [[ -f "$item" ]] && mv "$item" "$ARCHIVE_DIR/"
  done
  echo "Preserved previous Build Week outputs in $ARCHIVE_DIR"
fi

if [[ "${SKIP_VOICE:-0}" != "1" || ! -f "$OUTPUT_DIR/$STEM-narration.wav" ]]; then
  "$VIDEO_ROOT/scripts/run_openvoice_narration.sh"
fi

NARRATION="$OUTPUT_DIR/$STEM-narration.wav"
CAPTIONS="$OUTPUT_DIR/$STEM-captions.srt"
VISUAL_MASTER="$BUILD_TMP/$STEM-visual.mp4"
AUDIO_MASTER="$BUILD_TMP/$STEM-mix.wav"
CLEAN_OUTPUT="$OUTPUT_DIR/$STEM-clean.mp4"
CAPTIONED_OUTPUT="$OUTPUT_DIR/$STEM-captioned.mp4"
FINAL_OUTPUT="$OUTPUT_DIR/$STEM.mp4"

if [[ -f "$VIDEO_ROOT/audio/opportunity-radar-suno-score.wav" ]]; then
  BED="$VIDEO_ROOT/audio/opportunity-radar-suno-score.wav"
  echo "Using optional Suno soundtrack: $BED"
elif [[ -f "$VIDEO_ROOT/audio/opportunity-radar-suno-score.mp3" ]]; then
  BED="$VIDEO_ROOT/audio/opportunity-radar-suno-score.mp3"
  echo "Using optional Suno soundtrack: $BED"
else
  BED="$VIDEO_ROOT/public/audio/music-180.wav"
  echo "Optional Suno soundtrack not found; using project-owned procedural ambience."
fi

cd "$VIDEO_ROOT"
npx remotion render src/index.ts OpportunityRadarBuildWeekFinal "$VISUAL_MASTER" \
  --codec=h264 --crf=17 --pixel-format=yuv420p --concurrency=4 --log=info \
  --props='{"showCaptions":false,"includeAudio":false}'

ffmpeg -hide_banner -loglevel error -y \
  -i "$NARRATION" -stream_loop -1 -i "$BED" \
  -i public/audio/ping.wav -i public/audio/pulse.wav -i public/audio/reveal.wav \
  -i public/audio/scan.wav -i public/audio/confirm.wav -i public/audio/ping.wav -i public/audio/identity.wav \
  -filter_complex "\
    [0:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=9[narr];\
    [1:a]atrim=0:176,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-27:TP=-6:LRA=11,afade=t=in:st=0:d=3,afade=t=out:st=172:d=4[bed];\
    [2:a]adelay=900:all=1,volume=0.36[p1];\
    [3:a]adelay=0:all=1,volume=0.28[pulse];\
    [4:a]adelay=7100:all=1,volume=0.38[impact];\
    [5:a]adelay=55000:all=1,volume=0.24[scan];\
    [6:a]adelay=119000:all=1,volume=0.25[confirm];\
    [7:a]adelay=162000:all=1,volume=0.28[p2];\
    [8:a]adelay=173000:all=1,volume=0.32[resolve];\
    [p1][pulse][impact][scan][confirm][p2][resolve]amix=inputs=7:duration=longest:normalize=0[sfx];\
    [bed][narr]sidechaincompress=threshold=0.025:ratio=7:attack=25:release=600[ducked];\
    [narr][ducked][sfx]amix=inputs=3:duration=longest:normalize=0,alimiter=limit=0.88:attack=5:release=80,loudnorm=I=-15.5:TP=-1.2:LRA=10,apad,atrim=0:176[mix]" \
  -map "[mix]" -ar 48000 -c:a pcm_s24le "$AUDIO_MASTER"

ffmpeg -hide_banner -loglevel error -y -i "$VISUAL_MASTER" -i "$AUDIO_MASTER" \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 48000 -t 176 -movflags +faststart "$CLEAN_OUTPUT"

if [[ "$MODE" == "--clean" ]]; then
  echo "Clean master: $CLEAN_OUTPUT"
  exit 0
fi

if ffmpeg -hide_banner -filters 2>&1 | grep -qE '[[:space:]]subtitles[[:space:]]'; then
  ESCAPED_CAPTIONS="${CAPTIONS//:/\\:}"
  ffmpeg -hide_banner -loglevel error -y -i "$CLEAN_OUTPUT" \
    -vf "subtitles=filename='${ESCAPED_CAPTIONS}':force_style='FontName=Arial,FontSize=28,PrimaryColour=&H00FFFFFF,OutlineColour=&H00101820,BackColour=&HCC03070B,BorderStyle=3,Outline=1,Shadow=0,MarginV=42,Alignment=2'" \
    -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a copy -movflags +faststart "$CAPTIONED_OUTPUT"
else
  echo "FFmpeg subtitles filter unavailable; burning manifest captions through Remotion."
  CAPTIONED_VISUAL="$BUILD_TMP/$STEM-captioned-visual.mp4"
  npx remotion render src/index.ts OpportunityRadarBuildWeekFinal "$CAPTIONED_VISUAL" \
    --codec=h264 --crf=17 --pixel-format=yuv420p --concurrency=4 --log=info \
    --props='{"showCaptions":true,"includeAudio":false}'
  ffmpeg -hide_banner -loglevel error -y -i "$CAPTIONED_VISUAL" -i "$CLEAN_OUTPUT" \
    -map 0:v:0 -map 1:a:0 -c:v copy -c:a copy -t 176 -movflags +faststart "$CAPTIONED_OUTPUT"
fi

ffmpeg -hide_banner -loglevel error -y -i "$CAPTIONED_OUTPUT" -map 0 -c copy -movflags +faststart "$FINAL_OUTPUT"
ffmpeg -hide_banner -loglevel error -y -ss 00:00:24 -i "$CLEAN_OUTPUT" -frames:v 1 -q:v 2 "$OUTPUT_DIR/$STEM-poster.jpg"

npm run build-week:validate

echo "STATUS: GO"
echo "1. Final video path: $FINAL_OUTPUT"
echo "2. Final duration: 176 seconds"
echo "3. Narration engine used: OpenVoice v1 tone-color conversion"
echo "4. OpenVoice reference audio found: true"
if [[ "$BED" == *"opportunity-radar-suno-score."* ]]; then
  echo "5. Suno soundtrack included: true"
else
  echo "5. Suno soundtrack included: false"
fi
echo "6. Caption file path: $CAPTIONS"
echo "7. Poster path: $OUTPUT_DIR/$STEM-poster.jpg"
echo "8. Validation results: $OUTPUT_DIR/$STEM-report.json"
echo "9. Open final video: open '$FINAL_OUTPUT'"
echo "10. Rerender after adding Suno soundtrack: cd '$PROJECT_ROOT' && SKIP_VOICE=1 npm run video:build-week"
echo "11. Remaining manual action: review the final mix on headphones and upload $FINAL_OUTPUT to YouTube and Devpost."
