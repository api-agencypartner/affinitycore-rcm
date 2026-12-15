/**
 * "In-house vs AffinityCore Billers" + how pricing works (duplicate RCM page, Dec 2026 competitor research:
 * MedCare MSO and CureMD both compare in-house billing with outsourcing; AdvancedMD and MedCare explain pricing).
 * Pricing words follow the live FAQ answers; no rate is published until the client confirms one.
 */
export type CompareRow = { topic: string; inHouse: string; us: string };

export const RCM_COMPARE = {
  eyebrow: '/ In-house vs outsourced',
  lines: ['Billing in-house', 'or with AffinityCore Billers.'],
  lead: 'Both can work. The difference shows the week your biller is out, a payer changes a rule, or A/R starts to age.',
  sideA: 'Billing in-house',
  sideB: 'With AffinityCore Billers',
  rows: [
    { topic: 'Who does the work', inHouse: 'One or two billers. Claims stop when they’re out.', us: '30+ U.S.-based billers and coders who cover for each other.' },
    { topic: 'Payer rules', inHouse: 'Changes found when the denials come back.', us: 'Payer and Medicare contractor changes worked into the scrubber first.' },
    { topic: 'Credentialing', inHouse: 'Done between other jobs, deadlines tracked by memory.', us: 'Part of the cycle, with every revalidation on a calendar.' },
    { topic: 'Reporting', inHouse: 'Whatever the practice management system prints.', us: 'One monthly report, every KPI against a target.' },
    { topic: 'What it costs', inHouse: 'Salaries, benefits and software, whatever you collect.', us: 'A percentage of what we collect, so we’re paid when you are.' },
  ] as CompareRow[],
  pricing: {
    title: 'How pricing works',
    points: [
      ['A share of collections', 'No flat retainer. Our fee moves with what we bring in.'],
      ['Set by your practice', 'The rate depends on your volume, payer mix and the services you hand over.'],
      ['Quoted after the assessment', 'You see where your revenue leaks first, then get a written quote.'],
    ] as [string, string][],
    cta: 'Get your quote',
  },
};
