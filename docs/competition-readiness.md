# Competition Readiness

## Story readiness

- Primary demo opens with Marcus, Side Hustler.
- The narrative addresses uncertainty from AI-assisted task change without predicting job loss.
- Results span training, community programs, grant readiness, procurement education, events, mentorship, and an inferred service path.
- AI Future Outlook is visibly labeled as strategic inference and carries a non-prediction disclosure.
- The Opportunity Transition Plan protects employment, budget, evidence quality, data safety, and direct eligibility confirmation.
- Local Tradesperson is brief supporting proof of personalization.

## Engineering readiness

- Next.js routes and existing source-adapter contracts remain intact.
- `side_hustler` is an additive profile key; existing profiles remain available.
- Preparedness scoring is implemented in `src/lib/scoring.ts` and documented in `docs/responsible-ai-outlook.md`.
- No database migration was required; existing persistence concepts remain backward-compatible.
- Analytics capture preparedness, outlook, evidence, transition-plan, profile-switch, and video events without logging free-form profile text.

## Trust readiness

- Prepared demo evidence does not assert active awards.
- Source evidence and AI inference are visually distinct.
- Eligibility, dates, costs, customer demand, and scenarios require validation.
- No funding, customer, employment, or income outcome is promised.
- Result reporting supports incorrect information, expiration, eligibility, broken sources, unsafe recommendations, and duplicates.

## Release gates

The final release requires application lint, TypeScript, tests, production build, API/route checks, prohibited-name and claim scans, Playwright recapture, three Remotion composition renders, six H.264/AAC validations, caption parsing, poster generation, black-frame analysis, audio peak analysis, and representative-frame inspection. Final evidence is recorded in `video/output/render-report.json`.

## Verified release

The 2026-07-19 local release passed every gate above. The application quality gate completed with 16 passing tests and a successful production build. The video quality gate completed with seven passing tests, 12 fresh Playwright captures, six rendered H.264/AAC masters, three SRT/VTT pairs, three posters, black-frame analysis, caption parsing, and representative-frame inspection. Audio peaks range from -23.4 dB to -23.1 dB. `video/output/render-report.json` records zero warnings and a `passed` validation status.

The first full render exposed a false positive in the content validator because it scanned prohibited-phrase unit-test fixtures. The validator now excludes test and validator fixtures while continuing to scan shipped composition source. The media did not require rerendering; the corrected validation completed successfully against the newly rendered files.
