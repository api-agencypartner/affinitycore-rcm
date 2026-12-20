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

## All 10 service pages on the v2 template (Dec 2026)
Content in `src/data/service-v2/content-a.ts` and `content-b.ts`. Every line below carries `[Confirm with Affinity Core]` in the data.
- **Hero widgets** (illustrative, per service): credentialing 80% payers in-network / 47 days; charge entry 99% within 24h / 1,284 charges; coding 98% first-pass / 640 charts; billing 97% clean claims / $182,400; posting 99% within 48h / $6,820 underpayments; denials 92% overturned / $48,210; A/R 88% under 60 days / $96,400; RCM 96% net collection / $412,800; audits 91% accuracy / $38,600; peer-to-peer 74% overturned / 63 approvals.
- **Proof bands**: three placeholder results per service, shown with an "Illustrative figures" note. Replace with real client results.
- **Pricing lines** in the engagement cards: flat fee per provider (credentialing), per claim line (charge entry), per chart (coding), share of collections (billing, RCM), per remittance line (posting), fee tied to collections (A/R), flat fee per audit, fee per case (peer-to-peer), and "no separate fee inside full billing" for each. Confirm the actual pricing model.
- **Turnaround promises**: charges within 24 hours, charts coded in 24–48 hours, posting within 48 hours, claims submitted the same day, peer-to-peer requested the same day. Confirm these are real service levels.
- **First 30 days** timelines on every page. Confirm they match onboarding.
- **FAQ sources**: CAQH 120-day re-attestation; CMS 5-year revalidation; Medicare 12-month timely filing (CMS Pub. 100-04); quarterly NCCI edits; AMA 2021 E/M rules; CMS CERT FY2025 6.55% / $28.83B; CMS-0057-F 72 hours / 7 days from Jan 2026; AAFP 95% adjusted collection rate; MGMA under 40 days in A/R. "95% clean claim rate" and "60–120 days for enrollment" are common industry benchmarks, not a single source.

## "Why AffinityCore" fold (preview on /services/denial-management-4/, Dec 2026)
Data in `src/data/service-v2/why.ts`.
- "Certified billers and coders" as a proof line. Confirm certifications (CPC, CCS, etc.).
- "Your specialist is reachable during your business hours" and "the team covers when someone is out". Confirm.
- Comparison column "Common in outsourced billing" describes typical patterns, not a named company. Confirm the client is comfortable with that framing.
- "How you pay: tied to what we recover, or included in full billing". Same pricing confirmation as the engagement cards.

## Calculators
- Credentialing calculator: default "Days waiting on enrollment" is 90 days (`src/data/services.ts`). Confirm a typical enrollment time with the client.

## SEO copy (marketing doc, Dec 2026)
- "Up to 30% more [specialty] revenue" headings on 69 specialty pages: keep a source for the 30% figure on file.
- Alaska and Hawaii "billing team on your hours" headings: confirm the team covers Alaska and Hawaii hours.
- Blog posts and case studies are not in the marketing doc: ask for their titles and meta descriptions.
- Home page: the doc's "Peer-to-peer prep inside your current EHR" was not applied (wrong topic for the home Platforms fold).

## Privacy policy and terms (client docx, Dec 15 2026)

- **Legal entity**: "AffinityCore Consulting LLC, doing business as AffinityCore Billers" was in brackets in the docx. Confirm the exact registered name.
- **Contact email**: the docx used [support@affinitycorebillers.com] (and info@ once). The site uses info@affinitycorebillers.com everywhere. Confirm whether support@ exists and should replace it on these pages.
- **Address**: the docx address line held an email; the site shows the Plano, TX office (5830 Granite Pkwy, STE 100 - 219). Confirm.
- **Analytics and ads**: the docx left "[Google Analytics / other provider(s)]" and "[We use / We do not use] Google Ads, LinkedIn Insight Tag, Meta Pixel" open. The site now says "may use". Confirm which tools the production build actually loads.
- **Retention**: "24 months" was bracketed. Confirm.
- **Governing law**: the docx left [State] and [County, State]. The site uses Texas and Collin County (as before). Confirm, and decide on the optional arbitration clause.
- **DMCA**: register a designated agent with the U.S. Copyright Office to qualify for safe harbor (internal note from the docx, not shown on the site).
- **Job applications**: the careers form collects résumés, but the new privacy policy no longer mentions applicant data (the old version did). Consider adding a line.
- Legal review recommended before launch.

- Case studies (Dec 20 2026): all five cases on /case-studies/ use invented practice names, logos and illustrative figures, with no on-page disclaimer. Replace them with approved client stories (or put a disclaimer back) before launch.
- Testimonials (Dec 20 2026): the four homepage testimonial avatars are RAW (UI8) stock portraits, not the people quoted. Replace with real photos from the clients, or go back to initials, before launch.
