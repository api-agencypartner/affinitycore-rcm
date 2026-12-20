'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup, useInView, animate, useMotionValue, useTransform } from 'motion/react';
import { ArrowRight, ChevronLeft, Check, MousePointerClick, FileX, Hourglass, FileCode, IdCard, ShieldCheck, Banknote, RefreshCcw, CircleCheckBig, Quote, LayoutGrid, ArrowDown, type LucideIcon } from 'lucide-react';
import { Button, CountUp, Eyebrow, Logo, Reveal, SplitWords } from '../components/ui';
import { CTA } from '../sections/Closing';
import { Assessment } from '../sections/Assessment';
import { IntroBlock, caseIntro } from '../components/IntroBlock';
import { Link, go } from '../router';
import { CASES, METRICS, getCase, type Case, type MetricKey } from '../data/insights';
import { SERVICES } from '../data/services';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
// Perf: pre-blurred copy of fluted-purple.jpg replaces a live backdrop-filter blur on these panels
import fluted from '../assets/fluted-frost.jpg';
import { finalDesc, finalTitle } from '../data/seo-final';
import { getCaseDetail, resolveCase } from '../data/case-detail';
import { PROBLEMS, HUB, LOGOS, casesFor, problemsOf, type ProblemKey } from '../data/case-hub';
import { PracticeLogo } from '../components/PracticeLogo';
import { tabKeys } from '../components/tabKeys';
import { CaseStudyDetail } from './CaseStudyDetail';

const svc = (slug: string) => SERVICES.find((s) => s.slug === slug);
const fmtM = (k: MetricKey, v: number) => `${Math.round(v)}${METRICS.find((m) => m.key === k)!.unit}`;
const setMeta = (title: string, desc: string) => {
  document.title = finalTitle(`${title} · AffinityCore Billers`);
  let m = document.querySelector('meta[name="description"]');
  if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
  m.setAttribute('content', finalDesc(desc));
};

/* ================= Overview hero: slope chart, before → day 90 ================= */
/** label spacing in chart units: phones show the chart at about half size, so labels get bigger and need more room */
const GAP = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches ? 34 : 22;
function Slope() {
  const [k, setK] = useState<MetricKey>('denial');
  const [hot, setHot] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.3 });
  const m = METRICS.find((x) => x.key === k)!;
  const vals = CASES.flatMap((c) => [c.before[k], c.after[k]]);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const pad = (hi - lo) * 0.18 || 1;
  const Y = (v: number) => 40 + (1 - (v - (lo - pad)) / (hi - lo + 2 * pad)) * 300;
  // Dodge labels so equal values don't print on top of each other
  const dodge = (ys: number[]) => {
    const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y); const out = [...ys];
    order.forEach((o, j) => { const prev = j ? out[order[j - 1].i] : -Infinity; out[o.i] = Math.max(o.y, prev + GAP); });
    return out;
  };
  const L1 = dodge(CASES.map((c) => Y(c.before[k]))), L2 = dodge(CASES.map((c) => Y(c.after[k])));
  return (
    <div className="sl [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:4rem] [border:1px_solid_rgba(106,_65,_249,_0.14)] [box-shadow:0_4rem_10rem_-4rem_rgba(80,_40,_220,_0.25)] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:-1] [&::before]:[background:rgba(255,_255,_255,_0.72)] [padding:3.2rem_3.6rem_2.8rem] [@media(max-width:_1099px)]:[padding:2.4rem_1.6rem] [@media(max-width:_1099px)]:[border-radius:2.8rem]" ref={ref}>
      <div className="sl__bg [position:absolute] [inset:0] [z-index:-2] [overflow:hidden] [&_img]:[position:absolute] [&_img]:[inset:-4%] [&_img]:[width:108%] [&_img]:[height:108%] [&_img]:[max-width:none] [&_img]:[object-fit:cover] [&_img]:[animation:jy-drift_26s_ease-in-out_infinite_alternate]" aria-hidden><img src={fluted} alt="" /></div>
      <LayoutGroup>
        <div className="sl__tabs [display:inline-flex] [gap:0.4rem] [padding:0.4rem] [border-radius:4rem] [background:rgba(255,_255,_255,_0.8)] [border:1px_solid_var(--lav-border)] [&_button]:[position:relative] [&_button]:[padding:1rem_1.8rem] [&_button]:[border-radius:4rem] [&_button]:[font-size:max(1.5rem,14px)] [&_button]:[color:var(--ink-2)] [&_button]:[isolation:isolate] [&_button]:[transition:color_0.3s] [&_button_span]:[position:relative] [&_button_span]:[z-index:1] [@media(max-width:_1099px)]:[flex-wrap:wrap] [@media(max-width:_1099px)]:[border-radius:2rem]" role="tablist" aria-label="Metric">
          {METRICS.map((x) => (
            <button key={x.key} role="tab" aria-selected={k === x.key} className={k === x.key ? String.raw`is-on [.assess\_\_steps_span&]:[color:var(--navy)] [.assess\_\_steps_span&_b]:[background:var(--purple)] [.assess\_\_steps_span&_b]:[border-color:var(--purple)] [.assess\_\_steps_span&_b]:[color:#fff] [.assess\_\_steps_i&::after]:[transform:scaleX(1)] [.cx-read\_\_n_i&]:[width:2.4rem] [.cx-read\_\_n_i&]:[background:var(--purple)] [@media(max-width:_1099px)]:[.hw2\_\_tabs_button&]:[background:#fff] [@media(max-width:_1099px)]:[.hw2\_\_tabs_button&]:[color:var(--purple)] [@media(max-width:_1099px)]:[.hw2\_\_tabs_button&]:[box-shadow:0_0.4rem_1.2rem_rgba(106,_65,_249,_0.14)] [@media(max-width:_1099px)]:[.jyt\_\_tabs_button&]:[background:#fff] [@media(max-width:_1099px)]:[.jyt\_\_tabs_button&]:[color:var(--purple)] [@media(max-width:_1099px)]:[.jyt\_\_tabs_button&]:[box-shadow:0_0.4rem_1.2rem_rgba(106,_65,_249,_0.14)] [.sg\_\_toc_button&]:[color:var(--purple)] [.sg\_\_toc_button&]:[border-left-color:var(--purple)] [.pg\_\_toc_button&]:[color:#fff] [.pg\_\_toc_button&_small]:[color:rgba(255,_255,_255,_0.7)] [.pg\_\_dots_i&]:[width:2.4rem] [.pg\_\_dots_i&]:[background:var(--purple)] [.stfd\_\_tabs_button&]:[color:#fff] [.se\_\_dots_i&]:[width:6.4rem] [.sw-anes\_\_bar_i&]:[background:var(--grad)] [.sw-body_circle&]:[fill:var(--purple)] [.sw-vial\_\_body_i&]:[background:var(--grad)] [.sw-vial\_\_body_i&_small]:[color:#fff] [.sw-wound\_\_grid_i&]:[background:#c9b8ff] [.sw-wound\_\_grid_i&]:[border-color:transparent] [.sw-cal_i&]:[background:var(--purple)] [.sw-cal_i&]:[color:#fff] [.sw-wells_i&]:[background:#e2d9ff] [.sw-wells_i&]:[border-color:#c9b8ff] [.sw-shot_i&]:[background:var(--purple)] [.sw-shot_i&]:[border-color:var(--purple)] [.lf\_\_seg_button&]:[color:#fff] [.tc\_\_why_li&]:[opacity:1] [.sl\_\_tabs_button&]:[color:#fff] [.ar\_\_toc_a&]:[color:var(--ink-2)] [.ct-needs_button&]:[color:#fff] [.wa\_\_zones_li&]:[background:var(--grad)] [.wa\_\_zones_li&]:[border-color:transparent] [.wa\_\_zones_li&_small]:[color:#fff] [.wa\_\_zones_li&_b]:[color:#fff] [.wa\_\_zones_li&_em]:[color:#fff] [.se\_\_dots_i&]:[background:var(--purple)] [.ct-needs_button&]:[background:var(--grad)] [.ct-needs_button&]:[border-color:transparent] [.sc-cal_i&]:[background:var(--purple)] [.sc-cal_i&]:[color:#fff] [.ccp_button&]:[background:var(--purple)] [.ccp_button&]:[color:#fff] [.pa-art\_\_seg_button&]:[background:var(--grad)] [.pa-art\_\_seg_button&]:[color:#fff] [.pa-art\_\_steps_li&]:[background:var(--purple)] [.pa-art\_\_steps_li&]:[border-color:var(--purple)] [.pa-art\_\_steps_li&]:[color:#fff] [.ab-orbit\_\_rings_line&]:[stroke:var(--purple)] [.ab-orbit\_\_rings_line&]:[stroke-width:2]` : ''} onClick={() => setK(x.key)}>
              {k === x.key && <motion.span layoutId="sl-pill" className="sl__pill [position:absolute] [inset:0] [border-radius:4rem] [.sl\_\_tabs_span&]:[position:absolute] [.sl\_\_tabs_span&]:[z-index:0] [background:var(--grad)]" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
              <span>{x.short}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div className="sl__chart [margin-top:2rem] [&_svg]:[display:block] [&_svg]:[width:100%] [&_svg]:[height:auto] [&_svg]:[overflow:visible] [&_svg]:[font-family:var(--f-sans)]">
        <svg viewBox="0 0 600 380" aria-label={`${m.label} before and after 90 days for each case study`}>
          <line x1="90" x2="90" y1="20" y2="360" className="sl__axis [stroke:rgba(106,_65,_249,_0.18)] [stroke-width:2] [stroke-dasharray:2_6]" />
          <line x1="400" x2="400" y1="20" y2="360" className="sl__axis [stroke:rgba(106,_65,_249,_0.18)] [stroke-width:2] [stroke-dasharray:2_6]" />
          <text x="90" y="14" className="sl__ax [font-family:var(--f-mono)] [font-size:13px] [letter-spacing:0.06em] [text-transform:uppercase] [fill:#8a83a8] [text-anchor:middle] [@media(max-width:_767px)]:[font-size:22px]">Before</text>
          <text x="400" y="14" className="sl__ax [font-family:var(--f-mono)] [font-size:13px] [letter-spacing:0.06em] [text-transform:uppercase] [fill:#8a83a8] [text-anchor:middle] [@media(max-width:_767px)]:[font-size:22px]">Day 90</text>
          {CASES.map((c, i) => {
            const y1 = Y(c.before[k]), y2 = Y(c.after[k]);
            const dim = hot && hot !== c.slug;
            return (
              <g key={c.slug} className={String.raw`sl__line [cursor:pointer] [transition:opacity_0.3s] [&_line]:[stroke:#8a6bff] [&_line]:[stroke-width:3] [&_line]:[stroke-linecap:round] [&.is-dim]:[opacity:0.18] [&.is-hot_line]:[stroke:var(--purple)] [&.is-hot_line]:[stroke-width:4] ${dim ? 'is-dim' : ''} ${hot === c.slug ? 'is-hot' : ''}`} onMouseEnter={() => setHot(c.slug)} onMouseLeave={() => setHot(null)} onClick={() => go(`/case-studies/${c.slug}`)}>
                <motion.line x1="90" x2="400" initial={false} animate={{ y1, y2: on ? y2 : y1 }} transition={{ duration: 1.1, ease: ease.out, delay: on ? i * 0.08 : 0 }} />
                <motion.circle cx="90" r="7" className="was [.proof\_\_pair_i&]:[background:#ddd8ee] [.cs\_\_track_i&]:[background:#cfc6f3] [.tc\_\_delta_b&]:[color:#a3a6b8] [.tc\_\_delta_b&]:[text-decoration:line-through] [.tc\_\_delta_b&]:[text-decoration-thickness:2px]! [.sl\_\_line_&]:[fill:#fff] [.sl\_\_line_&]:[stroke:#b7a3ff] [.sl\_\_line_&]:[stroke-width:3]" initial={false} animate={{ cy: y1 }} transition={{ duration: 0.8, ease: ease.out }} />
                <motion.circle cx="400" r="8" className="now [.sl\_\_line_&]:[fill:var(--purple)] [.sl\_\_line_&]:[stroke:#fff] [.sl\_\_line_&]:[stroke-width:3] [.cs\_\_track_i&]:[background:var(--grad-x)] [.proof\_\_pair_i&]:[background:var(--grad-x)]" initial={false} animate={{ cy: on ? y2 : y1 }} transition={{ duration: 1.1, ease: ease.out, delay: on ? i * 0.08 : 0 }} />
                <motion.text x="74" textAnchor="end" className="sl__v [font-size:15px] [fill:#6b6f7c] [font-variant-numeric:tabular-nums] [@media(max-width:_1099px)]:[font-size:13px] [@media(max-width:_767px)]:[font-size:26px]!" initial={false} animate={{ y: L1[i] + 5 }}>{fmtM(k, c.before[k])}</motion.text>
                <motion.text x="418" className="sl__v sl__v--now [font-size:15px] [font-variant-numeric:tabular-nums] [fill:var(--ink-2)] [font-weight:600] [@media(max-width:_1099px)]:[font-size:13px] [@media(max-width:_767px)]:[font-size:26px]!" initial={false} animate={{ y: (on ? L2[i] : L1[i]) + 5 }} transition={{ duration: 1.1, ease: ease.out, delay: on ? i * 0.08 : 0 }}>{fmtM(k, c.after[k])} <tspan className="sl__sp [font-weight:400] [fill:#6b6f7c] [@media(max-width:_767px)]:[display:none]">{c.specialty}</tspan></motion.text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="sl__foot [margin-top:1.6rem] [display:flex] [flex-wrap:wrap] [align-items:center] [gap:1rem] [font-size:max(1.4rem,14px)] [color:#6b6f7c]">
        <span className="sl__hint [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.8rem_1.4rem] [border-radius:4rem] [background:#f1edff] [color:var(--purple)] [font-weight:500]"><MousePointerClick size={16} aria-hidden /><span className="[@media(hover:_none)]:[display:none]">Hover a line to pick out a practice, click to read it</span><span className="[display:none] [@media(hover:_none)]:[display:inline]">Tap a line to pick out a practice</span></span>
        <span>{m.better === 'down' ? 'Lower is better.' : 'Higher is better.'}</span>
      </p>
    </div>
  );
}

const loc = (c: Case) => c.profile.find(([k]) => k === 'Location')?.[1];
/** Labels shown on a card: specialty, size, location. */
const labels = (c: Case) => [...c.tag.split(' · '), loc(c)].filter(Boolean) as string[];
const headline = (c: Case) => {
  const m = METRICS.find((x) => x.key === c.headline)!;
  const a = c.before[c.headline], b = c.after[c.headline];
  const delta = m.better === 'down' ? `−${Math.round((1 - b / a) * 100)}%` : `+${b - a} pts`;
  return { m, a, b, delta };
};

/** Kept for the case detail page (plain photo next to the practice profile). */
export function CaseCover({ c, big }: { c: Case; big?: boolean }) {
  return (
    <div className={String.raw`cx__photo [position:relative] [aspect-ratio:16_/_10] [overflow:hidden] [background:#ece6ff] [isolation:isolate] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [&_img]:[filter:saturate(0.88)_contrast(1.03)_brightness(1.02)] [&_img]:[transform:scale(1.001)] [&_img]:[transition:transform_1.2s_cubic-bezier(.16,1,.3,1)] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:1] [&::before]:[background:#6a41f9] [&::before]:[mix-blend-mode:soft-light] [&::before]:[opacity:0.22] [&::before]:[pointer-events:none] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[z-index:1] [&::after]:[background:linear-gradient(180deg,_rgba(20,_11,_48,_0)_52%,_rgba(20,_11,_48,_0.55)_100%)] [&::after]:[pointer-events:none] [.cs\_\_card.cx:hover_&_img]:[transform:scale(1.04)] ${big ? String.raw`cx__photo--big [aspect-ratio:4_/_3]! [&::after]:[display:none]` : ''}`}>
      <img src={c.photo} alt={c.alt} loading="lazy" style={c.pos ? { objectPosition: c.pos } : undefined} />
    </div>
  );
}

/** Compact case card: photo with one result widget, labels, one title. `still`: no own entrance (inside a grid that crossfades as a whole). */
export function CaseCard({ c, k = 0, still }: { c: Case; k?: number; still?: boolean }) {
  const enter = still ? {} : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: vp, transition: { duration: 0.8, ease: ease.out, delay: (k % 4) * 0.08 } };
  const { m, a, b, delta } = headline(c);
  const to = `/case-studies/${c.slug}`;
  return (
    <motion.article className="cc [display:flex] [flex-direction:column] [border-radius:2.4rem] [border:1px_solid_#ece8fa] [background:#fff] [overflow:hidden] [cursor:pointer] [outline:none] [transition:box-shadow_0.5s,_transform_0.5s_cubic-bezier(.16,1,.3,1),_border-color_0.4s] [&:hover]:[transform:translateY(-0.4rem)] [&:hover]:[border-color:#ddd3ff] [&:hover]:[box-shadow:0_2rem_4.8rem_rgba(106,_65,_249,_0.1)] [&:focus-visible]:[outline:2px_solid_var(--purple)] [&:focus-visible]:[outline-offset:3px]! [&_h3]:[font-weight:500] [&_h3]:[font-size:2.2rem] [&_h3]:[line-height:1.25] [&_h3]:[letter-spacing:-0.03rem] [&_h3]:[color:var(--ink-2)] [&_h3]:[text-wrap:balance] [@media(max-width:_640px)]:[&_h3]:[font-size:max(2rem,16px)]" onClick={() => go(to)} {...enter}
      role="link" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') go(to); }}>
      <div className="cc__photo [position:relative] [aspect-ratio:4_/_3] [overflow:hidden] [background:#ece6ff] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [&_img]:[transition:transform_1.2s_cubic-bezier(.16,1,.3,1)] [.cc:hover_&_img]:[transform:scale(1.04)] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0.8rem] [&::after]:[z-index:2] [&::after]:[border-radius:1.6rem] [&::after]:[border:1px_solid_rgba(255,_255,_255,_0.35)] [&::after]:[pointer-events:none]">
        <img src={c.photo} alt={c.alt} loading="lazy" style={c.pos ? { objectPosition: c.pos } : undefined} />
        {/* AffinityCore Billers layer: purple grade, fluted-glass band (the brand texture) and the logo's gradient mark */}
        <span className="cc__grade [position:absolute] [inset:0] [z-index:1] [pointer-events:none] [background:linear-gradient(180deg,_rgba(106,_65,_249,_0)_45%,_rgba(40,_18,_120,_0.45)_100%),_#6a41f9] [mix-blend-mode:soft-light] [opacity:0.9]" aria-hidden />
        <span className="cc__flute [position:absolute] [z-index:1] [top:0] [bottom:0] [right:0] [width:34%] [pointer-events:none] [background:repeating-linear-gradient(90deg,_rgba(255,_255,_255,_0.22)_0_0.6rem,_rgba(255,_255,_255,_0.04)_0.6rem_1.6rem),_linear-gradient(90deg,_rgba(138,_107,_255,_0.0),_rgba(138,_107,_255,_0.35))] [-webkit-backdrop-filter:blur(0.6rem)_saturate(1.2)] [backdrop-filter:blur(0.6rem)_saturate(1.2)] [-webkit-mask-image:linear-gradient(90deg,_transparent,_#000_40%)] [mask-image:linear-gradient(90deg,_transparent,_#000_40%)]" aria-hidden />
        <span className="cc__mark [position:absolute] [z-index:3] [left:1.6rem] [top:1.6rem] [display:inline-flex] [align-items:center] [gap:0.8rem] [background:rgba(20,_11,_48,_0.55)] [-webkit-backdrop-filter:blur(0.8rem)] [backdrop-filter:blur(0.8rem)] [color:#fff] [font-family:var(--f-mono)] [font-size:max(1.1rem,11px)] [letter-spacing:0.06em] [text-transform:uppercase] [padding:0.9rem_1.4rem] [border-radius:1.2rem]" aria-hidden><Logo light /></span>
        <span className="cc__chip [position:absolute] [left:1.2rem] [bottom:1.2rem] [display:flex] [flex-direction:column] [gap:0.2rem] [padding:1rem_1.4rem_1.1rem] [border-radius:1.6rem] [background:rgba(255,_255,_255,_0.94)] [box-shadow:0_0.8rem_2.4rem_rgba(20,_11,_48,_0.16)] [&_small]:[font-family:var(--f-mono)] [&_small]:[font-size:max(1.1rem,11px)] [&_small]:[letter-spacing:0.04em] [&_small]:[text-transform:uppercase] [&_small]:[color:#6b6f7c] [&>span]:[display:flex] [&>span]:[align-items:baseline] [&>span]:[gap:0.8rem] [&>span]:[font-variant-numeric:tabular-nums] [&_s]:[font-size:max(1.5rem,14px)] [&_s]:[color:#a3a6b8] [&_s]:[text-decoration-thickness:1px] [&_b]:[font-weight:600] [&_b]:[font-size:2.4rem] [&_b]:[letter-spacing:-0.03rem] [&_b]:[color:var(--ink-2)] [&_em]:[font-style:normal] [&_em]:[padding:0.2rem_0.8rem] [&_em]:[border-radius:1rem] [&_em]:[background:var(--grad-x)] [&_em]:[color:#fff] [&_em]:[font-size:max(1.25rem,12px)] [&_em]:[font-weight:600] [&_em]:[align-self:center] [z-index:3]">
          <small>{m.label} · 90 days</small>
          <span><s>{a}{m.unit}</s><b>{b}{m.unit}</b><em>{delta}</em></span>
        </span>
      </div>
      <div className="cc__body [display:flex] [flex-direction:column] [gap:1.2rem] [flex:1] [padding:2.2rem]">
        <ul className="cc__labels [display:flex] [flex-wrap:wrap] [gap:0.6rem] [&_li]:[border-radius:2rem] [&_li]:[background:#f4f0ff] [&_li]:[font-size:max(1.3rem,13px)] [&_li]:[color:#5b5f6e] [&_li:first-child]:[background:none] [&_li:first-child]:[border:1px_solid_#ddd3ff] [&_li:first-child]:[color:var(--purple)] [&_li:first-child]:[font-weight:500] [&_li]:[display:inline-flex] [&_li]:[align-items:center] [&_li]:[height:2.8rem] [&_li]:[padding:0_1.1rem] [&_li]:[line-height:1] [&_li:first-child]:[height:2.8rem] [&_li]:[padding-top:0.3rem]!">{labels(c).map((l) => <li key={l}>{l}</li>)}</ul>
        <h3>{c.title}</h3>
        <span className="cc__more [margin-top:auto] [padding-top:0.4rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.5rem,14px)] [color:var(--purple)] [&_svg]:[transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [.cc:hover_&_svg]:[transform:translateX(0.4rem)]">Read case study <ArrowRight size={16} /></span>
      </div>
    </motion.article>
  );
}


const CASE_WORDS: Record<number, string> = { 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine', 10: 'Ten' };
const P_ICONS: Record<string, LucideIcon> = { FileX2: FileX, Hourglass, FileCode2: FileCode, IdCard, ShieldCheck, Banknote, RefreshCcw };

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:10rem]';
const KICK = '[display:block] [margin-bottom:1.2rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)]';
const H2 = '[font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const PILL = '[display:inline-flex] [align-items:center] [min-height:3rem] [padding:0_1.2rem] [border-radius:999px] [background:#f4f0ff] [font-size:max(1.3rem,13px)] [color:#4a4f63] [white-space:nowrap]';
const pLabel = (k: ProblemKey) => PROBLEMS.find((p) => p.key === k)?.label ?? k;
/** the one result a case leads with: the first hero stat of the resolved case */
const lead = (c: Case) => resolveCase(c, getCaseDetail(c.slug)).hero.stats[0] ?? ['', ''];
const Logo2 = ({ c, size, className }: { c: Case; size?: 'sm' | 'md' | 'lg'; className?: string }) => { const l = LOGOS[c.slug]; return l ? <PracticeLogo {...l} size={size} className={className} /> : <b className={className}>{c.specialty}</b>; };

/* ---------------- Hero: headline, button, a moving rail of practice logos (nothing to click) ---------------- */
function CaseHero() {
  const off = useMotionOff();
  const n = CASES.length;
  /* repeat the logos until one half of the track is wider than the screen, then loop the track by half */
  const half = Array.from({ length: Math.max(2, Math.ceil(12 / n)) }, () => CASES).flat();
  return (
    <section className="csh2 [position:relative] [isolation:isolate] [display:flex] [flex-direction:column] [justify-content:center] [min-height:100svh] [padding:14rem_0_6rem] [overflow:hidden] [@media(max-width:_1099px)]:[min-height:0] [@media(max-width:_1099px)]:[padding-top:14rem]" aria-label="Case studies">
      <span className="[position:absolute] [inset:0] [z-index:-1] [background:radial-gradient(45%_55%_at_12%_18%,_rgba(138,_107,_255,_0.16),_transparent_70%),_radial-gradient(40%_50%_at_90%_26%,_rgba(106,_65,_249,_0.13),_transparent_70%),_linear-gradient(180deg,_#f6f3ff_0%,_#fbfaff_60%,_#fff_100%)]" aria-hidden />
      <div className="[padding-inline:var(--gutter)] [display:flex] [flex-direction:column] [align-items:center] [text-align:center] [@media(max-width:_1099px)]:[padding-inline:2rem]">
        <motion.span className={KICK} initial={off ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out }}>{HUB.hero.kick}</motion.span>
        <SplitWords as="h1" className="[font-weight:500] [font-size:8rem] [line-height:1.02] [letter-spacing:-0.24rem] [color:var(--ink-3)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:5.2rem] [@media(max-width:_640px)]:[font-size:4.2rem]" lines={HUB.hero.lines} bold={HUB.hero.bold} animateNow delay={0.2} stagger={0.06} />
        <motion.p className={`${LEAD} [margin-top:2.4rem] [max-width:64rem]`} initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.5 }}>{HUB.hero.lead}</motion.p>
        <motion.div className="[margin-top:3.2rem]" initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.65 }}>
          <Button>Get a free revenue assessment</Button>
        </motion.div>
      </div>
      <motion.div className="csw [margin-top:8rem] [@media(max-width:_1099px)]:[margin-top:6rem]" initial={off ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: ease.out, delay: 0.8 }}>
        <p className="[text-align:center] [font-size:max(1.5rem,14px)] [color:#636673]">Practices in these case studies</p>
        <div className="csw__row [margin-top:2.8rem] [overflow:hidden] [mask-image:linear-gradient(90deg,_transparent,_#000_12%,_#000_88%,_transparent)]">
          <ul className="csw__track [list-style:none] [margin:0] [padding:0] [display:flex] [width:max-content]" style={off ? undefined : { animation: `payer-marquee ${half.length * 4}s linear infinite` }} aria-label={CASES.map((c) => LOGOS[c.slug]?.name ?? c.specialty).join(', ')}>
            {[...half, ...half].map((c, i) => (
              <li key={i} className="[flex:none] [padding:0_4.8rem] [color:#3d4152] [opacity:0.85] [@media(max-width:_640px)]:[padding:0_2.8rem]" aria-hidden={i >= n}>
                <Logo2 c={c} size="md" />
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
      <a href="#cases" className="csh2__cue [display:flex] [flex-direction:column] [align-items:center] [gap:0.8rem] [width:max-content] [min-height:44px] [margin:5.6rem_auto_0] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--purple)]" onClick={(e) => { e.preventDefault(); document.getElementById('cases')?.scrollIntoView({ behavior: off ? 'auto' : 'smooth' }); }}>
        See all {(CASE_WORDS[n] ?? String(n)).toLowerCase()} case studies
        <motion.span className="[display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [border:1px_solid_var(--lav-border)]" animate={off ? undefined : { y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}><ArrowDown size={18} aria-hidden /></motion.span>
      </a>
    </section>
  );
}

/* ---------------- Cases by problem: tabs + logo cards ---------------- */
function ProblemIndex() {
  const off = useMotionOff();
  const tabs: { key: ProblemKey | 'all'; label: string; line: string; icon?: string }[] = [
    { key: 'all', label: 'All', line: 'Every case, newest first.' },
    ...PROBLEMS.filter((p) => casesFor(p.key).length > 0),
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('problem');
    const j = tabs.findIndex((t) => t.key === q);
    if (j > 0) setI(j);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (j: number) => {
    setI(j);
    const u = new URL(window.location.href);
    if (j === 0) u.searchParams.delete('problem'); else u.searchParams.set('problem', tabs[j].key);
    history.replaceState(history.state, '', u.toString());
  };
  const t = tabs[i];
  const list = casesFor(t.key);
  return (
    <section id="cases" className={`csp ${SEC} [scroll-margin-top:8rem]`} aria-labelledby="csp-t">
      <div className="csp__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_0.75fr)] [gap:4rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:1.6rem]">
        <div id="csp-t"><SplitWords as="h2" className={H2} lines={[HUB.problems.title]} /></div>
        <p className={`${LEAD} [max-width:52rem]`}>{HUB.problems.lead}</p>
      </div>
      <div role="tablist" aria-label="Case studies by problem" className="csp__tabs [margin-top:4rem] [display:flex] [flex-wrap:wrap] [gap:0.8rem] [@media(max-width:_767px)]:[flex-wrap:nowrap] [@media(max-width:_767px)]:[overflow-x:auto] [@media(max-width:_767px)]:[margin-inline:-2rem] [@media(max-width:_767px)]:[padding:0_2rem_0.4rem] [@media(max-width:_767px)]:[scrollbar-width:none] [@media(max-width:_767px)]:[&>button]:[flex:none]">
        {tabs.map((x, j) => {
          const on = j === i;
          const I = x.icon ? P_ICONS[x.icon] ?? Check : LayoutGrid;
          return (
            <button key={x.key} type="button" role="tab" id={`csp-tab-${x.key}`} aria-selected={on} aria-controls="csp-panel" tabIndex={on ? 0 : -1}
              onClick={(e) => { pick(j); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }} onKeyDown={tabKeys(tabs.length, j, pick)}
              className={`csp__tab [position:relative] [isolation:isolate] [display:inline-flex] [align-items:center] [gap:0.8rem] [min-height:48px] [padding:0_2rem_0_1.6rem] [border-radius:999px] [border:1px_solid_var(--lav-border)] [background:#fff] [font:inherit] [font-size:max(1.6rem,15px)] [cursor:pointer] [transition:color_0.3s,border-color_0.3s] ${on ? '[color:#fff] [border-color:transparent]' : '[color:var(--ink-2)] [&:hover]:[border-color:#cfc2ff]'}`}>
              {on && <motion.span layoutId="csp-pill" className="[position:absolute] [inset:-1px] [z-index:-1] [border-radius:999px] [background:var(--grad)]" transition={off ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 32 }} />}
              <I size={17} strokeWidth={1.8} aria-hidden className={on ? '' : '[color:var(--purple)]'} />
              {x.label}
            </button>
          );
        })}
      </div>
      <div id="csp-panel" role="tabpanel" aria-labelledby={`csp-tab-${t.key}`} className="[margin-top:2.4rem]">
        <p className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">{t.line}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={t.key} className="csg [margin-top:2.4rem] [display:flex] [flex-direction:column] [gap:2.4rem]"
            initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={off ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: ease.out }}>
            {list.map((c) => <HubCard key={c.slug} c={c} />)}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="[margin-top:2.4rem] [font-size:max(1.4rem,13px)] [color:#636673]">{HUB.note}</p>
    </section>
  );
}

/** thumbnail made from the practice’s own brand: its colour with its logo centred */
function Thumb({ c }: { c: Case }) {
  const l = LOGOS[c.slug];
  if (!l) return <span className="csg__thumb [display:grid] [place-items:center] [min-height:36rem] [background:var(--grad)] [color:#fff] [font-weight:600]">{c.specialty}</span>;
  return (
    <span className="csg__thumb [position:relative] [display:grid] [place-items:center] [height:100%] [min-height:44rem] [overflow:hidden] [@media(max-width:_1099px)]:[min-height:0] [@media(max-width:_1099px)]:[aspect-ratio:21_/_8] [@media(max-width:_767px)]:[aspect-ratio:16_/_10]" style={{ background: l.bg, color: l.fg }}>
      <PracticeLogo {...l} size="xl" className="csgl [position:relative]" />
    </span>
  );
}

/** case row: the practice’s brand tile beside its story (who, headline, what we fixed, three results), stacked on phones */
function HubCard({ c }: { c: Case }) {
  const d = resolveCase(c, getCaseDetail(c.slug));
  const place = d.facts.find(([k]) => /location/i.test(k))?.[1];
  const meta = [c.specialty, place, d.period].filter(Boolean).join(' · ');
  return (
    <Link to={`/case-studies/${c.slug}`} className="csg__card [display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [border-radius:3.2rem] [overflow:hidden] [background:#fff] [border:1px_solid_var(--lav-border)] [color:inherit] [text-decoration:none] [transition:box-shadow_0.5s,border-color_0.4s] [&:hover]:[border-color:#cfc2ff] [&:hover]:[box-shadow:0_2.4rem_6rem_rgba(106,_65,_249,_0.12)] [&_.csgl]:[transition:transform_0.8s_cubic-bezier(.16,1,.3,1)] [&:hover_.csgl]:[transform:scale(1.04)] [&_.csga]:[transition:transform_0.5s_cubic-bezier(.16,1,.3,1)] [&:hover_.csga]:[transform:translateX(0.6rem)] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_767px)]:[border-radius:2.4rem]">
      <Thumb c={c} />
      <span className="csg__body [display:flex] [flex-direction:column] [padding:5.6rem_6.4rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[padding:4.8rem_5.2rem] [@media(min-width:_768px)_and_(max-width:_1099px)]:[padding:4rem] [@media(max-width:_767px)]:[padding:2.8rem_2.2rem]">
        <span className="[font-size:max(1.7rem,15px)] [color:#636673]">{meta}</span>
        <span className="[margin-top:1.4rem] [font-weight:500] [font-size:4.8rem] [line-height:1.08] [letter-spacing:-0.12rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:4.2rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:2.8rem] [@media(max-width:_640px)]:[font-size:2.4rem]">{c.title}</span>
        <span className="[margin-top:2rem] [display:flex] [flex-wrap:wrap] [align-items:center] [gap:0.8rem_2.4rem] [font-size:max(1.7rem,15px)] [color:#4a4f63]">
          <span className="[color:#636673]">Fixed</span>
          {problemsOf(c).map((k) => { const p = PROBLEMS.find((x) => x.key === k)!; const I = P_ICONS[p.icon] ?? Check; return <span key={k} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [color:var(--ink-2)]"><I size={16} strokeWidth={1.8} className="[color:var(--purple)]" aria-hidden />{p.label}</span>; })}
        </span>
        <span className="csg__stats [margin-top:auto] [padding-top:4rem] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_480px)]:[grid-template-columns:minmax(0,_1fr)]">
          {d.hero.stats.slice(0, 3).map(([v, l]) => {
            /* “14% → 6%” → result 6%, start 14%; a single figure has no start */
            const [from, to] = v.includes('→') ? v.split('→').map((x) => x.trim()) : ['', v];
            return (
              <span key={l} className="[display:flex] [flex-direction:column] [gap:1rem] [padding:2rem_2.2rem] [border-radius:1.6rem] [background:var(--panel)] [border:1px_solid_#efebfb]">
                <span className="[display:block] [font-size:max(1.5rem,13px)] [line-height:1.3] [color:#636673] [&::first-letter]:[text-transform:uppercase]">{l}</span>
                <span className="[display:flex] [align-items:center] [flex-wrap:wrap] [gap:0.6rem_1rem]">
                  <b className="[font-weight:500] [font-size:4rem] [line-height:1] [letter-spacing:-0.12rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:3.4rem] [@media(max-width:_1099px)]:[font-size:3.2rem]">{to}</b>
                  {from && <span className="[display:inline-flex] [align-items:center] [min-height:2.6rem] [padding:0_1rem] [border-radius:999px] [background:#ece6ff] [font-size:max(1.3rem,12px)] [font-weight:500] [color:var(--purple)] [font-variant-numeric:tabular-nums] [white-space:nowrap]">from {from}</span>}
                </span>
              </span>
            );
          })}
        </span>
        <span className="[margin-top:4rem] [display:inline-flex] [align-items:center] [gap:1.2rem] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]">
          Read the case study
          <span className="csga [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:var(--grad)] [color:#fff]"><ArrowRight size={18} aria-hidden /></span>
        </span>
      </span>
    </Link>
  );
}

export function CaseStudiesHub() {
  useEffect(() => setMeta('Medical Billing Case Studies', 'Before-and-after results from practices that handed their billing to AffinityCore Billers, sorted by the problem we fixed: denials, aged A/R, coding, credentialing, prior authorization and full revenue cycle.'), []);
  return (
    <main className="page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <CaseHero />
      <ProblemIndex />
      <Assessment source="case-studies" />
      <CTA eyebrow="/ Your practice next" lines={['Get your own baseline,', 'free, in your own numbers.']} />
    </main>
  );
}

/* ================= Case study template ================= */
export function Board({ c }: { c: Case }) {
  return (
    <div className="cb [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:4rem] [border:1px_solid_rgba(106,_65,_249,_0.14)] [box-shadow:0_4rem_10rem_-4rem_rgba(80,_40,_220,_0.25)] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:-1] [&::before]:[background:rgba(255,_255,_255,_0.72)] [padding:3.6rem] [@media(max-width:_1099px)]:[padding:2rem] [@media(max-width:_1099px)]:[border-radius:2.8rem]">
      <div className="sl__bg [position:absolute] [inset:0] [z-index:-2] [overflow:hidden] [&_img]:[position:absolute] [&_img]:[inset:-4%] [&_img]:[width:108%] [&_img]:[height:108%] [&_img]:[max-width:none] [&_img]:[object-fit:cover] [&_img]:[animation:jy-drift_26s_ease-in-out_infinite_alternate]" aria-hidden><img src={fluted} alt="" /></div>
      <p className="cb__label [display:inline-flex] [align-items:center] [gap:0.8rem] [font-family:var(--f-mono)] [font-size:max(1.3rem,13px)] [text-transform:uppercase] [letter-spacing:0.06em] [color:#6b6f7c] [&_span]:[width:0.8rem] [&_span]:[height:0.8rem] [&_span]:[border-radius:50%] [&_span]:[background:var(--purple)] [&_span]:[box-shadow:0_0_0_0.5rem_rgba(106,_65,_249,_0.14)]"><span />Before → Day 90</p>
      <div className="cb__grid [display:grid] [gap:1.6rem] [margin-top:2rem] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        {[...METRICS].sort((x, y) => Number(y.key === c.headline) - Number(x.key === c.headline)).map((m, i) => {
          const a = c.before[m.key], b = c.after[m.key];
          const lead = m.key === c.headline;
          return (
            <motion.div key={m.key} className={String.raw`cb__tile [display:flex] [flex-direction:column] [gap:1rem] [padding:2.4rem] [border-radius:2.4rem] [background:rgba(255,_255,_255,_0.88)] [border:1px_solid_#fff] [box-shadow:0_1.6rem_4rem_rgba(57,_28,_160,_0.08)] [&.is-lead]:[grid-column:1_/_-1] [&.is-lead]:[color:#fff] [&_small]:[font-family:var(--f-mono)] [&_small]:[font-size:max(1.2rem,12px)] [&_small]:[text-transform:uppercase] [&_small]:[letter-spacing:0.06em] [&_small]:[color:#6b6f7c] [&.is-lead_small]:[color:#d9ceff] [&_em]:[font-style:normal] [&_em]:[font-weight:600] [&_em]:[font-size:max(1.4rem,14px)] [&_em]:[color:var(--purple)] [&.is-lead_em]:[color:#fff] [&.is-lead]:[background:var(--grad)] [&.is-lead]:[border-color:transparent] ${lead ? 'is-lead' : ''}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.6 + i * 0.1 }}>
              <small>{m.label}</small>
              <div className="cb__nums [display:flex] [align-items:center] [gap:1.2rem] [color:#69657a] [&_s]:[font-size:2.4rem] [&_s]:[text-decoration-thickness:2px] [&_b]:[font-weight:500] [&_b]:[font-size:4.4rem] [&_b]:[line-height:1] [&_b]:[letter-spacing:-0.12rem] [&_b]:[color:var(--ink-2)] [&_b]:[font-variant-numeric:tabular-nums] [.cb\_\_tile.is-lead_&]:[color:rgba(255,_255,_255,_0.6)] [.cb\_\_tile.is-lead_&_s]:[font-size:3.2rem] [.cb\_\_tile.is-lead_&_b]:[font-size:9.6rem] [.cb\_\_tile.is-lead_&_b]:[letter-spacing:-0.3rem] [.cb\_\_tile.is-lead_&_b]:[color:#fff] [@media(max-width:_1099px)]:[.cb\_\_tile.is-lead_&_b]:[font-size:6.4rem] [.cb\_\_tile:not(.is-lead)_&_b]:[font-size:3.6rem] [.cb\_\_tile:not(.is-lead)_&_s]:[font-size:max(2rem,16px)]"><s>{a}{m.unit}</s><ArrowRight size={lead ? 22 : 16} /><b><CountUp value={b} suffix={m.unit} start delay={0.9 + i * 0.1} /></b></div>
              <span className="cb__bar [height:0.6rem] [border-radius:1rem] [background:rgba(106,_65,_249,_0.12)] [overflow:hidden] [.cb\_\_tile.is-lead_&]:[background:rgba(255,_255,_255,_0.2)] [&_i]:[display:block] [&_i]:[height:100%] [&_i]:[border-radius:1rem] [&_i]:[transform-origin:left] [.cb\_\_tile.is-lead_&_i]:[background:#fff] [&_i]:[background:var(--grad-x)]"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: Math.min(a, b) / Math.max(a, b) }} transition={{ duration: 1.2, ease: ease.out, delay: 1 + i * 0.1 }} /></span>
              <em>{m.better === 'down' ? `${Math.round((1 - b / a) * 100)}% lower` : `+${b - a} pts`}</em>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function NinetyDays({ c }: { c: Case }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount: 0.4 });
  const [day, setDay] = useState(0);
  const mv = useMotionValue(0);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!on || touched) return;
    const ctl = animate(mv, 90, { duration: 5, ease: 'easeInOut', onUpdate: (v) => { const r = Math.round(v); setDay((d) => (d === r ? d : r)); } });
    return () => ctl.stop();
  }, [on, touched, mv]);
  const fill = useTransform(mv, (v) => v / 90);
  const thumbX = useTransform(mv, (v) => `${(v / 90) * 100}%`);
  const t = day / 90; const e = 1 - Math.pow(1 - t, 2);
  const val = (k: MetricKey) => c.before[k] + (c.after[k] - c.before[k]) * e;
  return (
    <section className="nd container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:10rem]" ref={ref}>
      <div className="nd__head [display:flex] [flex-direction:column] [gap:1.2rem]">
        <Eyebrow>/ The first 90 days</Eyebrow>
        <SplitWords className="h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.08] [letter-spacing:-0.12rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.4rem]" lines={['Drag through', 'the first 90 days.']} stagger={0.04} />
      </div>
      <div className="nd__panel [position:relative] [margin-top:4rem] [padding:4.8rem] [border-radius:4rem] [overflow:hidden] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:auto_-10%_-60%_40%] [&::after]:[height:90%] [&::after]:[pointer-events:none] [@media(max-width:_1099px)]:[padding:3.2rem_2rem] [@media(max-width:_1099px)]:[border-radius:2.8rem] [background:linear-gradient(165deg,_#f4f0ff_0%,_#fbfaff_55%,_#fff_100%)] [color:var(--ink-2)] [border:1px_solid_var(--lav-border)] [box-shadow:0_3rem_8rem_-3rem_rgba(80,_40,_220,_0.18)] [&::after]:[background:radial-gradient(closest-side,_rgba(138,_107,_255,_0.14),_transparent)] [@media(max-width:_640px)]:[padding:3.2rem_2rem]">
        <div className="nd__day [position:absolute] [right:4.8rem] [top:3.6rem] [text-align:right] [&_small]:[display:block] [&_small]:[font-family:var(--f-mono)] [&_small]:[font-size:max(1.2rem,12px)] [&_small]:[text-transform:uppercase] [&_small]:[letter-spacing:0.06em] [&_b]:[font-weight:500] [&_b]:[font-size:7.2rem] [&_b]:[line-height:1] [&_b]:[letter-spacing:-0.2rem] [&_b]:[font-variant-numeric:tabular-nums] [@media(max-width:_1099px)]:[right:2rem] [@media(max-width:_1099px)]:[top:2.4rem] [@media(max-width:_1099px)]:[&_b]:[font-size:5.6rem] [&_small]:[color:#636673] [&_b]:[color:var(--purple)] [@media(max-width:_640px)]:[right:2rem] [@media(max-width:_640px)]:[top:2.4rem] [@media(max-width:_640px)]:[&_b]:[font-size:5.6rem]"><small>Day</small><b>{day}</b></div>
        {/* Custom track (fill, thumb, milestones on the line) driven by a motion value; the native range
            input sits on top, invisible, for drag + keyboard. No per-frame React renders for the visuals. */}
        <div className="nd__slider [position:relative] [margin:8rem_0_7rem] [height:2.8rem] [&_input]:[position:absolute] [&_input]:[inset:-1rem_-1.5rem] [&_input]:[width:calc(100%_+_3rem)] [&_input]:[height:calc(100%_+_2rem)] [&_input]:[margin:0] [&_input]:[opacity:0] [&_input]:[cursor:grab] [&_input]:[z-index:3] [&_input:active]:[cursor:grabbing] [@media(max-width:_1099px)]:[margin:9rem_0.8rem_6rem]">
          <div className="nd__rail [position:absolute] [left:0] [right:0] [top:50%] [height:0.6rem] [margin-top:-0.3rem] [border-radius:1rem] [background:#e6e0fb]" aria-hidden>
            <motion.i className="nd__fill [position:absolute] [inset:0] [border-radius:inherit] [background:var(--grad-x)] [transform-origin:left]" style={{ scaleX: fill }} />
            {c.timeline.map((m) => (
              <span key={m.day} className={String.raw`nd__dot [position:absolute] [top:50%] [width:2rem] [height:2rem] [margin:-1rem_0_0_-1rem] [border-radius:50%] [display:grid] [place-items:center] [background:#fff] [border:1.5px_solid_#d6cdf7] [color:#fff] [transition:background_0.3s,_border-color_0.3s] [&.is-done]:[background:var(--purple)] [&.is-done]:[border-color:var(--purple)] ${day >= m.day ? String.raw`is-done [.pp\_\_list_li&]:[color:var(--ink-2)] [.pa-art\_\_steps_li&]:[color:#6a41f9]` : ''}`} style={{ left: `${(m.day / 90) * 100}%` }}>
                {day >= m.day && <Check size={11} strokeWidth={3.2} />}
              </span>
            ))}
            <motion.b className="nd__thumb [position:absolute] [top:50%] [width:3rem] [height:3rem] [margin:-1.5rem_0_0_-1.5rem] [border-radius:50%] [background:#fff] [border:0.6rem_solid_var(--purple)] [box-shadow:0_0.6rem_1.6rem_rgba(106,_65,_249,_0.35)] [z-index:2] [.nd\_\_slider:focus-within_&]:[outline:2px_solid_var(--purple)] [.nd\_\_slider:focus-within_&]:[outline-offset:4px]!" style={{ left: thumbX }} />
          </div>
          <input type="range" min={0} max={90} value={day} aria-label="Day of engagement"
            onChange={(ev) => { const v = Number(ev.target.value); setTouched(true); mv.set(v); setDay(v); }} />
          <div className="nd__marks [position:absolute] [left:0] [right:0] [top:calc(100%_+_1.2rem)] [height:0]">
            {c.timeline.map((m) => (
              <button key={m.day} aria-label={m.label} className={String.raw`nd__mark [position:absolute] [translate:-50%_0] [color:#636673] [font-size:max(1.3rem,13px)] [white-space:nowrap] [z-index:4] [&.is-done]:[color:var(--ink-2)] [&:first-child]:[translate:0_0] [&:last-child]:[translate:-100%_0] [@media(max-width:_1099px)]:[&_span]:[display:none] [@media(max-width:_640px)]:[scale:0.72] [@media(max-width:_640px)]:[&:first-child]:[display:none] ${day >= m.day ? String.raw`is-done [.pp\_\_list_li&]:[color:var(--ink-2)] [.pa-art\_\_steps_li&]:[color:#6a41f9]` : ''}`} style={{ left: `${(m.day / 90) * 100}%` }} onClick={() => { setTouched(true); mv.set(m.day); setDay(m.day); }}>
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="nd__cols [display:grid] [grid-template-columns:minmax(0,_1.2fr)_minmax(0,_1fr)] [gap:4.8rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]">
          <div className="nd__metrics [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:2.4rem_3.2rem]">
            {METRICS.map((m) => {
              const v = val(m.key);
              return (
                <div key={m.key} className="nd__m [&_small]:[font-size:max(1.4rem,14px)] [&_b]:[display:block] [&_b]:[margin-top:0.4rem] [&_b]:[font-weight:500] [&_b]:[font-size:4.4rem] [&_b]:[letter-spacing:-0.1rem] [&_b]:[font-variant-numeric:tabular-nums] [@media(max-width:_1099px)]:[&_b]:[font-size:3.2rem] [&_small]:[color:#6b6f7c] [&_b]:[color:var(--ink-2)]">
                  <small>{m.label}</small>
                  <b>{fmtM(m.key, v)}</b>
                  <span className="nd__track [display:block] [margin-top:1rem] [height:0.4rem] [border-radius:1rem] [overflow:hidden] [&_i]:[display:block] [&_i]:[height:100%] [&_i]:[transform-origin:left] [&_i]:[transition:transform_0.15s_linear] [background:#e6e0fb] [&_i]:[background:var(--grad-x)]"><i style={{ transform: `scaleX(${v / Math.max(c.before[m.key], c.after[m.key])})` }} /></span>
                </div>
              );
            })}
          </div>
          <div className="nd__log [display:flex] [flex-direction:column] [gap:1.2rem] [min-height:24rem]">
            <AnimatePresence mode="popLayout" initial={false}>
              {[...c.timeline].filter((m) => day >= m.day).reverse().slice(0, 3).map((m) => (
                <motion.div key={m.day} className="nd__entry [padding:1.8rem_2rem] [border-radius:1.6rem] [border:1px_solid_rgba(255,_255,_255,_0.1)] [&_small]:[font-family:var(--f-mono)] [&_small]:[font-size:max(1.2rem,12px)] [&_small]:[text-transform:uppercase] [&_small]:[letter-spacing:0.06em] [&_p]:[margin-top:0.6rem] [&_p]:[font-size:max(1.6rem,15px)] [&_p]:[line-height:1.5] [background:#fff] [border-color:#ece8fa]! [box-shadow:0_1rem_2.4rem_rgba(57,_28,_160,_0.06)] [&_small]:[color:var(--purple)] [&_p]:[color:#4a4f63]" layout initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: ease.out }}>
                  <small>Day {m.day} · {m.label}</small><p>{m.body}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/** every case uses the long template; data/case-detail.ts adds to it, resolveCase() fills the gaps from the base case */
export function CaseStudyPage({ slug }: { slug: string }) {
  const c = getCase(slug)!;
  return <CaseStudyDetail c={c} d={getCaseDetail(slug)} />;
}
