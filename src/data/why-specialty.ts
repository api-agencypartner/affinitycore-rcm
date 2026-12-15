/**
 * “Why AffinityCore Billers for specialty billing” fold on /specialties.
 * Four reasons the billing is specialty-specific. WHY_STATES is the same fold on /states.
 */

export type WhyFold = { eyebrow: string; lines: string[]; lead: string; reasons: [string, string, string][] };

export const WHY_SPECIALTY: WhyFold = {
  eyebrow: '/ Why AffinityCore Billers',
  lines: ['Specialty medical billing,', 'by experts who know your field.'],
  lead: 'A generalist can send any claim. The money is lost in the rules only your specialty has: time units, global periods, drug units, split billing. That is the work we are built around.',
  reasons: [
    ['UserCheck', 'Coders who know your specialty', 'Certified coders are assigned by specialty, not pulled from a shared pool.'],
    ['ListChecks', 'Your specialty’s rules on every claim', 'Each claim is checked for the edits, modifiers and payer policies your specialty runs into.'],
    ['MapPin', 'U.S.-based, in your time zone', 'A 30+ person team in Plano, Texas. You reach the same people every time.'],
    ['BarChart3', 'Reports split the way you work', 'Monthly numbers by specialty, provider and payer, so you see where each dollar comes from.'],
  ] as [string, string, string][],
};

/** The same fold on /states: why billing across states needs people who know each state. */
export const WHY_STATES: WhyFold = {
  eyebrow: '/ Why AffinityCore Billers',
  lines: ['Every state bills differently.', 'We know the difference.'],
  lead: 'Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. A biller who knows one state loses money in the next. We work all 50 from one team.',
  reasons: [
    ['Landmark', 'Your Medicare contractor’s rules', 'Claims are checked against the coverage policies and edits of the contractor that pays in your state.'],
    ['ShieldCheck', 'Medicaid and its managed care plans', 'Enrollment, prior auth and billing rules for your state’s Medicaid program and each plan it runs through.'],
    ['Timer', 'Prompt-pay deadlines tracked', 'When a payer passes your state’s prompt-pay limit, we follow up, so slow claims don’t sit.'],
    ['Users', 'One U.S.-based team for every state', 'From our Plano, Texas office, in your time zone, whether you have one location or practices in several states.'],
  ],
};
