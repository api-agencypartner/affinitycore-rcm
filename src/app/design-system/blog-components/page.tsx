import type { Metadata } from 'next';
import { BlogComponentsPage } from '../../../views/BlogLibrary';

export const metadata: Metadata = {
  title: 'Blog components · Design system',
  description: 'Every block an AffinityCore Billers article can use, with its variants and CMS fields.',
  robots: { index: false, follow: false },
};
export default function Page() { return <BlogComponentsPage />; }
