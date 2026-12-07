# Copy to confirm with Affinity Core

These lines were marked “[Confirm with Affinity Core]” on the live site. The markers are now hidden; please confirm or correct each claim.

- **components/ChildFolds.tsx**: Typical timeline; your onboarding plan confirms the dates.
- **views/Contact.tsx**: After the call and system access, handover happens in phases so your team keeps working while we ramp up.
- **views/StatePage.tsx**: Hours shown for illustration.
- **views/ServicesHub.tsx**: After a discovery call and system access, work is handed over in phases so your staff keep working while we ramp up.
- **data/careers.ts**: Study time and exam support for CPC, CCS and specialty credentials.
- **data/careers.ts**: Clear steps from specialist to lead to manager, reviewed with you twice a year.
- **data/careers.ts**: Benefits and paid time off for full-time roles.
- **data/careers.ts**: Meet the lead you’d work with, then a decision within a week.
- **data/legal.ts (Accessibility statement)**: "We aim to reply within five business days" to accessibility feedback.

## Proof folds (on every specialty page since Dec 2026)

- “Up to 30% more collected, no one added to payroll” and the 11 step lines come from Affinity Core’s own copy (screenshot Ali shared, Dec 1). Now live on all specialty pages. Confirm the 30% figure. Source: `src/data/proof.ts` → `GAINS`.
- Results band reuses the homepage figures (`ABOUT_STATS` in `src/sections/About.tsx`): 96% net collection rate, 98% clean claim rate, 97% first-pass resolution, under 30 days in A/R. Confirm these are Affinity Core’s real averages.

## About page: mission and vision (Dec 2026)

- Done: `MISSION_VISION` in `src/views/About.tsx` now uses AffinityCore’s own statements (supplied Dec 2, 2026).

## Denial management preview (/services/denial-management-2/, Dec 2026)
- Engagement models (`src/data/denials-v2.ts` ENGAGE): "fee tied to what we recover" for denials-only work, and "no separate denial fee" inside full billing. Confirm the actual pricing model.
- First-30-days timeline (BAA + logins in days 1–3, backlog sorted week 1, first appeals week 2, root-cause report day 30). Confirm it matches onboarding.
- Hero widgets are illustrative: 92% overturned, "↑ 6 pts this quarter", $48,210 recovered this month.
- Proof band on the same page (`PROOF` in `src/data/denials-v2.ts`): 38% fewer denials in 90 days, $212K backlog recovered in a quarter, 14 days denial to paid. Placeholders, shown with an "Illustrative figures" note. Replace with real client results.
- SEO pass on the same page (`DENIAL_SEO` in `src/data/denials-v2.ts`): four answer-first FAQs cite Experian Health State of Claims 2026 (40% / 14%), CMS (120-day Medicare redetermination) and MGMA via AAFP (~$25 rework, more than half never reworked). The "under 5%" healthy-rate line is a common industry benchmark, not a single source.
