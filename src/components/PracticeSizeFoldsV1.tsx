'use client';
/**
 * Practice-size folds added from the Dec 2026 competitor research (docs: "Practice size pages: competitor gap research").
 *  PszFacts   – "Built for" chips + three third-party figures with their source (under In short).
 *  PszReport  – sample monthly report: claim speed, A/R aging, denials (+ by site on the large page). Tabs, tabKeys.
 *  PszTerms   – Vault diagram (your systems inside a boundary, our team through one named-login gate, live access log,
 *               a switch to turn our access off) + protections + the contract terms as a signed document.
 *  PszGroup   – large page only: what happens when the group adds a provider, opens a site or buys a practice; governance.
 * Numbers in the report are illustrative (labelled). BEM blocks: psz-facts, psz-rep, psz-terms, psz-grp.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Check, ShieldCheck, Lock, ScrollText, FileSignature, GraduationCap, Scale, KeyRound, UserPlus, Building2, Handshake } from 'lucide-react';
import { Eyebrow, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { tabKeys } from './tabKeys';
import type { PracticeSize } from '../data/practice-size';
import flutedPurple from '../assets/fluted-purple.jpg';
import grainLav from '../assets/grain-lavender.jpg';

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
/* Data protection (the vault) + contract terms                        */
/* ------------------------------------------------------------------ */
const PROTECT_ICONS = [ShieldCheck, Lock, ScrollText, GraduationCap, Scale];
/* Sample access-log lines (illustrative): who opened what, inside the practice's own systems */
const LOG: [string, string, string][] = [
  ['09:12', 'M. Lopez, billing lead', 'Opened claim 48213 in your EHR'],
  ['09:14', 'M. Lopez, billing lead', 'Sent claim 48213 through your clearinghouse'],
  ['09:31', 'P. Shah, coder', 'Reviewed note for visit 77410'],
  ['09:47', 'J. Carter, A/R specialist', 'Called payer about claim 46902'],
  ['10:05', 'J. Carter, A/R specialist', 'Posted payment for claim 46902'],
  ['10:22', 'P. Shah, coder', 'Added modifier 25 with note reference'],
];
/* Diagram points in % of the stage */
const N = { team: [11, 50], gate: [31, 50], ehr: [50, 26], ch: [66, 56], bank: [50, 82], payer: [90, 56] } as const;
const path = (a: readonly number[], b: readonly number[]) => `M ${a[0]} ${a[1]} C ${(a[0] + b[0]) / 2} ${a[1]} ${(a[0] + b[0]) / 2} ${b[1]} ${b[0]} ${b[1]}`;

function Vault() {
  const off = useMotionOff();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [open, setOpen] = useState(true);
  const [n, setN] = useState(3);
  const run = inView && !off && open;
  useEffect(() => {
    if (!run) return;
    const t = window.setInterval(() => setN((k) => k + 1), 2400);
    return () => window.clearInterval(t);
  }, [run]);
  /* Dots move in a pixel-true SVG so they stay round (the line SVG stretches to the stage). */
  const stage = useRef<HTMLDivElement>(null);
  const [sz, setSz] = useState<[number, number] | null>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSz([e.contentRect.width, e.contentRect.height]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const px = (p: readonly number[]) => (sz ? [(p[0] * sz[0]) / 100, (p[1] * sz[1]) / 100] : p);
  const rows = Array.from({ length: Math.min(n, 4) }, (_, i) => LOG[(n - 1 - i) % LOG.length]);
  const flows: [string, readonly number[], readonly number[], boolean][] = [
    ['in', N.team, N.gate, true], ['in2', N.gate, N.ehr, true], ['claim', N.ehr, N.ch, false], ['edi', N.ch, N.payer, false], ['pay', N.payer, N.bank, false],
  ];
  const Node = ({ at, title, sub, dim, strong }: { at: readonly number[]; title: string; sub: string; dim?: boolean; strong?: boolean }) => (
    <div className={`psz-vault__node [position:absolute] [translate:-50%_-50%] [padding:1.2rem_1.6rem] [border-radius:1.4rem] [white-space:nowrap] [transition:opacity_0.4s,background_0.4s] [@media(max-width:_640px)]:[white-space:normal] [@media(max-width:_640px)]:[width:max-content] [@media(max-width:_640px)]:[max-width:9.6rem] [@media(max-width:_640px)]:[min-width:min-content] [@media(max-width:_640px)]:[padding:0.7rem_0.8rem]! [@media(max-width:_640px)]:[text-align:center] [@media(max-width:_640px)]:[line-height:1.2] [@media(max-width:_640px)]:[padding:0.8rem_1rem] [background:linear-gradient(160deg,_rgba(255,_255,_255,_0.3),_rgba(255,_255,_255,_0.08)),_rgba(112,_78,_248,_0.9)] [border:1px_solid_rgba(255,_255,_255,_0.4)] [backdrop-filter:blur(14px)] [color:#fff] [box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.35),_0_1.2rem_3rem_rgba(30,_10,_110,_0.25)]`}
      style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      <span className="[display:block] [transition:opacity_0.4s]" style={{ opacity: dim ? 0.45 : 1 }}>
      <b className="[display:block] [font-weight:500] [font-size:max(1.5rem,13px)] [@media(max-width:_640px)]:[font-size:12px]">{title}</b>
      <span className={`[display:block] [margin-top:0.2rem] [font-size:max(1.2rem,11px)] [color:rgba(255,_255,_255,_0.82)] [@media(max-width:_640px)]:[display:none]`}>{sub}</span>
      </span>
    </div>
  );
  return (
    <div ref={ref} className="psz-vault [display:grid] [grid-template-columns:minmax(0,_1.45fr)_minmax(0,_1fr)] [background:#fff] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
      {/* The diagram */}
      <div ref={stage} className="psz-vault__stage [position:relative] [min-height:46rem] [isolation:isolate] [overflow:hidden] [background:linear-gradient(140deg,_#8a6bff_0%,_#6a41f9_45%,_#4a26d8_100%)] [@media(max-width:_640px)]:[min-height:34rem]" role="img"
        aria-label={`Diagram: your EHR, clearinghouse and bank account sit inside your practice’s systems. AffinityCore Billers’ team reaches them only through a named login${open ? '' : ', which is switched off right now'}. Claims go out to payers through your clearinghouse, and payments go straight to your bank account.`}>
        <img src={flutedPurple} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.32] [transform:scaleX(-1)]" />
        <img src={grainLav} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:overlay] [opacity:0.35]" />
        <span aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [background:radial-gradient(40%_50%_at_55%_45%,_rgba(255,_255,_255,_0.18),_transparent_70%)]" />
        {/* the practice boundary */}
        <div className="[position:absolute] [left:31%] [right:20%] [top:9%] [bottom:9%] [border-radius:2.4rem] [border:1.5px_dashed_rgba(255,_255,_255,_0.55)] [background:rgba(255,_255,_255,_0.06)]" aria-hidden>
          <span className="[position:absolute] [left:2rem] [top:1.4rem] [font-size:max(1.3rem,12px)] [font-weight:500] [color:#fff]">Your practice’s systems</span>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible] [pointer-events:none]" aria-hidden>
          {flows.map(([k, a, b, gated]) => (
            <g key={k}>
              <path d={path(a, b)} fill="none" stroke={gated && !open ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.75)'} strokeWidth={1.6} strokeDasharray={k === 'edi' ? '4 4' : undefined} vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
        {sz && inView && !off && (
          <svg viewBox={`0 0 ${sz[0]} ${sz[1]}`} className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible] [pointer-events:none]" aria-hidden>
            {flows.filter(([, , , gated]) => !gated || open).map(([k, a, b]) => [0, 1].map((j) => (
              <circle key={`${k}-${j}-${sz[0]}`} r="4.5" fill="#fff" stroke="rgba(106,65,249,0.6)" strokeWidth="1.5">
                <animateMotion dur="2.8s" begin={`${j * 1.4}s`} repeatCount="indefinite" path={path(px(a), px(b))} />
              </circle>
            )))}
          </svg>
        )}
        <Node at={N.team} title="AffinityCore Billers team" sub="U.S.-based, trained yearly" dim={!open} />
        <Node at={N.ehr} title="Your EHR" sub="Patient data stays here" />
        <Node at={N.ch} title="Your clearinghouse" sub="Claims go out here" />
        <Node at={N.bank} title="Your bank account" sub="Payments land here" />
        <Node at={N.payer} title="Payer" sub="Encrypted EDI" />
        {/* the gate */}
        <div className="psz-vault__gate [position:absolute] [translate:-50%_-50%] [display:grid] [place-items:center] [width:5.6rem] [height:5.6rem] [border-radius:50%] [transition:background_0.4s,color_0.4s,box-shadow_0.4s] [@media(max-width:_640px)]:[width:4.4rem] [@media(max-width:_640px)]:[height:4.4rem]"
          style={{ left: `${N.gate[0]}%`, top: `${N.gate[1]}%`, background: open ? '#fff' : 'rgba(255,255,255,0.12)', color: open ? 'var(--purple)' : '#fff', boxShadow: open ? '0 0 0 0.8rem rgba(255,255,255,0.2), 0 1rem 3rem rgba(30,10,110,0.35)' : '0 0 0 0.8rem rgba(255,255,255,0.06)', border: open ? '0' : '1.5px solid rgba(255,255,255,0.45)' }} aria-hidden>
          {open ? <KeyRound size={22} /> : <Lock size={22} />}
        </div>
        <span className="[position:absolute] [translate:-50%_0] [white-space:nowrap] [font-size:max(1.2rem,11px)] [font-weight:500] [color:#fff] [padding:0.3rem_0.9rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.16)] [border:1px_solid_rgba(255,_255,_255,_0.38)] [backdrop-filter:blur(8px)]" style={{ left: `${N.gate[0]}%`, top: `calc(${N.gate[1]}% + 4rem)` }}>{open ? 'Named login' : 'Access off'}</span>
      </div>

      {/* The log + the switch */}
      <div className="psz-vault__side [display:flex] [flex-direction:column] [gap:2rem] [padding:3.2rem] [border-left:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:[border-left:0] [@media(max-width:_1099px)]:[border-top:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
        <div className="[display:flex] [justify-content:space-between] [align-items:center] [gap:1.2rem]">
          <h3 className="[font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">Access log</h3>
          <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:max(1.3rem,12px)] [color:#6b6f7c]">
            <i className="[width:0.8rem] [height:0.8rem] [border-radius:50%]" style={{ background: open ? 'var(--purple)' : '#c8c4d4' }} aria-hidden />{open ? 'Live sample' : 'Paused'}
          </span>
        </div>
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column] [min-height:28rem] [border-radius:1.6rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [align-self:stretch] [@media(min-width:_1100px)]:[min-height:0] [@media(min-width:_1100px)]:[height:28rem]">
          <AnimatePresence initial={false} mode="popLayout">
            {!open && (
              <motion.li key="revoked" layout className="[padding:1.4rem_1.6rem] [background:var(--ink-2)] [color:#fff]"
                initial={off ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: ease.out }}>
                <b className="[display:block] [font-weight:500] [font-size:max(1.5rem,14px)]">Access switched off by your practice</b>
                <span className="[display:block] [margin-top:0.2rem] [font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.75)]">Every AffinityCore Billers login ends at once. Your data never moved.</span>
              </motion.li>
            )}
            {rows.map(([t, who, what], i) => (
              <motion.li key={`${n}-${i}-${t}`} layout className="[display:grid] [grid-template-columns:5.2rem_minmax(0,_1fr)] [gap:1.2rem] [padding:1.4rem_1.6rem] [background:#fff] [&+&]:[border-top:1px_solid_var(--lav-border)]"
                initial={off ? false : { opacity: 0, y: -10 }} animate={{ opacity: open ? 1 : 0.5, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: ease.out }}>
                <span className="[font-size:max(1.3rem,12px)] [color:#6b6f7c] [font-variant-numeric:tabular-nums]">{t}</span>
                <span><b className="[display:block] [font-weight:500] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]">{what}</b><span className="[display:block] [font-size:max(1.3rem,12px)] [color:#6b6f7c]">{who}</span></span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <button type="button" role="switch" aria-checked={open} onClick={() => setOpen((o) => !o)}
          className="[margin-top:auto] [display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [padding:1.6rem_1.8rem] [border-radius:1.6rem] [border:1px_solid_var(--lav-border)] [background:var(--panel)] [cursor:pointer] [font:inherit] [text-align:left] [&:hover]:[border-color:#c9bdfb]">
          <span><b className="[display:block] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--ink-2)]">{open ? 'Switch off our access' : 'Switch access back on'}</b><span className="[display:block] [margin-top:0.2rem] [font-size:max(1.3rem,12px)] [color:#6b6f7c]">You can do this from your EHR at any time.</span></span>
          <span className={`[position:relative] [flex:none] [width:5.2rem] [height:3rem] [border-radius:999px] [transition:background_0.3s] ${open ? '[background:var(--purple)]' : '[background:#d7d3e3]'}`} aria-hidden>
            <motion.i className="[position:absolute] [top:0.3rem] [width:2.4rem] [height:2.4rem] [border-radius:50%] [background:#fff]" animate={{ left: open ? '2.5rem' : '0.3rem' }} transition={{ duration: off ? 0 : 0.3, ease: ease.out }} />
          </span>
        </button>
      </div>
    </div>
  );
}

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
      <div className="psz-terms__box [margin-top:4.8rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [background:#fff]">
      <Vault />
      {/* the protections, as short lines under the diagram */}
      <ul className="psz-terms__protect [list-style:none] [margin:0] [padding:0] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1px] [background:var(--lav-border)] [border-top:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
        {t.protect.map(([h, b], i) => {
          const Ico = PROTECT_ICONS[i % PROTECT_ICONS.length];
          return (
            <motion.li key={h} className="[padding:2.8rem_2.4rem] [background:#fff]"
              initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.05 }}>
              <span className="[display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:1rem] [background:#f1edff] [color:var(--purple)]" aria-hidden><Ico size={18} strokeWidth={1.8} /></span>
              <b className="[display:block] [margin-top:1.4rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">{h}</b>
              <span className="[display:block] [margin-top:0.4rem] [font-size:max(1.4rem,13px)] [line-height:1.5] [color:#4a4f63]">{b}</span>
            </motion.li>
          );
        })}
      </ul>
      </div>
      {/* The contract, as a signed document */}
      <div className="psz-terms__doc [margin-top:2rem] [position:relative] [padding:4rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
        <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:center] [gap:1.2rem]">
          <h3 className="[font-weight:500] [font-size:max(2.4rem,19px)] [line-height:1.2] [letter-spacing:-0.04rem] [color:var(--ink-2)]">In your contract</h3>
          <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:#fff] [border:1px_solid_var(--lav-border)] [font-size:max(1.3rem,12px)] [color:var(--ink-2)]"><FileSignature size={14} className="[color:var(--purple)]" aria-hidden /> Signed before go-live</span>
        </div>
        <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {t.terms.map(([h, b], i) => (
            <motion.li key={h} className="[display:flex] [gap:1.4rem] [align-items:flex-start] [padding:1.8rem_2rem] [border-radius:1.6rem] [background:#fff]"
              initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: 0.1 + i * 0.05 }}>
              <span className="[flex:none] [display:grid] [place-items:center] [width:2.6rem] [height:2.6rem] [margin-top:0.1rem] [border-radius:50%] [background:var(--purple)] [color:#fff]" aria-hidden><Check size={14} strokeWidth={3} /></span>
              <div><b className="[display:block] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">{h}</b><span className="[display:block] [margin-top:0.3rem] [font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]">{b}</span></div>
            </motion.li>
          ))}
        </ul>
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
