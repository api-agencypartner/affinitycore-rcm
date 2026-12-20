# Affinity Core RCM site — working guide

Read this before changing anything in this repo. It describes the site as it is **now** (Next.js 15 + Tailwind v4,
Nov 2026). The older design log lives in `docs/DESIGN-HISTORY.md`: its design rules still hold, but its file paths
come from the earlier Vite prototype.

- Live: https://api-agencypartner.github.io/affinitycore-rcm/ (moves to rcm.affinitycore.co later)
- Owner: Ali (Assistant Lead, design team, Partner Interactive). Client: Affinity Core (medical billing / RCM, US practices).
- Figma source of the homepage: file "Affinity Core - Rebrand". The homepage design is signed off; change it only when asked.

## 1. Run, build, deploy

```bash
npm ci
npm run dev        # http://localhost:3000/affinitycore-rcm/
npm run build      # static export to out/ (must pass before every push)
```

- Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`). Treat `main` as production:
  work on a branch, build, then merge.
- `next.config.mjs`: `output: 'export'`, `basePath` from `NEXT_PUBLIC_BASE` (default `/affinitycore-rcm`; set `''` on the
  client domain), `trailingSlash: true`. Imported images and videos resolve to plain URL strings (`<img src={x}>`).
  `?raw` imports return file text (used for the inline logo SVG).
- Commit messages follow the existing style: one plain sentence naming the page and what changed,
  e.g. `Careers: role filter tabs scroll horizontally on tablet and phone`.

## 2. Where things live

| Path | What |
|---|---|
| `src/app/**/page.tsx` | Routes. Server files: metadata (title, description, canonical) + `generateStaticParams`. They render a view. |
| `src/views/` | One component per page type: `Home`, `ServicesHub`, `ServicePage`, `SpecialtiesHub`, `SpecialtyPage`, `StatesHub`, `StatePage`, `CaseStudies`, `Blog`, `About`, `Careers`, `Contact`, `Legal`, `ThankYou`, `NotFound`, `CopyV2` (copy-v2 wrappers; `HomeV2` is the live homepage). |
| `src/sections/` | Homepage folds, also reused elsewhere: `Hero`, `HeroCarousel`, `Loader`, `Nav`, `About`, `Specialities`, `Process`, `Services`, `Platforms`, `Testimonials`, `StatesFold`, `Assessment`, `Closing` (FAQ, CTA, Footer). |
| `src/components/` | Shared UI and child-page folds: `ui.tsx` (Button, Eyebrow, Reveal, SplitWords, CountUp, Logo, SkinRange, Req, UsFlag), `ChildFolds` (TrustRow, MidCta, Switching, SpecialtyChips), `CardiologyV2` (the specialty template folds), `SpecialtyFolds` (LeakFall, TwoClaims), `SpecialtyWidgets`, `SpecialtyArt`, `ClaimXray`, `ClaimFocus`, `IntroBlock`, `PageGuide`, `Search`, `A11y`, `USMap`, `BlogCover`, `SpecialtyWall`, `ProofFolds`, … |
| `src/data/` | **All content.** Strapi-ready shapes. See section 6. |
| `src/Shell.tsx` | Client shell: loader, nav, Lenis smooth scroll, home page curtain, footer, search, back-to-top, off-screen animation pausing, link interception. |
| `src/router.tsx` | `Link`, `u()` (base-path aware href), `go()`, `goAnchor()` (cross-page `#anchor`), `slugify`. Old `#/path` links redirect. |
| `src/motion.ts` | Motion tokens: `ease`, `dur`, `spring`, `fadeUp`, `stagger`, `vp`, `SMOOTH`, `LOADER`, `HERO`. |
| `src/motionPref.ts` | `useMotionOff()` / `isMotionOff()`: one switch for OS reduced motion + the footer "Pause animations" toggle. |
| `src/copyContext.tsx` | `HomeCopyCtx`: optional copy overrides for homepage sections (used by copy-v2 and template headings). |
| `src/app/globals.css` | Tailwind setup, `--spacing: 0.1rem`, a11y rules, a few unlayered responsive fixes. |
| `src/app/base.css` | Tokens (CSS variables), element defaults, keyframes, runtime-only modifier classes (`@layer overrides`). |
| `src/styles/pages.css` | The only plain stylesheet: legal pages, thank-you, 404. |
| `src/assets/` | Images, logos, videos (Envato licensed to project "Affinity Core Website"). `src/assets/sp/<slug>.webp` = specialty hero photos. |
| `public/` | Favicons, state flags, Medicare contractor (MAC) logos, blog cover images. |
| `docs/CONTENT-TO-CONFIRM.md` | Claims still waiting on the client. |

## 3. Pages and fold order

Every page ends **FAQ → CTA → Footer**. Section `id`s matter: `#assessment` is the default target of every `Button`.

- **Home `/`** (rendered via `HomeV2` = copy v2): Hero (carousel media, capture field, HIPAA "Certified by") → About (why practices switch) → Specialities → Process → Services (bento) → Platforms (EHR pills on arcs) → Testimonials → StatesFold → Assessment (estimator + form) → FAQ → CTA.
- **Service `/services/[slug]`** (10): Hero (ClaimFocus close-up of the CMS-1500 boxes + capture) → IntroBlock → ProblemWork → HowWeWork (sticky document story) → EhrStrip → SpecialtyChips → MidCta → Rail → Proof (case cards) → PageGuide → Assessment `formFirst` → FAQ → CTA.
- **Specialty `/specialties/[slug]`** (23 original + the Dec 2026 expansion, all on the cardiology template; plan and status in `docs/SPECIALTIES-EXPANSION.md`): Hero (signature widget per slug) → ResultsBand → IntroBlock → SpecializedServices (CTA right of heading) → OurSolution (6 steps) → LeakList → GainsList (“What changes when we bill”, scroll-driven steps + meter) → EhrWall → StatesFold `pills dark wide` (3-line heading from `statesHeading()`) → Assessment → FAQ → RelatedSpecialties → CTA. Proof folds live in `src/components/ProofFolds.tsx`, data in `src/data/proof.ts`; pass `proof={false}` to hide them. The pre-template fold set (Handle, EhrStrip, Proof, MidCta, PageGuide, AlsoBilled) is still in the code as the fallback when a slug has no template entry.
- **Hubs**: `/services` (X-ray of a claim hero, "Follow the claim" pinned board, leak Sankey, need picker, engagement table), `/specialties` (drifting photo wall of specialties in the hero `SpecialtyWall`, grouped index with search, tabs Top specialties (default, `TOP_SPECIALTIES`) → All specialties → one per rule, cards are icon + name in one row with no hover photo; the Top tab is one ungrouped grid; then `WhySpecialty` (“Why AffinityCore”: four reasons in a row, data in `why-specialty.ts`) and the homepage StatesFold (light, state cards); no guide or case studies fold), `/states` (map hero, finder, MAC contractor cards, then `WhySpecialty` with `WHY_STATES`; no StatesFold), `/case-studies` (Dec 20 2026, simplified after review): `CaseHero` (BEM `csh2`: fills the first screen on desktop with its content centred (`min-height:100svh`), soft lavender gradient like the About hero, centred headline, lead, assessment button, then one rail of the practice logos drifting left (`csw`, `payer-marquee`, stops under Pause animations; nothing clickable) and a “See all N case studies” cue that scrolls to `#cases`) → `ProblemIndex` (BEM `csp`: problem tabs, icon + label, no counts (`tabKeys`, one sideways-scrolling row below 768px), `?problem=<key>` opens a tab and the URL follows; one full-width row per case (`HubCard`, `csg__card`; below 1100px the tile becomes a 21:8 banner above the story, 16:10 on phones, so the results strip always has the full width): brand tile on the left (`Thumb`: the practice’s own colour with its logo centred; no photos, no pattern), story on the right: specialty · location · period, headline, “Fixed” + problem icons, three results as soft panel tiles (`csg__stats`, the case’s hero stats: label, end value in ink, a “from X” pill for the starting value), “Read the case study” + arrow disc) → Assessment → CTA. No “How we measure”, FAQ or featured case. Practice logos: `components/PracticeLogo.tsx` (five one-colour marks drawn for the invented practices; `LOGOS` in `data/case-hub.ts` holds each practice’s name, mark and brand colours `bg`/`fg`, the only non-purple colours on the site, as they are the clients’ own); problems, case → problem map and hub copy also in `data/case-hub.ts`; a problem with no case gets no tab), `/blog` (18 per page, `?page=N`).
- **About** adds a Mission and Vision fold (`MissionVision`, dark fluted panel, “Today → Where we’re headed” line) after “Why we exist”. **Careers** hero is `CareersHero` (big centred headline with team portraits set inside it as purple pills, heads breaking the pill top; portraits in `src/assets/careers/`, roles in `CAREERS_HERO`). **States hub** cards are flag + name only, 6 per row.
- **Practice size** `/medical-billing-for-small-practices/`, `/private-practice-billing-services/`, `/medical-billing-for-large-practices/` (`PracticeSizePage`, folds in `components/PracticeSize.tsx`, hero widgets in `components/PracticeSizeHeroes.tsx`, copy in `data/practice-size.ts`, images in `assets/ps/`): Hero (home-hero layout; signature widget per size: `SmallWeek` the week the biller was out, `PrivateKeys` owner report + what stays yours, `LargeNetwork` sites wired to the team) → In short → `PszFacts` (Built for chips + three sourced industry figures) → Sound familiar? checklist → What changes (problem → fix) → [large only: `PszGroup` As you grow + governance] → Switch timeline (icon markers) → Video CTA → Results (phone report) → `PszReport` (sample report tabs: claim speed, A/R aging, denials, by site) → Guide (full width, no “On this page” rail). New folds live in `components/PracticeSizeFolds.tsx`. **Small practices (Dec 15 2026) is content-led:** Hero → About + Built for + figures → long-form sections (`PscGroup`, `components/PracticeSizeContent.tsx`, copy in `data/practice-size-content.ts`: challenges, benefits, process, cost table + pricing, switching, buyer’s guide; each group has a sticky side panel and in-content CTA bands) between the shared folds (Services, Specialties, EHR, Security). All three pages now have an `ARTICLE` entry and use that layout (Dec 16 2026): private uses `gap` (paid vs contracted) and `kpis` (owner report) figures, large uses `sites` (A/R by location) and `capacity` (month-end volume vs team) figures, each with its own switching gantt. Hero photos rotate through the page’s featured specialties (`PhotoStack` in `PracticeSizeHeroes.tsx`). No Testimonials fold on these pages. QA pass (Dec 19 2026): the page is wrapped in `<main>` (skip link works); every control is at least 44×44px below 1100px (touch-target rules at the end of `globals.css`, `SkinRange` 44px tall there, the KEEP switches in `PrivateKeys` are 44px buttons around the track); labels are 12px minimum and helper greys are #636673 or darker; the specialty lens tabs wrap instead of scrolling sideways; the estimator opens on its real numbers (`Rolling` starts at the value); one in-content CTA band per page (the second was removed); icon and heading share one line in every `PscGroup` item (`psc__head`); the “Sound familiar?” ticks travel to the assessment form (`setConcerns` in `data/lead.ts` → “You ticked” chips, hidden `concerns` field and `concerns` in the `ac:lead-step1` payload); tapping a KEEP switch swaps that row’s label to “Always yours” in place (no overlay). Results and Sample report folds are off the live pages; security shows the diagram beside the protection list (no access log); the “EHR access” switch sits under the key in the diagram, and the key toggles it too. Content figures (leak, lanes, gantt, score) play once when scrolled into view via `useOnce` in `PracticeSizeContent.tsx`; lanes is a vertical claim journey (stage nodes, task chips coloured by owner, ends at Paid); hero follows the home hero: three big metrics in one row (no stroke), capture field, then “Certified by” HIPAA badge; industry figures are icon cards with sources kept in data only; Sound familiar? items have `heads`. No 01/02 numbering on these pages: icons or nothing → `ServicesPanel` (shared with state pages; services per size: small 6, private 8, large all 10) → `SpecialtyLens` (eight specialties per size, `specialties.featured` in the data) → `EhrFlow` → Compare + pricing → `PszTerms` (how we protect patient data + contract terms) → Testimonials → `StatesFold` → Assessment → FAQ → CTA. No parent page; the three pages sit in their own “Who we help” nav menu, beside Insights (Case Studies, Blog, About). Numbers are placeholders: `docs/PRACTICE-SIZE-JOB.md`.
- **Case study detail** `/case-studies/[slug]/` (Dec 20 2026, “The claim file”, direction A + the MedCare MSO structure): **every case** uses `views/CaseStudyDetail.tsx` (BEM `csf`). Data: the base case in `data/insights.ts` plus an optional entry in `data/case-detail.ts`; `resolveCase()` fills every gap from the base case (facts from `profile`, chapters from `challenge`/`did`, one chart per core metric, timeline, default team and FAQs), and any section without data is left out. Order: Hero (result headline, facts as icon lines picked by label, up to three stats, photo + optional result chip) → In short → the file: sticky rail (practice card, facts, services chips, CTA, `ShareBar` with a case path) beside The practice → The challenge (`breakdown` bar by cause in $K/%/n + `chapters`) → One claim (`claim`, ruler scales to the longest path) → How we worked (`streams` + timeline as the blog `steps` block) → Results (`results.cards` of kind `monthly` / `compare` / `rate` / `mix`, `groups` bars by payer/site/code, every line in `<details>`, `method`) → What continues → In their words (quote with photo or initials; team, `false` hides) → Key takeaways → More case studies → Assessment → FAQ → CTA. `period` like “Jan–Dec 2026” labels every before/after pair. Field guide, chart kinds and recipes per service: `docs/CASE-STUDY-TEMPLATE.md`. Five cases have full entries (A/R, denials, urgent care A/R + posting, behavioral coding + credentialing, orthopedic ASC full RCM); all numbers illustrative, practice names invented.
- **Blog (Dec 2026)**: the featured card’s image column is a true 16:9 thumbnail the same size as the grid cards (text column clamps title and dek to fit beside it); hub has search right-aligned in the heading row and topic chips in one sideways-scrolling row below (`ChipScroller`: wheel scrolls it, arrows at the cut-off end, edge fades; no author filter), 18 cards per page (65 articles: the 2 long guides + 63 imported; 1 featured + 4 pages; the original sample articles were removed Dec 17), and the `Newsletter` section (components/BlogParts.tsx; its email preview is one image, `assets/newsletter-preview.webp`, so it scales on every screen). Articles: author row + share, featured image (the cover, wide; on desktop `SplitCover hero` enlarges the hook and widget), “Table of contents” as a numbered white card with an elevated shadow (`Toc`, two columns on desktop numbered down the left column first) inside the article column after the opening paragraphs, and `SideCta` (cut-out photo) sticky in a right rail (2 columns ≥1100px: article fills the space beside the rail, 8rem gap; from 1600px both sit in the centre 10 of 12 columns; below 1100 the rail is hidden and the inline CTAs carry it), body blocks from `data/insights.ts` `Block` (new: lead, h3, takeaways, compare, faq (<details>), split, quote, cols, steps, cta (cut-out photo), infographic flow/split, calc cost/denial), numbered sources, share row, author card, Keep reading, Newsletter, CTA; JSON-LD BlogPosting + FAQPage. Authors are team profiles in `data/blog-posts.ts` (`AUTHORS`, `/blog/author/[slug]/`) until the client names writers. New posts and the two long examples (`medical-billing-cost`, `claim-denial-rate`) live in `data/blog-posts.ts`.
- **Imported library** (Dec 17 2026): the 63 posts from the old WordPress blog are live. Card/SEO fields in `data/blog-imported.ts` (`ext: true`), bodies in `data/blog-bodies/<slug>.json` (`Block[]`), read by `app/blog/[slug]/page.tsx` at build time so the hub doesn't ship them. Inline text in any block may hold `**bold**` and `[label](/path/)` (rendered by `rt()` in BlogParts; old rcm.affinitycore.co links are mapped to the new routes). `rt()` also autolinks plain URLs, bare domains, emails (mailto), U.S. phone numbers (tel:) and street addresses (Google Maps); it runs on paragraphs, lists, tables, FAQs, CTAs, callouts, ranked, checklist, compare, split, quote, lead and timeline text. In-article CTA buttons that booked a call read “Book a free assessment”; in-article and side CTAs open `/contact/` in a new tab (`openContact`). The share bar builds the article URL from its slug (base-path aware), so Copy link is right after a client-side jump from the hub. Company roundups use `ranked`, coding guides `codes`/`checklist`, cost/denial/A-R/8-minute posts their calculator, specialty posts a specialty `figure`; CTAs rotate the nine cut-outs. Topics now include Specialties and Company guides. The unwritten `NEW_SOON` placeholders are off the hub (still on the thumbnails page). Each imported post has its widget and OG image. Block usage counts: `data/blog-usage.ts`, shown on the components page.
- **Blog covers** (Dec 19 2026, topic covers, direction “Z” from the thumbnails research): `components/TopicCover.tsx`, used on hub cards, the featured post and the article hero (`hero`: wide 16:7 layout, card layout below 768px). Purple gradient, topic + hook + white logo on the left, the topic’s thin lucide-style icon in a gradient disc streaking to a soft-purple circle photo (the bar sits in the middle, between the headline and the person, in card, wide and share layouts), and a black-and-white team member placed by face position. Everything comes from `topic` and `hook`: `data/blog-covers.json` holds the 10 topic presets (icon, photo, person), per-article photo/person overrides (34 vetted people, each used at most twice and never on neighbouring cards), each person’s [aspect, face x] and the photo sources/crops. Circle photos: `public/blog/cover/photo/<key>.webp`, made by `scripts/blog-covers.py` (Envato originals licensed to “Affinity Core Website”, pass their folder with `--envato`); people cut-outs: `public/blog/cover/people/<key>.webp` — 34 vetted people (Dec 19 2026: the 31 cut-outs with flaws were dropped; billers on headsets, front-desk and practice staff, nurses and doctors with clipboards or tablets; Envato, licensed to “Affinity Core Website”; cut with `scripts/blog-cover-people.py`, cropped and screen cards added by `scripts/blog-cover-people-build.py`). Placement (Dec 19 2026): each image starts just above the head and runs to the bottom of the figure; `people` stores [aspect, face x, face width, optional size factor] (Dec 19: 1.25 for `specialties` and `p03`, shot from further away; Dec 20: 0.9 for `billing`, so her cut-off at the hip sits on the bottom edge in the wide article hero instead of floating; Dec 20: the featured post `medical-billing-cost` uses `p53`, the nurse with a clipboard, whose figure runs to the bottom edge). Every face is drawn at the same width (`fw` per layout), the figure stands on the bottom edge (bust shots sit lower instead of floating), it keeps a 2.5 margin from the right edge and the face never sits under the circle photo. Blank tablet screens and clipboards facing the camera carry a small purple blog card matching the article topic (denial chart, A/R aging, claim form, code lookup, checklist, ranking; templates in `scripts/blog-cover-screens/`). Share images: `node scripts/blog-og.js <served out/ URL>` renders all 1200×630 `public/blog/og/<slug>.webp` from the thumbnails page after a build. The old background + widget covers (`SplitCover`, `public/blog/widgets/`, `cover-bg.webp`) are no longer used on the site.
- **Design-system reference (noindex, unlinked)**: `/design-system/blog-components/` (every article `Block` and variant, live, with its CMS fields; `views/BlogLibrary.tsx`) and `/design-system/blog-thumbnails/` (topic cover anatomy, the 10 topic presets, every card, every share image). New Dec 17 blocks: `codes`, `stats`, `ranked`, `checklist`, `figure`, callout `tone` (tip/warning), CTA `tone: 'light'`, calculators `units` (8-minute rule) and `ar` (cash in A/R). CTA cut-outs: `PEOPLE` in BlogParts (9 people; Dec 17 edges cleaned: no bottom fade, side-clipped figures fade at the cut, chair removed from cut-private); the side CTA uses only `SIDE_PEOPLE` (5, 7), one per article via `sidePersonFor(slug)`; inline CTAs use `INLINE_PEOPLE` (0, 2, 5, 7, 8; 1, 3, 4 and 6 dropped Dec 17, any other index falls back).
- **Blog fold instead of case-study cards** (Dec 20 2026): the services hub, all 50 state pages, service pages without `specialtyFolds` and the fallback specialty folds show `RelatedReads` / `SpecialtyReads` (`components/ChildFolds.tsx`, blog `Card`s): three published articles ranked by words (service name, state name; state pages push down guides written for other states). The old `Proof` case-card fold is gone; case study cards now appear only on `/case-studies/` and the case study pages.
- **Other**: `/states/[slug]` (50), `/case-studies/[slug]`, `/blog/[slug]`, `/about`, `/careers`, `/contact`, `/privacy-policy`, `/terms`, `/accessibility`, `/thank-you`, 404.
- **Removed Dec 18 2026**: all preview, old-version and redirect-only pages (`-v1` practice-size pages, `services/denial-management-2/3/4`, `services/revenue-cycle-management-2`, `specialties-2`, `specialties/cardiology-2`, `specialties/cardiology-billing-services`) and their code. The only noindex pages left are the two design-system references and `/thank-you`.
- **Loader**: plays only when the site is entered on `/` (`LOADER_WORDS` in Shell). Child pages open straight to content. The purple curtain runs on the home page only.

## 4. Design system

**Scale.** `html` font-size is `clamp(7px, 100vw/192, 11px)`, 9px below 1100px. So **1rem ≈ 10px at 1920**: design px ÷ 10 = rem. Tailwind `--spacing` is `0.1rem`, so `p-24` = 2.4rem = 24 design px.

**Breakpoints** (written as arbitrary media variants): `≤480`, `≤640` (phone), `≤767`, `641–1099` (tablet), `≤1099` (below desktop), `≥1100` (desktop, includes iPad landscape), `1100–1599` (small laptop). Text never goes below 16px on phones (`max(1.8rem,16px)` pattern).

**Gutter.** `--gutter`: 12rem (120px) on desktop, 6rem at 1100–1599, 2rem below 1100 (32px on tablet via globals.css). Sections use `padding-inline: var(--gutter)`.

**Colour** (`base.css`):
- Purple `--purple #6a41f9`, `--purple-2 #8a6bff`, gradients `--grad` (vertical) / `--grad-x` (horizontal) #8a6bff → #6a41f9 for fills inside widgets.
- Ink `--ink #17181b`, `--ink-2 #192533` (headings), `--ink-3 #272727` (hero title). Body copy `#4a4f63`, muted `#6b6f7c`.
- Surfaces: `--panel #f9f8ff`, `--lav` (20% lavender), `--lav-border #e6dfff`, `--navy #111645`, footer `--foot #140b30`. `--soft-bg` + `--soft-grain` for soft lavender bands.
- Purple palette only. No magenta or cyan accents, no red/green icons on dark. Red/green appear only as small bad/good status tags.

**Type.** Two fonts: Rethink Sans (400/500/600/700) for everything, Roboto Mono for eyebrows, labels, codes, numbers in UI chips.
- Home hero title 6.12rem / 1.06 / -0.18rem, weight 500. Section heading **5.6rem** / 1.06 / -0.14rem, weight 500, `--ink-2`, `text-wrap: balance` (3.8rem ≤1099, 3.2rem ≤640). One section heading size site-wide.
- Lead copy `max(1.8rem,16px)` / 1.6, `#4a4f63`.
- Eyebrow: `<Eyebrow>/ Label</Eyebrow>`, mono, uppercase, scrambles in on view.
- Headings that animate use `SplitWords` (masked word rise); `bold` words get weight 600 (in the hero: a purple shimmer).

**Shape.** Radii in use: 0.6, 1, 1.6, 2, 2.4, 3.2rem; pills `11.7rem`/`999px`. Panels are rounded insets, not full-width filled bands.

**Section rhythm.** Section top padding 14rem desktop / 8rem mobile (some 10–12rem). Never put two filled (dark or tinted) folds next to each other. The specialty template uses light → light → colour rhythm (tinted or dark band every third fold).

**Buttons.** Always use `Button` from `ui.tsx`: purple pill + arrow circle with the liquid "goo" neck on hover (filter only while hovered). Variants: `outline`, `light` (on purple), `block`, `wide`. Default action goes to `#assessment`; pass `to="/path"` or `onClick`.

**Imagery.** Real photography (Envato / RAW), documentary feel, soft purple grade on case covers. Frosted glass = pre-blurred `fluted-frost*.jpg` under a white overlay, never live `backdrop-filter` on large panels. Fluted purple glass, lavender grain and silky/glow loops (`src/assets/*.mp4`) are the texture set. Icons: `lucide-react`, purple.

**Every fold needs a concept.** Not a generic section: a working widget, real (or labelled illustrative) data, and motion that explains something (claim x-ray, leak waterfall, two claims, auth clock, beat strip…). No AI-slop layouts, no stock "feature grid with icons" unless it does a job.

## 5. Styling rules (Tailwind v4, utilities only)

- No component stylesheets. Styling is **arbitrary-value utilities placed next to a BEM hook class**:
  `className="hero__stat [display:flex] [gap:0.2rem] [@media(max-width:_1099px)]:[gap:2.4rem]"`.
  Keep the BEM name (`block__element`) first: JS, tests and parent-scoped variants target it.
- Spaces inside values are `_`; a literal underscore is `\_`, so class strings that contain `\_` are wrapped in ``String.raw`…` ``.
- Parent-scoped variants style a shared component in one context: `[.nav_&]:[height:4.8rem]`, `[.btn--outline_&]:[…]`.
- Class names built at runtime or from template strings go in `@layer overrides` in `base.css` (they are invisible to Tailwind's scanner).
- `@source not inline(...)` in globals.css blocks utilities that clash with old class names (`container`, `h-40`, `h-56`, `h-64`). If a new BEM name collides with a Tailwind utility, add it there.
- **Grep a class prefix before using it.** Past bugs: `sw` vs `sw__viz`, `cx` (ClaimXray) vs case card `.cx`.
- New tokens go in `base.css :root`, not hard-coded across files.
- The CardiologyV2 file shows the clean way for a new fold: shared constants `SEC`, `H2`, `LEAD`, `MONO` reused across its folds. Copy that pattern.

## 6. Content and data

All copy lives in `src/data/`. Views only lay it out. Change words in data, not in JSX, wherever the data exists.

| File | Content |
|---|---|
| `services.ts` | 10 services: hero, queue widget, stat, calculator, document story, steps, FAQs, closing, SEO. |
| `specialties.ts` + `sp-primary.ts`, `sp-medical.ts`, `sp-surgical.ts`, `sp-behavioral-hospital.ts` | The original 23 specialties (`SpecialtyFull`), 8 `GROUPS`, `parent` links. Shared bits in `specialtyKit.ts`. |
| `sp-new/*.ts` | Dec 2026 specialties as compact `NewSpecialty` entries (copy, SEO, codes, leaks, template, FAQs), expanded in `specialties.ts`. |
| `sp-folds.ts` | Per-specialty leak waterfall + two-claims example (illustrative numbers). |
| `sp-template.ts`, `sp-template-a.ts`, `sp-template-b.ts` | Specialty template copy: heading lines, intro, EHR line, services grid (lucide icon name, title, desc), 6 process steps, optional related. |
| `copy-v2/*.ts` / `.json` | Marketing copy rewrites that are **live** on home, all services and all specialties (`serviceV2()`, `specialtyV2()`, `HOME_V2`, `CARDIOLOGY_B_META`). Check here first when editing page copy, the base data may be overridden. |
| `states.ts`, `states-all.ts`, `usMap.ts`, `macLogos.ts` | 50 state pages, featured states, map paths, Medicare contractors. `SHOW_STATES` toggles states site-wide. |
| `insights.ts` | Case studies and blog articles. **Case figures are illustrative until the client approves.** |
| `careers.ts`, `legal.ts`, `seo.ts` (EHR list, `searchFaqs`, JSON-LD), `estimate.ts`, `lead.ts`, `content-tests.ts` (live copy of the medical-billing service page) | |

**Copy voice.** Plain US English, specific and numeric, written to a practice owner: "We make sure you get paid", "Send us a month of claims. We'll show you every line we'd change." Short sentences, no hype words, curly quotes and apostrophes (’ “ ”), en dash for ranges. Unverified claims get `[Confirm with Affinity Core]` in data (hidden on the site) and a line in `docs/CONTENT-TO-CONFIRM.md`.

**Spelling.** The brand is written **AffinityCore Billers** (Dec 16 2026; never “AffinityCore” alone or “Affinity Core”) in all visible copy, titles and JSON-LD; the legal entity “AffinityCore Consulting LLC” stays as is; the United States is **U.S.** (“U.S.-based”, “across the U.S.”). Leave `en-US` locale strings, the `'US'` country code and ultrasound labels (“US abdomen”) alone. The hidden review marker stays `[Confirm with Affinity Core]` (code strips it by that exact text).

**Fixed facts.** Phone 214-851-2698 (footer also lists 214-851-2695). Email info@affinitycorebillers.com. US-based, "working in your time zone", 30+ team, HIPAA compliant (BAA with every client), $20B+ collections managed, 40+ years RCM. Plano, TX office (CT). 10 services, 50 states; the specialty count is computed from the data (`SPECIALTIES.length`), never hard-coded.

**SEO.** Each route sets title/description/canonical in its `page.tsx` (`generateMetadata`). Views also write JSON-LD (Service + BreadcrumbList + FAQPage) via `pageJsonLd()`. Copy must be in the server HTML: render text in markup, not only after interaction. Preview pages stay `noindex`. Not done yet: sitemap.xml, robots.txt, Organization JSON-LD, OG images for non-article pages.

**Forms.** The developer's build has the CRM integration; this repo is the design reference, so every form here must work end to end as UI (validation, states, routing) and expose clean hooks:
- Hero capture → carries the email/phone into the Assessment form (`prefillLead`) and scrolls to `#assessment`.
- Practice-size “Sound familiar?” checklist → `setConcerns()`; the Assessment form shows the ticks and sends them as `concerns`.
- Assessment (2 steps): step 1 fires `ac:lead-step1` with { name, phone, email, source } (`saveStep1`), step 2 submits to `/thank-you`. Hidden `source` (`service:<slug>`, `specialty:<slug>`) and `estimate` fields exist for CRM mapping.
- Contact → `/thank-you` (the first name carries over).
- Footer and blog newsletter → `subscribe()` fires `ac:newsletter` with { email, source } and confirms in place.
- Careers application → confirms in place.
- Blog calculators (`calc` blocks) → “Get my exact numbers” opens `CalcLead` inside the result panel (name, email, optional phone) carrying the slider values; submit fires `ac:lead-step1` and `ac:calc-lead` with { name, email, phone, source: `blog-calc:<kind>:<slug>`, calculator, values } and confirms in place. No redirect.
`qa-tools/forms.js` (outside the repo) fills and submits all six and checks the events; re-run it after touching a form.

## 7. Motion rules

- Libraries: `motion` (`motion/react`) for everything, Lenis for smooth scroll (driven from Motion's `frame.update`, lerp 0.12, wheel 1). No GSAP.
- Take timings from `src/motion.ts`: `ease.out` (expo-out) default, `ease.inOut` for loops/scrubs, `ease.curtain` for large surfaces; `dur.md` 0.95s for reveals; springs `spring.pop` / `spring.soft`. Add new tokens there instead of inline numbers.
- Reveals: `Reveal`, `SplitWords`, `CountUp`, `Eyebrow` from `ui.tsx`, viewport `vp` (`once: true, amount: 0.25`). Reveals play once.
- Feel: smooth, subtle, physical. No overlapping cards during transitions, no bouncy gimmicks, nothing that hides content.
- Every animation respects `useMotionOff()` (OS reduced motion + site Pause toggle). Autoplaying loops must stop when it's on and show the end state.
- Performance: loops pause off screen (Shell sets `[data-off]` on sections; CSS loops pause automatically; JS loops check visibility). `will-change` only on elements moved every scroll frame. No live `backdrop-filter` on big panels. SVG filters only while visible/hovered.
- Scroll-linked effects use `useScroll` / `useTransform` (native scroll, so they stay in sync with Lenis).

## 8. Accessibility (WCAG 2.1/2.2 AA, done in Nov; keep it)

Skip links, visible focus ring (3px purple, white on dark), fields get a purple border + 15% glow, keyboard-operable menus and dialogs, Pause animations toggle in the footer, contrast-checked text. Range inputs use `SkinRange` (invisible native input on top, at least 24px tall). Tab-style folds (row pickers, specialty lens) use `tabKeys()` from `components/tabKeys.ts`: roving tabindex, arrow/Home/End keys, panel labelled by its tab, no `aria-live`. Auto-rotating folds stop on hover, keyboard focus and Pause animations. Text on glass over photos: at least 60% white glass and `#3d4152` or darker. Required fields use `<Req>` + `required`. New interactive widgets need keyboard and screen-reader paths and a reduced-motion state.

## 9. Recipes

- **Change copy**: find the string in `src/data/copy-v2/` first, then the base data file; edit there. Rebuild.
- **Add or change a fold on one page type**: edit the view's return (section 3 order), build the fold in `src/components/` with a BEM block name nobody uses yet (grep it), reuse `SEC`/`H2`/`LEAD` sizing, `Eyebrow` + `SplitWords` heading, content in `src/data/`. Check the fill rhythm against the folds above and below.
- **Add an animation**: use tokens from `motion.ts`, gate on `useMotionOff()`, pause off screen, test at 1920, 1440, 1100, iPad (820/1180), 390 phone.
- **Add a specialty**: one `NewSpecialty` entry in `src/data/sp-new/<group>.ts` (registered in `sp-new/index.ts`), a hero widget in `SpecialtyWidgets2.tsx` (`SIGNATURE_NEW`), a photo in `src/assets/sp/<slug>.webp` imported in `sp-new/photos.ts`. Full steps, Envato licensing and the group plan: `docs/SPECIALTIES-EXPANSION.md`. Parent/child: set `parent` on the child; list children in the parent's `tpl.related` with `relatedLines`.
- **Add a page**: `src/app/<route>/page.tsx` with metadata → view in `src/views/` → add to Nav groups (`sections/Nav.tsx`) and footer (`sections/Closing.tsx`) if it should be linked.
- **Review as a Claude artifact** (the designer reviews live artifacts, not PNG screenshots): build with `NEXT_PUBLIC_BASE='' npm run build`, copy `out/` aside, then `python3 scripts/artifact-preview.py <copy> <dest> https://api-agencypartner.github.io/affinitycore-rcm <page-a>,<page-b>` and publish `<dest>` with the artifact tool. It renames `_next` to `nx` (artifact paths can't start with `_`), makes asset paths relative, and sends links to unpacked pages to the live site. Rebuild normally afterwards.
- **Before pushing**: `npm run build` passes, check the pages you touched on desktop and phone, no console errors, no new horizontal scroll.

## 10. Open items (Nov 2026)

- Client confirmations: `docs/CONTENT-TO-CONFIRM.md`, real case studies and photos, specialties count ("23" vs "25+"), pricing and switching-time answers.
- Sitemap.xml + robots.txt + Organization JSON-LD; move to rcm.affinitycore.co (`NEXT_PUBLIC_BASE=''`), then Strapi (data shapes are ready) and AWS deploy by their DevOps.
- Hi-res footer badges (Clutch, CPC, HIPAA).
- Next brand project: the parent site affinitycore.co (data operations) is a separate build; RCM links there open this site.
