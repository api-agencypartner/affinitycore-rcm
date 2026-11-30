/**
 * Compact content for the specialty pages added in Dec 2026 (46 pages, built in batches by group).
 * One `NewSpecialty` entry carries everything a page on the specialty template shows; `specialties.ts`
 * turns it into the overview tile (SpecialtyLite), the page data (SpecialtyFull) and the template folds.
 * Slugs are the client's own (e.g. physical-therapy-billing) and are used as the URL as given.
 * Strapi: one "Specialty" entry per object; `parent` is a self-relation.
 */
import type { LucideIcon } from 'lucide-react';
import type { Group, Leak, LedgerRow, RuleId } from '../specialties';
import type { TplService, TplStep } from '../sp-template';

export type NewSpecialty = {
  slug: string;
  name: string;
  /** Short label for headings when the name is long or an acronym reads better (ABA, IOP/PHP, FQHC). */
  short?: string;
  group: Group;
  parent?: string;
  icon: LucideIcon;
  /** Full <title>, used as is. */
  title: string;
  seoDescription: string;
  /** Extra search words (synonyms people type), for the site search. */
  aliases?: string;
  heroTitle: [string, string];
  heroAccent: string;
  heroSub: string;
  chip: [string, string];
  photoAlt: string;
  /** CSS object-position for the hero photo. */
  pos?: string;
  /** Overview tile: the "watch for" note and the billing rules that hit this specialty. */
  watch: string;
  rules: Partial<Record<RuleId, string>>;
  /** Codes we see most: the first two show on the overview tile, the first three in the intro block. */
  codes: LedgerRow[];
  codesIntro: string;
  /** Intro block under the hero. */
  intro: { lead: string; body: string; more: string };
  tpl: {
    lines: [string, string];
    intro: string;
    ehr: string;
    services: TplService[];
    steps: TplStep[];
    /** Hand-written related cards [slug, why]. Parents list their children here. */
    related?: [string, string][];
    relatedLines?: [string, string];
    relatedIntro?: string;
  };
  leak: { lines: [string, string]; intro: string; perProvider: number; unit: [string, string]; sizes: [number, number, number]; leaks: Leak[] };
  faqs: [string, string][];
  faqLines: [string, string];
  closing: [string, string];
  related: string[];
};

/** The fifth leak on every page. */
export const DENIALS: Leak = { label: 'Denials never worked', cause: 'Denied lines left to age past the filing limit.', pct: 2.0, fix: 'Every denial worked by reason code and appealed before the deadline.' };

export const LEAK_NOTE = 'Illustrative month. Expected revenue and leak rates are typical ranges, not a client’s numbers. Your free assessment measures your own.';
export const LEAK_SOURCE = { label: 'For context: about 15% of claims to private payers are denied on first submission (Premier, 2024)', href: 'https://premierinc.com/newsroom/blog/trend-alert-private-payers-retain-profits-by-refusing-or-delaying-legitimate-medical-claims' };

export const ACCESS_Q: [string, string] = ['Do you need access to our EHR?', 'Yes, read and billing access to your EHR and practice management system under a signed BAA. Your team keeps working in the same system; nothing new to learn.'];
