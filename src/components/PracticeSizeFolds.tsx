'use client';
/**
 * Practice-size folds added from the Dec 2026 competitor research (docs: "Practice size pages: competitor gap research").
 *  PszFacts   – "Built for" chips + three third-party figures with their source (under In short).
 *  PszReport  – sample monthly report: claim speed, A/R aging, denials (+ by site on the large page). Tabs, tabKeys.
 *  PszTerms   – how patient data is protected + the terms in the contract.
 *  PszGroup   – large page only: what happens when the group adds a provider, opens a site or buys a practice; governance.
 * Numbers in the report are illustrative (labelled). BEM blocks: psz-facts, psz-rep, psz-terms, psz-grp.
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ShieldCheck, Lock, ScrollText, FileSignature, GraduationCap, Scale, UserPlus, Building2, Handshake } from 'lucide-react';
import { Eyebrow, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { tabKeys } from './tabKeys';
import type { PracticeSize } from '../data/practice-size';

const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,11px)] [letter-spacing:0.08em] [text-transform:uppercase]';
const H2S = 'h-56 [font-weight:500] [font-size:4.8rem] [line-height:1.06] [letter-spacing:-0.12rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';

/* ------------------------------------------------------------------ */
/* Built for + sourced figures                                         */
/* ------------------------------------------------------------------ */
export function PszFacts({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  return (
    <section className="psz-facts container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:4.8rem]" aria-label="Who this is for and the numbers behind it">
      <div className="[display:grid] [grid-template-columns:24rem_minmax(0,_1fr)] [gap:2.4rem_4.8rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <p className={`${MONO} [color:var(--purple)]`}>/ Built for</p>
        <ul className="psz-facts__for [list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.8rem]">
          {p.builtFor.map((b) => (
            <li key={b} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.8rem_1.4rem] [border-radius:999px] [border:1px_solid_var(--lav-border)] [background:#fff] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]">
              <Check size={14} strokeWidth={2.6} className="[color:var(--purple)]" aria-hidden />{b}
            </li>
          ))}
        </ul>
      </div>
      <ul className="psz-facts__nums [list-style:none] [margin:4.8rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border-top:1px_solid_#ebe7f5] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
        {p.facts.map(([v, l, src], i) => (
          <motion.li key={l} className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding:3.2rem_3.2rem_0_0] [@media(max-width:_767px)]:[padding:2.4rem_0_0]"
            initial={off ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.08 }}>
            <b className="[font-weight:500] [font-size:4.4rem] [line-height:1] [letter-spacing:-0.12rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{v}</b>
            <span className="[font-size:max(1.6rem,15px)] [line-height:1.45] [color:#4a4f63] [max-width:34ch]">{l}</span>
            <small className={`${MONO} [margin-top:0.4rem] [color:#8a8fa0] [font-size:max(1.1rem,11px)]!`}>Source: {src}</small>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sample monthly report                                               */
/* ------------------------------------------------------------------ */
type View = 'speed' | 'aging' | 'denials' | 'sites';
export function PszReport({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  const r = p.report;
  const views: [View, string][] = [['speed', 'Claim speed'], ['aging', 'A/R aging'], ['denials', 'Denials'], ...(r.sites ? [['sites', 'By site'] as [View, string]] : [])];
  const [k, setK] = useState(0);
  const v = views[k][0];
  const maxDen = Math.max(...r.denials.map(([, n]) => n));
  return (
    <section id="report" className="psz-rep [scroll-margin-top:10rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="psz-rep-t">
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [gap:6.4rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
          <Eyebrow>/ Reporting</Eyebrow>
          <div id="psz-rep-t"><SplitWords className={H2S} lines={r.lines} /></div>
          <p className={LEAD}>{r.lead}</p>
          <ul className="[list-style:none] [margin:1.6rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
            {['How fast a visit becomes a paid claim', 'How old your unpaid claims are', 'How many claims are denied, and why'].map((t) => (
              <li key={t} className="[display:flex] [gap:1.2rem] [align-items:flex-start] [font-size:max(1.7rem,15px)] [line-height:1.5] [color:var(--ink-2)]">
                <span className="[flex:none] [display:grid] [place-items:center] [width:2.4rem] [height:2.4rem] [margin-top:0.1rem] [border-radius:50%] [background:#f1edff] [color:var(--purple)]" aria-hidden><Check size={13} strokeWidth={3} /></span>{t}
              </li>
            ))}
          </ul>
        </div>

        <div className="psz-rep__card [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [padding:3.2rem] [@media(max-width:_640px)]:[padding:2rem]">
          <div className="[display:flex] [flex-wrap:wrap] [align-items:baseline] [justify-content:space-between] [gap:0.8rem_2rem]">
            <div>
              <span className={`${MONO} [color:var(--purple)]`}>{p.slug === 'large' ? 'Weekly report · Week 47' : 'Monthly report · Nov'}</span>
              <b className="[display:block] [margin-top:0.4rem] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{r.name}</b>
            </div>
            <span className={`${MONO} [color:#8a8fa0]`}>Sample numbers</span>
          </div>

          <div role="tablist" aria-label="Report view" className="psz-rep__tabs [margin-top:2.4rem] [display:flex] [flex-wrap:wrap] [gap:0.4rem] [padding:0.4rem] [border-radius:999px] [background:#fff] [border:1px_solid_var(--lav-border)] [width:fit-content] [max-width:100%]">
            {views.map(([id, label], i) => (
              <button key={id} type="button" role="tab" id={`psz-rep-tab-${id}`} aria-selected={i === k} aria-controls="psz-rep-panel" tabIndex={i === k ? 0 : -1}
                onClick={() => setK(i)} onKeyDown={tabKeys(views.length, i, setK)}
                className={`[border:0] [cursor:pointer] [border-radius:999px] [padding:0.8rem_1.6rem] [font:inherit] [font-size:max(1.4rem,13px)] [transition:background_0.3s,color_0.3s] ${i === k ? '[background:var(--purple)] [color:#fff]' : '[background:transparent] [color:#4a4f63] [&:hover]:[color:var(--ink-2)]'}`}>{label}</button>
            ))}
          </div>

          <div id="psz-rep-panel" role="tabpanel" aria-labelledby={`psz-rep-tab-${v}`} className="[margin-top:2.4rem] [min-height:28rem] [@media(max-width:_640px)]:[min-height:0]">
            <AnimatePresence mode="wait">
              <motion.div key={v} initial={off ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: ease.out }}>
                {v === 'speed' && (
                  <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column] [gap:2rem]">
                    {r.speed.map(([label, days, target]) => (
                      <li key={label}>
                        <div className="[display:flex] [justify-content:space-between] [gap:1.2rem] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]">
                          <span>{label}</span>
                          <span className="[font-variant-numeric:tabular-nums] [white-space:nowrap]"><b className="[font-weight:600]">{days.toFixed(1)} days</b> <span className="[color:#8a8fa0]">· target {target}</span></span>
                        </div>
                        <div className="[position:relative] [margin-top:0.8rem] [height:1rem] [border-radius:999px] [background:#ebe6fb]">
                          <motion.span className="[position:absolute] [left:0] [top:0] [bottom:0] [border-radius:999px] [background:var(--grad-x)]" initial={off ? false : { width: 0 }} animate={{ width: `${(days / (target * 1.25)) * 100}%` }} transition={{ duration: 0.9, ease: ease.out }} />
                          <span className="[position:absolute] [top:-0.4rem] [bottom:-0.4rem] [width:2px] [background:var(--ink-2)] [opacity:0.35]" style={{ left: `${(1 / 1.25) * 100}%` }} aria-hidden />
                        </div>
                      </li>
                    ))}
                    <li className="[font-size:max(1.4rem,13px)] [color:#6b6f7c]">The line on each bar is the target in your contract.</li>
                  </ul>
                )}
                {v === 'aging' && (
                  <div>
                    <div className="[display:flex] [align-items:flex-end] [gap:1.2rem] [height:20rem]" role="img" aria-label={`Unpaid claims by age: ${r.aging.map(([b, n]) => `${b} days ${n}%`).join(', ')}`}>
                      {r.aging.map(([b, n], i) => (
                        <div key={b} className="[flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:flex-end] [gap:0.6rem] [height:100%]">
                          <span className="[font-size:max(1.4rem,13px)] [font-weight:600] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{n}%</span>
                          <motion.span className={`[width:100%] [border-radius:0.8rem] ${i < 2 ? '[background:var(--grad)]' : '[background:#d9cffd]'}`} initial={off ? false : { height: 0 }} animate={{ height: `${(n / 70) * 100}%` }} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.05 }} />
                        </div>
                      ))}
                    </div>
                    <div className="[display:flex] [gap:1.2rem] [margin-top:1rem]">
                      {r.aging.map(([b]) => <span key={b} className={`${MONO} [flex:1] [text-align:center] [color:#6b6f7c]`}>{b}</span>)}
                    </div>
                    <p className="[margin-top:1.6rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">Share of unpaid claims by age in days. Anything past 90 days gets worked first.</p>
                  </div>
                )}
                {v === 'denials' && (
                  <div className="[display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:3.2rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
                    <div>
                      <span className={`${MONO} [color:#6b6f7c]`}>Denial rate, 6 months</span>
                      <div className="[display:flex] [align-items:flex-end] [gap:0.8rem] [height:16rem] [margin-top:1.2rem]">
                        {r.denials.map(([m, n], i) => (
                          <div key={m} className="[flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:flex-end] [gap:0.4rem] [height:100%]">
                            <span className="[font-size:max(1.2rem,11px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{n}%</span>
                            <motion.span className={`[width:100%] [border-radius:0.6rem] ${i === r.denials.length - 1 ? '[background:var(--purple)]' : '[background:#d9cffd]'}`} initial={off ? false : { height: 0 }} animate={{ height: `${(n / maxDen) * 100}%` }} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.05 }} />
                            <span className={`${MONO} [color:#6b6f7c]`}>{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className={`${MONO} [color:#6b6f7c]`}>Top reasons this month</span>
                      <ul className="[list-style:none] [margin:1.2rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.4rem]">
                        {r.reasons.map(([why, n]) => (
                          <li key={why}>
                            <div className="[display:flex] [justify-content:space-between] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]"><span>{why}</span><b className="[font-weight:600] [font-variant-numeric:tabular-nums]">{n}%</b></div>
                            <div className="[margin-top:0.6rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb]"><span className="[display:block] [height:100%] [border-radius:999px] [background:var(--purple)]" style={{ width: `${n * 2}%` }} /></div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                {v === 'sites' && r.sites && (
                  <table className="[width:100%] [border-collapse:collapse] [font-size:max(1.5rem,14px)] [&_th]:[text-align:left] [&_th]:[font-weight:400] [&_th]:[padding:0_0_1.2rem] [&_td]:[padding:1.4rem_0] [&_td]:[border-top:1px_solid_var(--lav-border)] [&_td]:[color:var(--ink-2)] [font-variant-numeric:tabular-nums]">
                    <thead><tr><th className={`${MONO} [color:#6b6f7c]`}>Site</th><th className={`${MONO} [color:#6b6f7c]`}>Days in A/R</th><th className={`${MONO} [color:#6b6f7c]`}>Denial rate</th><th className={`${MONO} [color:#6b6f7c]`}>Status</th></tr></thead>
                    <tbody>
                      {r.sites.map(([n, ar, den]) => (
                        <tr key={n}>
                          <td className="[font-weight:500]">{n}</td><td>{ar}</td><td>{den}</td>
                          <td><span className={`[display:inline-block] [padding:0.3rem_1rem] [border-radius:999px] [font-size:max(1.3rem,12px)] ${ar > 35 ? '[background:#fff4e5] [color:#8a5a00]' : '[background:#eafaf0] [color:#1f7a45]'}`}>{ar > 35 ? 'Watch' : 'On target'}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Data protection + contract terms                                    */
/* ------------------------------------------------------------------ */
const PROTECT_ICONS = [ShieldCheck, Lock, ScrollText, GraduationCap, Scale];
export function PszTerms({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  const t = p.terms;
  return (
    <section id="terms" className={`psz-terms ${SEC} [scroll-margin-top:10rem]`} aria-labelledby="psz-terms-t">
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
        <Eyebrow>/ Security and terms</Eyebrow>
        <div id="psz-terms-t"><SplitWords className={H2S} lines={t.lines} /></div>
        <p className={LEAD}>{t.lead}</p>
      </div>
      <div className="[margin-top:4.8rem] [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <div className="psz-terms__col [padding:3.2rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [background:#fff] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
          <span className={`${MONO} [color:var(--purple)]`}>How we protect patient data</span>
          <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-direction:column]">
            {t.protect.map(([h, b], i) => {
              const Ico = PROTECT_ICONS[i % PROTECT_ICONS.length];
              return (
                <motion.li key={h} className="[display:grid] [grid-template-columns:3.6rem_minmax(0,_1fr)] [gap:1.6rem] [padding:1.8rem_0] [border-top:1px_solid_#f0edf8] [first:border-top:0] [first:padding-top:0]"
                  initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.05 }}>
                  <span className="[display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:1rem] [background:#f1edff] [color:var(--purple)]" aria-hidden><Ico size={18} strokeWidth={1.8} /></span>
                  <div><b className="[display:block] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]">{h}</b><span className="[display:block] [margin-top:0.4rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:#4a4f63]">{b}</span></div>
                </motion.li>
              );
            })}
          </ul>
        </div>
        {/* The contract, as a document */}
        <div className="psz-terms__doc [position:relative] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
          <div className="[display:flex] [justify-content:space-between] [align-items:center] [gap:1.2rem]">
            <span className={`${MONO} [color:var(--purple)]`}>In your contract</span>
            <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.5rem_1.1rem] [border-radius:999px] [background:#fff] [border:1px_solid_var(--lav-border)] [font-size:max(1.3rem,12px)] [color:var(--ink-2)]"><FileSignature size={14} className="[color:var(--purple)]" aria-hidden /> Signed before go-live</span>
          </div>
          <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1rem]">
            {t.terms.map(([h, b], i) => (
              <motion.li key={h} className="[display:flex] [gap:1.4rem] [align-items:flex-start] [padding:1.8rem_2rem] [border-radius:1.6rem] [background:#fff]"
                initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: 0.1 + i * 0.05 }}>
                <span className="[flex:none] [display:grid] [place-items:center] [width:2.6rem] [height:2.6rem] [margin-top:0.1rem] [border-radius:50%] [background:var(--purple)] [color:#fff]" aria-hidden><Check size={14} strokeWidth={3} /></span>
                <div><b className="[display:block] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">{h}</b><span className="[display:block] [margin-top:0.3rem] [font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]">{b}</span></div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Large groups: growth + governance                                   */
/* ------------------------------------------------------------------ */
const CASE_ICONS = { provider: UserPlus, site: Building2, acquire: Handshake } as const;
export function PszGroup({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  const [k, setK] = useState(0);
  if (!p.group) return null;
  const g = p.group;
  const c = g.cases[k];
  return (
    <section id="group" className="psz-grp [scroll-margin-top:10rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="psz-grp-t">
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
        <Eyebrow>/ As you grow</Eyebrow>
        <div id="psz-grp-t"><SplitWords className={H2S} lines={g.lines} /></div>
        <p className={LEAD}>{g.lead}</p>
      </div>
      <div className="[margin-top:4.8rem] [display:grid] [grid-template-columns:minmax(0,_0.75fr)_minmax(0,_1.25fr)] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <div role="tablist" aria-label="What is happening next" aria-orientation="vertical" className="psz-grp__tabs [display:flex] [flex-direction:column] [gap:1rem] [@media(max-width:_1099px)]:[flex-direction:row] [@media(max-width:_1099px)]:[flex-wrap:wrap] [@media(max-width:_640px)]:[flex-direction:column]">
          {g.cases.map((x, i) => {
            const Ico = CASE_ICONS[x.id as keyof typeof CASE_ICONS] ?? UserPlus;
            const on = i === k;
            return (
              <button key={x.id} type="button" role="tab" id={`psz-grp-tab-${x.id}`} aria-selected={on} aria-controls="psz-grp-panel" tabIndex={on ? 0 : -1}
                onClick={() => setK(i)} onKeyDown={tabKeys(g.cases.length, i, setK)}
                className={`[display:flex] [align-items:center] [gap:1.4rem] [padding:2rem_2.4rem] [border-radius:2rem] [cursor:pointer] [font:inherit] [text-align:left] [white-space:nowrap] [transition:background_0.3s,color_0.3s,border-color_0.3s] [border-width:1px] [border-style:solid] ${on ? '[background:linear-gradient(100deg,_#6a41f9,_#5230e0)] [border-color:transparent] [color:#fff]' : '[background:#fff] [border-color:var(--lav-border)] [color:var(--ink-2)] [&:hover]:[border-color:#c9bdfb]'}`}>
                <span className={`[flex:none] [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] ${on ? '[background:rgba(255,_255,_255,_0.16)] [color:#fff]' : '[background:#f1edff] [color:var(--purple)]'}`} aria-hidden><Ico size={19} strokeWidth={1.8} /></span>
                <span className="[font-weight:500] [font-size:max(1.8rem,16px)]">{x.label}</span>
              </button>
            );
          })}
        </div>
        <div id="psz-grp-panel" role="tabpanel" aria-labelledby={`psz-grp-tab-${c.id}`} className="[padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
          <AnimatePresence mode="wait">
            <motion.div key={c.id} initial={off ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35, ease: ease.out }}>
              <b className="[display:block] [font-weight:500] [font-size:max(2.4rem,19px)] [color:var(--ink-2)]">{c.title}</b>
              <ol className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1rem]">
                {c.steps.map(([when, what]) => (
                  <li key={when} className="[display:grid] [grid-template-columns:14rem_minmax(0,_1fr)] [gap:1.6rem] [align-items:baseline] [padding:1.8rem_2rem] [border-radius:1.6rem] [background:#fff] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:0.4rem]">
                    <span className={`${MONO} [color:var(--purple)]`}>{when}</span>
                    <span className="[font-size:max(1.7rem,15px)] [line-height:1.5] [color:var(--ink-2)]">{what}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ul className="psz-grp__gov [list-style:none] [margin:2rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
        {g.governance.map(([h, b], i) => (
          <motion.li key={h} className="[padding:2.4rem] [border-radius:2rem] [border:1px_solid_var(--lav-border)] [background:#fff]"
            initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.05 }}>
            <b className="[display:block] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]">{h}</b>
            <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]">{b}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
