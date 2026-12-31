'use client';
/**
 * Practice-size page (/small-practices/, /private-practices/, /large-practices/).
 * Fold order: Hero (signature widget per size) → In short → Built for + sourced figures → Sound familiar? → What changes → [large: As you grow] → Switch → Video CTA → Guide
 * → Services panel (state pages) → RCM by specialty (service pages) → EHR wall (specialty pages) → In-house vs AffinityCore Billers + pricing → Security and terms
 * → States we serve → Assessment → FAQ → CTA.
 */
import { RelatedReads } from '../components/ChildFolds';
import { STATES } from '../data/states';
import { useEffect } from 'react';
import { PszHero, PszSizes, PszFamiliar, PszChanges, PszSwitch, PszVideoCta, PszGuide } from '../components/PracticeSize';
import { PszFacts, PszTerms, PszGroup } from '../components/PracticeSizeFolds';
import { ServicesPanel } from '../components/ServicesPanel';
import { SpecialtyLens } from '../components/DenialFolds';
import { EhrFlow } from '../components/CardiologyV2';
import { StatesFold } from '../sections/StatesFold';
import { SERVICES } from '../data/services';
import { Compare } from '../components/Compare';
import { Assessment } from '../sections/Assessment';
import { CTA, FAQ } from '../sections/Closing';
import { getSize, type SizeSlug } from '../data/practice-size';
import { ARTICLE } from '../data/practice-size-content';
import { PscGroup } from '../components/PracticeSizeContent';
import { setJsonLd } from '../data/seo';
import { finalDesc, finalTitle } from '../data/seo-final';

export function PracticeSizePage({ slug }: { slug: SizeSlug }) {
  const p = getSize(slug);
  useEffect(() => {
    document.title = finalTitle(p.seo.title);
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', finalDesc(p.seo.description));
    const base = 'https://rcm.affinitycore.co';
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Service', name: p.hero.h1, description: p.summary, serviceType: 'Medical billing and revenue cycle management', provider: { '@type': 'Organization', name: 'AffinityCore Billers', url: base }, areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', name: p.name }, url: base + p.path },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: base + p.path }] },
        { '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    });
    return () => setJsonLd(null);
  }, [p]);

  const a = ARTICLE[p.slug];
  const services = (
    <ServicesPanel id="services" heading={p.services.lines.join(' ')} lead={p.services.lead}
      items={[...p.services.core.map((c) => ({ slug: c.slug, name: c.title, line: c.body })),
        ...p.services.addOns.map(([slug, name]) => ({ slug, name, line: SERVICES.find((x) => x.slug === slug)?.line ?? '' }))]} />
  );
  const lens = <SpecialtyLens copy={{ eyebrow: '/ Specialties we bill', lines: p.specialties.lines, lead: p.specialties.lead }} featured={p.specialties.featured} />;
  const ehr = <EhrFlow t={{ ehr: 'with our own logins and a full audit trail' }} />;
  const closing = (
    <>
      <StatesFold />
      <Assessment monthly={p.monthly} source={`practice-size:${p.slug}`} />
      <SizeReads slug={p.slug} />
      <FAQ items={p.faqs} lines={p.faqLines} />
      <CTA eyebrow={p.cta.eyebrow} lines={p.cta.lines} />
    </>
  );

  /* Content-led layout (small practices, Dec 2026): long-form sections between the shared folds. */
  if (a) return (
    <main className="page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <PszHero p={p} />
      <PszSizes p={p} />
      <PszFacts p={p} />
      <div className="container [padding-inline:var(--gutter)] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-inline:2rem] [@media(max-width:_1099px)]:[padding-top:8rem]"><PszFamiliar p={p} /></div>
      <PscGroup a={a} g={a.groups.problems} />
      {services}
      <PscGroup a={a} g={a.groups.process} />
      {lens}
      {ehr}
      <div className="container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem]"><PszVideoCta p={p} /></div>
      <PscGroup a={a} g={a.groups.cost} />
      <PszTerms p={p} />
      {closing}
    </main>
  );

  return (
    <main className="page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <PszHero p={p} />
      <PszSizes p={p} />
      <PszFacts p={p} />
      <div className="psz-body container [padding-inline:var(--gutter)] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-inline:2rem] [@media(max-width:_1099px)]:[padding-top:8rem]">
        <div className="psz-body__main [min-width:0]">
          <PszFamiliar p={p} />
          <PszChanges p={p} />
          <PszGroup p={p} />
          <PszSwitch p={p} />
          <PszVideoCta p={p} />
          <PszGuide p={p} />
        </div>
      </div>
      {/* Shared folds from the service, specialty and state pages */}
      <ServicesPanel id="services" heading={p.services.lines.join(' ')} lead={p.services.lead}
        items={[...p.services.core.map((c) => ({ slug: c.slug, name: c.title, line: c.body })),
          ...p.services.addOns.map(([slug, name]) => ({ slug, name, line: SERVICES.find((x) => x.slug === slug)?.line ?? '' }))]} />
      <SpecialtyLens copy={{ eyebrow: '/ Specialties we bill', lines: p.specialties.lines, lead: p.specialties.lead }} featured={p.specialties.featured} />
      <EhrFlow t={{ ehr: 'with our own logins and a full audit trail' }} />
      <div id="pricing" className="[scroll-margin-top:6rem]"><Compare d={p.compare} /></div>
      <PszTerms p={p} />
      <StatesFold />
      <Assessment monthly={p.monthly} source={`practice-size:${p.slug}`} />
      <SizeReads slug={p.slug} />
      <FAQ items={p.faqs} lines={p.faqLines} />
      <CTA eyebrow={p.cta.eyebrow} lines={p.cta.lines} />
    </main>
  );
}

/** blog fold on the practice-size pages: guides that match the practice size, after the assessment and before the FAQ */
const SIZE_WORDS: Record<string, string[]> = { small: ['small', 'solo', 'outsourc', 'cost'], private: ['private', 'independent', 'outsourc', 'in-house'], large: ['revenue cycle management', 'rcm companies', 'billing companies in the u.s', 'large practice', 'group practice'] };
function SizeReads({ slug }: { slug: string }) {
  return <RelatedReads words={SIZE_WORDS[slug] ?? []} avoid={STATES.map((x) => x.name)} eyebrow="/ From the blog" lines={['Guides for practices', 'like yours.']} />;
}
