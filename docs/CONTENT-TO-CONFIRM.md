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

## Revenue cycle management v2 preview (Dec 2026, /services/revenue-cycle-management-2/)
- Timeline day markers (first claims in week 2, first report by day 30, steady state by day 90).
- KPI targets shown as common industry targets (NCR 95%+, days in A/R under 40, clean claims 95%+, denials under 5%, A/R over 120 days under 12%).
- Pricing line in the in-house comparison: “One monthly fee, tied to what we collect”.
- Byline reviewer: name and credential of the certified coder who reviews the page.
