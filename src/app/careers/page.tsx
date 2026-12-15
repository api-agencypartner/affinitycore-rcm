import type { Metadata } from 'next';
import { CareersPage } from '../../views/Careers';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/careers/', { title: 'Careers', description: 'Revenue cycle careers at AffinityCore Billers: open roles, career ladders and how we hire.' });
export default function Page() { return <CareersPage />; }
