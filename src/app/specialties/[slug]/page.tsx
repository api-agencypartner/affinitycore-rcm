import type { Metadata } from 'next';
import { SPECIALTIES, getSpecialty, NEW_BY_SLUG } from '../../../data/specialties';
import { COPY_V2_SPECIALTIES, specialtyV2 } from '../../../data/copy-v2/specialties';
import { SpecialtyPage } from '../../../views/SpecialtyPage';
import { CARDIOLOGY_B_META } from '../../../data/copy-v2/cardiology-b';
import { withSeoFinal } from '../../../data/seo-final';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return SPECIALTIES.filter((s) => getSpecialty(s.slug)).map((s) => ({ slug: s.slug })); }
async function baseMetadata({ params }: P): Promise<Metadata> {
  const slug = (await params).slug;
  const n = NEW_BY_SLUG[slug];
  if (n) return { title: { absolute: n.title }, description: n.seoDescription, alternates: { canonical: `/specialties/${slug}/` } };
  if (slug === 'cardiology') return { title: { absolute: CARDIOLOGY_B_META.title }, description: CARDIOLOGY_B_META.description, alternates: { canonical: '/specialties/cardiology/' } };
  if (COPY_V2_SPECIALTIES.includes(slug)) {
    const { s, copy } = specialtyV2(slug);
    return { title: copy.title ? { absolute: copy.title } : s.seoTitle, description: s.seoDescription, alternates: { canonical: `/specialties/${slug}/` } };
  }
  const s = getSpecialty(slug)!;
  return { title: s.seoTitle, description: s.seoDescription, alternates: { canonical: `/specialties/${slug}/` } };
}
export default async function Page({ params }: P) { const slug = (await params).slug; return <SpecialtyPage key={slug} slug={slug} />; }

export async function generateMetadata(props: P): Promise<Metadata> {
  const slug = (await props.params).slug;
  return withSeoFinal(`/specialties/${slug}/`, await baseMetadata(props));
}
