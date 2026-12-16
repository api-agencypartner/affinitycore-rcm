'use client';
/**
 * Long-form content for the practice-size pages (Dec 2026, content-led rewrite, small practices first).
 * PscGroup renders a run of sections with a sticky side panel (free claims review card, a photo, or pricing).
 * Section layouts: stack (H3 + paragraphs), grid (two columns with rules), steps (icon line), plus an optional
 * semantic <table> and an in-content CTA band. All text is in the server HTML; motion is limited to one reveal per block.
 * Data: data/practice-size-content.ts. BEM block: psc.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  UserRound, FileX2, ScrollText, Wallet, Send, RotateCcw, PiggyBank, Users, BarChart3, HeartPulse, ShieldCheck, ClipboardCheck,
  FileCode2, Receipt, PhoneCall, FileSearch, KeyRound, CircleCheckBig, Check, Scale, EyeOff, Eye, Building2, Handshake, Hourglass, UserRoundCheck, Workflow, Phone, TrendingDown, TrendingUp, CalendarDays, Stethoscope, Banknote, type LucideIcon,
} from 'lucide-react';
import { Button, Eyebrow, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import type { ArtAside, ArtFigure, ArtGroup, ArtSection, SizeArticle } from '../data/practice-size-content';
import smallReception from '../assets/ps/small-reception.webp';
import privateOwner from '../assets/ps/private-owner.webp';
import largeMeeting from '../assets/ps/large-meeting.webp';
import flutedPurple from '../assets/fluted-purple.jpg';
import cutSmall from '../assets/ps/cut-small.webp';
import phoneSmall from '../assets/ps/phone-small.webp';
import clipboard from '../assets/ps/clipboard.webp';
import claimForm from '../assets/sv/medical-billing-bottom.jpg';

const ICONS: Record<string, LucideIcon> = { Scale, EyeOff, Eye, Building2, Handshake, Hourglass, UserRoundCheck, Workflow, UserRound, FileX2, ScrollText, Wallet, Send, RotateCcw, PiggyBank, Users, BarChart3, HeartPulse, ShieldCheck, ClipboardCheck, FileCode2, Receipt, PhoneCall, FileSearch, KeyRound, CircleCheckBig };
const PHOTOS: Record<string, string> = { 'small-reception': smallReception, 'private-owner': privateOwner, 'large-meeting': largeMeeting, 'cut-small': cutSmall, 'phone-small': phoneSmall, clipboard, 'claim-form': claimForm };

const H2 = 'h-56 [font-weight:500] [font-size:4.8rem] [line-height:1.06] [letter-spacing:-0.12rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const H3 = '[font-weight:500] [font-size:max(2.4rem,19px)] [line-height:1.25] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:balance]';
const P = '[font-size:max(1.8rem,16px)] [line-height:1.7] [color:#4a4f63] [text-wrap:pretty]';
const GRAD = '[background:linear-gradient(100deg,_#6a41f9,_#5230e0)]';

const Ico = ({ name }: { name?: string }) => {
  const I = name ? ICONS[name] : undefined;
  return I ? <span className="[flex:none] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]" aria-hidden><I size={20} strokeWidth={1.8} /></span> : null;
};

/* ------------------------------------------------------------------ */
/* Side panels                                                         */
/* ------------------------------------------------------------------ */
function ReviewCard({ a }: { a: SizeArticle }) {
  return (
    <div className="psc__review [position:relative] [isolation:isolate] [overflow:hidden] [padding:3.2rem] [border-radius:2.4rem] [color:#fff] [background:linear-gradient(150deg,_#8a6bff,_#6a41f9_50%,_#4a26d8)]">
      <img src={flutedPurple} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.28]" />
      <p className="[font-weight:500] [font-size:max(2.8rem,22px)] [line-height:1.15] [letter-spacing:-0.06rem]">{a.review.title}</p>
      <p className="[margin-top:1.2rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:rgba(255,_255,_255,_0.86)]">{a.review.body}</p>
      <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1rem]">
        {a.review.points.map((t) => (
          <li key={t} className="[display:flex] [align-items:center] [gap:1rem] [font-size:max(1.5rem,14px)]">
            <span className="[flex:none] [display:grid] [place-items:center] [width:2.2rem] [height:2.2rem] [border-radius:50%] [background:rgba(255,_255,_255,_0.18)]" aria-hidden><Check size={12} strokeWidth={3} /></span>{t}
          </li>
        ))}
      </ul>
      <div className="[margin-top:2.8rem]"><Button light block>{a.review.button}</Button></div>
      <a href="tel:+12148512698" className="[margin-top:1.6rem] [display:inline-flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:#fff] [opacity:0.9] [&:hover]:[opacity:1]"><Phone size={15} aria-hidden /> Or call 214-851-2698</a>
    </div>
  );
}

function PhotoPanel({ a }: { a: SizeArticle }) {
  return (
    <figure className="psc__photo [margin:0]">
      <img src={PHOTOS[a.photo.img]} alt={a.photo.alt} className="[display:block] [width:100%] [aspect-ratio:0.82] [object-fit:cover] [border-radius:2.4rem]" />
      <figcaption className="[margin-top:1.4rem] [font-size:max(1.5rem,14px)] [line-height:1.5] [color:#6b6f7c]">{a.photo.caption}</figcaption>
      <div className="[margin-top:2.4rem]"><Button>{a.review.button}</Button></div>
    </figure>
  );
}

function PricingPanel({ a }: { a: SizeArticle }) {
  return (
    <div className="psc__price [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)]">
      <p className="[font-weight:500] [font-size:max(2.4rem,19px)] [line-height:1.2] [color:var(--ink-2)]">Know your real cost before you switch</p>
      <p className="[margin-top:1rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:#4a4f63]">The free review shows what your last month should have paid. The quote that follows is based on those numbers, not a rate card.</p>
      <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-direction:column]">
        {[['Fee', 'Share of net collections'], ['Setup', 'None'], ['Contract', '60 days’ notice'], ['Your money', 'Paid into your bank']].map(([k, v]) => (
          <li key={k} className="[display:flex] [justify-content:space-between] [gap:1.6rem] [padding:1.2rem_0] [border-top:1px_solid_var(--lav-border)] [font-size:max(1.5rem,14px)]">
            <span className="[color:#6b6f7c]">{k}</span><b className="[font-weight:500] [color:var(--ink-2)] [text-align:right]">{v}</b>
          </li>
        ))}
      </ul>
      <div className="[margin-top:2.4rem]"><Button block>Get my quote</Button></div>
    </div>
  );
}

function CtaBand({ c, attached }: { c: NonNullable<ArtSection['cta']>; attached?: boolean }) {
  return (
    <aside className={`psc__cta [position:relative] [isolation:isolate] [overflow:hidden] [display:flex] [align-items:center] [justify-content:space-between] [gap:2.4rem] [padding:3.2rem_3.6rem] ${attached ? '' : '[border-radius:2.4rem]'} ${GRAD} [color:#fff] [@media(max-width:_767px)]:[flex-direction:column] [@media(max-width:_767px)]:[align-items:flex-start] [@media(max-width:_640px)]:[padding:2.8rem_2.4rem]`} aria-label={c.title}>
      <img src={flutedPurple} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.25]" />
      <div className="[max-width:64rem]">
        <p className="[font-weight:500] [font-size:max(2.6rem,20px)] [line-height:1.2] [letter-spacing:-0.05rem]">{c.title}</p>
        <p className="[margin-top:0.8rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:rgba(255,_255,_255,_0.86)]">{c.body}</p>
      </div>
      <Button light>{c.button}</Button>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Diagrams that sit with the text                                     */
/* ------------------------------------------------------------------ */
const FIG = String.raw`psc__fig [margin-top:4.8rem] [.psc\_\_aside_&]:[margin-top:0] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_1.6rem]`;
const FIG_T = '[font-weight:500] [font-size:max(2rem,17px)] [line-height:1.3] [color:var(--ink-2)]';
const CAP = '[margin-top:2.4rem] [font-size:max(1.4rem,13px)] [line-height:1.55] [color:#6b6f7c]';

/** Plays a figure's steps once, the first time it scrolls into view. With motion off it shows the end state. */
function useOnce(n: number, ms: number, wait = 500) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const off = useMotionOff();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (off || !seen) return;
    let k = 0;
    let t: ReturnType<typeof setInterval> | undefined;
    const d = setTimeout(() => {
      t = setInterval(() => {
        k += 1;
        setI(k);
        if (k >= n - 1 && t) clearInterval(t);
      }, ms);
    }, wait);
    return () => { clearTimeout(d); if (t) clearInterval(t); };
  }, [off, seen, n, ms, wait]);
  const step = off ? n - 1 : i;
  return { ref, i: step, live: !off, done: step >= n - 1 };
}

function Figure({ f }: { f: ArtFigure }) {
  if (f.kind === 'leak') return <LeakFig f={f} />;
  if (f.kind === 'lanes') return <LanesFig f={f} />;
  if (f.kind === 'gantt') return <GanttFig f={f} />;
  if (f.kind === 'gap') return <GapFig f={f} />;
  if (f.kind === 'kpis') return <KpiFig f={f} />;
  if (f.kind === 'sites') return <SitesFig f={f} />;
  if (f.kind === 'capacity') return <CapacityFig f={f} />;
  return <ScoreFig f={f} />;
}

/* Leak: claims go out, some come back denied, some of those are never worked. Plays once on view: sent → denied → lost. */
function LeakFig({ f }: { f: Extract<ArtFigure, { kind: 'leak' }> }) {
  const off = useMotionOff();
  const { ref, i: step } = useOnce(3, 450, 450);
  const cells = Array.from({ length: f.total }, (_, i) => (i < f.total - f.denied ? 0 : i < f.total - f.lost ? 1 : 2));
  const tone = ['[background:#d9cfff]', '[background:var(--purple-2)]', '[background:var(--ink-2)]'];
  const nums = [f.total - f.denied, f.denied, f.lost];
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <div className={String.raw`[margin-top:2.8rem] [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:4rem] [align-items:center] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [.psc\_\_aside_&]:[grid-template-columns:minmax(0,_1fr)] [.psc\_\_aside_&]:[gap:2.4rem]`}>
        <div className={String.raw`[display:grid] [grid-template-columns:repeat(10,_minmax(0,_1fr))] [gap:0.6rem] [max-width:52rem] [.psc\_\_aside_&]:[max-width:none] [.psc\_\_aside_&]:[gap:0.4rem]`} role="img" aria-label={`${nums[0]} of ${f.total} claims ${f.labels[0]}, ${f.denied} ${f.labels[1]}, ${f.lost} of those ${f.labels[2]}.`}>
          {cells.map((c, i) => (
            <motion.span key={i} className={String.raw`[aspect-ratio:1] [border-radius:0.5rem] [.psc\_\_aside_&]:[aspect-ratio:2.2] [.psc\_\_aside_&]:[border-radius:0.4rem] ${tone[c === 2 ? (step >= 2 ? 2 : step >= 1 ? 1 : 0) : c === 1 ? (step >= 1 ? 1 : 0) : 0]} [transition:background-color_0.25s_ease]`}
              style={{ transitionDelay: `${(i % 10) * 20 + Math.floor(i / 10) * 12}ms` }}
              initial={off ? false : { opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={vp} transition={{ duration: 0.3, ease: ease.out, delay: c ? 0.3 + (i % 10) * 0.025 : (i / 100) * 0.25 }} />
          ))}
        </div>
        <ul className={String.raw`[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column] [.psc\_\_aside_&]:[display:grid] [.psc\_\_aside_&]:[grid-template-columns:repeat(3,_minmax(0,_1fr))] [.psc\_\_aside_&]:[gap:1.6rem]`}>
          {f.labels.map((l, i) => (
            <li key={l} style={{ opacity: i <= step ? 1 : 0.4, transition: 'opacity .5s' }} className={String.raw`[display:flex] [align-items:center] [gap:1.6rem] [padding:1.6rem_0] [&+&]:[border-top:1px_solid_var(--lav-border)] [.psc\_\_aside_&]:[flex-wrap:wrap] [.psc\_\_aside_&]:[gap:0.4rem_1rem] [.psc\_\_aside_&]:[padding:0] [.psc\_\_aside_&]:[border-top:0]!`}>
              <i className={`[flex:none] [width:1.6rem] [height:1.6rem] [border-radius:0.4rem] ${tone[i]}`} aria-hidden />
              <b className="[font-weight:500] [font-size:max(3.6rem,26px)] [line-height:1] [letter-spacing:-0.08rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [min-width:6.4rem] [.psc\_\_aside_&]:[min-width:0]">{nums[i]}</b>
              <span className={String.raw`[font-size:max(1.6rem,15px)] [color:#4a4f63] [.psc\_\_aside_&]:[flex-basis:100%] [.psc\_\_aside_&]:[font-size:max(1.5rem,14px)]`}>{l}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* Lanes: one claim travels from booking to payment. Each stage lights up as it arrives, with the tasks coloured by who does them. Plays once on view. */
const STAGE_ICONS: LucideIcon[] = [CalendarDays, Stethoscope, Send, RotateCcw];
function LanesFig({ f }: { f: Extract<ArtFigure, { kind: 'lanes' }> }) {
  const n = f.phases.length;
  const { ref, i } = useOnce(n + 1, 650, 400);
  const practice = f.rows.find((r) => !r.us);
  const us = f.rows.find((r) => r.us);
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <p className="[margin-top:1.2rem] [display:flex] [flex-wrap:wrap] [gap:0.6rem_1.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]">
        {practice && <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className="[width:1.2rem] [height:1.2rem] [border-radius:0.4rem] [background:#fff] [border:1.5px_solid_#d9cfff]" aria-hidden />{practice.who}</span>}
        {us && <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className={`[width:1.2rem] [height:1.2rem] [border-radius:0.4rem] ${GRAD}`} aria-hidden />{us.who}</span>}
      </p>
      <ol className="psc-flow [list-style:none] [margin:2.4rem_0_0] [padding:0] [display:flex] [flex-direction:column]">
        {f.phases.map((ph, j) => {
          const Ico = STAGE_ICONS[j % STAGE_ICONS.length];
          const on = i >= j;
          return (
            <li key={ph} className="[position:relative] [display:grid] [grid-template-columns:3.6rem_minmax(0,_1fr)] [gap:1.6rem] [padding-bottom:2.4rem]">
              {/* segment to the next stage */}
              <span aria-hidden className="[position:absolute] [left:1.7rem] [top:3.6rem] [bottom:0] [width:2px] [background:var(--lav-border)]">
                <span className="[position:absolute] [inset:0] [background:var(--purple)] [transform-origin:top] [transition:scale_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ scale: `1 ${i > j ? 1 : 0}` }} />
              </span>
              <span aria-hidden className="[position:relative] [z-index:1] [display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:50%] [transition:background_.4s,color_.4s,box-shadow_.4s]"
                style={{ background: on ? 'var(--purple)' : '#fff', color: on ? '#fff' : '#b5a8ec', boxShadow: i === j ? '0 0 0 0.6rem rgba(106,65,249,.16)' : on ? 'none' : 'inset 0 0 0 1.5px #ddd4fb' }}>
                <Ico size={16} strokeWidth={2} />
              </span>
              <div className="[transition:opacity_.4s]" style={{ opacity: on ? 1 : 0.4 }}>
                <b className="[display:block] [padding-top:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--ink-2)]">{ph}</b>
                <div className="[margin-top:1rem] [display:flex] [flex-wrap:wrap] [gap:0.6rem]">
                  {f.rows.flatMap((r) => r.cells[j].map((t) => (
                    <span key={r.who + t} className={`[display:inline-flex] [align-items:center] [padding:0.6rem_1.2rem] [border-radius:999px] [font-size:max(1.4rem,13px)] [line-height:1.3] ${r.us ? `${GRAD} [color:#fff]` : '[background:#fff] [border:1px_solid_#ddd4fb] [color:#4a4f63]'}`}>{t}</span>
                  )))}
                </div>
              </div>
            </li>
          );
        })}
        <li className="[display:grid] [grid-template-columns:3.6rem_minmax(0,_1fr)] [gap:1.6rem] [align-items:center]">
          <span aria-hidden className="[display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:50%] [transition:background_.4s,color_.4s]" style={{ background: i >= n ? 'var(--purple)' : '#fff', color: i >= n ? '#fff' : '#b5a8ec', boxShadow: i >= n ? '0 0 0 0.6rem rgba(106,65,249,.16)' : 'inset 0 0 0 1.5px #ddd4fb' }}><Banknote size={16} strokeWidth={2} /></span>
          <b className="[font-weight:500] [font-size:max(1.6rem,15px)] [transition:color_.4s]" style={{ color: i >= n ? 'var(--purple)' : '#b5a8ec' }}>Paid into your bank account</b>
        </li>
      </ol>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}


const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';
const money = (n: number) => `$${n.toLocaleString('en-US')}`;

/* Gap: each paid claim fills toward its contracted rate; the short ones are flagged and totalled. Plays once on view. */
function GapFig({ f }: { f: Extract<ArtFigure, { kind: 'gap' }> }) {
  const { ref, i } = useOnce(3, 650, 300);
  const short = f.rows.reduce((t, r) => t + Math.max(0, r.contract - r.paid), 0);
  const n = f.rows.filter((r) => r.paid < r.contract).length;
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <p className="[margin-top:1.2rem] [display:flex] [flex-wrap:wrap] [gap:0.6rem_1.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]">
        <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className={`[width:1.2rem] [height:1.2rem] [border-radius:0.4rem] ${GRAD}`} aria-hidden />Paid</span>
        <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className="[width:1.2rem] [height:1.2rem] [border-radius:0.4rem] [border:1.5px_dashed_var(--purple-2)]" aria-hidden />Contracted rate</span>
      </p>
      <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.4rem]">
        {f.rows.map((r, k) => {
          const gap = r.contract - r.paid;
          return (
            <li key={r.code + k} className="[display:grid] [grid-template-columns:minmax(0,_13.6rem)_minmax(0,_1fr)_6.4rem] [gap:1.2rem] [align-items:center]">
              <span className="[display:flex] [flex-direction:column] [line-height:1.25]">
                <b className="[font-family:var(--f-mono)] [font-weight:500] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]">{r.code}</b>
                <span className="[font-size:max(1.3rem,12px)] [color:#6b6f7c]">{r.label}</span>
              </span>
              <span className="[position:relative] [height:2.8rem] [border-radius:0.8rem] [border:1.5px_dashed_#cbbcff] [background:#fff]">
                <span className={`[position:absolute] [left:0] [top:0] [bottom:0] [border-radius:0.7rem] ${GRAD} [transform-origin:left] [transition:scale_0.8s_${EASE_OUT}]`}
                  style={{ width: `${(r.paid / r.contract) * 100}%`, scale: `${i >= 1 ? 1 : 0} 1`, transitionDelay: `${k * 60}ms` }} />
              </span>
              <span className="[justify-self:end] [font-size:max(1.4rem,13px)] [font-variant-numeric:tabular-nums] [white-space:nowrap]">
                {gap > 0
                  ? <b className="[display:inline-block] [padding:0.3rem_0.8rem] [border-radius:999px] [background:var(--ink-2)] [color:#fff] [font-weight:500] [transition:opacity_.4s,scale_.4s]" style={{ opacity: i >= 2 ? 1 : 0, scale: i >= 2 ? '1' : '0.8' }}>−{money(gap)}</b>
                  : <span className="[color:var(--purple)] [display:inline-flex] [align-items:center] [gap:0.4rem] [transition:opacity_.4s]" style={{ opacity: i >= 2 ? 1 : 0 }}><Check size={14} strokeWidth={3} aria-hidden />Paid</span>}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="[margin-top:2.4rem] [padding:1.8rem_2rem] [border-radius:1.6rem] [display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [transition:background_.5s,color_.5s]" style={{ background: i >= 2 ? 'var(--ink-2)' : '#fff', color: i >= 2 ? '#fff' : 'var(--ink-2)', border: '1px solid var(--lav-border)' }}>
        <span className="[font-size:max(1.5rem,14px)]">{n} of {f.rows.length} claims paid short</span>
        <b className="[font-weight:500] [font-size:max(2.4rem,19px)] [font-variant-numeric:tabular-nums]">{i >= 2 ? money(short) : '$0'} owed</b>
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* KPIs: the monthly owner report; each measure fills toward its target and gets a status. Plays once on view. */
function KpiFig({ f }: { f: Extract<ArtFigure, { kind: 'kpis' }> }) {
  const { ref, i } = useOnce(f.rows.length + 1, 260, 300);
  const fmt = (v: number, u: string) => (u === 'K' ? `$${v}K` : `${v}${u}`);
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <div className="[margin-top:2rem] [padding:2.4rem] [border-radius:2rem] [background:#fff] [border:1px_solid_var(--lav-border)] [box-shadow:0_1.6rem_4rem_rgba(40,_20,_120,_0.06)]">
        <div className="[display:flex] [justify-content:space-between] [align-items:baseline] [gap:1.2rem] [padding-bottom:1.6rem] [border-bottom:1px_solid_var(--lav-border)]">
          <b className="[font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">Owner report</b>
          <span className="[font-size:max(1.4rem,13px)] [color:#6b6f7c]">{f.month}</span>
        </div>
        <ul className="[list-style:none] [margin:0] [padding:0]">
          {f.rows.map((r, k) => {
            const on = i > k;
            const ok = r.better === 'up' ? r.value >= r.target : r.value <= r.target;
            return (
              <li key={r.label} className="[padding:1.6rem_0] [border-bottom:1px_solid_#f1eef8] [last:border-bottom:0] [last:padding-bottom:0]">
                <div className="[display:flex] [justify-content:space-between] [align-items:baseline] [gap:1.2rem]">
                  <span className="[font-size:max(1.5rem,14px)] [color:#4a4f63]">{r.label}</span>
                  <span className="[display:inline-flex] [align-items:baseline] [gap:0.8rem]">
                    <b className="[font-weight:500] [font-size:max(2rem,17px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{fmt(r.value, r.unit)}</b>
                    <span className="[display:inline-flex] [align-items:center] [gap:0.3rem] [padding:0.2rem_0.8rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-size:max(1.2rem,11px)] [font-weight:500] [transition:opacity_.4s]" style={{ opacity: on && ok ? 1 : 0 }}><Check size={11} strokeWidth={3} aria-hidden />On target</span>
                  </span>
                </div>
                <span className="[position:relative] [display:block] [margin-top:1rem] [height:0.8rem] [border-radius:999px] [background:#efebfb]">
                  <span className={`[position:absolute] [left:0] [top:0] [bottom:0] [border-radius:999px] ${GRAD} [transform-origin:left] [transition:scale_0.7s_${EASE_OUT}]`} style={{ width: `${(r.value / r.max) * 100}%`, scale: `${on ? 1 : 0} 1` }} />
                  <span className="[position:absolute] [top:-0.4rem] [bottom:-0.4rem] [width:2px] [border-radius:2px] [background:var(--ink-2)]" style={{ left: `${(r.target / r.max) * 100}%` }} title={`Target ${fmt(r.target, r.unit)}`} />
                </span>
                <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.2rem,11px)] [color:#8a8fa0]">Target {r.better === 'up' ? 'at least' : 'under'} {fmt(r.target, r.unit)}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* Sites: days in A/R by location against the target; the group average looks fine until the aging site is flagged. Plays once on view. */
function SitesFig({ f }: { f: Extract<ArtFigure, { kind: 'sites' }> }) {
  const { ref, i } = useOnce(3, 700, 300);
  const max = Math.max(...f.rows.map((r) => r.ar)) * 1.12;
  const avg = Math.round(f.rows.reduce((t, r) => t + r.ar, 0) / f.rows.length);
  const pct = (v: number) => `${(v / max) * 100}%`;
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <div className="[margin-top:2rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1rem]">
        <div className="[padding:1.4rem_1.6rem] [border-radius:1.4rem] [background:#fff] [border:1px_solid_var(--lav-border)]">
          <span className="[display:block] [font-size:max(1.3rem,12px)] [color:#6b6f7c]">Group average</span>
          <b className="[font-weight:500] [font-size:max(2.4rem,19px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{avg} days</b>
        </div>
        <div className="[padding:1.4rem_1.6rem] [border-radius:1.4rem] [transition:background_.5s,color_.5s,border-color_.5s]" style={{ background: i >= 2 ? 'var(--ink-2)' : '#fff', color: i >= 2 ? '#fff' : 'var(--ink-2)', border: `1px solid ${i >= 2 ? 'var(--ink-2)' : 'var(--lav-border)'}` }}>
          <span className="[display:block] [font-size:max(1.3rem,12px)] [opacity:0.75]">Sites over target</span>
          <b className="[font-weight:500] [font-size:max(2.4rem,19px)] [font-variant-numeric:tabular-nums]">{i >= 2 ? f.rows.filter((r) => r.ar > f.target).length : '—'}</b>
        </div>
      </div>
      <div className="[position:relative] [margin-top:4.4rem]">
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
          {f.rows.map((r, k) => {
            const bad = r.ar > f.target;
            return (
              <li key={r.site} className="[display:grid] [grid-template-columns:9.6rem_minmax(0,_1fr)] [gap:1.2rem] [align-items:center]">
                <span className="[font-size:max(1.5rem,14px)] [color:var(--ink-2)] [font-weight:500]">{r.site}</span>
                <span className="[position:relative] [height:3.2rem]">
                  <span className={`[position:absolute] [left:0] [top:0] [bottom:0] [display:flex] [align-items:center] [justify-content:flex-end] [padding-right:1rem] [border-radius:0.8rem] [transform-origin:left] [transition:scale_0.8s_${EASE_OUT},background_.5s] [color:#fff] [font-size:max(1.3rem,12px)] [font-weight:500] [font-variant-numeric:tabular-nums] [white-space:nowrap]`}
                    style={{ width: pct(r.ar), scale: `${i >= 1 ? 1 : 0} 1`, transitionDelay: `${k * 70}ms`, background: bad && i >= 2 ? 'var(--ink-2)' : 'linear-gradient(100deg,#8a6bff,#6a41f9)' }}>{r.ar}d</span>
                </span>
              </li>
            );
          })}
        </ul>
        <span aria-hidden className="[position:absolute] [top:-1.2rem] [bottom:-0.4rem] [width:0] [border-left:1.5px_dashed_var(--ink-2)] [pointer-events:none]" style={{ left: `calc(10.8rem + (100% - 10.8rem) * ${f.target / max})` }}>
          <span className="[position:absolute] [top:-2rem] [left:0] [translate:-50%_0] [white-space:nowrap] [font-size:max(1.2rem,11px)] [color:var(--ink-2)] [font-weight:500]">Target {f.target}d</span>
        </span>
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* Capacity: weekly claim volume; your team covers up to its line, our billers take the rest, so nothing rolls over. Plays once on view. */
function CapacityFig({ f }: { f: Extract<ArtFigure, { kind: 'capacity' }> }) {
  const { ref, i } = useOnce(3, 800, 300);
  const max = Math.max(...f.rows.map((r) => r.volume)) * 1.12;
  const over = f.rows.reduce((t, r) => t + Math.max(0, r.volume - f.team), 0);
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <p className="[margin-top:1.2rem] [display:flex] [flex-wrap:wrap] [gap:0.6rem_1.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]">
        <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className="[width:1.2rem] [height:1.2rem] [border-radius:0.4rem] [background:#d9cfff]" aria-hidden />Your team</span>
        <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className={`[width:1.2rem] [height:1.2rem] [border-radius:0.4rem] ${GRAD}`} aria-hidden />AffinityCore Billers</span>
        <span className="[display:inline-flex] [align-items:center] [gap:0.6rem]"><i className="[width:1.6rem] [height:0] [border-top:1.5px_dashed_var(--ink-2)]" aria-hidden />Your team’s capacity, {f.team.toLocaleString('en-US')} a week</span>
      </p>
      <div className="[position:relative] [margin-top:3.2rem] [height:26rem] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.2rem] [align-items:end] [border-bottom:1px_solid_var(--lav-border)]">
        {f.rows.map((r, k) => {
          const base = Math.min(r.volume, f.team);
          const top = Math.max(0, r.volume - f.team);
          return (
            <div key={r.label} className="[position:relative] [height:100%] [display:flex] [flex-direction:column] [justify-content:flex-end]">
              <span className="[display:block] [text-align:center] [margin-bottom:0.6rem] [font-size:max(1.3rem,12px)] [font-weight:500] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [transition:opacity_.4s]" style={{ opacity: i >= 1 ? 1 : 0 }}>{r.volume.toLocaleString('en-US')}</span>
              <span className={`[display:block] [border-radius:0.8rem_0.8rem_0_0] ${GRAD} [transform-origin:bottom] [transition:scale_0.7s_${EASE_OUT}]`} style={{ height: `${(top / max) * 100}%`, scale: `1 ${i >= 2 ? 1 : 0}`, transitionDelay: `${k * 80}ms` }} />
              <span className={`[display:block] [background:#d9cfff] [transform-origin:bottom] [transition:scale_0.7s_${EASE_OUT}] ${top ? '' : '[border-radius:0.8rem_0.8rem_0_0]'}`} style={{ height: `${(base / max) * 100}%`, scale: `1 ${i >= 1 ? 1 : 0}`, transitionDelay: `${k * 70}ms` }} />
            </div>
          );
        })}
        <span aria-hidden className="[position:absolute] [left:0] [right:0] [height:0] [border-top:1.5px_dashed_var(--ink-2)] [pointer-events:none]" style={{ bottom: `${(f.team / max) * 100}%` }} />
      </div>
      <div className="[margin-top:1rem] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.2rem] [font-size:max(1.3rem,12px)] [color:#6b6f7c] [text-align:center]">{f.rows.map((r) => <span key={r.label}>{r.label}</span>)}</div>
      <div className="[margin-top:2rem] [padding:1.6rem_2rem] [border-radius:1.6rem] [display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [background:#fff] [border:1px_solid_var(--lav-border)]">
        <span className="[font-size:max(1.5rem,14px)] [color:#4a4f63]">Claims rolled into next month</span>
        <b className="[font-weight:500] [font-size:max(2.4rem,19px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [transition:color_.4s]" style={{ color: i >= 2 ? 'var(--purple)' : 'var(--ink-2)' }}>{i >= 2 ? '0' : over.toLocaleString('en-US')}</b>
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* Gantt: once on view, a week marker sweeps the first 90 days; the plan fills in behind it and each check-in lights up as it is reached. */
const TICK = 150;
function GanttFig({ f }: { f: Extract<ArtFigure, { kind: 'gantt' }> }) {
  const off = useMotionOff();
  const { ref, i, live: on, done } = useOnce(f.weeks + 1, TICK, 700);
  const live = on && !done;
  const w = Math.min(i, f.weeks);
  const jump = i === 0;
  const head = `${(w / f.weeks) * 100}%`;
  const pct = (w: number) => `${((w - 1) / f.weeks) * 100}%`;
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <div className="[margin-top:2.8rem]">
        <div className="[position:relative] [display:grid] [grid-template-columns:20rem_minmax(0,_1fr)] [row-gap:1rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[row-gap:0.4rem]">
          <span className="[@media(max-width:_640px)]:[display:none]" />
          <div className="[position:relative] [display:grid] [grid-template-columns:repeat(13,_minmax(0,_1fr))] [font-size:max(1.2rem,11px)] [color:#6b6f7c] [padding-bottom:0.8rem] [border-bottom:1px_solid_var(--lav-border)]">
            {Array.from({ length: f.weeks }, (_, i) => <span key={i} className="[text-align:center] [font-variant-numeric:tabular-nums]"><span className={String.raw`[@media(max-width:_640px)]:[display:none] [.psc\_\_aside_&]:[display:none]`}>W</span>{i + 1}</span>)}
          </div>
          {f.bars.map((b, i) => (
            <div key={b.label} className="[display:contents]">
              <span className="[display:flex] [align-items:center] [font-size:max(1.5rem,14px)] [color:var(--ink-2)] [font-weight:500] [@media(max-width:_640px)]:[margin-top:1rem]">{b.label}</span>
              <div className="[position:relative] [height:4.4rem] [background:repeating-linear-gradient(90deg,_transparent_0_calc(100%/13_-_1px),_#ece7fb_calc(100%/13_-_1px)_calc(100%/13))]">
                <motion.span className={`[position:absolute] [top:0.6rem] [bottom:0.6rem] [border-radius:999px] [transform-origin:left] ${GRAD}`}
                  style={{ left: pct(b.from), width: `${((b.to - b.from + 1) / f.weeks) * 100}%` }}
                  initial={off ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={vp} transition={{ duration: 0.9, ease: ease.out, delay: 0.15 * i }} />
                {live && <span aria-hidden className="[position:absolute] [top:0] [bottom:0] [right:0] [background:rgba(249,248,255,.72)] [pointer-events:none]" style={{ left: head, transition: jump ? 'none' : `left ${TICK}ms linear` }} />}
              </div>
            </div>
          ))}
          <span className="[display:flex] [align-items:center] [font-size:max(1.5rem,14px)] [color:#6b6f7c] [@media(max-width:_640px)]:[display:none]">Check-ins</span>
          <p className="[display:none] [@media(max-width:_640px)]:[display:flex] [margin-top:1.2rem] [align-items:flex-start] [gap:0.8rem] [font-size:15px] [line-height:1.5] [color:var(--ink-2)]"><BarChart3 size={16} className="[flex:none] [margin-top:0.3rem] [color:var(--purple)]" aria-hidden />{f.marks.map((m) => `${m.label} (week ${m.at})`).join(', ')}</p>
          <div className="[position:relative] [height:4.4rem] [@media(max-width:_640px)]:[display:none]">
            {f.marks.map((m) => (
              <span key={m.at} className={String.raw`[position:absolute] [top:50%] [translate:-50%_-50%] [white-space:nowrap] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.5rem_1rem] [transition:background-color_.4s,color_.4s,scale_.4s] [border-radius:999px] [border:1px_solid_#d9cfff] [font-size:max(1.3rem,11px)] [@media(max-width:_640px)]:[padding:0.4rem_0.7rem] [font-weight:500] [.psc\_\_aside_&]:[padding:0.3rem_0.8rem]! [.psc\_\_aside_&]:[&_svg]:[display:none] [.psc\_\_aside_&]:[font-size:max(1.2rem,11px)]!`}
                style={{ background: w >= m.at ? 'var(--purple)' : '#fff', color: w >= m.at ? '#fff' : 'var(--purple)', scale: live && w === m.at ? 1.08 : 1, ...(m.at >= f.weeks ? { right: 0, translate: '0 -50%' } : { left: `calc(${((m.at - 0.5) / f.weeks) * 100}%)` }) }}><BarChart3 size={13} aria-hidden />{m.label}</span>
            ))}
          </div>
          {live && (
            <div aria-hidden className="[position:absolute] [top:0] [bottom:5.4rem] [left:20rem] [right:0] [pointer-events:none] [@media(max-width:_640px)]:[display:none]">
              <span className="[position:absolute] [top:2.4rem] [bottom:0] [width:2px] [margin-left:-1px] [background:var(--purple)] [border-radius:2px]" style={{ left: head, transition: jump ? 'none' : `left ${TICK}ms linear` }}>
                <span className="[position:absolute] [top:-0.5rem] [left:50%] [translate:-50%_0] [width:1rem] [height:1rem] [border-radius:50%] [background:var(--purple)] [box-shadow:0_0_0_0.4rem_rgba(106,65,249,.18)]" />
              </span>
            </div>
          )}
        </div>
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* Score: each measure is traced month by month, the current month highlighted. */
function ScoreFig({ f }: { f: Extract<ArtFigure, { kind: 'score' }> }) {
  const off = useMotionOff();
  const uid = useId().replace(/:/g, '');
  const n = f.cols.length;
  const { ref, i: at, live } = useOnce(n, 700);
  const reveal = (at / Math.max(n - 1, 1)) * 104;
  return (
    <figure ref={ref as React.RefObject<HTMLElement>} className={FIG}>
      <figcaption className={FIG_T}>{f.title}</figcaption>
      <div className="[margin-top:2.4rem] [display:flex] [justify-content:space-between] [gap:1.6rem] [padding-bottom:1.2rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c] [@media(max-width:_640px)]:[display:none]">
        <span className="[width:24rem]">Measure</span><span className="[flex:1]">{f.cols.map((c, j) => <span key={c}>{j > 0 && ' → '}<span style={{ color: live && at === j ? 'var(--purple)' : undefined, fontWeight: live && at === j ? 500 : undefined }} className="[transition:color_.4s]">{c}</span></span>)}</span><span>Direction</span>
      </div>
      <div className="[display:flex] [flex-direction:column]">
        {f.rows.map((r, i) => {
          const pts = r.pts.map((v, j) => `${(j / (r.pts.length - 1)) * 100},${40 - v * 36}`).join(' ');
          const D = r.dir === 'down' ? TrendingDown : TrendingUp;
          return (
            <div key={r.label} className="[display:grid] [grid-template-columns:24rem_minmax(0,_1fr)_auto] [gap:1.6rem_2.4rem] [align-items:center] [padding:1.6rem_0] [border-top:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)_auto]">
              <b className="[font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]">{r.label}</b>
              <motion.div className="[position:relative] [height:5.6rem] [@media(max-width:_640px)]:[grid-column:1/-1] [@media(max-width:_640px)]:[grid-row:2]"
                initial={off ? false : { opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.12 }}>
                <svg viewBox="0 0 100 44" preserveAspectRatio="none" className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible]" aria-hidden>
                  <line x1="0" x2="100" y1="42" y2="42" stroke="#e6dfff" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  <defs><clipPath id={`${uid}-${i}`}><motion.rect x="-2" y="-4" height="52" initial={false} animate={{ width: reveal }} transition={{ duration: at === 0 ? 0 : 0.9, ease: ease.inOut }} /></clipPath></defs>
                  <polyline points={pts} fill="none" stroke="#d9cfff" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline clipPath={`url(#${uid}-${i})`} points={pts} fill="none" stroke="#6a41f9" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {r.pts.map((v, j) => (
                  <span key={j} className="[position:absolute] [width:1rem] [height:1rem] [translate:-50%_-50%] [border-radius:50%] [border:2px_solid_var(--purple)] [transition:background-color_.4s,scale_.4s,opacity_.4s]"
                    style={{ background: live && at === j ? 'var(--purple)' : '#fff', scale: live && at === j ? 1.5 : 1, opacity: !live || j <= at ? 1 : 0.35, left: `${(j / (r.pts.length - 1)) * 100}%`, top: `${((40 - v * 36) / 44) * 100}%` }} aria-hidden />
                ))}
              </motion.div>
              <span className="[justify-self:end] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-weight:500] [font-size:max(1.4rem,13px)] [white-space:nowrap]"><D size={15} aria-hidden />{r.note}</span>
            </div>
          );
        })}
      </div>
      <p className={CAP}>{f.caption}</p>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* A section                                                           */
/* ------------------------------------------------------------------ */
function Section({ s, first, hideFigure }: { s: ArtSection; first: boolean; hideFigure?: boolean }) {
  const off = useMotionOff();
  const fade = (i = 0) => (off ? {} : { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: vp, transition: { duration: 0.7, ease: ease.out, delay: i * 0.04 } });
  const layout = s.layout ?? 'stack';
  return (
    <section id={s.id} className={`psc__sec [scroll-margin-top:10rem] ${first ? '' : '[margin-top:12rem] [@media(max-width:_1099px)]:[margin-top:8rem]'}`} aria-labelledby={`psc-${s.id}`}>
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
        <Eyebrow>{s.eyebrow}</Eyebrow>
        <div id={`psc-${s.id}`}><SplitWords className={H2} lines={s.lines} /></div>
      </div>
      <div className="[margin-top:2.8rem] [display:flex] [flex-direction:column] [gap:1.6rem]">
        {s.intro.map((t, i) => <p key={i} className={P}>{t}</p>)}
      </div>
      {s.figure && !hideFigure && <Figure f={s.figure} />}

      {s.items && layout === 'stack' && (
        <div className="psc__stack [margin-top:4rem] [display:flex] [flex-direction:column] [border-top:1px_solid_var(--lav-border)]">
          {s.items.map((it, i) => (
            <motion.div key={it.h} {...fade(i)} className={`[display:grid] ${it.icon ? '[grid-template-columns:auto_minmax(0,_1fr)]' : '[grid-template-columns:minmax(0,_1fr)]'} [gap:2.4rem] [padding:3.2rem_0] [border-bottom:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:1.6rem]`}>
              {it.icon && <Ico name={it.icon} />}
              <div>
                <h3 className={H3}>{it.h}</h3>
                {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1.2rem]`}>{t}</p>)}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {s.items && layout === 'grid' && (
        <div className="psc__grid [margin-top:4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1px] [background:var(--lav-border)] [border:1px_solid_var(--lav-border)] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {s.items.map((it, i) => (
            <motion.div key={it.h} {...fade(i)} className="[padding:3.2rem] [background:#fff] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
              <Ico name={it.icon} />
              <h3 className={`${H3} [margin-top:2rem]`}>{it.h}</h3>
              {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1rem]`}>{t}</p>)}
            </motion.div>
          ))}
          {s.cta && <div className="[grid-column:1/-1]"><CtaBand c={s.cta} attached /></div>}
        </div>
      )}

      {s.items && layout === 'steps' && (
        <ol className="psc__steps [list-style:none] [margin:4.8rem_0_0] [padding:0] [position:relative]">
          <span aria-hidden className="[position:absolute] [left:2.2rem] [top:2.2rem] [bottom:2.2rem] [width:1px] [background:linear-gradient(var(--purple),_#e6dfff)]" />
          {s.items.map((it, i) => (
            <motion.li key={it.h} {...fade(i)} className="[position:relative] [display:grid] [grid-template-columns:4.4rem_minmax(0,_1fr)] [gap:2.4rem] [padding-bottom:4rem] [&:last-child]:[padding-bottom:0]">
              <span className="[position:relative] [z-index:1] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#fff] [border:1px_solid_#d9cfff] [color:var(--purple)] [box-shadow:0_0_0_0.6rem_#fff]" aria-hidden>
                {(() => { const I = it.icon ? ICONS[it.icon] : Check; return <I size={19} strokeWidth={1.8} />; })()}
              </span>
              <div className="[padding-top:0.6rem]">
                <h3 className={H3}>{it.h}</h3>
                {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1rem]`}>{t}</p>)}
              </div>
            </motion.li>
          ))}
        </ol>
      )}

      {s.table && (
        <div className="psc__table [margin-top:4rem] [border:1px_solid_var(--lav-border)] [border-radius:2.4rem] [overflow:auto]">
          <table className="[width:100%] [min-width:64rem] [border-collapse:collapse] [font-size:max(1.6rem,15px)] [line-height:1.5]">
            <caption className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip:rect(0_0_0_0)]">{s.table.caption}</caption>
            <thead>
              <tr>
                {s.table.head.map((h, i) => (
                  <th key={i} scope="col" className={`[text-align:left] [padding:2rem_2.4rem] [font-weight:500] [font-size:max(1.7rem,15px)] ${i === 2 ? `${GRAD} [color:#fff]` : '[background:var(--panel)] [color:var(--ink-2)]'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map(([k, a, b]) => (
                <tr key={k} className="[border-top:1px_solid_var(--lav-border)]">
                  <th scope="row" className="[text-align:left] [vertical-align:top] [padding:1.8rem_2.4rem] [font-weight:500] [color:var(--ink-2)] [width:22%]">{k}</th>
                  <td className="[vertical-align:top] [padding:1.8rem_2.4rem] [color:#6b6f7c]">{a}</td>
                  <td className="[vertical-align:top] [padding:1.8rem_2.4rem] [color:var(--ink-2)] [background:#faf8ff]">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {s.after?.map((it) => (
        <div key={it.h} className="[margin-top:4.8rem]">
          <h3 className={H3}>{it.h}</h3>
          {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1.2rem]`}>{t}</p>)}
        </div>
      ))}

      {s.cta && layout !== 'grid' && <div className="[margin-top:4.8rem]"><CtaBand c={s.cta} /></div>}
    </section>
  );
}

function ImageAside({ s: x }: { s: ArtAside }) {
  /* A large photo that stays in view beside the text, as in the earlier design (no caption or button) */
  return x.cut ? (
    <div className="psc__img [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:3.2rem] [height:100%] [display:flex] [align-items:flex-end] [justify-content:center] [background:linear-gradient(160deg,_#efe9ff,_#d9cdff)]">
      <img src={flutedPurple} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [opacity:0.35] [mix-blend-mode:multiply]" />
      <img src={PHOTOS[x.img]} alt={x.alt} className="[display:block] [width:100%] [height:auto] [max-height:92%] [object-fit:contain] [object-position:bottom]" />
    </div>
  ) : (
    <img src={PHOTOS[x.img]} alt={x.alt} className="psc__img [display:block] [width:100%] [height:100%] [object-fit:cover] [border-radius:3.2rem]" style={{ objectPosition: x.img === 'clipboard' ? '50% 0%' : x.img === 'claim-form' ? '30% 50%' : '50% 40%' }} />
  );
}

/* ------------------------------------------------------------------ */
/* A group of sections with its sticky side panel                      */
/* ------------------------------------------------------------------ */
export function PscGroup({ a, g }: { a: SizeArticle; g: ArtGroup }) {
  void a;
  const fig = g.aside.figure ? g.sections.find((x) => x.figure)?.figure : undefined;
  return (
    <div className="psc container [padding-inline:var(--gutter)] [padding-top:14rem] [display:grid] [grid-template-columns:minmax(0,_0.82fr)_minmax(0,_1.18fr)] [gap:6.4rem] [align-items:start] [@media(max-width:_1399px)]:[gap:4.8rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding-inline:2rem] [@media(max-width:_1099px)]:[padding-top:8rem] [@media(max-width:_1099px)]:[gap:4rem]">
      {fig ? (
        <div className="psc__aside [position:sticky] [top:12rem] [@media(max-width:_1099px)]:[position:relative] [@media(max-width:_1099px)]:[top:0]"><Figure f={fig} /></div>
      ) : (
        <div className="psc__aside [position:sticky] [top:12rem] [height:min(76rem,_calc(100vh_-_16rem))] [@media(max-width:_1099px)]:[position:relative] [@media(max-width:_1099px)]:[top:0] [@media(max-width:_1099px)]:[height:auto] [@media(max-width:_1099px)]:[aspect-ratio:4/3]">
          <ImageAside s={g.aside} />
        </div>
      )}
      <div className="psc__main [min-width:0]">
        {g.sections.map((s, i) => <Section key={s.id} s={s} first={i === 0} hideFigure={!!fig && s.figure === fig} />)}
      </div>
    </div>
  );
}
