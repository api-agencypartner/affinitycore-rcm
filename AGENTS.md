# AffinityCore Billers — shared agent instructions

## Start every task here
- Read the current `CLAUDE.md` in full before making changes. It is the canonical detailed working guide for design, architecture, content, motion, fold order and implementation recipes. Do not duplicate it into another competing specification.
- Read `README.md`, relevant source files and applicable notes in `docs/DESIGN-HISTORY.md`, `docs/CONTENT-TO-CONFIRM.md`, `docs/CASE-STUDY-TEMPLATE.md`, `docs/SPECIALTIES-EXPANSION.md` and `docs/PRACTICE-SIZE-JOB.md` as needed. Inspect current branch and changes; live code takes precedence over stale documentation, and reconcile discrepancies explicitly.
- Repository: `api-agencypartner/affinitycore-rcm`. Live design reference: https://api-agencypartner.github.io/affinitycore-rcm/. Default branch: `main`.

## Creative direction
- Read `docs/CREATIVE-DIRECTION.md` for substantial new designs: reference patterns, concept exploration, layout originality, motion storyboarding and critique criteria. Reuse foundations, not whole compositions; use domain-specific visual metaphors. Adapt principles to other brands rather than copying AffinityCore styling.

## Preserve the established experience
- Next.js App Router, React, TypeScript, Tailwind v4, Motion and Lenis. Keep static export and base-path-aware routing intact. Use existing dependencies rather than introducing new frameworks.
- Reuse `src/components/ui.tsx`, design tokens in `src/app/base.css`, scaling and responsive conventions in `src/app/globals.css`, and existing page templates. Keep BEM hooks and Tailwind utilities consistent. Check for naming collisions.
- Purple-led palette, Rethink Sans and Roboto Mono, editorial healthcare photography, rounded inset panels, fluted glass and deliberate whitespace. Every new fold needs a meaningful concept; use relevant billing visuals or functional widgets rather than generic feature grids. Preserve existing approved designs outside the requested scope.
- Use `src/motion.ts` tokens, `src/motionPref.ts` reduced-motion controls, once-only reveals and off-screen animation pausing. Avoid heavy live blur and gratuitous animations. Maintain keyboard navigation, focus states, contrast and touch targets.
- Content belongs in `src/data/` where supported; check active `copy-v2` overrides first. Use plain US English, short specific sentences for practice owners, and the visible brand name **AffinityCore Billers**. Preserve the legal entity name where appropriate. Do not invent or present placeholder results, case identities, testimonials or medical billing claims as verified. Track client confirmations in the existing confirmation document.
- Maintain static metadata, JSON-LD, accessible server-rendered content, responsive layouts and lead event hooks. This repository is a design reference; do not claim its forms have production CRM integration without verification.

## Review and deployment
- Inspect the relevant implementation before changing it. Keep modifications focused and avoid overwriting unrelated work.
- Run `npm ci` when dependencies are needed, then `npm run build`. Review affected pages at desktop, tablet and phone sizes, keyboard and reduced-motion states where relevant; check console errors, overflow and base-path links. Clearly disclose checks that could not be run.
- A push to `main` triggers GitHub Actions deployment to GitHub Pages (`.github/workflows/deploy.yml`). Do not push or deploy unrelated changes; use a branch/PR for review when appropriate, and publish when authorized. Report commit, changed files, checks and observed deployment status; never equate a commit with a successful deployment.

## Keep context durable
- After an approved material design or architecture decision, update `CLAUDE.md` and the relevant decision log or documentation in the same change when practical. Keep this file concise and update it if shared operating rules change.
- At handoff, record what changed, why, validation performed, unresolved issues and next steps. Future agents should retrieve current repository context rather than assuming chat history is complete.
- These instructions apply across the repository unless a more specific nested `AGENTS.md` applies. They are intended for Codex, ChatGPT and other coding agents; Claude's detailed guide remains `CLAUDE.md`.
