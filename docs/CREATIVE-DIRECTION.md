# Creative direction — layout, motion and originality

This guide complements CLAUDE.md, not replaces it. It derives from DESIGN-HISTORY.md and current representative implementations. Treat historical patterns as inspiration, not instructions to restore superseded layouts. Preserve approved work. These principles can also inform future projects, but adapt brand tokens to each project's own identity.

## Creative process
1. Understand the audience, business problem, content hierarchy, evidence and desired action before drawing a layout.
2. Write the fold's single communication objective and choose a visual metaphor from the actual domain (a claim, timeline, document, ledger, network, workflow or physical object).
3. Explore three genuinely different compositions for a substantial new design: editorial split, narrative canvas, data-led or other appropriate alternatives. Change information architecture, visual focal point and interaction, not just color or radius. For small edits reuse existing patterns.
4. Select the simplest concept that explains the idea, with a clear reason. Make a static readable composition first, then storyboard meaningful states: initial, transition, resolved, interaction, reduced motion.
5. Implement with established tokens and primitives; design custom compositions and signature widgets rather than cloning an existing hero. Validate desktop, tablet, phone, keyboard, performance and content accuracy.

## Reference library (inspect current implementation before reuse)
| Pattern | Existing reference | Transferable idea |
| --- | --- | --- |
| Interactive editorial split | ClaimXray / ClaimFocus | A real domain artifact, focused inspection and contextual explanation |
| Pinned narrative journey | ServicesHub JourneyPinned / JourneyList | One canvas evolves through stages; mobile uses explicit controls |
| Flow / loss visualization | ServicesHub LeakMap | Explain cause, direction and effect rather than isolated KPI cards |
| Asymmetric bento | sections/Services.tsx | Allocate space by information priority, each cell has a purpose |
| Before / after comparison | SpecialtyFolds TwoClaims / LeakFall | Same scenario changes, synchronized labels and values |
| Domain-specific hero | SpecialtyWidgets / SpecialtyWidgets2 | Choose the actual workflow or billing rule as the metaphor, not a generic dashboard |
| Audience-specific hero | PracticeSizeHeroes SmallWeek, PrivateKeys, LargeNetwork | Calendar for staffing continuity; ownership controls for private practice; network for multisite coordination |
| Photography + meaningful overlay | HeroCarousel RevenueCard, DenialCard, AuthCard, AuditCard | Human context paired with a single relevant visualization |
| Editorial case file | CaseStudyDetail | Evidence-led narrative, sticky context rail, real before/after metrics and explanatory figures |
| Systematic editorial imagery | TopicCover | Consistent anatomy with subject-specific hook, icon and image |

## Composition
Use hierarchy, negative space, asymmetry where meaningful, a clear focal point, and alternating light / tinted / dark rhythms following the canonical guide. Do not place consecutive filled folds. Prefer rounded inset surfaces. Avoid repeated equal-card grids, redundant eyebrow/headline/three-card formulas, random decorative dashboards, excessive gradients, glass for its own sake, or layouts that merely imitate a fashionable reference. A simple editorial fold is appropriate when the content needs no widget. Keep shared buttons, navigation, typography, spacing and accessibility consistent; innovate at the composition and content-expression layer. Avoid novelty that harms comprehension or conversion.

## Motion grammar
- Narrative: reveal a sequence, e.g. claim stages with dwell time at each stop.
- Transformation: show before/after and synchronized changes in labels, values and graphics.
- Spatial: trace actual relationships, connections or position; do not add fake data.
- Interactive: user selection produces an immediate intelligible response; use native accessible controls where possible.
- Ambient: subtle photo crossfades or slow drift only if they support hierarchy.
Use motion.ts and motionPref.ts, not ad hoc timings. Establish an initial frame, trigger, meaningful state change, settling frame, replay policy and reduced-motion equivalent. Do not animate every element at once; prioritize reading and avoid overlap. Pause loops offscreen; respect focus, hover, OS preference and site pause. Pinned desktop narratives need a non-trapping mobile alternative. Never hide essential content behind animation or require motion to understand it. Use real or clearly illustrative data, never fabricate evidence.

## Example concept prompts for future work (proposals, not approved designs)
- Credentialing: application dossier with missing items resolving and approval milestones; not a generic progress ring.
- Denials: claim exception triage showing cause, correction and resubmission; distinguish illustrative scenarios.
- Multisite practices: location-to-team routing with responsibility handoffs and selected site detail.
- New industry: identify a real artifact or workflow from that industry, then translate its state changes into a clear visual grammar. Reuse principles rather than AffinityCore purple or healthcare motifs.

## Critique checklist
Can the user identify the idea in five seconds? Is the visual specific enough that replacing the company name would not make it fit every competitor? Does each fold do a distinct job? Is the animation meaningful even when paused? Does the design remain readable and usable on mobile and keyboard? Are claims supported, data honest, assets licensed and CTA clear? Does it preserve brand consistency without duplicating an adjacent section? Record the chosen direction and rejected alternatives after designer approval in DESIGN-HISTORY.md or the relevant decision log.
