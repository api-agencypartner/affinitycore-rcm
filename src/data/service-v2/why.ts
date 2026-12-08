/**
 * "Why AffinityCore" fold for service pages (Dec 2026 test on /services/denial-management-4/).
 * Text-first on purpose: the rest of the page is visual-heavy. Two layouts read the same data:
 * A = reasons (six argued reasons + facts strip), B = comparison (AffinityCore vs common outsourced billing vs in-house).
 * Facts: 40+ years RCM, $20B+ collections managed, 30+ team, HIPAA + BAA are fixed facts (CLAUDE.md).
 * The comparison columns describe common patterns, not named competitors.
 */
export type WhyIcon = 'list' | 'root' | 'calendar' | 'specialty' | 'shield' | 'report';
export type WhyReason = { icon: WhyIcon; title: string; body: string; proof: string };
export type WhyData = {
  eyebrow: string; lines: string[]; lead: string;
  facts: [string, string][];
  reasons: WhyReason[];
  compare: { cols: [string, string, string]; rows: { label: string; us: string; them: string; inhouse: string }[]; note: string };
  close: { title: string; body: string };
};

const C = '[Confirm with Affinity Core]';

export const WHY_DENIAL: WhyData = {
  eyebrow: '/ Why AffinityCore',
  lines: ['Why practices hand us', 'their denials.'],
  lead: 'Most denials aren’t lost because they can’t be won. They’re lost because nobody had time to work them before the deadline. Here is what changes when AffinityCore runs your denial management.',
  facts: [['40+ years', 'in revenue cycle management'], ['$20B+', 'in collections managed'], ['30+', 'U.S.-based billing specialists']],
  reasons: [
    { icon: 'list', title: 'Every denial gets worked, not just the big ones.',
      body: 'Busy billing teams rework the high-dollar denials and let the $40 ones go. Those add up: an MGMA study cited by the AAFP found more than half of denied claims are never reworked. We work every denied line, sorted by deadline and dollars at stake.',
      proof: 'Backlog ranked on day one' },
    { icon: 'root', title: 'We fix the cause, not just the claim.',
      body: 'Each denial is tagged by payer, reason code and provider. When a pattern shows up, like missing authorizations on echoes, we fix it where it starts: at the front desk, in the charge master or in the coding rules. The next claim goes out clean.',
      proof: 'Root-cause report every month' },
    { icon: 'calendar', title: 'Deadlines tracked from the day the denial posts.',
      body: 'Medicare allows 120 days to file a redetermination. Commercial and Medicaid plans set their own windows in your contracts. We log every payer’s appeal window, so nothing ages past the point where it can still be won.',
      proof: 'Medicare redetermination: 120 days' },
    { icon: 'specialty', title: 'Appeals written by people who know your specialty.',
      body: 'A cardiology medical-necessity appeal reads differently from an orthopedic one. Your specialist knows the codes, modifiers and payer policies for what you do, and sets up a peer-to-peer call when the payer needs to hear from your physician.',
      proof: `Certified billers and coders ${C}` },
    { icon: 'shield', title: 'U.S.-based, in your time zone, inside your systems.',
      body: 'We work in your EHR and payer portals with our own logins, so every note, appeal and call log stays on the claim where your team can see it. Your specialist is reachable during your business hours.',
      proof: 'HIPAA compliant · BAA with every client' },
    { icon: 'report', title: 'You see every dollar, every month.',
      body: 'Your monthly report shows denials by payer, reason and provider: what we recovered, what’s still open with its deadline, and anything we closed, with the reason. You keep the data; it’s all in your own system.',
      proof: 'Report by payer and reason code' },
  ],
  compare: {
    cols: ['AffinityCore', 'Common in outsourced billing', 'In-house team'],
    rows: [
      { label: 'Which denials get worked', us: 'Every denied line, ranked by deadline and dollars.', them: 'High-dollar claims first; small ones are often written off.', inhouse: 'Whatever fits around the rest of the job.' },
      { label: 'Appeal deadlines', us: 'Tracked per payer from the day the denial posts.', them: 'Checked in batches, when the queue is worked.', inhouse: 'Often kept in one person’s head or calendar.' },
      { label: 'Root causes', us: 'Fixed upstream and reported every month.', them: 'The claim is corrected; the cause is rarely chased.', inhouse: 'Usually known, rarely time to fix.' },
      { label: 'Specialty knowledge', us: 'A specialist matched to your specialty and payers.', them: 'A shared pool working many specialties.', inhouse: 'Depends on who you hired.' },
      { label: 'Where the work happens', us: 'Your EHR and payer portals, with our own logins.', them: 'Often their own system, with exports back to you.', inhouse: 'Your systems.' },
      { label: 'Reporting', us: 'Monthly, by payer, reason code and provider.', them: 'Totals collected, not why claims were denied.', inhouse: 'When someone has time to pull it.' },
      { label: 'When someone is out', us: 'The team covers; deadlines don’t move.', them: 'Varies by vendor.', inhouse: 'The backlog grows until they’re back.' },
      { label: 'How you pay', us: `Tied to what we recover, or included in full billing ${C}`, them: 'Often a flat percentage of all collections.', inhouse: 'Salary, benefits, training and turnover.' },
    ],
    note: 'Middle and right columns describe common patterns, not any named company.',
  },
  close: { title: 'Send us a month of denials.', body: 'We’ll show you which ones can still be won, what each is worth, and the three causes behind most of them. Free, no contract.' },
};
