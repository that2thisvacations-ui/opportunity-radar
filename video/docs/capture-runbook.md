# Capture Runbook

1. Start Opportunity Radar on port 3000, or let the capture script start it.
2. Run `npm run video:capture` from the repository root.
3. The script posts to `/api/demo/reset`, opens a clean headless Chromium context at 1920 × 1080, clears local state, and suppresses extensions, notifications, autofill, password prompts, scrollbars, and raw cursor display.
4. It captures landing, profile, scan, scan-complete, photographer results, rejected signals, opportunity detail, evidence, action-plan views, plumber results, and strategic inference.
5. It fails when a required UI state does not appear or a PNG is unexpectedly small.

The capture script drives the actual scan and waits for backend-polled completion. Direct URLs are used only after the deterministic workflow has established the relevant state. No product screen is reconstructed inside the capture layer.
