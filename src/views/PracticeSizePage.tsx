'use client';
/**
 * Practice-size page (/small-practices/, /private-practices/, /large-practices/).
 * Fold order: Hero (signature widget per size) → In short → [rail | Sound familiar? → What changes → Switch → Video CTA → Results → Guide]
 * → Services panel (state pages) → RCM by specialty (service pages) → EHR wall (specialty pages) → In-house vs AffinityCore + pricing
 * → Testimonials → States we serve → Assessment → FAQ → CTA.
 */
import { useEffect } from 'react';
import { PszHero, PszSizes, PszRail, PszFamiliar, PszChanges, PszSwitch, PszVideoCta, PszProof, PszGuide } from '../components/PracticeSize';
import { ServicesPanel } from '../components/ServicesPanel';
import { SpecialtyLens } from '../components/DenialFolds';
import { EhrFlow } from '../components/CardiologyV2';
import { StatesFold } from '../sections/StatesFold';
import { SERVICES } from '../data/services';
import { Compare } from '../components/Compare';
import { Testimonials } from '../sections/Testimonials';
import { Assessment } from '../sections/Assessment';
import { CTA, FAQ } from '../sections/Closing';
import { getSize, type SizeSlug } from '../data/practice-size';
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
        { '@type': 'Service', name: p.hero.h1, description: p.summary, serviceType: 'Medical billing and revenue cycle management', provider: { '@type': 'Organization', name: 'AffinityCore', url: base }, areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', name: p.name }, url: base + p.path },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: base + p.path }] },
        { '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    });
    return () => setJsonLd(null);
  }, [p]);

  return (
    <>
      <PszHero p={p} />
      <PszSizes p={p} />
      <div className="psz-body container [padding-inline:var(--gutter)] [padding-top:14rem] [display:grid] [grid-template-columns:24rem_minmax(0,_1fr)] [gap:6.4rem] [align-items:start] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[grid-template-columns:20rem_minmax(0,_1fr)] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[gap:4.8rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding-inline:2rem] [@media(max-width:_1099px)]:[padding-top:8rem]">
        <PszRail />
        <div className="psz-body__main [min-width:0]">
          <PszFamiliar p={p} />
          <PszChanges p={p} />
          <PszSwitch p={p} />
          <PszVideoCta p={p} />
          <PszProof p={p} />
          <PszGuide p={p} />
        </div>
      </div>
      {/* Shared folds from the service, specialty and state pages */}
      <ServicesPanel id="services" heading={p.services.lines.join(' ')} lead={p.services.lead}
        items={[...p.services.core.map((c) => ({ slug: c.slug, name: c.title, line: c.body })),
          ...p.services.addOns.map(([slug, name]) => ({ slug, name, line: SERVICES.find((x) => x.slug === slug)?.line ?? '' }))]} />
      <SpecialtyLens copy={{ eyebrow: '/ RCM by specialty', lines: ['Every specialty’s revenue', 'cycle is its own.'], lead: 'Procedures, payer mix and patient balances change by specialty. Pick yours to see where its revenue leaks.' }} />
      <EhrFlow t={{ ehr: 'with our own logins and a full audit trail' }} />
      <div id="pricing" className="[scroll-margin-top:6rem]"><Compare d={p.compare} /></div>
      <Testimonials />
      <StatesFold />
      <Assessment monthly={p.monthly} source={`practice-size:${p.slug}`} />
      <FAQ items={p.faqs} lines={p.faqLines} />
      <CTA eyebrow={p.cta.eyebrow} lines={p.cta.lines} />
    </>
  );
}
