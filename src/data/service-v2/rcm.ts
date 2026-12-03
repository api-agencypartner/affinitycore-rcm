/**
 * Revenue Cycle Management, service page v2 (preview at /services/revenue-cycle-management-2/, noindex).
 * A shorter page (~1,000 words) built only from folds that already exist on the site.
 * Only the hero title (keyword in the H1), the page's own FAQs and the CTA lines live here.
 */
export const RCM_V2 = {
  hero: {
    title: ['Revenue cycle management,', 'run by one team.'] as [string, string],
    accent: 'one',
  },
  faqLines: ['Revenue cycle management', 'questions, answered.'],
  faqs: [
    ['What does revenue cycle management include?', 'Eligibility, credentialing, coding, claims, posting, denials, A/R and patient billing, plus one monthly KPI report.'],
    ['How long does the switch take?', 'New claims move to us in about three weeks, and your first monthly report comes around day 30. Old claims keep moving while we take over.'],
    ['Do we have to change our EHR?', 'No. We work inside your EHR and practice management system with our own logins.'],
    ['How is it priced?', 'Usually a share of what we collect, so our fee follows your revenue. We quote after the free assessment.'],
    ['Is our patient data safe?', 'Yes. We sign a BAA with every client and use role-based access.'],
  ] as string[][],
  closing: { eyebrow: '/ Ready when you are', lines: ['Hand us one month of data.', 'We’ll show you the whole cycle.'] as [string, string] },
};
