import type { Metadata } from 'next';
import { SitemapPage } from '../../views/Sitemap';
export const metadata: Metadata = { title: 'Sitemap', description: 'Every page on the AffinityCore Billers website: services, specialties, states, case studies, blog articles and company pages.', alternates: { canonical: '/sitemap/' } };
export default function Page() { return <SitemapPage />; }
