import type { Metadata } from 'next';
import { BlogThumbnailsPage } from '../../../views/BlogLibrary';

export const metadata: Metadata = {
  title: 'Blog thumbnails · Design system',
  description: 'Every blog card and cover widget on one page, with the cover anatomy.',
  robots: { index: false, follow: false },
};
export default function Page() { return <BlogThumbnailsPage />; }
