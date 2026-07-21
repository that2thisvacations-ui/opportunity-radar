# Opportunity Radar Competition Video System

Self-contained Remotion production system for the competition films:

- 176-second Build Week final with OpenVoice narration, 1920 × 1080, 30 fps
- 147-second Build Week Judge Cut with OpenVoice narration, 1920 × 1080, 30 fps
- 180-second official competition video, 1920 × 1080, 30 fps
- 60-second launch video, 1920 × 1080, 30 fps
- 30-second social teaser, 1080 × 1920, 30 fps

Every application frame comes from the working deterministic Opportunity Radar demo. No stock footage, people, spokespersons, synthetic presenters, fake product screens, or third-party music are used.

The primary story follows Marcus, a full-time customer service representative preparing for tasks that may become increasingly AI-assisted. The films show a broad opportunity scan, transparent evidence, AI Future Outlook, a safeguarded 30-day Opportunity Transition Plan, and a brief Local Tradesperson personalization proof. The product does not predict job loss or promise funding or income.

## Requirements

- Node.js 20+
- npm 10+
- FFmpeg and ffprobe
- Google Chrome or Playwright Chromium
- Opportunity Radar application dependencies installed at the repository root
- A local OpenVoice v1 checkout with English base and tone-converter checkpoints for the Build Week final
- A project-owned or licensed reference voice recording

## Build Week cinematic final

The `OpportunityRadarBuildWeekFinal` composition is the current YouTube and Devpost master. Its canonical narration and phrase pauses live in `src/data/build-week-final-script.json`. The pipeline uses OpenVoice section clips, a generated timing manifest, real product captures, FFmpeg audio ducking, burned captions, H.264/AAC delivery, and faststart metadata.

Copy `config/openvoice.example.env` to the ignored `config/openvoice.env`, then set the two local paths:

```bash
OPENVOICE_ROOT=/absolute/path/to/OpenVoice
OPENVOICE_REFERENCE_AUDIO=/absolute/path/to/licensed-reference.wav
```

Do not place or commit a private reference recording inside this repository.

Generate or regenerate narration only:

```bash
npm run video:voice
```

Render the complete clean, captioned, and final package:

```bash
npm run video:build-week
```

To add the optional instrumental score, place a licensed file at `video/audio/opportunity-radar-suno-score.wav` or `.mp3`. The exact brief is in `video/audio/SUNO_PROMPT.md`. Rerender after an audio-only change without regenerating the voice:

```bash
SKIP_VOICE=1 npm run video:build-week
```

Validate an existing release package:

```bash
npm run video:build-week:validate
```

Upload `video/output/opportunity-radar-build-week-final.mp4` to YouTube and Devpost. It is the captioned submission master. The `-clean.mp4` derivative keeps captions available only through the sidecar SRT.

## Build Week Judge Cut

`OpportunityRadarBuildWeekJudgeCut` is the competition-optimized 147-second edit. It reuses the verified founder OpenVoice reference and real product captures while preserving the original 176-second master. Its source timing is in `src/data/build-week-judge-cut-script.json`; generated timing and captions come from the actual segmented voice clips.

Generate the Judge Cut narration with the configured founder reference:

```bash
npm run video:judge-cut:voice
```

Render the clean, captioned, poster, report, and submission outputs:

```bash
npm run video:judge-cut
```

After changing only music or sound design, reuse the approved narration:

```bash
SKIP_VOICE=1 npm run video:judge-cut
```

Validate the existing Judge Cut package:

```bash
npm run video:judge-cut:validate
```

Upload `video/output/opportunity-radar-build-week-judge-cut.mp4` to YouTube and Devpost. This is the recommended captioned competition master. Use `-clean.mp4` only when the destination will display the sidecar `-captions.srt` itself.

## Commands

From the repository root:

```bash
npm run video:install
npm run video:capture
npm run video:preview
npm run video:voice
npm run video:build-week
npm run video:build-week:validate
npm run video:judge-cut:voice
npm run video:judge-cut
npm run video:judge-cut:validate
npm run video:render:180
npm run video:render:60
npm run video:render:30
npm run video:render:all
npm run video:validate
npm run video:clean
```

`npm run video:render:all` is the release workflow. It confirms or starts the app, resets and captures the deterministic demo, generates original audio and captions, runs video checks, renders three clean masters, burns captions into three derivatives, creates posters, validates media, and writes `output/render-report.json`.

## Preview

```bash
npm run video:preview
```

Remotion Studio exposes `OpportunityRadarBuildWeekFinal`, `OpportunityRadarBuildWeekJudgeCut`, `OpportunityRadar180`, `OpportunityRadar60`, and `OpportunityRadar30Vertical`.

## Architecture

- `capture/` — Playwright capture orchestration and paths
- `src/compositions/` — three duration-specific edits
- `src/scenes/` — story scenes backed by real product captures
- `src/components/` — frame-driven camera, radar, captions, focus, scores, sound, grain, and vignette
- `src/data/script.ts` — narration abstraction and caption source of truth
- `scripts/` — app startup, capture, audio, caption, render, poster, validation, and cleanup
- `public/captures/` — generated application PNGs
- `public/audio/` — generated procedural music and cues
- `output/` — release media and render report

## Revising the video

- Edit story text and timing in `src/data/script.ts` and `src/data/timing.ts`.
- Edit scene framing in `src/scenes/`.
- Regenerate captions with `npm --prefix video run captions`.
- After UI changes, rerun `npm run video:capture` before rendering.
- Replace music by putting a licensed WAV in `public/audio/`, documenting provenance, and updating the corresponding `AudioBed` filename.

## Legacy optional voiceover

The shipped fallback uses cinematic copy, captions, original music, and interface cues with no speech. To enable an available local or configured voice provider:

1. Generate a full-length voice track from `src/data/script.ts` with exact scripted timing.
2. Store it in `public/audio`, such as `voiceover-180.wav`.
3. Pass `{"voiceoverFile":"voiceover-180.wav"}` as Remotion input props.

`AudioBed` automatically ducks the music beneath scripted narration intervals. Do not commit provider credentials or generated voice assets without confirming usage rights.
