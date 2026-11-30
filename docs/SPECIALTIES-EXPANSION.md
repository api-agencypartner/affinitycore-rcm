# Specialty expansion (Dec 2026): 46 new pages

Ali's list of 46 new specialty pages, built in batches by group on the existing specialty template.
Slugs are used exactly as given (`/specialties/physical-therapy-billing/`). Parents list their children; children
show a three-level breadcrumb and link back to the parent and siblings.

## How a new page is made
1. **Content:** one `NewSpecialty` entry (`src/data/sp-new/kit.ts` type) in the group's file under `src/data/sp-new/`,
   exported in that file's array and added to `NEW_SPECIALTIES` in `src/data/sp-new/index.ts`.
   `specialties.ts` expands it into the overview tile, the page data and the template folds. Nothing else to wire.
   - Research the codes and rules first (CMS, AMA, specialty society pages). Current-year figures only after checking
     (e.g. the 2026 KX threshold is $2,480).
   - SEO: `title` is the full <title> ("X Billing Services | X Medical Billing & Coding"), `seoDescription` ≤ 160 chars,
     `aliases` = the words people search with. Keep each page distinct from overlapping ones (psychology vs psychiatry,
     primary care vs internal medicine, sports medicine/spine vs orthopedics): different codes, leaks and keywords.
   - Leaks are illustrative and labelled on the page; the fifth leak is the shared `DENIALS`.
2. **Hero widget:** add a component to `src/components/SpecialtyWidgets2.tsx` and register it in `SIGNATURE_NEW`.
   It should animate the rule that defines the specialty, use `useLoop` (end state when motion is off) and the
   shared glass `Shell`. Purple palette only.
3. **Photo:** Envato Elements in the Claude desktop browser (Ali is signed in). Open the item, Download, license to the
   existing project **"Affinity Core Website"**. Files land in `~/Downloads`; move them to
   `~/Downloads/affinity-envato/specialty-2/<slug>.jpg`, then export to `src/assets/sp/<slug>.webp`
   (1400 px wide, WebP q76) and add the import to `src/data/sp-new/photos.ts`. Set `pos` (object-position) so the
   subject clears the widget (bottom left) and the chip (top right). Prefer bright, modern, documentary photos;
   skip dated or dark ones.
4. **Check:** `npm run build`; responsive script at 7 sizes (1920, 1440, 1180, 820, 768, 393, 384): no horizontal
   overflow, no wrapping code chips; axe WCAG 2.2 AA scan at desktop and phone; look at the hero and widgets.

## Groups and status
Existing pages are in brackets. **P** = parent, indented = its children.

| Group | Pages | Status |
|---|---|---|
| Rehab & therapy | **P** rehab-billing · physical-therapy-billing · occupational-therapy-billing · speech-therapy-billing; chiropractic-billing; acupuncture-billing-services | Done (batches 1 and 8) |
| Laboratory & diagnostic | **P** laboratory-billing · clinical-lab-billing-services · molecular-lab-billing · toxicology-lab-billing · genetic-genomic-testing-billing; [radiology, pathology] | Done (batch 2) |
| Behavioral health | **P** psychology-billing · substance-abuse-billing-services · aba-therapy-billing · intensive-outpatient-partial-hospitalization-billing; [mental health, psychiatry] | Done (batch 3) |
| Primary & urgent | **P** primary-care-billing · family-practice-medical-billing · geriatrics-medical-billing-services · ccm-billing; telehealth-billing; fqhc-billing-services; [internal medicine, pediatrics, urgent care] | Done (batch 4) |
| Post-acute & long-term care | home-health-billing; **P** nursing-home-billing · skilled-nursing-facility-billing; **P** hospice-billing-services · palliative-care-billing | Done (batch 5) |
| Surgical & procedural | **P** general-surgery-billing · thoracic-surgery-billing · plastic-surgery-billing · neurosurgery-billing; vascular-surgery-billing; **P** sports-medicine-billing-services · traumatology-medical-billing-services · spine-surgery-billing; [ASC, orthopedics, dermatology, ophthalmology, pain, podiatry, urology, wound care, anesthesia] | Done (batch 6) |
| Medical specialties | hepatology-billing-services; pulmonology-billing; endocrinology-billing; rheumatology-billing; infectious-disease-billing; hematology-billing; [cardiology, GI, nephrology, neurology, oncology, allergy, OB/GYN] | Done (batch 7) |
| Suppliers, dental & transport | **P** dme-billing · prostheses-billing · orthotics-billing; hearing-care-billing; dental-billing; ems-billing-services | Done (batch 8) |

Groups with no pages yet don't render on the hub or in the nav, so batches can ship one at a time.

## Site-wide changes made with batch 1
- 8 groups (was 5). Anesthesia moved to Surgical & procedural; radiology and pathology to Laboratory & diagnostic.
- Specialties nav menu is built from the data: grouped columns, top-level pages only, parents show "+N".
- Hub tiles for children say "Part of <parent>". Counts ("All N specialties", About stat, meta) are computed.
- Intro block auto-links no longer link a specialty name inside a hyphenated term ("speech-language pathology").

## Notes from batch 2
- Inactive widget text uses #6b6f7c (AA on white); #8a83a8 fails at small sizes.
- Intro copy is auto-linked to specialty pages by name: avoid generic uses of a specialty name in intro text
  (e.g. "unlisted molecular pathology" linked to Pathology).
- Lab facts used (2026): no CLFS cuts in 2026, reductions phase in from 2027; MolDX states return molecular claims
  without a DEX Z-Code as unprocessable; definitive drug testing G0480–G0483 by drug classes (1–7, 8–14, 15–21, 22+).

## Notes from batch 3
- Ali attached the four behavioral photos directly (Envato, licensed to Affinity Core Website).
- Facts used: Medicare IOP needs 9+ hours/week and condition code 92, PHP 20+ hours/week and condition code 41;
  42 CFR Part 2 final rule compliance date Feb 16, 2026 (single consent for treatment, payment, operations);
  TRICARE and many payers don't pay 97153 and 97155 for the same minutes.
- Widget values must stay short (one word or a number plus a short unit) or they wrap at 384px.

## Notes from batch 4

- Telehealth facts change often. Checked Nov 2026: Medicare wants 99202–99215 with POS 10 (home) or 02, no 95 needed on video, 93 for audio-only, and doesn't pay 98000–98015. Flexibilities run through Dec 31, 2027 (Consolidated Appropriations Act 2026). Re-check before editing that page.
- FQHC: 2026 PPS base $207.72; G0511 retired Oct 1, 2025 (individual CCM/PCM/APCM codes now). Update the figure each January.
- Widget dashed threshold lines stop above the caption row (`bottom` = the caption padding) so they never cross text.

## Notes from batch 5

- Rates quoted on the hospice page are FY 2027 (Oct 2026–Sep 2027): RHC $236.35 / $186.35, cap $36,174.75. Update each October from the hospice final rule.
- Home health and SNF pages avoid dollar rates on purpose (they change every year); the widgets use structure (LUPA line, day 21, day 100).

## Notes from batch 6

- Thoracic and Traumatology `related` lists point at existing pages for now; switch them to pulmonology-billing and ems-billing-services when those pages ship.
- Envato once delivered the wrong file for an item (a swimming pool photo for "head MRI"). Always check the downloaded file name before renaming it.
- Widget captions under a bar are absolutely positioned: keep them under ~32 characters so they stay on one line at 384px.

## Notes from batch 7

- Envato downloads stall when several are triggered at once. License one item, wait ~20 s for the file, then the next.
- New shared widget parts in SpecialtyWidgets2: `Rows` (lines that light up) and `Meter` (bar + dashed thresholds + one-line caption). Use them for new widgets.

## Notes from batch 8 (all 46 pages built)

- Chiropractic and Acupuncture sit in Rehab & therapy as standalone pages; everything else in batch 8 is in Suppliers, dental & transport (DME is the parent of Prostheses and Orthotics).
- Branch chain, each built on the previous: specialties/behavioral → primary-care → post-acute → surgical → medical → suppliers. Merging `specialties/suppliers` into main ships all of them.
- Dated figures to refresh: FQHC PPS rate (January), hospice rates and cap (October), Medicare telehealth flexibilities (through Dec 31, 2027).
