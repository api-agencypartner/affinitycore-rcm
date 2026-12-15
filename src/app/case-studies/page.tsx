import type { Metadata } from 'next';
import { CaseStudiesHub } from '../../views/CaseStudies';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/case-studies/', { title: 'Case Studies', description: 'Before-and-after results from practices that moved their revenue cycle to AffinityCore Billers, measured in their own numbers.' });
export default function Page() { return <CaseStudiesHub />; }
