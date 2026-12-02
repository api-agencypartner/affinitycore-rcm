/**
 * “Why AffinityCore for specialty billing” fold on /specialties.
 * Four reasons the billing is specialty-specific.
 */

export const WHY_SPECIALTY = {
  eyebrow: '/ Why AffinityCore',
  lines: ['Specialty billing, done by people', 'who know your specialty.'],
  lead: 'A generalist can send any claim. The money is lost in the rules only your specialty has: time units, global periods, drug units, split billing. That is the work we are built around.',
  reasons: [
    ['UserCheck', 'Coders who know your specialty', 'Certified coders are assigned by specialty, not pulled from a shared pool.'],
    ['ListChecks', 'Your specialty’s rules on every claim', 'Each claim is checked for the edits, modifiers and payer policies your specialty runs into.'],
    ['MapPin', 'U.S.-based, in your time zone', 'A 30+ person team in Plano, Texas. You reach the same people every time.'],
    ['BarChart3', 'Reports split the way you work', 'Monthly numbers by specialty, provider and payer, so you see where each dollar comes from.'],
  ] as [string, string, string][],
};
