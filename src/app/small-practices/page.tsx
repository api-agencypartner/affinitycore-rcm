import type { Metadata } from 'next';
import { PracticeSizePage } from '../../views/PracticeSizePage';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/small-practices/', { title: { absolute: 'Medical Billing for Small Practices | AffinityCore' }, description: 'Medical billing for practices with 1 to 5 providers: claims, denials and follow-up handled by a U.S.-based team, priced as a share of what we collect.', alternates: { canonical: '/small-practices/' } });
export default function Page() { return <PracticeSizePage slug="small" />; }
