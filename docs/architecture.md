# Architecture

## System view

```mermaid
flowchart LR
  U[Browser] --> N[Next.js App Router]
  N --> P[Profile API]
  N --> R[Radar APIs]
  N --> O[Opportunity APIs]
  N --> A[Action Plan API]
  R --> SP[Search Planner]
  SP --> SA[Source Adapter Registry]
  SA --> D[Prepared Demo Catalog]
  SA -. configured .-> L[Public Live APIs]
  R --> NM[Normalizer and Validator]
  NM --> SC[Scorer and Ranker]
  SC --> SI[Strategic Inference]
  P -. optional .-> AI[OpenAI Responses API]
  NM -. optional .-> AI
  SC -. optional .-> AI
  SI -. optional .-> AI
  A -. optional .-> AI
  P -. persistence .-> DB[(Supabase PostgreSQL)]
  R -. persistence .-> DB
  O -. persistence .-> DB
  A -. persistence .-> DB
```

## Data flow

1. A profile captures identity, current work, employment status, geography, skills, credentials, income goal, availability, budget, technology comfort, motivation, concern, employment strategy, time horizon, risk, resources, preferences, and exclusions.
2. The planner selects bounded categories and adapters. An adapter must implement `search`, `normalize`, `validate`, and `deduplicate`.
3. Raw records retain source payload, URL, fetch time, and content hash.
4. Validation rejects expired, impossible, excluded, deceptive, duplicated, vague, and unsupported records.
5. Viable records are normalized, scored, explained, and ranked. The preparedness formula is documented in `docs/responsible-ai-outlook.md`; individual dimensions and explanations remain visible.
6. AI Future Outlook displays strategic inference separately with assisted tasks, human strengths, adjacent paths, evidence, assumptions, confidence, validation steps, limitations, and a preparation window.
7. Selecting an opportunity creates a verification-first action plan. Marcus receives a safeguarded 30-day Opportunity Transition Plan; other profiles retain the generic action-plan architecture. The product never sends or submits anything automatically.

## Data-model status

The pivot reuses equivalent profile, opportunity, score, inference, and action-plan concepts. Preparedness fields are additive TypeScript/Zod fields in the request and deterministic data layers. No database migration is required for the credential-free demo; the existing PostgreSQL schema remains backward-compatible and production persistence can store the additional structured content in existing JSON-compatible fields until a production migration is justified.

## Runtime modes

- **Competition fallback:** deterministic seed catalog, server-calculated scan status, local browser state for saves and rejects.
- **OpenAI enabled:** server-only Responses API with JSON Schema output, 20-second timeout, two retries, structured logs, token logs, and safe deterministic fallback.
- **Supabase enabled:** authenticated ownership and persistence using the supplied RLS migration.

## Trust boundary

Only route handlers import OpenAI configuration or server credentials. Client components receive normalized records and user-facing explanations, never prompts, keys, raw scoring instructions, or provider internals.
