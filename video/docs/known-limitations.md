# Known Limitations

1. No voice provider or voice credentials are configured, so release files use the designed cinematic-text, caption, music, and interface-sound fallback.
2. Product footage is built from scripted high-resolution still captures with frame-driven camera movement. Naturally animated scan state is represented by multiple real states plus Remotion radar motion rather than a raw browser video segment.
3. Prepared competition records are visible and labeled inside the application exactly as captured. They remain demonstration records, not live solicitation claims.
4. Rendering uses local Chromium and can take substantial time on lower-core machines. The output remains deterministic.
5. Remotion reports that some features may be limited on macOS versions before 15. On this machine, all three compositions loaded, all six masters rendered, and ffprobe plus representative-frame validation passed.
