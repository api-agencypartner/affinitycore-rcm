/**
 * Service page template v2 (Dec 2026). One `ServiceV2` entry per service drives every service-specific fold:
 * hero (copy, 2 photos, 3 glass widgets), the signature "document reader" fold, specialty lens copy,
 * engagement models + first 30 days, proof band and the SEO/AEO layer. Shared folds (problem stat, EHR wall,
 * states, testimonials, assessment, FAQ, CTA) keep reading the existing service data.
 * Strapi: service.v2 (component), photos as media fields.
 */

/** lucide icon names used by the hero live card */
export type LiveIcon = 'phone' | 'badge' | 'file' | 'stethoscope' | 'send' | 'receipt' | 'clipboard' | 'search' | 'video' | 'layers';

export type LiveCard = {
  icon: LiveIcon; title: string; live: string;
  /** wave = a live call; progress = a task moving through steps */ meter: 'wave' | 'progress';
  /** a running clock (mm:ss) for calls, or a static value on the right */ right?: string;
  foot: string; pending: string; done: string;
};
export type RingCard = { value: number; label: string; delta: string };
export type BarsCard = { label: string; value: number; prefix?: string; suffix?: string };

export type Photo = { src: string; alt: string; pos?: string };

export type DocCol = { label: string; w: string; right?: boolean; /** hidden on phones */ hideSm?: boolean };
export type DocRow = {
  cells: string[]; tag: string;
  /** detail panel */ kind: string; quote: string; fix: [string, string, string];
  route: [string, string]; stake?: [string, string]; rel?: [string, string];
};
export type DocData = {
  eyebrow: string; lines: string[]; lead: string;
  steps: [string, string][];
  doc: { title: string; meta: string; side?: string; cols: DocCol[]; tagLabel: string; rows: DocRow[]; foot?: [string, string] };
  note: string;
};

export type EngageModel = { tag: string; title: string; body: string; points: string[]; cta: string; to?: string; featured?: boolean };
export type EngageData = {
  eyebrow: string; lines: string[]; lead: string;
  models: [EngageModel, EngageModel];
  /** the small "queue" artifact on the first card */ queue: { title: string; sort: string; rows: [string, string, string][] };
  stepsTitle: string; steps: [string, string, string][]; note: string;
};

export type ServiceV2 = {
  slug: string;
  seo: { title: string; description: string; h1: string; opening: string; workTitle: string; faqs: string[][] };
  hero: { lines: [string, string]; bullets: [string, string, string]; top: Photo; bottom: Photo; live: LiveCard; ring: RingCard; bars: BarsCard };
  doc: DocData;
  lens: { eyebrow: string; lines: string[]; lead: string };
  engage: EngageData;
  proof: { stats: [string, string][]; note: string; /** icon key per stat (see PROOF_ICONS in DenialFolds) */ icons?: string[] };
};

/** Strip the hidden review marker (see CLAUDE.md, Copy voice) */
export const clean = (t: string) => t.replace(/\s*\[Confirm with Affinity ?Core\]/g, '').trim();
