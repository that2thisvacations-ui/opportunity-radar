# Opportunity Radar

**Discover your next opportunity before you need it.** Opportunity Radar is an agentic opportunity-intelligence platform that helps people prepare, adapt, and build new income paths in the age of AI. It learns a user profile, investigates a controlled source catalog, rejects weak signals, ranks viable opportunities, separates source evidence from AI inference, and converts a selected opportunity into a practical transition plan.

The primary competition demo follows Marcus, a full-time customer service representative building a low-cost side-income option while preparing for tasks that may become increasingly AI-assisted. The path is **Profile → Scan → Discover → Score → Select → AI Future Outlook → Opportunity Transition Plan**. It works without external credentials. OpenAI and Supabase are optional production integrations.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS
- shadcn-style local UI primitives and Lucide icons
- Zod request and output validation
- OpenAI Responses API, server-side only, with structured JSON schema output and deterministic fallback
- Supabase/PostgreSQL migration with row-level security
- Vitest, ESLint, TypeScript checks

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The full credential-free demo starts at `/demo`.

Optional integrations:

1. Create a Supabase project and run `supabase/migrations/202607180001_opportunity_radar.sql`.
2. Add the Supabase URL, anon key, and server-only service-role key to `.env.local`.
3. Add `OPENAI_API_KEY` to enable live structured reasoning. Without it, the deterministic fallback stays active.

## Commands

```bash
npm run dev          # local development
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run test         # Vitest
npm run build        # production build
npm run check        # full quality gate
npm run demo:reset   # reset server demo state while the app is running
```

The in-app reset on `/settings` also clears saved, rejected, and profile state in the current browser.

## Deployment

### Vercel

1. Import this directory as a new Vercel project.
2. Keep the framework preset as Next.js.
3. Add environment variables from `.env.example` as needed.
4. Deploy with the default `npm run build` command.
5. Verify `/demo`, dynamic opportunity routes, and API routes after deployment.

No external credentials are required for the competition demo. Set `NEXT_PUBLIC_SHOW_BUILD_WEEK_BADGE=false` to hide the header badge.

## Source honesty

- **Prepared source record:** deterministic catalog data used for a reliable competition demonstration.
- **Live source:** reserved for records returned by a configured public-source adapter.
- **AI Strategic Inference:** a reasoned opening, never represented as a listing.
- **Inferred pattern:** a trend-derived pattern requiring validation.

Public context URLs are included for inspection. Demo records do not claim that those pages contain a currently open listing. Users are told to verify eligibility, deadlines, terms, and authenticity.

## Project map

- `src/app` — product routes and API handlers
- `src/components` — interface, radar, cards, detail actions, action-plan experience
- `src/lib/demo-data.ts` — deterministic competition seed catalog
- `src/lib/prompts` — server-only versioned prompt modules
- `src/lib/sources` — modular source-adapter contract and demo adapter
- `supabase/migrations` — database schema, indexes, triggers, and RLS
- `docs` — architecture, runbook, video package, limitations, and readiness report

See [docs/demo-runbook.md](docs/demo-runbook.md) for the exact presentation path.

## Competition video system

The self-contained faceless launch-film system is in `video/`. It uses Remotion, Playwright captures of the working deterministic application, original procedural audio, synchronized caption sidecars and burned-caption masters, FFmpeg poster extraction, and ffprobe validation.

```bash
npm run video:install
npm run video:preview
npm run video:voice
npm run video:build-week
npm run video:build-week:validate
npm run video:judge-cut
npm run video:judge-cut:validate
npm run video:render:all
npm run video:validate
```

The recommended competition upload is the 147-second Judge Cut at `video/output/opportunity-radar-build-week-judge-cut.mp4`. It preserves the 176-second Build Week master, uses the configured founder OpenVoice reference, and ships clean, captioned, SRT, poster, and validation-report derivatives. Existing Build Week and legacy edits remain available through `video:build-week`, `video:capture`, `video:render:180`, `video:render:60`, `video:render:30`, and `video:clean`.

Requirements: Node.js 20+, Chrome or Playwright Chromium, and FFmpeg/ffprobe. See [video/README.md](video/README.md) for capture, editing, audio, voiceover, and regeneration details.
