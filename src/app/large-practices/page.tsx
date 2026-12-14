import type { Metadata } from 'next';
import { PracticeSizePage } from '../../views/PracticeSizePage';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/large-practices/', { title: { absolute: 'Revenue Cycle Management for Large Practices & Groups | AffinityCore' }, description: 'RCM for multi-location and multi-specialty groups: extra billing capacity, A/R by location and provider, and a team that works alongside yours.', alternates: { canonical: '/large-practices/' } });
export default function Page() { return <PracticeSizePage slug="large" />; }
