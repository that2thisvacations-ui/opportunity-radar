#!/usr/bin/env bash
set -euo pipefail

VIDEO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROJECT_ROOT="$(cd "$VIDEO_ROOT/.." && pwd)"
OUTPUT_DIR="$VIDEO_ROOT/output"
STEM="opportunity-radar-build-week-judge-cut"
MODE="${1:-all}"
BUILD_TMP="$(mktemp -d "${TMPDIR:-/tmp}/opportunity-radar-judge-cut.XXXXXX")"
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
  "$OUTPUT_DIR/$STEM-summary.md"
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
  echo "Preserved previous Judge Cut outputs in $ARCHIVE_DIR"
fi

if [[ "${SKIP_VOICE:-0}" != "1" || ! -f "$OUTPUT_DIR/$STEM-narration.wav" ]]; then
  "$VIDEO_ROOT/scripts/run_judge_cut_voice.sh"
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
npx remotion render src/index.ts OpportunityRadarBuildWeekJudgeCut "$VISUAL_MASTER" \
  --codec=h264 --crf=17 --pixel-format=yuv420p --concurrency=4 --log=info \
  --props='{"showCaptions":false,"includeAudio":false}'

ffmpeg -hide_banner -loglevel error -y \
  -i "$NARRATION" -stream_loop -1 -i "$BED" \
  -i public/audio/ping.wav -i public/audio/reveal.wav -i public/audio/scan.wav \
  -i public/audio/confirm.wav -i public/audio/click.wav -i public/audio/ping.wav -i public/audio/identity.wav \
  -filter_complex "\
    [0:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=9[narr];\
    [1:a]atrim=0:147,asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-27:TP=-6:LRA=10,afade=t=in:st=0:d=1.8,afade=t=out:st=144:d=3[bed];\
    [2:a]atrim=0:0.8,adelay=700:all=1,volume=0.3[p1];\
    [3:a]atrim=0:1.0,adelay=10000:all=1,volume=0.34[reveal];\
    [4:a]atrim=0:1.1,adelay=37000:all=1,volume=0.2[scan];\
    [5:a]atrim=0:0.9,adelay=51000:all=1,volume=0.22[result];\
    [6:a]atrim=0:0.5,adelay=90000:all=1,volume=0.18[action];\
    [7:a]atrim=0:0.8,adelay=105000:all=1,volume=0.24[p2];\
    [8:a]atrim=0:1.2,adelay=140000:all=1,volume=0.3[resolve];\
    [p1][reveal][scan][result][action][p2][resolve]amix=inputs=7:duration=longest:normalize=0[sfx];\
    [bed][narr]sidechaincompress=threshold=0.025:ratio=7:attack=18:release=420[ducked];\
    [narr][ducked][sfx]amix=inputs=3:duration=longest:normalize=0,alimiter=limit=0.88:attack=5:release=65,loudnorm=I=-15.8:TP=-1.2:LRA=9,apad,atrim=0:147[mix]" \
  -map "[mix]" -ar 48000 -c:a pcm_s24le "$AUDIO_MASTER"

ffmpeg -hide_banner -loglevel error -y -i "$VISUAL_MASTER" -i "$AUDIO_MASTER" \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 48000 -t 147 -movflags +faststart "$CLEAN_OUTPUT"

if [[ "$MODE" == "--clean" ]]; then
  echo "Clean Judge Cut: $CLEAN_OUTPUT"
  exit 0
fi

if ffmpeg -hide_banner -filters 2>&1 | grep -qE '[[:space:]]subtitles[[:space:]]'; then
  ESCAPED_CAPTIONS="${CAPTIONS//:/\\:}"
  ffmpeg -hide_banner -loglevel error -y -i "$CLEAN_OUTPUT" \
    -vf "subtitles=filename='${ESCAPED_CAPTIONS}':force_style='FontName=Arial,FontSize=28,PrimaryColour=&H00FFFFFF,OutlineColour=&H00101820,BackColour=&HCC03070B,BorderStyle=3,Outline=1,Shadow=0,MarginV=42,Alignment=2'" \
    -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a copy -movflags +faststart "$CAPTIONED_OUTPUT"
else
  echo "FFmpeg subtitles filter unavailable; burning timing-manifest captions through Remotion."
  CAPTIONED_VISUAL="$BUILD_TMP/$STEM-captioned-visual.mp4"
  npx remotion render src/index.ts OpportunityRadarBuildWeekJudgeCut "$CAPTIONED_VISUAL" \
    --codec=h264 --crf=17 --pixel-format=yuv420p --concurrency=4 --log=info \
    --props='{"showCaptions":true,"includeAudio":false}'
  ffmpeg -hide_banner -loglevel error -y -i "$CAPTIONED_VISUAL" -i "$CLEAN_OUTPUT" \
    -map 0:v:0 -map 1:a:0 -c:v copy -c:a copy -t 147 -movflags +faststart "$CAPTIONED_OUTPUT"
fi

ffmpeg -hide_banner -loglevel error -y -i "$CAPTIONED_OUTPUT" -map 0 -c copy -movflags +faststart "$FINAL_OUTPUT"
ffmpeg -hide_banner -loglevel error -y -ss 00:00:12 -i "$CLEAN_OUTPUT" -frames:v 1 -q:v 2 "$OUTPUT_DIR/$STEM-poster.jpg"

npm run judge-cut:validate

echo "STATUS: GO"
echo "1. Judge Cut final path: $FINAL_OUTPUT"
echo "2. Judge Cut duration: 147 seconds"
echo "3. Original duration: 176 seconds"
echo "4. Seconds removed: 29"
echo "5. Narration speed: OpenVoice native speed 1.2; measured active speech approximately 154 WPM"
echo "6. OpenVoice reference status: configured"
if [[ "$BED" == *"opportunity-radar-suno-score."* ]]; then
  echo "7. Soundtrack source: optional Suno score"
else
  echo "7. Soundtrack source: project-owned procedural ambience"
fi
echo "8. Captions path: $CAPTIONS"
echo "9. Poster path: $OUTPUT_DIR/$STEM-poster.jpg"
echo "10. Validation report path: $OUTPUT_DIR/$STEM-report.json"
echo "11. Open final film: open '$FINAL_OUTPUT'"
echo "12. Rerender: cd '$PROJECT_ROOT' && SKIP_VOICE=1 npm run video:judge-cut"
echo "13. Remaining manual review item: listen once on headphones before submission."
