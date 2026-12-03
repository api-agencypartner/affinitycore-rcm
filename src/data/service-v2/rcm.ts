/**
 * Revenue Cycle Management, service page v2 (preview at /services/revenue-cycle-management-2/, noindex).
 * The child-service template from the Dec 2026 research, built only from folds that already exist on the site.
 * Only the hero title (keyword in the H1), the page's FAQs (two of them from the old guide) and the CTA lines live here.
 */
export const RCM_V2 = {
  hero: {
    title: ['Revenue cycle management,', 'run by one team.'] as [string, string],
    accent: 'one',
  },
  /** "Who it's for": practice size picker (competitors MedCare and OmniMD both segment by practice size). */
  pod: {
    eyebrow: '/ Who it’s for',
    lines: ['A team sized', 'to your practice.'],
    lead: 'Pick your size. This is who works your revenue cycle, and how you hear from us.',
    sizes: [
      { id: 'solo', label: '1–3 providers', team: [0, 1], extra: 0, title: 'Solo and small practices', rows: [['Your team', 'An account manager and a billing specialist'], ['You hear from us', 'Every two weeks, plus a monthly report'], ['Live in', 'About 3 weeks']] },
      { id: 'group', label: '4–20 providers', team: [0, 1, 2, 3], extra: 0, title: 'Group practices', rows: [['Your team', 'Billing, coding, A/R and credentialing specialists'], ['You hear from us', 'Weekly, with reports by provider'], ['Live in', 'About 30 days']] },
      { id: 'multi', label: '20+ providers', team: [0, 1, 2, 3], extra: 4, title: 'Multi-location groups', rows: [['Your team', 'A dedicated pod for every location'], ['You hear from us', 'Weekly by site, with a quarterly review'], ['Live in', 'Phased, site by site']] },
    ],
  },
  specialtiesLines: ['Revenue cycle management', 'for your specialty.'],
  statesLines: ['Revenue cycle management', 'in all 50 states.'],
  faqLines: ['Revenue cycle management', 'questions, answered.'],
  faqs: [
    ['What is revenue cycle management?', 'Every step between a patient booking a visit and your practice being paid in full: eligibility, credentialing, coding, claims, posting, denials, A/R and patient billing. An RCM service runs all of it for you, with one report.'],
    ['When should a practice outsource RCM?', 'When denials or days in A/R keep climbing, when one biller’s absence stops claims, or when you add providers faster than you can hire billing staff.'],
    ['How long does the switch take?', 'New claims move to us in about three weeks, and your first monthly report comes around day 30. Old claims keep moving while we take over.'],
    ['Do we have to change our EHR?', 'No. We work inside your EHR and practice management system with our own logins.'],
    ['How is it priced?', 'Usually a share of what we collect, so our fee follows your revenue. We quote after the free assessment.'],
  ] as string[][],
  closing: { eyebrow: '/ Ready when you are', lines: ['Hand us one month of data.', 'We’ll show you the whole cycle.'] as [string, string] },
};
