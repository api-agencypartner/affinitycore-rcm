import type { Metadata } from 'next';
import { PracticeSizePage } from '../../views/PracticeSizePage';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/private-practice-billing-services/', { title: { absolute: 'Private Practice Billing Services | AffinityCore Billers' }, description: 'Private practice billing services for independent physicians: a named billing lead, every claim visible, underpayments recovered and no long contract.', alternates: { canonical: '/private-practice-billing-services/' } });
export default function Page() { return <PracticeSizePage slug="private" />; }
