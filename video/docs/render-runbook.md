# Render Runbook

## Full release

```bash
npm run video:render:all
```

## Individual edit

```bash
npm run video:render:180
npm run video:render:60
npm run video:render:30
```

Remotion renders H.264/AAC clean masters and captioned masters at CRF 18 and 30 fps. Both derive from the same typed caption timeline used for SRT and VTT generation. FFmpeg extracts posters and analyzes audio. `ffprobe` validates duration, resolution, FPS, codec, audio presence, file size, capture dimensions, sidecars, and poster existence.

Run `npm run video:clean` only when generated captures and release outputs should be removed. Original source code and procedural-audio scripts remain intact.
