/* Service hero stage: a real photo with three live widgets that tell the service in three beats
   (what we prepare → what we chase → what you get). Names and numbers are illustrative. */

export type StageRow = { code: string; name: string; days: number };
export type ServiceStage = {
  photoAlt: string;
  file: { eyebrow: string; name: string; meta: string; npi: string; checks: string[] };
  track: { eyebrow: string; title: string; rows: StageRow[] };
  result: { eyebrow: string; title: string; wait: string; done: string; sub: string };
};

export const CRED_STAGE: ServiceStage = {
  photoAlt: 'A physician holding a tablet, smiling at the camera',
  file: {
    eyebrow: '01 · We build the file',
    name: 'Dr. Marcus Reed, MD',
    meta: 'Internal medicine',
    npi: 'NPI 1234567893',
    checks: ['State license', 'DEA registration', 'Board certification', 'CAQH attested'],
  },
  track: {
    eyebrow: '02 · We apply to every payer',
    title: 'Payer enrollment',
    rows: [
      { code: 'MCR', name: 'Medicare · PECOS', days: 34 },
      { code: 'MCD', name: 'Texas Medicaid', days: 41 },
      { code: 'BCBS', name: 'Blue Cross Blue Shield', days: 52 },
      { code: 'AET', name: 'Aetna', days: 58 },
      { code: 'UHC', name: 'UnitedHealthcare', days: 63 },
    ],
  },
  result: {
    eyebrow: '03 · You bill in-network',
    title: 'payers approved',
    wait: '03 · Each tracked to an effective date',
    done: 'In-network. Ready to bill.',
    sub: '03 · Effective dates confirmed',
  },
};
