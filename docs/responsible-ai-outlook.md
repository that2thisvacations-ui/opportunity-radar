# Responsible AI Future Outlook

## Purpose

AI Future Outlook helps a user examine how existing skills may transfer into adjacent income paths. It is labeled **AI strategic inference** and is a planning aid, not a prediction of job loss.

For Marcus, it distinguishes tasks that may become increasingly AI-assisted from human strengths that remain valuable. It then proposes adjacent paths to validate, such as client-success consulting, AI-assisted customer operations, customer-experience setup, and small-business follow-up systems.

## Required disclosure

> This outlook is not a prediction of job loss. It is a planning aid based on the user's profile, available evidence, and stated goals.

## Evidence and assumptions

The deterministic outlook uses Marcus's stated skills, schedule, budget, concern, and prepared public program context. It exposes assumptions, confidence, limitations, and validation steps. It does not claim that a path has buyers, that a program is currently open, or that a specific role will disappear.

## Scoring model

Preparedness scores are transparent weighted planning scores:

| Dimension | Weight |
| --- | ---: |
| Skill fit | 15% |
| Income-path relevance | 14% |
| Schedule fit | 12% |
| Budget fit | 12% |
| Time-to-action | 10% |
| Long-term resilience | 10% |
| Learning value | 9% |
| Eligibility confidence | 8% |
| Evidence quality | 7% |
| Location fit | 3% |

Risk is a penalty: `max(0, riskScore - 20) × 0.1`. The final score is clamped to 0-100. The implementation is in `src/lib/scoring.ts`. A score prioritizes research attention; it does not estimate acceptance or financial outcome.

## Transition-plan safeguards

Marcus's 30-day plan instructs him to remain employed, avoid high-interest debt, avoid assuming funding approval, validate customer demand before major spending, confirm program eligibility directly, treat income as a scenario, protect customer data, and stop when evidence, budget, employment terms, or safety boundaries fail.
