import type { Metadata } from 'next';
import { PracticeSizePage } from '../../views/PracticeSizePage';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/medical-billing-for-small-practices/', { title: { absolute: 'Medical Billing Services for Small Practices | AffinityCore Billers' }, description: 'Medical billing services for small practices and solo providers: claims out in 24 hours, denials and A/R follow-up handled, priced as a share of collections.', alternates: { canonical: '/medical-billing-for-small-practices/' } });
export default function Page() { return <PracticeSizePage slug="small" />; }
