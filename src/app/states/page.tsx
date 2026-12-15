import type { Metadata } from 'next';
import { StatesHub } from '../../views/StatesHub';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/states/', { title: { absolute: 'Medical Billing Services in All 50 States · AffinityCore Billers' }, description: 'Medical billing and revenue cycle management in all 50 states. Find your state’s Medicare contractor, Medicaid program and prompt-pay rules.' });
export default function Page() { return <StatesHub />; }
