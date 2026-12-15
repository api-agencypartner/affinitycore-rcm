import type { Metadata } from 'next';
import { PracticeSizePage } from '../../views/PracticeSizePage';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/medical-billing-for-large-practices/', { title: { absolute: 'Billing & RCM for Large Group Practices | AffinityCore Billers' }, description: 'Medical billing and revenue cycle management for large group practices and multi-specialty, multi-location groups: co-sourcing, A/R by site and provider.', alternates: { canonical: '/medical-billing-for-large-practices/' } });
export default function Page() { return <PracticeSizePage slug="large" />; }
