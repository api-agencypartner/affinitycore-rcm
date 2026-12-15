'use client';
/**
 * Long case study template (Dec 2026), for cases with an entry in data/case-detail.ts.
 * Fold order: Hero (result headline, stats, photo + result chip) → Key facts → In short → Scoreboard (Board)
 * → The challenge (issue cards + where the money was stuck) → Found / fixed → The approach (sticky photo + workstreams)
 * → First 90 days (NinetyDays slider) → Recovery month by month (bars + running total) → A/R aging before vs after
 * → Results table → Quote (purple panel) → Team on the account → Services used → More case studies → Assessment → FAQ → CTA.
 * No 01/02 numbering: icons or nothing. All figures are illustrative placeholders. BEM block: csx.
 */
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, Check, Quote, Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = { Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall };
import { Button, Eyebrow, SplitWords } from '../components/ui';
import { CTA, FAQ } from '../sections/Closing';
import { Assessment } from '../sections/Assessment';
import { Link } from '../router';
import { CASES, type Case } from '../data/insights';
import type { CaseDetail } from '../data/case-detail';
import { SERVICES } from '../data/services';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { tabKeys } from '../components/tabKeys';
import { setJsonLd } from '../data/seo';
import { Board, NinetyDays, CaseCard } from './CaseStudies';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,11px)] [letter-spacing:0.08em] [text-transform:uppercase]';
const Ico = ({ name, size = 19 }: { name: string; size?: number }) => {
  const I = ICONS[name] ?? Check;
  return <I size={size} strokeWidth={1.8} aria-hidden />;
};
const Head = ({ eyebrow, lines, lead, id }: { eyebrow: string; lines: string[]; lead?: string; id?: string }) => (
  <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
    <Eyebrow>{eyebrow}</Eyebrow>
    <div id={id}><SplitWords className={H2} lines={lines} /></div>
    {lead && <p className={LEAD}>{lead}</p>}
  </div>
);

export function CaseStudyDetail({ c, d }: { c: Case; d: CaseDetail }) {
  const others = CASES.filter((x) => x.slug !== c.slug).slice(0, 3);
  useEffect(() => {
    const base = 'https://rcm.affinitycore.co';
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', headline: `${d.practice}: ${c.title}`, description: d.summary, author: { '@type': 'Organization', name: 'AffinityCore Billers' }, url: `${base}/case-studies/${c.slug}/` },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' }, { '@type': 'ListItem', position: 2, name: 'Case studies', item: base + '/case-studies/' }, { '@type': 'ListItem', position: 3, name: c.specialty, item: `${base}/case-studies/${c.slug}/` }] },
        { '@type': 'FAQPage', mainEntity: d.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    });
    return () => setJsonLd(null);
  }, [c, d]);

  return (
    <main className="page csx [overflow-x:clip]">
      <Hero c={c} d={d} />
      <Facts d={d} />
      <section className={`csx-short ${SEC} [padding-top:8rem]!`} aria-label="In short">
        <div className="[display:grid] [grid-template-columns:24rem_minmax(0,_1fr)] [gap:2.4rem_4.8rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
          <p className={`${MONO} [color:var(--purple)] [padding-top:1rem]`}>/ In short</p>
          <p className="[font-weight:500] [font-size:3.2rem] [line-height:1.35] [letter-spacing:-0.06rem] [color:var(--ink-2)] [max-width:120rem] [text-wrap:pretty] [@media(max-width:_1099px)]:[font-size:2.4rem] [@media(max-width:_640px)]:[font-size:2rem]">{d.summary}</p>
        </div>
      </section>
      <section className={`csx-board ${SEC}`} aria-label="Before and after">
        <Head eyebrow="/ Before and after" lines={['Four numbers,', 'twelve months apart.']} />
        <div className="[margin-top:4rem]"><Board c={c} /></div>
      </section>
      <Challenge d={d} />
      <FoundFixed c={c} />
      <Approach d={d} />
      <NinetyDays c={c} />
      <Recovery d={d} />
      <Aging d={d} />
      <Results d={d} />
      <QuoteFold d={d} />
      <Team d={d} />
      <Used c={c} />
      <section className={`cs ${SEC}`}>
        <div className="[display:flex] [justify-content:space-between] [align-items:flex-end] [gap:2rem] [flex-wrap:wrap]">
          <Head eyebrow="/ More case studies" lines={['More results', 'from practices like yours.']} />
          <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.8rem] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--purple)]">All case studies <ArrowRight size={18} /></Link>
        </div>
        <div className="cs__grid [display:grid] [margin-top:4rem] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {others.map((x, i) => <CaseCard key={x.slug} c={x} k={i} />)}
        </div>
      </section>
      <Assessment source={`case:${c.slug}`} />
      <FAQ items={d.faqs} lines={['Questions about', 'this case.']} />
      <CTA eyebrow="/ Your practice next" lines={['Want numbers like these?', 'Start with a free baseline.']} />
    </main>
  );
}

/* ---------------- Hero ---------------- */
function Hero({ c, d }: { c: Case; d: CaseDetail }) {
  const off = useMotionOff();
  const h = d.hero;
  return (
    <section className="csx-hero [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6.4rem] [align-items:center] [padding:16.4rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem] [@media(max-width:_1099px)]:[gap:4rem]">
      <div className="[display:flex] [flex-direction:column] [gap:2.4rem]">
        <nav className={`${MONO} [display:flex] [align-items:center] [gap:1rem] [color:#636673] [font-size:max(1.3rem,13px)]!`} aria-label="Breadcrumb">
          <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.4rem] [color:var(--purple)]"><ChevronLeft size={15} /> Case studies</Link><span>/</span><span>{c.specialty}</span>
        </nav>
        <p className={`${MONO} [color:var(--purple)]`}>{c.tag} · {d.period}</p>
        <SplitWords as="h1" className="[font-weight:500] [font-size:6.12rem] [line-height:1.06] [letter-spacing:-0.18rem] [color:var(--ink-3)] [@media(max-width:_1099px)]:[font-size:4.2rem] [@media(max-width:_640px)]:[font-size:3.6rem]" lines={h.lines} bold={h.bold} animateNow />
        <motion.p className={`${LEAD} [max-width:60rem]`} initial={off ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>{h.sub}</motion.p>
        <div className="[display:flex] [flex-wrap:wrap] [gap:1.6rem] [align-items:center]">
          <Button>Get a free baseline</Button>
          <a href="#results" className="[display:inline-flex] [align-items:center] [gap:0.8rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)]">See the results <ArrowDown size={17} /></a>
        </div>
        <ul className="[list-style:none] [margin:1.6rem_0_0] [padding:2.4rem_0_0] [border-top:1px_solid_var(--lav-border)] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_480px)]:[grid-template-columns:minmax(0,_1fr)]">
          {h.stats.map(([v, l], i) => (
            <motion.li key={l} className="[display:flex] [flex-direction:column] [gap:0.4rem]" initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.5 + i * 0.08 }}>
              <b className="[font-weight:500] [font-size:3.6rem] [line-height:1.05] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap]">{v}</b>
              <span className="[font-size:max(1.5rem,14px)] [color:#6b6f7c]">{l}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      <motion.figure className="csx-hero__media [position:relative] [margin:0] [aspect-ratio:1_/_1.05] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_1099px)]:[aspect-ratio:4_/_3]"
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
        <img src={h.img} alt={h.alt} fetchPriority="high" className="[width:100%] [height:100%] [object-fit:cover] [object-position:55%_40%]" />
        <motion.div className="csx-hero__chip [position:absolute] [left:2.4rem] [bottom:2.4rem] [padding:2rem_2.4rem] [border-radius:2rem] [background:rgba(255,_255,_255,_0.95)] [box-shadow:0_2rem_5rem_rgba(25,_37,_51,_0.18)] [min-width:26rem]"
          initial={off ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.8 }}>
          <span className={`${MONO} [color:var(--purple)]`}>{h.chip[0]}</span>
          <b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:4.4rem] [line-height:1] [letter-spacing:-0.12rem] [color:var(--ink-2)]">{h.chip[1]}</b>
          <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]">{h.chip[2]}</span>
          <span className="[display:block] [margin-top:1.4rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb] [overflow:hidden]"><motion.i className="[display:block] [height:100%] [background:var(--grad-x)]" initial={off ? false : { width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1.4, ease: ease.out, delay: 1.1 }} /></span>
        </motion.div>
      </motion.figure>
    </section>
  );
}

/* ---------------- Key facts ---------------- */
function Facts({ d }: { d: CaseDetail }) {
  return (
    <section className="csx-facts container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:4rem]" aria-label="Key facts">
      <dl className="[display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [background:var(--panel)] [overflow:hidden] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
        {d.facts.map(([k, v]) => (
          <div key={k} className="[padding:2.4rem_2.8rem] [border-right:1px_solid_var(--lav-border)] [border-bottom:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:1.8rem_1.6rem]">
            <dt className={`${MONO} [color:#6b6f7c]`}>{k}</dt>
            <dd className="[margin:0.6rem_0_0] [font-size:max(1.7rem,15px)] [line-height:1.4] [color:var(--ink-2)] [font-weight:500]">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------- Challenge + where the money was stuck ---------------- */
function Challenge({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const ch = d.challenge;
  const total = ch.stuck.parts.reduce((s, [, n]) => s + n, 0);
  const [hot, setHot] = useState<number | null>(null);
  const shades = ['#6a41f9', '#8a6bff', '#a993ff', '#c6b8ff', '#ddd4ff'];
  return (
    <section id="challenge" className={`csx-ch ${SEC}`} aria-labelledby="csx-ch-t">
      <Head eyebrow="/ The challenge" lines={ch.lines} lead={ch.lead} id="csx-ch-t" />
      <div className="[margin-top:4.8rem] [display:grid] [grid-template-columns:minmax(0,_0.7fr)_minmax(0,_1.3fr)] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <img src={ch.img} alt={ch.alt} loading="lazy" className="[width:100%] [height:100%] [min-height:40rem] [object-fit:cover] [border-radius:2.4rem] [@media(max-width:_1099px)]:[min-height:0] [@media(max-width:_1099px)]:[aspect-ratio:16_/_9]" />
        <ul className="[list-style:none] [margin:0] [padding:0] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {ch.issues.map(([icon, h, b], i) => (
            <motion.li key={h} className="[padding:2.4rem] [border-radius:2rem] [border:1px_solid_var(--lav-border)] [background:#fff]"
              initial={off ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.05 }}>
              <span className="[display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><Ico name={icon} /></span>
              <b className="[display:block] [margin-top:1.6rem] [font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{h}</b>
              <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]">{b}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      {/* Where the money was stuck */}
      <div className="csx-ch__stuck [margin-top:2rem] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
        <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:baseline] [gap:1rem]">
          <b className="[font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">Where the {ch.stuck.total} was stuck</b>
          <span className={`${MONO} [color:#6b6f7c]`}>A/R over 90 days, by cause · $K</span>
        </div>
        <div className="[margin-top:2.4rem] [display:flex] [height:5.6rem] [border-radius:1.2rem] [overflow:hidden] [gap:0.3rem]" role="img" aria-label={ch.stuck.parts.map(([l, n]) => `${l} $${n}K`).join(', ')}>
          {ch.stuck.parts.map(([l, n], i) => (
            <motion.span key={l} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)}
              className="[display:grid] [place-items:center] [color:#fff] [font-size:max(1.4rem,13px)] [font-weight:600] [font-variant-numeric:tabular-nums] [transition:opacity_0.3s] [overflow:hidden] [white-space:nowrap]"
              style={{ background: shades[i % shades.length], color: i > 2 ? '#2b1f66' : '#fff', opacity: hot === null || hot === i ? 1 : 0.45 }}
              initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: n }} viewport={vp} transition={{ duration: 1.1, ease: ease.out, delay: i * 0.06 }}>
              ${n}K
            </motion.span>
          ))}
        </div>
        <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1.2rem_2.4rem]">
          {ch.stuck.parts.map(([l, n], i) => (
            <li key={l} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)} className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]">
              <i className="[width:1.2rem] [height:1.2rem] [border-radius:0.3rem]" style={{ background: shades[i % shades.length] }} aria-hidden />{l} <span className="[color:#6b6f7c] [font-variant-numeric:tabular-nums]">{Math.round((n / total) * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Found / fixed ---------------- */
function FoundFixed({ c }: { c: Case }) {
  const off = useMotionOff();
  return (
    <section className={`csx-ff ${SEC}`} aria-labelledby="csx-ff-t">
      <Head eyebrow="/ What we found, what we fixed" lines={['Three causes,', 'fixed at the source.']} id="csx-ff-t" />
      <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
        {c.challenge.map((p, i) => (
          <motion.li key={i} className="[display:grid] [grid-template-columns:minmax(0,_1fr)_4.8rem_minmax(0,_1.2fr)] [align-items:center] [gap:2.4rem] [padding:2.4rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_767px)]:[gap:1.6rem]"
            initial={off ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.06 }}>
            <div className="[padding-left:0.8rem]"><span className="[font-size:max(1.5rem,14px)] [font-weight:500] [color:#6b6f7c]">What we found</span><p className="[margin-top:0.6rem] [font-size:max(1.8rem,16px)] [line-height:1.5] [color:var(--ink-2)]">{p}</p></div>
            <span className="[display:grid] [place-items:center] [width:4.8rem] [height:4.8rem] [border-radius:50%] [background:var(--grad)] [color:#fff] [@media(max-width:_767px)]:[rotate:90deg]" aria-hidden><ArrowRight size={18} /></span>
            <div className="[padding:2.4rem] [border-radius:2rem] [background:var(--panel)]"><span className="[font-size:max(1.5rem,14px)] [font-weight:500] [color:var(--purple)]">What we fixed</span><b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:max(2rem,17px)] [color:var(--ink-2)]">{c.did[i]?.title}</b><p className="[margin-top:0.6rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:#4a4f63]">{c.did[i]?.body}</p></div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Approach ---------------- */
function Approach({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const a = d.approach;
  return (
    <section className={`csx-ap ${SEC}`} aria-labelledby="csx-ap-t">
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.9fr)_minmax(0,_1.1fr)] [gap:6.4rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="[position:sticky] [top:12rem] [display:flex] [flex-direction:column] [gap:3.2rem] [@media(max-width:_1099px)]:[position:static]">
          <Head eyebrow="/ The approach" lines={a.lines} lead={a.lead} id="csx-ap-t" />
          <img src={a.img} alt={a.alt} loading="lazy" className="[width:100%] [aspect-ratio:4_/_3] [object-fit:cover] [border-radius:2.4rem]" />
        </div>
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
          {a.streams.map(([icon, h, b, out], i) => (
            <motion.li key={h} className="[display:grid] [grid-template-columns:4.8rem_minmax(0,_1fr)] [gap:2rem] [padding:2.8rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [background:#fff] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem] [@media(max-width:_640px)]:[gap:1.4rem]"
              initial={off ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.04 }}>
              <span className="[display:grid] [place-items:center] [width:4.8rem] [height:4.8rem] [border-radius:1.4rem] [background:var(--grad)] [color:#fff]"><Ico name={icon} size={21} /></span>
              <div>
                <b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{h}</b>
                <p className="[margin-top:0.6rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:#4a4f63]">{b}</p>
                <span className="[margin-top:1.4rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:var(--panel)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]"><Check size={13} strokeWidth={3} className="[color:var(--purple)]" aria-hidden /> {out}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Recovery month by month ---------------- */
function Recovery({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const r = d.recovery;
  const [mode, setMode] = useState(0);
  const modes = ['Each month', 'Running total'];
  const max = Math.max(...r.months.map(([, n]) => n));
  let run = 0;
  const cum = r.months.map(([m, n]) => { run += n; return [m, run] as [string, number]; });
  const data = mode === 0 ? r.months : cum;
  const top = mode === 0 ? max : run;
  const fmt = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(2)}M` : `$${n}K`);
  return (
    <section id="results" className={`csx-rec ${SEC} [scroll-margin-top:10rem]`} aria-labelledby="csx-rec-t">
      <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:flex-end] [gap:2.4rem]">
        <Head eyebrow="/ The recovery" lines={r.lines} lead={r.lead} id="csx-rec-t" />
        <div role="tablist" aria-label="Chart view" className="[display:flex] [gap:0.4rem] [padding:0.4rem] [border-radius:999px] [border:1px_solid_var(--lav-border)] [background:#fff]">
          {modes.map((m, i) => (
            <button key={m} type="button" role="tab" aria-selected={i === mode} aria-controls="csx-rec-panel" tabIndex={i === mode ? 0 : -1} onClick={() => setMode(i)} onKeyDown={tabKeys(modes.length, i, setMode)}
              className={`[border:0] [cursor:pointer] [border-radius:999px] [padding:0.8rem_1.6rem] [font:inherit] [font-size:max(1.4rem,13px)] [transition:background_0.3s,color_0.3s] ${i === mode ? '[background:var(--purple)] [color:#fff]' : '[background:transparent] [color:#4a4f63]'}`}>{m}</button>
          ))}
        </div>
      </div>
      <div id="csx-rec-panel" role="tabpanel" className="[margin-top:4rem] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2rem_1.4rem]">
        <div className="[display:flex] [justify-content:space-between] [align-items:baseline] [gap:1rem]">
          <span className={`${MONO} [color:#6b6f7c]`}>Aged A/R recovered, {d.period}</span>
          <b className="[font-weight:500] [font-size:max(2.4rem,19px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{fmt(run)} total</b>
        </div>
        <div className="[margin-top:3.2rem] [display:flex] [align-items:flex-end] [gap:1rem] [height:30rem] [@media(max-width:_640px)]:[gap:0.4rem] [@media(max-width:_640px)]:[height:22rem]" role="img" aria-label={data.map(([m, n]) => `${m} ${fmt(n)}`).join(', ')}>
          {data.map(([m, n], i) => (
            <div key={m} className="[flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:flex-end] [gap:0.6rem] [height:100%] [min-width:0]">
              <span className="[font-size:max(1.2rem,10px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap] [@media(max-width:_640px)]:[display:none]">{fmt(n)}</span>
              <motion.span className={`[width:100%] [border-radius:0.8rem_0.8rem_0.3rem_0.3rem] ${n === max && mode === 0 ? '[background:var(--purple)]' : '[background:var(--grad)] [opacity:0.75]'}`}
                initial={off ? false : { height: 0 }} animate={{ height: `${(n / top) * 100}%` }} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.03 }} />
              <span className={`${MONO} [color:#6b6f7c] [font-size:max(1.1rem,9px)]!`}>{m}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- A/R aging before vs after ---------------- */
function Aging({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const a = d.aging;
  const shades = ['#6a41f9', '#8a6bff', '#b5a3ff', '#d9cffd', '#ece6ff'];
  const Row = ({ label, vals, k }: { label: string; vals: number[]; k: number }) => (
    <div>
      <span className={`${MONO} [color:#6b6f7c]`}>{label}</span>
      <div className="[margin-top:1rem] [display:flex] [height:5.2rem] [gap:0.3rem] [border-radius:1.2rem] [overflow:hidden]" role="img" aria-label={`${label}: ${a.buckets.map((b, i) => `${b} days ${vals[i]}%`).join(', ')}`}>
        {vals.map((v, i) => (
          <motion.span key={i} className="[display:grid] [place-items:center] [font-size:max(1.3rem,12px)] [font-weight:600] [white-space:nowrap] [overflow:hidden] [font-variant-numeric:tabular-nums]" style={{ background: shades[i], color: i < 2 ? '#fff' : '#2b1f66' }}
            initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: v }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: k * 0.2 + i * 0.05 }}>{v >= 6 ? `${v}%` : ''}</motion.span>
        ))}
      </div>
    </div>
  );
  return (
    <section className={`csx-age ${SEC}`} aria-labelledby="csx-age-t">
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [gap:6.4rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]">
        <Head eyebrow="/ A/R aging" lines={a.lines} lead={a.lead} id="csx-age-t" />
        <div className="[display:flex] [flex-direction:column] [gap:2.8rem] [padding:3.2rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_1.6rem]">
          <Row label="Before · January" vals={a.before} k={0} />
          <Row label="After · December" vals={a.after} k={1} />
          <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2rem]">
            {a.buckets.map((b, i) => <li key={b} className="[display:flex] [align-items:center] [gap:0.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]"><i className="[width:1.2rem] [height:1.2rem] [border-radius:0.3rem]" style={{ background: shades[i] }} aria-hidden />{b} days</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Results table ---------------- */
function Results({ d }: { d: CaseDetail }) {
  const r = d.results;
  return (
    <section className={`csx-res ${SEC}`} aria-labelledby="csx-res-t">
      <Head eyebrow="/ The results" lines={r.lines} lead={r.lead} id="csx-res-t" />
      <div className="[margin-top:4rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [overflow-x:auto]">
        <table className="[width:100%] [min-width:56rem] [border-collapse:collapse] [font-size:max(1.7rem,15px)] [font-variant-numeric:tabular-nums]">
          <thead className="[background:var(--panel)]">
            <tr>{['Metric', 'Before', 'After', 'Change'].map((h) => <th key={h} scope="col" className={`${MONO} [text-align:left] [font-weight:400] [color:#6b6f7c] [padding:2rem_2.8rem]`}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {r.rows.map(([m, b, a, ch]) => (
              <tr key={m} className="[border-top:1px_solid_var(--lav-border)]">
                <th scope="row" className="[text-align:left] [font-weight:500] [color:var(--ink-2)] [padding:2rem_2.8rem]">{m}</th>
                <td className="[padding:2rem_2.8rem] [color:#6b6f7c]">{b}</td>
                <td className="[padding:2rem_2.8rem] [color:var(--ink-2)] [font-weight:600]">{a}</td>
                <td className="[padding:2rem_2.8rem]"><span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.4rem_1.1rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-size:max(1.4rem,13px)] [font-weight:500]"><Check size={13} strokeWidth={3} aria-hidden />{ch}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="[margin-top:1.6rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">Illustrative figures. The practice name has been changed.</p>
    </section>
  );
}

/* ---------------- Quote ---------------- */
function QuoteFold({ d }: { d: CaseDetail }) {
  const q = d.quote;
  return (
    <section className={`csx-q ${SEC}`} aria-label="What the client said">
      <figure className="[margin:0] [display:grid] [grid-template-columns:minmax(0,_0.75fr)_minmax(0,_1.25fr)] [border-radius:3.2rem] [overflow:hidden] [background:linear-gradient(150deg,_#7a55ff_0%,_var(--purple)_45%,_#5430e6_100%)] [color:#fff] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <img src={q.img} alt={q.alt} loading="lazy" className="[width:100%] [height:100%] [min-height:44rem] [object-fit:cover] [@media(max-width:_1099px)]:[min-height:0] [@media(max-width:_1099px)]:[aspect-ratio:16_/_10]" />
        <div className="[display:flex] [flex-direction:column] [justify-content:center] [gap:3.2rem] [padding:6.4rem] [@media(max-width:_640px)]:[padding:3.2rem_2.4rem]">
          <Quote size={40} className="[color:rgba(255,_255,_255,_0.5)]" aria-hidden />
          <blockquote className="[font-weight:500] [font-size:3.6rem] [line-height:1.3] [letter-spacing:-0.06rem] [text-wrap:pretty] [@media(max-width:_1099px)]:[font-size:2.6rem] [@media(max-width:_640px)]:[font-size:2.2rem]">“{q.text}”</blockquote>
          <figcaption><b className="[display:block] [font-weight:500] [font-size:max(1.8rem,16px)]">{q.who}</b><span className="[display:block] [margin-top:0.4rem] [font-size:max(1.5rem,14px)] [color:rgba(255,_255,_255,_0.82)]">{q.role}</span></figcaption>
        </div>
      </figure>
    </section>
  );
}

/* ---------------- Team ---------------- */
function Team({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const t = d.team;
  return (
    <section className={`csx-team ${SEC}`} aria-labelledby="csx-team-t">
      <Head eyebrow="/ Who did the work" lines={t.lines} lead={t.lead} id="csx-team-t" />
      <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        {t.people.map(([img, n, role, line], i) => (
          <motion.li key={n} className="[display:grid] [grid-template-columns:9.6rem_minmax(0,_1fr)] [gap:2rem] [align-items:center] [padding:2.4rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [background:#fff]"
            initial={off ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.06 }}>
            <img src={img} alt={`${n}, ${role}`} loading="lazy" className="[width:9.6rem] [height:9.6rem] [border-radius:50%] [object-fit:cover] [background:#f1edff]" />
            <div>
              <b className="[display:block] [font-weight:500] [font-size:max(2rem,17px)] [color:var(--ink-2)]">{n}</b>
              <span className={`${MONO} [display:block] [margin-top:0.4rem] [color:var(--purple)]`}>{role}</span>
              <p className="[margin-top:0.8rem] [font-size:max(1.5rem,14px)] [line-height:1.5] [color:#4a4f63]">{line}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Services used ---------------- */
function Used({ c }: { c: Case }) {
  const items = c.services.map((s) => SERVICES.find((x) => x.slug === s)).filter(Boolean) as typeof SERVICES;
  return (
    <section className={`csx-used ${SEC}`} aria-labelledby="csx-used-t">
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [gap:4.8rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <Head eyebrow="/ Services used" lines={['The services', 'behind these numbers.']} id="csx-used-t" />
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column] [border-top:1px_solid_var(--lav-border)]">
          {items.map((s) => (
            <li key={s.slug} className="[border-bottom:1px_solid_var(--lav-border)]">
              <Link to={`/services/${s.slug}`} className="[display:flex] [justify-content:space-between] [align-items:center] [gap:2rem] [padding:2.4rem_0] [color:var(--ink-2)] [transition:padding_0.4s_cubic-bezier(.16,1,.3,1)] [&:hover]:[padding-left:1rem]">
                <span><b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)]">{s.name}</b><span className="[display:block] [margin-top:0.4rem] [font-size:max(1.6rem,15px)] [color:#4a4f63]">{s.line}</span></span>
                <ArrowUpRight size={20} className="[flex:none] [color:var(--purple)]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CaseStudyDetail;
