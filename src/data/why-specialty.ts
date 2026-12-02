/**
 * “Why AffinityCore for specialty billing” fold on /specialties.
 * Left: what makes the billing specialty-specific. Right: the same claim worked by a generalist
 * and by us, one specialty rule at a time. The examples describe common rules, not client results.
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
  compareTitle: 'Same claim, two billers',
  examples: [
    {
      specialty: 'Anesthesia', rule: 'Time units',
      generalist: 'Base units billed; anesthesia time left off or rounded wrong.',
      us: 'Start and stop times from the record turned into time units, with the right AA, QK or QX modifier.',
      result: 'Paid for every minute in the room.',
    },
    {
      specialty: 'Cardiology', rule: 'Pro / tech split',
      generalist: 'Global echo billed for a study read in the hospital, so the claim denies.',
      us: 'Modifier 26 on hospital reads, global billing only on your own equipment.',
      result: 'No duplicate-billing denials.',
    },
    {
      specialty: 'Orthopedics', rule: 'Global periods',
      generalist: 'Visits inside the 90-day global left unbilled, even when they are unrelated.',
      us: 'The global clock tracked per surgery, with modifier 24 or 79 when a visit is separately payable.',
      result: 'Unrelated care gets paid.',
    },
    {
      specialty: 'Oncology', rule: 'Drug units',
      generalist: 'J-code units entered as vials instead of billing units.',
      us: 'Units worked out from the dose given and the HCPCS descriptor, with JW or JZ for waste.',
      result: 'The full drug cost comes back.',
    },
    {
      specialty: 'Mental health', rule: 'Time-based codes',
      generalist: 'Session length guessed, so 90837 goes out on a 45-minute visit.',
      us: 'Session times checked against the CPT thresholds for 90832, 90834 and 90837.',
      result: 'Codes that hold up in an audit.',
    },
  ],
};
