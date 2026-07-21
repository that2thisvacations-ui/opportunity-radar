# Build Week final audio

The final mix always prioritizes the OpenVoice narration. The render pipeline targets roughly -16 LUFS for narration, keeps the bed around -27 LUFS beneath speech, uses conservative ducking, and limits the combined master below -1 dBTP.

## Optional soundtrack

Place a licensed instrumental score at either:

- `video/audio/opportunity-radar-suno-score.wav`
- `video/audio/opportunity-radar-suno-score.mp3`

The WAV file takes precedence. The required creative brief is in `SUNO_PROMPT.md`. Do not add vocals, copyrighted music, or an asset without submission rights.

If neither file exists, `render_build_week_final.sh` uses the existing project-owned procedural ambience in `video/public/audio/music-180.wav` with the radar pings, pulse, reveal, and interface cues. A missing optional score never blocks rendering.

## Mix layout

- 0:00–0:04: ambience, low pulse, radar ping; no narration
- 0:04–2:40: narration-forward mix with soundtrack ducking
- 2:40–2:56: reduced bed, connected signal pings, final resolving tone

Generated narration, section clips, timing data, and final mixes remain under `video/output/`. Private reference audio stays outside this repository.
