import type { Metadata } from 'next';
import { AboutPage } from '../../views/About';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/about/', { title: 'About', description: 'The people who make sure care gets paid: who we are, how we work and the team that runs your billing.' });
export default function Page() { return <AboutPage />; }
