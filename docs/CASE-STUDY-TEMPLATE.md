# Case study template – field guide

Every case study page (`/case-studies/<slug>/`) renders `views/CaseStudyDetail.tsx` (BEM `csf`, “The claim file”).
Content comes from two places:

1. **The base case** in `src/data/insights.ts` (`CASES`): slug, tag, specialty, title, photo, profile, services,
   the four core metrics before/after (`denial`, `ar`, `clean`, `net`), headline metric, challenge lines, what we did,
   90-day timeline. This also feeds the hub cards.
2. **The detail entry** in `src/data/case-detail.ts` (`CASE_DETAIL[slug]`): every field is optional.

`resolveCase(case, detail)` merges them. A new case with only a base entry already gets a full page: facts from the
profile, chapters from challenge + did, one chart per core metric, the timeline, the default team and default FAQs.
Add detail fields one at a time to make it richer. A section with no data is left out.

## Sections and the fields behind them

| Section | Fields | Fallback |
|---|---|---|
| Hero | `hero.lines`, `bold`, `sub`, `img`, `alt`, `pos`, `stats` (max 3), `chip` (label, value, line) | case title, first challenge line, case photo, three core metrics; no chip |
| Hero facts / rail | `facts: [label, value][]`, `practice`, `type`, `period` | from `profile`; “<Specialty> practice”; tag; “First 90 days” |
| In short | `brief: [problem, what we did, result]`, `summary` | first challenge, first fix, headline metric |
| The practice | `aboutTitle`, `about` | hidden |
| The challenge | `challenge.lines`, `challenge.lead`, `breakdown`, `chapters` | chapters from `challenge` + `did` |
| One claim | `claim` | hidden |
| How we worked | `approach.lines`, `lead`, `streams`, `timelineTitle` | timeline only |
| Results | `results.lines`, `lead`, `cards`, `rows`; `groups`; `method` | one card + one row per core metric |
| What continues | `ongoing`, `ongoingLead` | hidden |
| In their words | `quote` (img optional: initials otherwise), `team` (`false` hides) | default account team |
| Key takeaways | `takeaways` | hidden |
| FAQ | `faqs` | three generic questions |

**Fact labels pick icons**: Providers / Clinicians / Volume → people, Locations / Sites / States → pin, Specialties →
stethoscope, EHR / System → screen, Engagement / Scope → briefcase, Period → calendar, Payers → building. Any other
label gets a check. Hero shows the first three facts that aren’t EHR or Engagement; the rail shows all but Specialties.

**Period** like `Jan–Dec 2026` labels every before/after pair (“January”, “December”) and the results table. Any other
text falls back to “Before” / “After”. Keep it consistent with the comparison months in `results.lead` and `method`.

## Chart kinds (`results.cards`)

Pick the numbers that prove the service, two to four cards.

| kind | Shows | Use for | Fields |
|---|---|---|---|
| `monthly` | bars per month, last month’s peak in purple | recovered $, collections, denied claims a month, coding accuracy | `months: [label, n][]`, `fmt: '$K' \| 'n' \| '%'` |
| `compare` | before / after bars | days in A/R, clean claim rate, net collection, $ in aged A/R, days to enroll | `before`, `after`, `unit` (`'%'`, `' days'`, `'K'`), `prefix` (`'$'`), `max` |
| `rate` | 100-dot grids | denial, rejection or error rate | `before`, `after` (per 100) |
| `mix` | stacked share bars | A/R aging buckets, payer mix, claim status | `buckets`, `before[]`, `after[]` (each sums to 100) |

`value` (the big number) is optional; it is worked out from the data when left out. Months: 4–6 bars show values
above each bar; 7–12 bars show initials only.

**Breakdown** (`breakdown`): one bar split by cause, `unit` `'$K'` (where money sat), `'%'` (why claims failed) or `'n'`.
Up to six parts. **Groups** (`groups`): bars by payer, site, provider, study or code, with an optional right-hand
“before → after”. With `unit: '%'` the scale starts below the lowest rate and a thin mark shows each starting rate.

## Recipes by service

| Service | Breakdown | Cards | Groups | Claim |
|---|---|---|---|---|
| Denial management | why claims were denied (%) | rate, monthly denied claims (n), compare $ denials >90 days, compare days in A/R | recovered on appeal by payer or study ($K) | a denied claim appealed vs. prevented |
| A/R recovery | where the $ sat ($K) | monthly recovered ($K), mix aging buckets, compare days in A/R, rate | recovered by payer or site ($K) | an aged claim worked to payment |
| Medical coding | why claims were rejected (%) | compare clean claim rate, monthly coding accuracy (%), rate, compare days in A/R | clean claim rate by code or service (%) | a miscoded claim vs. coded from the note |
| Credentialing | where enrollments stalled (n) | compare days to enroll, monthly providers enrolled (n), rate denials for non-enrolled | enrollments by payer (n) | a new provider from hire to first paid claim |
| Prior authorization | why auths failed (%) | compare auth turnaround (days), rate auth denials, monthly procedures without auth (n) | approval rate by payer (%) | a procedure booked vs. gated on approval |
| Full RCM | where revenue leaked ($K) | compare net collection, monthly collections ($K), rate, compare days in A/R | net collection by payer (%) | the case’s biggest leak, start to finish |
| Payment posting | underpayment causes ($K) | monthly underpayments recovered ($K), compare days to post, compare net collection | recovered by payer ($K) | a short-paid claim caught at posting |

## Adding a case

1. Base entry in `CASES` (`data/insights.ts`), photo imported there. The page and hub card exist after a build.
2. Detail entry in `CASE_DETAIL` (`data/case-detail.ts`): start with `practice`, `period`, `hero`, `brief`, `breakdown`,
   `results.cards`; add the rest as the story allows.
3. Illustrative numbers and invented names say so in `method` and the quote role (“name changed”). Real client numbers
   replace them only after AffinityCore Billers approves; log open claims in `docs/CONTENT-TO-CONFIRM.md`.
4. Build, then check the page at 1440, 820 and 390: no horizontal scroll, all charts readable.

Examples in the data: A/R + full RCM (`multi-specialty-group-aged-ar`), denials (`cardiology-group-denials`),
A/R + posting (`urgent-care-ar`), coding + credentialing (`behavioral-health-coding`), full RCM + auth for a surgical
practice with an ASC (`orthopedic-asc-auth`).
