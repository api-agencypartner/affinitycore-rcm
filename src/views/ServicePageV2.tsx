'use client';
/**
 * Service page v2 (preview, noindex): Revenue Cycle Management at ~1,000 words, made only from folds
 * that already exist on the site. Order:
 * Hero (service hero + work queue) → Follow the claim (services hub Journey) → How we run the cycle
 * (report story) → Where revenue leaks (services hub LeakMap) → Switching in 30 days → EHR strip →
 * Proof → Assessment → FAQ → CTA.
 */
import { useEffect } from 'react';
import { CTA, FAQ } from '../sections/Closing';
import { Proof, Journey, LeakMap } from './ServicesHub';
import { Assessment } from '../sections/Assessment';
import { Hero, HowWeWork } from './ServicePage';
import { EhrStrip, Switching } from '../components/ChildFolds';
import { COPY_V2_SERVICES, serviceV2 } from '../data/copy-v2/services';
import { getService } from '../data/services';
import { RCM_V2 } from '../data/service-v2/rcm';

export function ServicePageV2() {
  const slug = 'revenue-cycle-management';
  const v = RCM_V2;
  const base = COPY_V2_SERVICES.includes(slug) ? serviceV2(slug).s : getService(slug);
  const s = { ...base, heroTitle: v.hero.title, heroAccent: v.hero.accent };
  const source = `service:${slug}-v2`;
  useEffect(() => {
    let m = document.querySelector('meta[name="robots"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'robots'); document.head.appendChild(m); }
    m.setAttribute('content', 'noindex, follow');
    return () => m?.remove();
  }, []);
  return (
    <main className="page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <Hero s={s} source={source} />
      <Journey />
      <HowWeWork s={s} />
      <LeakMap />
      <Switching what="your revenue cycle" />
      <EhrStrip what="revenue cycle management" />
      <Proof service={slug} />
      <Assessment formFirst calc={s.calc} source={source} />
      <FAQ items={v.faqs} eyebrow="/ Revenue cycle management FAQs" lines={v.faqLines} />
      <CTA eyebrow={v.closing.eyebrow} lines={v.closing.lines} />
    </main>
  );
}
