import type { Metadata } from 'next';
import { PracticeSizePage } from '../../views/PracticeSizePage';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/private-practices/', { title: { absolute: 'Medical Billing for Private Practices | AffinityCore' }, description: 'Billing and revenue cycle management for independent, physician-owned practices: a named billing lead, every claim visible, no long contract.', alternates: { canonical: '/private-practices/' } });
export default function Page() { return <PracticeSizePage slug="private" />; }
