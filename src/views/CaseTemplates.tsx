'use client';
/**
 * Three case study detail templates for review (Dec 20 2026), from the case-studies research moodboard.
 * All three render the flagship case (`multi-specialty-group-aged-ar`) from the same data as the live page.
 *  A  The claim file   — facts pinned in a sticky rail, “today / with us” problem cards, one small chart per result.
 *  B  Before → after   — the page is one comparison: a month scrubber moves every number from January to December.
 *  C  In their words   — people first: the partner’s quote and portrait lead, editorial chapters, the team in faces.
 * Noindex preview routes: /design-system/case-study-a|b|c/. BEM blocks: ctpa, ctpb, ctpc. Figures are illustrative.
 */
import { useMemo, useState } from 'react';
import { motion, useMotionValue } from 'motion/react';
import {
  ArrowRight, Check, ChevronLeft, Quote, Users, MapPin, Stethoscope, MonitorSmartphone, CalendarRange, Briefcase,
  Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall, type LucideIcon,
} from 'lucide-react';
import { Button, SplitWords, SkinRange } from '../components/ui';
import { CTA, FAQ } from '../sections/Closing';
import { Assessment } from '../sections/Assessment';
import { Link } from '../router';
import { CASES, type Case } from '../data/insights';
import { CASE_DETAIL, type CaseDetail } from '../data/case-detail';
import { SERVICES } from '../data/services';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { CaseCard } from './CaseStudies';

const ICONS: Record<string, LucideIcon> = { Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall };
const Ico = ({ name, size = 19 }: { name: string; size?: number }) => { const I = ICONS[name] ?? Check; return <I size={size} strokeWidth={1.8} aria-hidden />; };

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H1 = '[font-weight:500] [font-size:6.12rem] [line-height:1.06] [letter-spacing:-0.18rem] [color:var(--ink-3)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:4.2rem] [@media(max-width:_640px)]:[font-size:3.6rem]';
const H2 = '[font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const H2S = '[font-weight:500] [font-size:4rem] [line-height:1.1] [letter-spacing:-0.1rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.2rem] [@media(max-width:_640px)]:[font-size:2.8rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const SMALL = '[font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]';
const CARD = '[border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [background:#fff]';

const SLUG = 'multi-specialty-group-aged-ar';
const useCase = () => {
  const c = CASES.find((x) => x.slug === SLUG)!;
  const d = CASE_DETAIL[SLUG];
  return { c, d, others: CASES.filter((x) => x.slug !== SLUG).slice(0, 3) };
};
const fact = (d: CaseDetail, k: string) => d.facts.find(([x]) => x === k)?.[1] ?? '';
const fmtK = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(2).replace(/\.?0+$/, '')}M` : `$${n}K`);

/* Breadcrumb in plain text (no mono capitals) */
const Crumb = ({ c }: { c: Case }) => (
  <nav aria-label="Breadcrumb" className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:#636673]">
    <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.4rem] [min-height:44px] [color:var(--purple)] [font-weight:500]"><ChevronLeft size={16} aria-hidden /> Case studies</Link>
    <span aria-hidden>/</span><span>{c.specialty}</span>
  </nav>
);

const More = ({ others, lines }: { others: Case[]; lines: string[] }) => (
  <section className={`cs ${SEC}`} aria-label="More case studies">
    <div className="[display:flex] [justify-content:space-between] [align-items:flex-end] [gap:2rem] [flex-wrap:wrap]">
      <SplitWords className={H2} lines={lines} />
      <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.8rem] [min-height:44px] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--purple)]">All case studies <ArrowRight size={18} aria-hidden /></Link>
    </div>
    <div className="cs__grid [display:grid] [margin-top:4rem] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
      {others.map((x, i) => <CaseCard key={x.slug} c={x} k={i} />)}
    </div>
  </section>
);

const Closing = ({ c, d }: { c: Case; d: CaseDetail }) => (
  <>
    <Assessment source={`case:${c.slug}`} />
    <FAQ items={d.faqs} lines={['Questions about', 'this case.']} />
    <CTA eyebrow="/ Your practice next" lines={['Want numbers like these?', 'Start with a free baseline.']} />
  </>
);

/* =====================================================================
 * A — The claim file
 * ===================================================================== */
export function CaseTemplateA() {
  const { c, d, others } = useCase();
  const off = useMotionOff();
  const h = d.hero;
  const FACTS: [LucideIcon, string][] = [
    [Users, fact(d, 'Providers')], [MapPin, fact(d, 'Locations')], [Stethoscope, fact(d, 'Specialties')], [MonitorSmartphone, `${fact(d, 'EHR')}`], [CalendarRange, d.period],
  ];
  const brief = d.brief ?? [d.challenge.lead, d.approach.lead, d.summary];
  const toc: [string, string][] = [['ctpa-problem', 'The problem'], ['ctpa-work', 'How we worked'], ['ctpa-results', 'The results'], ['ctpa-voice', 'In their words']];
  const used = c.services.map((s) => SERVICES.find((x) => x.slug === s)).filter(Boolean) as typeof SERVICES;
  return (
    <main className="page ctpa [overflow-x:clip]">
      {/* Hero */}
      <section className="ctpa__hero [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6.4rem] [align-items:center] [padding:16.4rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2.4rem]">
          <Crumb c={c} />
          <SplitWords as="h1" className={H1} lines={h.lines} bold={h.bold} animateNow />
          <p className={`${LEAD} [max-width:60rem]`}>{h.sub}</p>
          <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
            {FACTS.slice(0, 3).map(([I, v]) => <li key={v} className={`[display:flex] [align-items:center] [gap:0.8rem] ${SMALL}`}><I size={17} className="[color:var(--purple)] [flex:none]" aria-hidden />{v}</li>)}
          </ul>
          <ul className="[list-style:none] [margin:0.8rem_0_0] [padding:2.4rem_0_0] [border-top:1px_solid_var(--lav-border)] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_480px)]:[grid-template-columns:minmax(0,_1fr)]">
            {h.stats.map(([v, l]) => (
              <li key={l} className="[display:flex] [flex-direction:column] [gap:0.4rem]">
                <b className="[font-weight:500] [font-size:3.6rem] [line-height:1.05] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap]">{v}</b>
                <span className="[font-size:max(1.5rem,14px)] [color:#6b6f7c]">{l}</span>
              </li>
            ))}
          </ul>
        </div>
        <motion.figure className="[position:relative] [margin:0] [aspect-ratio:1_/_1] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_1099px)]:[aspect-ratio:4_/_3]"
          initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
          <img src={h.img} alt={h.alt} fetchPriority="high" className="[width:100%] [height:100%] [object-fit:cover] [object-position:55%_40%]" />
        </motion.figure>
      </section>

      {/* In short: problem / what we did / result */}
      <section className={`ctpa__brief ${SEC} [padding-top:6rem]!`} aria-label="In short">
        <ol className="[list-style:none] [margin:0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
          {(['The problem', 'What we did', 'The result'] as const).map((t, i) => (
            <li key={t} className="[padding:3.2rem] [border-left:1px_solid_var(--lav-border)] first:[border-left:0] [@media(max-width:_1099px)]:[border-left:0] [@media(max-width:_1099px)]:[border-top:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:first:[border-top:0] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
              <h2 className={`[font-weight:600] [font-size:max(1.7rem,15px)] ${i === 2 ? '[color:var(--purple)]' : '[color:var(--ink-2)]'}`}>{t}</h2>
              <p className={`[margin-top:0.8rem] [font-size:max(2rem,17px)] [line-height:1.45] [color:var(--ink-2)] [text-wrap:pretty]`}>{brief[i]}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* The file: sticky rail + chapters */}
      <div className={`ctpa__file ${SEC} [padding-top:10rem]! [display:grid] [grid-template-columns:34rem_minmax(0,_1fr)] [gap:8rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem] [@media(max-width:_1099px)]:[padding-top:6rem]!`}>
        <aside className="ctpa__rail [position:sticky] [top:11rem] [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_1099px)]:[position:static]" aria-label="Practice facts">
          <div className={`${CARD} [padding:2.8rem]`}>
            <b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{d.practice}</b>
            <span className={`[display:block] [margin-top:0.2rem] ${SMALL} [color:#6b6f7c]`}>{fact(d, 'Type')} · name changed</span>
            <dl className="[margin:2rem_0_0] [display:flex] [flex-direction:column] [gap:1.4rem]">
              {([[Users, 'Providers'], [MapPin, 'Locations'], [Stethoscope, 'Specialties'], [MonitorSmartphone, 'EHR'], [Briefcase, 'Engagement']] as [LucideIcon, string][]).map(([I, k]) => (
                <div key={k} className="[display:grid] [grid-template-columns:2rem_minmax(0,_1fr)] [gap:1rem]">
                  <I size={17} className="[margin-top:0.3rem] [color:var(--purple)]" aria-hidden />
                  <div><dt className="[font-size:max(1.4rem,13px)] [color:#6b6f7c]">{k}</dt><dd className="[margin:0.2rem_0_0] [font-size:max(1.6rem,15px)] [line-height:1.4] [color:var(--ink-2)]">{fact(d, k)}</dd></div>
                </div>
              ))}
            </dl>
            <div className="[margin-top:2.4rem] [padding-top:2rem] [border-top:1px_solid_var(--lav-border)]">
              <span className="[font-size:max(1.4rem,13px)] [color:#6b6f7c]">Services used</span>
              <ul className="[list-style:none] [margin:1rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.6rem]">
                {used.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="[display:inline-flex] [align-items:center] [min-height:36px] [padding:0_1.2rem] [border-radius:999px] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)] [&:hover]:[border-color:var(--purple)]">{s.name}</Link></li>)}
              </ul>
            </div>
          </div>
          <nav aria-label="On this page" className="[padding:1.2rem_0.8rem] [@media(max-width:_1099px)]:[display:none]">
            <span className="[display:block] [padding:0_1.2rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">On this page</span>
            <ul className="[list-style:none] [margin:0.8rem_0_0] [padding:0]">
              {toc.map(([id, t]) => <li key={id}><a href={`#${id}`} className="[display:flex] [align-items:center] [min-height:40px] [padding:0_1.2rem] [border-radius:1rem] [font-size:max(1.6rem,15px)] [color:var(--ink-2)] [&:hover]:[background:var(--panel)] [&:hover]:[color:var(--purple)]">{t}</a></li>)}
            </ul>
          </nav>
          <div className="[@media(max-width:_1099px)]:[display:none]"><Button block>Get a free baseline</Button></div>
        </aside>

        <div className="ctpa__story [display:flex] [flex-direction:column] [gap:12rem] [min-width:0] [@media(max-width:_1099px)]:[gap:8rem]">
          {/* The problem */}
          <section id="ctpa-problem" className="[scroll-margin-top:10rem]" aria-labelledby="ctpa-problem-t">
            <h2 id="ctpa-problem-t" className={H2S}>{d.challenge.lines.join(' ')}</h2>
            <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.challenge.lead}</p>
            <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
              {c.challenge.map((p, i) => (
                <motion.li key={p} className="[display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]"
                  initial={off ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.06 }}>
                  <div className="[padding:2.8rem] [background:#fff]">
                    <span className="[font-size:max(1.4rem,13px)] [font-weight:600] [color:#6b6f7c]">Before</span>
                    <p className="[margin-top:0.8rem] [font-size:max(1.8rem,16px)] [line-height:1.5] [color:var(--ink-2)]">{p}</p>
                  </div>
                  <div className="[padding:2.8rem] [background:var(--panel)] [border-left:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[border-left:0] [@media(max-width:_767px)]:[border-top:1px_solid_var(--lav-border)]">
                    <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:max(1.4rem,13px)] [font-weight:600] [color:var(--purple)]"><Check size={14} strokeWidth={3} aria-hidden /> With AffinityCore Billers</span>
                    <b className="[display:block] [margin-top:0.8rem] [font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{c.did[i]?.title}</b>
                    <p className={`[margin-top:0.6rem] ${SMALL}`}>{c.did[i]?.body}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
            <StuckBar d={d} />
          </section>

          {/* How we worked */}
          <section id="ctpa-work" className="[scroll-margin-top:10rem]" aria-labelledby="ctpa-work-t">
            <h2 id="ctpa-work-t" className={H2S}>{d.approach.lines.join(' ')}</h2>
            <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.approach.lead}</p>
            <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
              {d.approach.streams.map(([icon, t, b, out], i) => (
                <motion.li key={t} className={`${CARD} [padding:2.4rem] [display:flex] [flex-direction:column] [gap:1rem]`}
                  initial={off ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: (i % 2) * 0.06 }}>
                  <div className="[display:flex] [align-items:center] [gap:1.2rem]">
                    <span className="[flex:none] [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><Ico name={icon} size={18} /></span>
                    <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{t}</b>
                  </div>
                  <p className={SMALL}>{b}</p>
                  <span className="[margin-top:auto] [align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:var(--panel)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]"><Check size={13} strokeWidth={3} className="[color:var(--purple)]" aria-hidden /> {out}</span>
                </motion.li>
              ))}
            </ul>
          </section>

          {/* Results: one chart per number */}
          <section id="ctpa-results" className="[scroll-margin-top:10rem]" aria-labelledby="ctpa-results-t">
            <h2 id="ctpa-results-t" className={H2S}>Four numbers, each with its proof.</h2>
            <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.results.lead}</p>
            <div className="[margin-top:4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
              <ResultCard title="Aged A/R recovered" value={fmtK(d.recovery.months.reduce((s, [, n]) => s + n, 0))} note="Recovered each month, January to December"><MiniBars months={d.recovery.months} /></ResultCard>
              <ResultCard title="Days in A/R" value="58 → 31" note="Average days from claim to payment"><TwoBars a={c.before.ar} b={c.after.ar} max={65} unit=" days" /></ResultCard>
              <ResultCard title="Denial rate" value="11% → 4%" note="Each dot is 1 claim in 100"><DotPair a={c.before.denial} b={c.after.denial} /></ResultCard>
              <ResultCard title="A/R over 90 days" value={`${d.aging.before[3] + d.aging.before[4]}% → ${d.aging.after[3] + d.aging.after[4]}%`} note="Share of open A/R by age, in days"><AgingMini d={d} /></ResultCard>
            </div>
            <details className="ctpa__table [margin-top:1.2rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [&[open]_summary_svg]:[rotate:90deg]">
              <summary className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [min-height:6.4rem] [padding:0_2.8rem] [cursor:pointer] [list-style:none] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)] [&::-webkit-details-marker]:[display:none]">See every line, before and after <ArrowRight size={18} className="[color:var(--purple)] [transition:rotate_0.3s]" aria-hidden /></summary>
              <div className="[overflow-x:auto] [border-top:1px_solid_var(--lav-border)]">
                <table className="[width:100%] [min-width:52rem] [border-collapse:collapse] [font-size:max(1.6rem,15px)] [font-variant-numeric:tabular-nums]">
                  <thead className="[background:var(--panel)]"><tr>{['Metric', 'January', 'December', 'Change'].map((t) => <th key={t} scope="col" className="[text-align:left] [font-weight:500] [color:#636673] [padding:1.6rem_2.8rem]">{t}</th>)}</tr></thead>
                  <tbody>{d.results.rows.map(([m, b, a, ch]) => (
                    <tr key={m} className="[border-top:1px_solid_var(--lav-border)]"><th scope="row" className="[text-align:left] [font-weight:500] [color:var(--ink-2)] [padding:1.6rem_2.8rem]">{m}</th><td className="[padding:1.6rem_2.8rem] [color:#636673]">{b}</td><td className="[padding:1.6rem_2.8rem] [font-weight:600] [color:var(--ink-2)]">{a}</td><td className="[padding:1.6rem_2.8rem] [color:var(--purple)] [font-weight:500]">{ch}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            </details>
            <p className="[margin-top:1.2rem] [font-size:max(1.4rem,13px)] [color:#636673]">Illustrative figures. The practice name has been changed.</p>
          </section>

          {/* In their words */}
          <section id="ctpa-voice" className="[scroll-margin-top:10rem]" aria-label="In their words">
            <figure className="[margin:0] [display:grid] [grid-template-columns:20rem_minmax(0,_1fr)] [gap:3.2rem] [align-items:center] [padding:4rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.8rem_2rem]">
              <img src={d.quote.img} alt={d.quote.alt} loading="lazy" className="[width:20rem] [height:20rem] [border-radius:2rem] [object-fit:cover]" />
              <div>
                <Quote size={28} className="[color:var(--purple)]" aria-hidden />
                <blockquote className="[margin-top:1.2rem] [font-weight:500] [font-size:max(2.6rem,20px)] [line-height:1.35] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:pretty]">“{d.quote.text}”</blockquote>
                <figcaption className="[margin-top:2rem]"><b className="[font-weight:500] [color:var(--ink-2)]">{d.quote.who}</b><span className={`[display:block] ${SMALL}`}>{d.quote.role}</span></figcaption>
              </div>
            </figure>
            <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1.6rem_3.2rem]" aria-label="The team on the account">
              {d.team.people.map(([img, n, role]) => (
                <li key={n} className="[display:flex] [align-items:center] [gap:1.2rem]">
                  <img src={img} alt="" loading="lazy" className="[width:5.6rem] [height:5.6rem] [border-radius:50%] [object-fit:cover] [background:#f1edff]" />
                  <span><b className="[display:block] [font-weight:500] [color:var(--ink-2)]">{n}</b><span className={SMALL}>{role}</span></span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <More others={others} lines={['More results', 'from practices like yours.']} />
      <Closing c={c} d={d} />
    </main>
  );
}

function StuckBar({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const ch = d.challenge;
  const total = ch.stuck.parts.reduce((s, [, n]) => s + n, 0);
  const shades = ['#6a41f9', '#8a6bff', '#a993ff', '#c6b8ff', '#ddd4ff'];
  return (
    <div className="[margin-top:1.2rem] [padding:2.8rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem]">
      <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">Where the {ch.stuck.total} was stuck</b>
      <div className="[margin-top:2rem] [display:flex] [height:4.8rem] [border-radius:1.2rem] [overflow:hidden] [gap:0.3rem]" role="img" aria-label={ch.stuck.parts.map(([l, n]) => `${l} $${n}K`).join(', ')}>
        {ch.stuck.parts.map(([l, n], i) => (
          <motion.span key={l} className="[display:grid] [place-items:center] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap] [overflow:hidden] [font-variant-numeric:tabular-nums]" style={{ background: shades[i], color: i > 2 ? '#2b1f66' : '#fff' }}
            initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: n }} viewport={vp} transition={{ duration: 1.1, ease: ease.out, delay: i * 0.06 }}>${n}K</motion.span>
        ))}
      </div>
      <ul className="[list-style:none] [margin:1.6rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
        {ch.stuck.parts.map(([l, n], i) => <li key={l} className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]"><i className="[width:1.2rem] [height:1.2rem] [border-radius:0.3rem]" style={{ background: shades[i] }} aria-hidden />{l} <span className="[color:#636673]">{Math.round((n / total) * 100)}%</span></li>)}
      </ul>
    </div>
  );
}

function ResultCard({ title, value, note, children }: { title: string; value: string; note: string; children: React.ReactNode }) {
  return (
    <div className={`${CARD} [padding:2.8rem] [display:flex] [flex-direction:column] [gap:0.4rem] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem]`}>
      <span className="[font-size:max(1.5rem,14px)] [color:#636673]">{title}</span>
      <b className="[font-weight:500] [font-size:4rem] [line-height:1.1] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{value}</b>
      <div className="[margin-top:2rem] [min-height:12rem] [display:flex] [flex-direction:column] [justify-content:flex-end]">{children}</div>
      <span className="[margin-top:1.4rem] [font-size:max(1.4rem,13px)] [color:#636673]">{note}</span>
    </div>
  );
}

function MiniBars({ months }: { months: [string, number][] }) {
  const off = useMotionOff();
  const max = Math.max(...months.map(([, n]) => n));
  return (
    <div className="[display:flex] [align-items:flex-end] [gap:0.5rem] [height:12rem]" role="img" aria-label={months.map(([m, n]) => `${m} $${n}K`).join(', ')}>
      {months.map(([m, n], i) => (
        <div key={m} className="[flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:flex-end] [gap:0.6rem] [height:100%]">
          <motion.span className={`[width:100%] [border-radius:0.5rem_0.5rem_0.2rem_0.2rem] ${n === max ? '[background:var(--purple)]' : '[background:#c9bbff]'}`}
            initial={off ? false : { height: 0 }} whileInView={{ height: `${(n / max) * 80}%` }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.03 }} />
          <span className="[font-size:12px] [color:#636673]" aria-hidden>{m[0]}</span>
        </div>
      ))}
    </div>
  );
}

function TwoBars({ a, b, max, unit }: { a: number; b: number; max: number; unit: string }) {
  const off = useMotionOff();
  return (
    <div className="[display:flex] [flex-direction:column] [gap:1.4rem]">
      {([['January', a, '#d6ccfb'], ['December', b, 'var(--purple)']] as [string, number, string][]).map(([l, v, bg], i) => (
        <div key={l} className="[display:grid] [grid-template-columns:9rem_minmax(0,_1fr)] [align-items:center] [gap:1.2rem]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{l}</span>
          <div className="[height:3.2rem] [border-radius:0.8rem] [background:#f4f1fe] [overflow:hidden]">
            <motion.span className="[display:flex] [align-items:center] [justify-content:flex-end] [height:100%] [padding-right:1rem] [border-radius:0.8rem] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap]" style={{ background: bg, color: i ? '#fff' : '#2b1f66' }}
              initial={off ? false : { width: 0 }} whileInView={{ width: `${(v / max) * 100}%` }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: i * 0.15 }}>{v}{unit}</motion.span>
          </div>
        </div>
      ))}
    </div>
  );
}

function DotPair({ a, b }: { a: number; b: number }) {
  const Grid = ({ n, label, on }: { n: number; label: string; on: string }) => (
    <div className="[flex:1] [min-width:0] [max-width:16rem]">
      <div className="[display:grid] [grid-template-columns:repeat(10,_1fr)] [gap:0.3rem]" role="img" aria-label={`${label}: ${n} denied claims in 100`}>
        {Array.from({ length: 100 }, (_, i) => <i key={i} className="[aspect-ratio:1] [border-radius:50%]" style={{ background: i < n ? on : '#ebe6fb' }} />)}
      </div>
      <span className="[display:block] [margin-top:0.8rem] [font-size:max(1.4rem,13px)] [color:#636673]">{label}: {n} in 100</span>
    </div>
  );
  return <div className="[display:flex] [gap:2.4rem]"><Grid n={a} label="January" on="#a993ff" /><Grid n={b} label="December" on="var(--purple)" /></div>;
}

function AgingMini({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const a = d.aging;
  const shades = ['#ece6ff', '#d9cffd', '#b5a3ff', '#8a6bff', '#6a41f9'];
  return (
    <div className="[display:flex] [flex-direction:column] [gap:1.2rem]">
      {([['January', a.before], ['December', a.after]] as [string, number[]][]).map(([l, vals], k) => (
        <div key={l} className="[display:grid] [grid-template-columns:9rem_minmax(0,_1fr)] [align-items:center] [gap:1.2rem]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{l}</span>
          <div className="[display:flex] [height:3.2rem] [gap:0.2rem] [border-radius:0.8rem] [overflow:hidden]" role="img" aria-label={`${l}: ${a.buckets.map((bk, i) => `${bk} days ${vals[i]}%`).join(', ')}`}>
            {vals.map((v, i) => <motion.span key={i} style={{ background: shades[i] }} initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: v }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: k * 0.15 + i * 0.04 }} />)}
          </div>
        </div>
      ))}
      <ul className="[list-style:none] [margin:0.4rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.6rem_1.4rem]">
        {a.buckets.map((bk, i) => <li key={bk} className="[display:flex] [align-items:center] [gap:0.5rem] [font-size:12px] [color:#4a4f63]"><i className="[width:1rem] [height:1rem] [border-radius:0.2rem]" style={{ background: shades[i] }} aria-hidden />{bk}</li>)}
      </ul>
    </div>
  );
}

/* =====================================================================
 * B — Before → after
 * ===================================================================== */
type Metric = { label: string; a: number; b: number; fmt: (v: number) => string; better: 'down' | 'up' };
export function CaseTemplateB() {
  const { c, d, others } = useCase();
  const months = d.recovery.months;
  const total = months.reduce((s, [, n]) => s + n, 0);
  const cum = useMemo(() => { let r = 0; return [0, ...months.map(([, n]) => (r += n))]; }, [months]);
  const [m, setM] = useState(12);
  const f = useMotionValue(1);
  const p = cum[m] / total; // progress follows the money actually recovered
  const METRICS: Metric[] = [
    { label: 'Days in A/R', a: 58, b: 31, fmt: (v) => `${Math.round(v)}`, better: 'down' },
    { label: 'Denial rate', a: 11.4, b: 4.2, fmt: (v) => `${v.toFixed(1)}%`, better: 'down' },
    { label: 'Clean claim rate', a: 84, b: 97, fmt: (v) => `${Math.round(v)}%`, better: 'up' },
    { label: 'A/R over 90 days', a: 37, b: 10, fmt: (v) => `${Math.round(v)}%`, better: 'down' },
  ];
  const label = m === 0 ? 'January, before we started' : `End of ${months[m - 1][0]}${m === 12 ? ', twelve months in' : ''}`;
  return (
    <main className="page ctpb [overflow-x:clip]">
      <section className="ctpb__hero [padding:16.4rem_var(--gutter)_0] [@media(max-width:_1099px)]:[padding:12rem_2rem_0]">
        <Crumb c={c} />
        <SplitWords as="h1" className={`${H1} [margin-top:2.4rem] [max-width:110rem]`} lines={d.hero.lines} bold={d.hero.bold} animateNow />
        <p className={`${LEAD} [margin-top:2rem] [max-width:72rem]`}>{d.hero.sub}</p>

        {/* The scrubber: one control moves every number on the page */}
        <div className="ctpb__board [margin-top:5.6rem] [border-radius:3.2rem] [background:linear-gradient(150deg,_#7a55ff_0%,_var(--purple)_45%,_#5430e6_100%)] [color:#fff] [padding:4rem] [@media(max-width:_640px)]:[padding:2.8rem_2rem]">
          <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:flex-end] [gap:2rem]">
            <div>
              <span className="[font-size:max(1.5rem,14px)] [color:rgba(255,_255,_255,_0.82)]" aria-live="polite">{label}</span>
              <b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:7.2rem] [line-height:1] [letter-spacing:-0.2rem] [font-variant-numeric:tabular-nums] [@media(max-width:_640px)]:[font-size:4.8rem]">{fmtK(cum[m])}</b>
              <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.6rem,15px)] [color:rgba(255,_255,_255,_0.88)]">aged A/R recovered, of {d.challenge.stuck.total} over 90 days</span>
            </div>
            <div className="[display:flex] [flex-wrap:wrap] [gap:0.6rem]">
              {[0, 3, 6, 12].map((k) => (
                <button key={k} type="button" onClick={() => { setM(k); f.set(k / 12); }} aria-pressed={m === k}
                  className={`[min-height:44px] [padding:0_1.6rem] [white-space:nowrap] [border-radius:999px] [@media(max-width:_640px)]:[padding:0_1.2rem] [border:1px_solid_rgba(255,_255,_255,_0.4)] [font:inherit] [font-size:max(1.4rem,13px)] [cursor:pointer] ${m === k ? '[background:#fff] [color:var(--purple)]' : '[background:transparent] [color:#fff]'}`}>{k === 0 ? 'Before' : `Month ${k}`}</button>
              ))}
            </div>
          </div>
          <SkinRange className="[margin-top:3.2rem]" f={f} size="2.8rem" track="rgba(255, 255, 255, 0.22)" fill="#fff" thumb="#d7ccff" ring="#fff" shadow="0 0.6rem 1.6rem rgba(20, 0, 90, 0.35)">
            <input type="range" min={0} max={12} step={1} value={m} aria-label="Month of the engagement" aria-valuetext={label}
              onChange={(e) => { const v = Number(e.target.value); setM(v); f.set(v / 12); }} />
          </SkinRange>
          <div className="[display:flex] [justify-content:space-between] [margin-top:0.8rem] [font-size:12px] [color:rgba(255,_255,_255,_0.82)]" aria-hidden><span>Jan</span><span>Jun</span><span>Dec</span></div>
          <ul className="[list-style:none] [margin:3.2rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
            {METRICS.map((x) => {
              const v = x.a + (x.b - x.a) * p;
              return (
                <li key={x.label} className="[padding:2.4rem] [border-radius:2rem] [background:#fff] [color:var(--ink-2)] [@media(max-width:_640px)]:[padding:1.8rem_1.6rem]">
                  <span className="[font-size:max(1.5rem,14px)] [color:#636673]">{x.label}</span>
                  <b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:4rem] [line-height:1] [letter-spacing:-0.1rem] [font-variant-numeric:tabular-nums] [@media(max-width:_640px)]:[font-size:3rem]">{x.fmt(v)}</b>
                  <span className="[display:block] [margin-top:1rem] [font-size:max(1.4rem,13px)] [color:#636673]">Before: {x.fmt(x.a)}</span>
                  <span className="[display:block] [margin-top:0.8rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb] [overflow:hidden]"><i className="[display:block] [height:100%] [background:var(--grad-x)] [transition:width_0.4s]" style={{ width: `${p * 100}%` }} /></span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Each problem as two states */}
      <section className={`ctpb__pairs ${SEC}`} aria-labelledby="ctpb-pairs-t">
        <div id="ctpb-pairs-t"><SplitWords as="h2" className={H2} lines={['Three problems,', 'two states each.']} /></div>
        <div className="[margin-top:4rem] [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:0_2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          <p className="[padding:0_0_1.6rem] [font-weight:600] [font-size:max(1.7rem,15px)] [color:#636673] [@media(max-width:_767px)]:[display:none]">January</p>
          <p className="[padding:0_0_1.6rem] [font-weight:600] [font-size:max(1.7rem,15px)] [color:var(--purple)] [@media(max-width:_767px)]:[display:none]">December</p>
          {c.challenge.map((pr, i) => (
            <div key={pr} className="[display:contents]">
              <div className="[padding:3.2rem_0] [border-top:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[padding-bottom:1.2rem]">
                <span className="[display:none] [font-weight:600] [font-size:max(1.4rem,13px)] [color:#636673] [@media(max-width:_767px)]:[display:block]">January</span>
                <p className="[font-size:max(2rem,17px)] [line-height:1.45] [color:#4a4f63]">{pr}</p>
              </div>
              <div className="[padding:3.2rem_0] [border-top:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[border-top:0] [@media(max-width:_767px)]:[padding-top:0]">
                <span className="[display:none] [font-weight:600] [font-size:max(1.4rem,13px)] [color:var(--purple)] [@media(max-width:_767px)]:[display:block]">December</span>
                <b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{c.did[i]?.title}</b>
                <p className={`[margin-top:0.6rem] ${SMALL}`}>{c.did[i]?.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The ledger */}
      <section className={`ctpb__ledger ${SEC}`} aria-labelledby="ctpb-ledger-t">
        <div className="[display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [gap:6.4rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]">
          <div className="[position:sticky] [top:12rem] [@media(max-width:_1099px)]:[position:static]">
            <h2 id="ctpb-ledger-t" className={H2S}>The whole ledger, January against December.</h2>
            <p className={`${LEAD} [margin-top:1.6rem]`}>{d.results.lead}</p>
            <p className="[margin-top:1.6rem] [font-size:max(1.4rem,13px)] [color:#636673]">Illustrative figures. The practice name has been changed.</p>
          </div>
          <ul className="[list-style:none] [margin:0] [padding:0] [border-top:1px_solid_var(--lav-border)]">
            {d.results.rows.map(([name, b, a, ch]) => (
              <li key={name} className="[display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [gap:0.8rem_2rem] [padding:2.4rem_0] [border-bottom:1px_solid_var(--lav-border)]">
                <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{name}</b>
                <span className="[justify-self:end] [padding:0.3rem_1rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap]">{ch}</span>
                <span className="[grid-column:1_/_-1] [display:flex] [align-items:baseline] [gap:1.2rem] [font-variant-numeric:tabular-nums]">
                  <span className="[font-size:max(2rem,17px)] [color:#636673] [text-decoration:line-through] [text-decoration-color:#c9bbff]">{b}</span>
                  <ArrowRight size={16} className="[color:var(--purple)] [flex:none]" aria-label="to" />
                  <span className="[font-weight:500] [font-size:3.2rem] [letter-spacing:-0.06rem] [color:var(--ink-2)]">{a}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <More others={others} lines={['More before-and-afters', 'from practices like yours.']} />
      <Assessment source={`case:${c.slug}`} />
      <FAQ items={d.faqs} lines={['Questions about', 'this case.']} />
      <CTA eyebrow="/ Your practice next" lines={['Get your own before.', 'Free, in your own numbers.']} />
    </main>
  );
}

/* =====================================================================
 * C — The practice, in their words
 * ===================================================================== */
export function CaseTemplateC() {
  const { c, d, others } = useCase();
  const off = useMotionOff();
  const q = d.quote;
  const total = d.recovery.months.reduce((s, [, n]) => s + n, 0);
  return (
    <main className="page ctpc [overflow-x:clip]">
      <section className="ctpc__hero [display:grid] [grid-template-columns:minmax(0,_0.85fr)_minmax(0,_1.15fr)] [gap:6.4rem] [align-items:center] [padding:15rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem] [@media(max-width:_1099px)]:[gap:3.2rem]">
        <motion.figure className="[margin:0] [position:relative] [aspect-ratio:4_/_5] [border-radius:3.2rem] [overflow:hidden] [@media(max-width:_1099px)]:[aspect-ratio:4_/_3] [@media(max-width:_1099px)]:[order:2]"
          initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.15 }}>
          <img src={q.img} alt={q.alt} fetchPriority="high" className="[width:100%] [height:100%] [object-fit:cover] [object-position:50%_30%]" />
          <figcaption className="[position:absolute] [left:2rem] [bottom:2rem] [padding:1.4rem_1.8rem] [border-radius:1.6rem] [background:rgba(255,_255,_255,_0.94)] [color:var(--ink-2)]">
            <b className="[display:block] [font-weight:500]">{q.who}</b><span className="[font-size:max(1.4rem,13px)] [color:#3d4152]">{q.role}</span>
          </figcaption>
        </motion.figure>
        <div className="[display:flex] [flex-direction:column] [gap:2.8rem]">
          <Crumb c={c} />
          <Quote size={40} className="[color:var(--purple)]" aria-hidden />
          <blockquote className="[font-weight:500] [font-size:4.8rem] [line-height:1.15] [letter-spacing:-0.12rem] [color:var(--ink-3)] [text-wrap:pretty] [@media(max-width:_1099px)]:[font-size:3.4rem] [@media(max-width:_640px)]:[font-size:2.8rem]">“{q.text}”</blockquote>
          <h1 className="[font-weight:500] [font-size:max(2.2rem,18px)] [line-height:1.4] [color:var(--ink-2)] [max-width:60rem]">{d.practice}: {c.title}</h1>
          <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem]">
            {d.hero.stats.map(([v, l]) => <li key={l} className="[display:inline-flex] [align-items:baseline] [gap:0.8rem] [padding:1rem_1.6rem] [border-radius:999px] [background:var(--panel)] [border:1px_solid_var(--lav-border)]"><b className="[font-weight:600] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{v}</b><span className={SMALL}>{l}</span></li>)}
          </ul>
        </div>
      </section>

      {/* Chapter: where they started */}
      <Chapter title="Where they started" lines={['Two billers left.', 'The A/R kept aging.']} img={d.challenge.img} alt={d.challenge.alt} lead={d.challenge.lead}>
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column]">
          {d.challenge.issues.map(([icon, t, b]) => (
            <li key={t} className="[display:grid] [grid-template-columns:4rem_minmax(0,_1fr)] [gap:1.6rem] [padding:2rem_0] [border-top:1px_solid_var(--lav-border)]">
              <span className="[display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><Ico name={icon} size={18} /></span>
              <div><b className="[display:block] [font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{t}</b><p className={`[margin-top:0.4rem] ${SMALL}`}>{b}</p></div>
            </li>
          ))}
        </ul>
      </Chapter>

      {/* Numbers band */}
      <section className={`ctpc__numbers ${SEC}`} aria-labelledby="ctpc-num-t">
        <div className="[padding:6.4rem] [border-radius:3.2rem] [background:var(--navy)] [color:#fff] [@media(max-width:_640px)]:[padding:3.6rem_2.4rem]">
          <h2 id="ctpc-num-t" className="[font-weight:500] [font-size:max(2rem,17px)] [color:rgba(255,_255,_255,_0.82)]">Twelve months later</h2>
          <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:3.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
            {d.hero.stats.map(([v, l]) => (
              <li key={l} className="[border-top:1px_solid_rgba(255,_255,_255,_0.2)] [padding-top:2.4rem]">
                <b className="[display:block] [font-weight:500] [font-size:7.2rem] [line-height:1] [letter-spacing:-0.2rem] [font-variant-numeric:tabular-nums] [white-space:nowrap] [@media(max-width:_1099px)]:[font-size:5.2rem]">{v}</b>
                <span className="[display:block] [margin-top:1rem] [font-size:max(1.7rem,15px)] [color:rgba(255,_255,_255,_0.85)]">{l}</span>
              </li>
            ))}
          </ul>
          <p className="[margin-top:4rem] [max-width:80rem] [font-size:max(1.8rem,16px)] [line-height:1.6] [color:rgba(255,_255,_255,_0.88)]">{d.recovery.lead} {fmtK(total)} in total.</p>
        </div>
      </section>

      {/* Chapter: what changed */}
      <Chapter title="What changed" lines={['One owner for', 'every stuck claim.']} img={d.approach.img} alt={d.approach.alt} lead={d.approach.lead} flip>
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column]">
          {d.approach.streams.map(([, t, b, out]) => (
            <li key={t} className="[padding:2rem_0] [border-top:1px_solid_var(--lav-border)]">
              <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:baseline] [gap:0.6rem_1.6rem]"><b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{t}</b><span className="[font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--purple)]">{out}</span></div>
              <p className={`[margin-top:0.4rem] ${SMALL}`}>{b}</p>
            </li>
          ))}
        </ul>
      </Chapter>

      {/* The people */}
      <section className={`ctpc__team ${SEC}`} aria-labelledby="ctpc-team-t">
        <h2 id="ctpc-team-t" className={H2}>The people on the account.</h2>
        <p className={`${LEAD} [margin-top:1.6rem] [max-width:60rem]`}>{d.team.lead}</p>
        <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:3.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {d.team.people.map(([img, n, role, line], i) => (
            <motion.li key={n} className="[display:flex] [flex-direction:column]" initial={off ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.08 }}>
              <div className="[aspect-ratio:1] [max-width:26rem] [border-radius:50%] [overflow:hidden] [background:linear-gradient(160deg,_#efeaff,_#dcd2ff)]"><img src={img} alt={`${n}, ${role}`} loading="lazy" className="[width:100%] [height:100%] [object-fit:cover] [object-position:50%_20%]" /></div>
              <b className="[margin-top:1.6rem] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{n}</b>
              <span className="[font-size:max(1.5rem,14px)] [color:var(--purple)] [font-weight:500]">{role}</span>
              <p className={`[margin-top:0.6rem] ${SMALL}`}>{line}</p>
            </motion.li>
          ))}
        </ul>
        <p className="[margin-top:2.4rem] [font-size:max(1.4rem,13px)] [color:#636673]">Illustrative story. The practice name and quote are placeholders until the client approves a real one.</p>
      </section>

      <More others={others} lines={['More practices,', 'in their own words.']} />
      <Closing c={c} d={d} />
    </main>
  );
}

function Chapter({ title, lines, img, alt, lead, flip, children }: { title: string; lines: string[]; img: string; alt: string; lead: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <section className={`ctpc__ch ${SEC}`} aria-label={title}>
      <div className="[display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6.4rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]">
        <div className={`[position:sticky] [top:12rem] [@media(max-width:_1099px)]:[position:static] ${flip ? '[order:2] [@media(max-width:_1099px)]:[order:0]' : ''}`}>
          <img src={img} alt={alt} loading="lazy" className="[width:100%] [aspect-ratio:4_/_5] [object-fit:cover] [border-radius:3.2rem] [@media(max-width:_1099px)]:[aspect-ratio:16_/_10]" />
        </div>
        <div>
          <span className="[font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)]">{title}</span>
          <SplitWords as="h2" className={`${H2} [margin-top:1.2rem]`} lines={lines} />
          <p className={`${LEAD} [margin-top:2rem] [margin-bottom:3.2rem]`}>{lead}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

/* Picker shown above each preview so reviewers can switch templates */
export function TemplateSwitch({ on }: { on: 'a' | 'b' | 'c' }) {
  const T: ['a' | 'b' | 'c', string][] = [['a', 'The claim file'], ['b', 'Before → after'], ['c', 'In their words']];
  return (
    <nav aria-label="Case study templates" className="ctp__switch [position:fixed] [z-index:60] [left:50%] [bottom:2rem] [translate:-50%_0] [display:flex] [gap:0.4rem] [padding:0.6rem] [border-radius:999px] [background:rgba(17,_22,_69,_0.92)] [box-shadow:0_1.6rem_4rem_rgba(17,_22,_69,_0.3)] [@media(max-width:_640px)]:[bottom:1rem]">
      {T.map(([k, l]) => (
        <Link key={k} to={`/design-system/case-study-${k}`} aria-current={k === on ? 'page' : undefined}
          className={`[display:inline-flex] [align-items:center] [min-height:44px] [padding:0_1.8rem] [border-radius:999px] [font-size:max(1.5rem,13px)] [white-space:nowrap] [@media(max-width:_640px)]:[padding:0_1.4rem] ${k === on ? '[background:#fff] [color:var(--purple)] [font-weight:600]' : '[color:#fff]'}`}>{k.toUpperCase()}<span className="[@media(max-width:_640px)]:[display:none]">&nbsp;·&nbsp;{l}</span><span className="[display:none] [@media(max-width:_640px)]:[display:inline]">&nbsp;template</span></Link>
      ))}
    </nav>
  );
}

export function CaseTemplatePage({ t }: { t: 'a' | 'b' | 'c' }) {
  return (
    <>
      {t === 'a' ? <CaseTemplateA /> : t === 'b' ? <CaseTemplateB /> : <CaseTemplateC />}
      <TemplateSwitch on={t} />
    </>
  );
}

