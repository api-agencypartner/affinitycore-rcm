import type { Metadata } from 'next';
import { SPECIALTIES, getSpecialty, NEW_BY_SLUG } from '../../../data/specialties';
import { COPY_V2_SPECIALTIES, specialtyV2 } from '../../../data/copy-v2/specialties';
import { SpecialtyPage } from '../../../views/SpecialtyPage';
import { CARDIOLOGY_B_META } from '../../../data/copy-v2/cardiology-b';
import { withSeoFinal } from '../../../data/seo-final';
import { urlSlug, idFromUrlSlug, OLD_SLUGS, toUrl } from '../../../data/url-slugs';
import { Redirect } from '../../../components/Redirect';
/* params are public slugs (data/url-slugs.ts); old slugs render a noindex redirect to the new URL */
const isOld = (slug: string) => OLD_SLUGS('specialties').includes(slug);
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...SPECIALTIES.filter((s) => getSpecialty(s.slug)).map((s) => ({ slug: urlSlug('specialties', s.slug) })), ...OLD_SLUGS('specialties').map((slug) => ({ slug }))]; }
async function baseMetadata({ params }: P): Promise<Metadata> {
  const slug = idFromUrlSlug('specialties', (await params).slug);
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
export default async function Page({ params }: P) {
  const raw = (await params).slug;
  if (isOld(raw)) return <Redirect to={`/specialties/${raw}`} label={`${getSpecialty(raw)?.name ?? 'this specialty'} billing`} />;
  const slug = idFromUrlSlug('specialties', raw);
  return <SpecialtyPage key={slug} slug={slug} />;
}

export async function generateMetadata(props: P): Promise<Metadata> {
  const raw = (await props.params).slug;
  if (isOld(raw)) return { title: 'Page moved', robots: { index: false, follow: true }, alternates: { canonical: toUrl(`/specialties/${raw}/`) } };
  const slug = idFromUrlSlug('specialties', raw);
  return withSeoFinal(`/specialties/${slug}/`, await baseMetadata(props));
}
