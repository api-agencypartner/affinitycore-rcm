'use client';
/**
 * Blog article components (Dec 2026): lead, key takeaways, comparison tables, FAQ accordions, text + photo,
 * pull quotes, two-column points, steps, in-article CTA with a cut-out photo, infographics (flow, included vs extra),
 * calculators (in-house vs outsourced cost, denial cost), side CTA, social share, author card, newsletter.
 * Every text renders in the server HTML; accordions are <details> so answers are in the markup too.
 * BEM blocks: bp (body parts), bside, bshare, bauth, bnl.
 */
import { useMemo, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Check, X, ArrowRight, Plus, Link2, Mail, Lightbulb, Quote, CircleDollarSign, Users, FileCode2, ShieldCheck, Flame, Calculator, Award } from 'lucide-react';
import { Button, Logo, SkinRange } from './ui';
import { Link } from '../router';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { subscribe } from '../data/lead';
import type { Article, Block } from '../data/insights';
import type { Author } from '../data/blog-posts';

/** Inline text from the CMS: **bold** and [label](/path/ or https://…). Internal paths use the site router. */
const LINK = '[color:var(--purple)] [text-decoration:underline] [text-decoration-color:#cfc3fb] [text-underline-offset:0.3rem] [transition:text-decoration-color_0.3s] [&:hover]:[text-decoration-color:var(--purple)]';
export function rt(text: string): ReactNode {
  if (!/\*\*|\]\(/.test(text)) return text;
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const b = /^\*\*([^*]+)\*\*$/.exec(part);
    if (b) return <strong key={i} className="[font-weight:600] [color:var(--ink-2)]">{b[1]}</strong>;
    const l = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (l) return l[2].startsWith('/')
      ? <Link key={i} to={l[2]} className={LINK}>{l[1]}</Link>
      : <a key={i} href={l[2]} target="_blank" rel="noopener noreferrer" className={LINK}>{l[1]}</a>;
    return part;
  });
}
/** the same text without markup (JSON-LD, meta) */
export const plainText = (t: string) => t.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
import person1 from '../assets/person-1.webp';
import person2 from '../assets/person-2.webp';
import person3 from '../assets/person-3.webp';
import person4 from '../assets/person-4.webp';
import person5 from '../assets/person-5.webp';
import reception from '../assets/ps/small-reception.webp';
import meeting from '../assets/ps/large-meeting.webp';
import owner from '../assets/ps/private-owner.webp';
import cutLarge from '../assets/ps/cut-large.webp';
import cutLead from '../assets/ps/cut-lead.webp';
import cutPrivate from '../assets/ps/cut-private.webp';
import cutTablet from '../assets/ps/cut-tablet.webp';
import { specialtyPhoto } from '../data/sp-photos';
import fluted from '../assets/fluted-purple.jpg';
import grain from '../assets/grain-lavender.jpg';

/** Cut-out people for CTAs. Index is the `person` field; articles rotate through them so no two CTAs in a row repeat. */
export const PEOPLE = [person1, person2, person3, person4, person5, cutLarge, cutLead, cutPrivate, cutTablet];
/** Image library for split and figure blocks: these keys, or any specialty slug (its hero photo). */
const IMG: Record<string, string> = { reception, meeting, owner };
const libImg = (k: string) => IMG[k] ?? (specialtyPhoto(k) as string | undefined) ?? reception;
/** People used in the side CTA beside an article (the four that sit best in the tall card); picked per article by slug. */
export const SIDE_PEOPLE = [0, 3, 5, 7];
export const sidePersonFor = (slug: string) => SIDE_PEOPLE[personFor(slug) % SIDE_PEOPLE.length];
/** A stable person index per article, so the side CTA differs from post to post. */
export const personFor = (slug: string, offset = 0) => {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return (h + offset) % PEOPLE.length;
};
const GRAD = '[background:linear-gradient(140deg,_#8a6bff,_#6a41f9_50%,_#4a26d8)]';
const H3 = '[font-weight:500] [font-size:max(2.2rem,18px)] [line-height:1.3] [color:var(--ink-2)]';
const SMALL = '[font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]';

/* ------------------------------------------------------------------ */
/* Brand marks for share links (lucide no longer ships brand icons)    */
/* ------------------------------------------------------------------ */
const LinkedIn = () => <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.15-.02-2.64-1.6-2.64-1.62 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z" /></svg>;
const XMark = () => <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.72H5.58L16.67 19.2Z" /></svg>;
const Facebook = () => <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63a20.9 20.9 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.9v2.15H7.92v2.94h2.54V21h3.04Z" /></svg>;

/* ------------------------------------------------------------------ */
/* Body blocks                                                         */
/* ------------------------------------------------------------------ */
function Cell({ v, on }: { v: string; on?: boolean }) {
  if (v === 'yes') return <span className={`[display:inline-grid] [place-items:center] [width:2.6rem] [height:2.6rem] [border-radius:50%] ${on ? '[background:#fff] [color:var(--purple)]' : '[background:#efeaff] [color:var(--purple)]'}`} role="img" aria-label="Yes"><Check size={15} strokeWidth={3} /></span>;
  if (v === 'no') return <span className="[display:inline-grid] [place-items:center] [width:2.6rem] [height:2.6rem] [border-radius:50%] [background:#f1f0f5] [color:#8a8d9c]" role="img" aria-label="No"><X size={14} strokeWidth={3} /></span>;
  return <>{v}</>;
}

function Compare({ b }: { b: Extract<Block, { t: 'compare' }> }) {
  return (
    <figure className="bp-cmp [margin-inline:0] [border:1px_solid_#ece8f7] [border-radius:2rem] [overflow:auto]">
      <table className="[width:100%] [min-width:64rem] [border-collapse:collapse] [font-size:max(1.6rem,15px)] [line-height:1.5]">
        <caption className="[caption-side:top] [text-align:left] [padding:2rem_2.4rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--ink-2)] [border-bottom:1px_solid_#ece8f7] [background:var(--panel)]">{b.caption}</caption>
        <thead>
          <tr>{b.head.map((h, i) => (
            <th key={i} scope="col" className={`[text-align:left] [padding:1.6rem_2rem] [font-weight:600] [font-size:max(1.5rem,14px)] [vertical-align:bottom] ${!!b.best && i === b.best ? `${GRAD} [color:#fff]` : '[color:var(--ink-2)]'}`}>
              {h}{!!b.best && i === b.best && <span className="[display:block] [margin-top:0.4rem] [font-weight:500] [font-size:max(1.2rem,12px)] [opacity:0.85]">Most common</span>}
            </th>
          ))}</tr>
        </thead>
        <tbody>
          {b.rows.map((r) => (
            <tr key={r[0]} className="[border-top:1px_solid_#ece8f7]">
              {r.map((c, i) => i === 0
                ? <th key={i} scope="row" className="[text-align:left] [vertical-align:top] [padding:1.6rem_2rem] [font-weight:500] [color:var(--ink-2)] [width:24%]">{c}</th>
                : <td key={i} className={`[vertical-align:top] [padding:1.6rem_2rem] ${!!b.best && i === b.best ? '[background:#f6f2ff] [color:var(--ink-2)]' : '[color:#4a4f63]'}`}><Cell v={c} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function Faq({ b }: { b: Extract<Block, { t: 'faq' }> }) {
  return (
    <div className="bp-faq [display:flex] [flex-direction:column] [border-top:1px_solid_#ece8f7]">
      {b.items.map(([q, a], i) => (
        <details key={q} open={i === 0} className="[border-bottom:1px_solid_#ece8f7] [&_summary::-webkit-details-marker]:[display:none] [&[open]_.bp-faq\_\_ico]:[transform:rotate(45deg)] [&[open]_.bp-faq\_\_ico]:[background:var(--purple)] [&[open]_.bp-faq\_\_ico]:[color:#fff]">
          <summary className="[list-style:none] [display:flex] [align-items:center] [justify-content:space-between] [gap:2rem] [padding:2.2rem_0] [cursor:pointer] [font-weight:500] [font-size:max(1.9rem,16px)] [line-height:1.35] [color:var(--ink-2)]">
            {q}<span className="bp-faq__ico [flex:none] [display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:50%] [background:#f1edff] [color:var(--purple)] [transition:transform_0.35s,background_0.35s,color_0.35s]" aria-hidden><Plus size={18} /></span>
          </summary>
          <p className="[padding:0_6rem_2.4rem_0] [font-size:max(1.7rem,15px)] [line-height:1.7] [color:#4a4f63] [margin:0]!">{rt(a)}</p>
        </details>
      ))}
    </div>
  );
}

function Split({ b }: { b: Extract<Block, { t: 'split' }> }) {
  return (
    <div className={`bp-split [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_0.85fr)] [gap:4rem] [align-items:center] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_767px)]:[gap:2.4rem]`}>
      <div className={`[display:flex] [flex-direction:column] [gap:1.6rem] ${b.side === 'left' ? '[order:2] [@media(max-width:_767px)]:[order:0]' : ''}`}>
        {b.title && <h3 className={H3}>{b.title}</h3>}
        {b.text.map((t, i) => <p key={i} className="[margin:0]!">{t}</p>)}
      </div>
      <img src={libImg(b.img)} alt={b.alt} loading="lazy" className="[display:block] [width:100%] [aspect-ratio:0.95] [object-fit:cover] [border-radius:2.4rem]" />
    </div>
  );
}

function InlineCta({ b }: { b: Extract<Block, { t: 'cta' }> }) {
  if (b.tone === 'light') return (
    <aside className="bp-cta bp-cta--light [position:relative] [isolation:isolate] [margin-top:4.8rem]! [display:grid] [grid-template-columns:minmax(0,_1fr)_22rem] [align-items:end] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#e3dbff] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]" aria-label={b.title}>
      <div className="[padding:3.6rem] [display:flex] [flex-direction:column] [gap:1.2rem] [@media(max-width:_640px)]:[padding:2.8rem_2.4rem]">
        <p className="[margin:0]! [font-weight:500] [font-size:max(2.8rem,21px)] [line-height:1.15] [letter-spacing:-0.06rem] [color:var(--ink-2)]">{b.title}</p>
        <p className="[margin:0]! [font-size:max(1.6rem,15px)] [line-height:1.55] [color:#4a4f63]">{b.text}</p>
        <div className="[margin-top:0.8rem]"><Button>{b.button}</Button></div>
      </div>
      <img src={PEOPLE[b.person % PEOPLE.length]} alt="" aria-hidden className="[display:block] [width:100%] [height:auto] [margin-top:-6rem] [max-height:34rem] [object-fit:contain] [object-position:bottom] [border-bottom-right-radius:2.4rem] [@media(max-width:_640px)]:[display:none]" />
    </aside>
  );
  return (
    <aside className={`bp-cta [position:relative] [isolation:isolate] [overflow:visible] [margin-top:4.8rem]! [display:grid] [grid-template-columns:minmax(0,_1fr)_22rem] [align-items:end] [border-radius:2.4rem] ${GRAD} [color:#fff] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]`} aria-label={b.title}>
      <span aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [border-radius:2.4rem] [overflow:hidden]"><img src={fluted} alt="" className="[width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.3]" /></span>
      <div className="[padding:3.6rem] [display:flex] [flex-direction:column] [gap:1.2rem] [@media(max-width:_640px)]:[padding:2.8rem_2.4rem]">
        <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:max(1.4rem,13px)] [font-weight:500] [color:rgba(255,_255,_255,_0.85)]"><Logo light className="[width:10rem]!" /></span>
        <p className="[margin:0]! [font-weight:500] [font-size:max(2.8rem,21px)] [line-height:1.15] [letter-spacing:-0.06rem] [color:#fff]">{b.title}</p>
        <p className="[margin:0]! [font-size:max(1.6rem,15px)] [line-height:1.55] [color:rgba(255,_255,_255,_0.88)]">{b.text}</p>
        <div className="[margin-top:0.8rem]"><Button light>{b.button}</Button></div>
      </div>
      <img src={PEOPLE[b.person % PEOPLE.length]} alt="" aria-hidden className="[display:block] [width:100%] [height:auto] [margin-top:-6rem] [max-height:34rem] [object-fit:contain] [object-position:bottom] [filter:drop-shadow(0_1.6rem_3rem_rgba(20,_8,_90,_0.35))] [@media(max-width:_640px)]:[display:none]" />
    </aside>
  );
}

function Infographic({ b }: { b: Extract<Block, { t: 'infographic' }> }) {
  const off = useMotionOff();
  if (b.kind === 'split') {
    return (
      <figure className="bp-info [margin-inline:0] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#ece8f7] [@media(max-width:_640px)]:[padding:2.4rem_1.6rem]">
        <figcaption className={H3}>{b.title}</figcaption>
        <div className="[margin-top:2.4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.6rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {[b.left, b.right].map((col, j) => (
            <div key={col.title} className={`[padding:2.4rem] [border-radius:2rem] ${j === 0 ? `${GRAD} [color:#fff]` : '[background:#fff] [border:1px_dashed_#cfc3fb]'}`}>
              <p className={`[margin:0]! [font-weight:600] [font-size:max(1.7rem,15px)] ${j === 0 ? '[color:#fff]' : '[color:var(--ink-2)]'}`}>{col.title}</p>
              <ul className="[list-style:none] [margin:1.6rem_0_0]! [padding:0]! [display:flex] [flex-direction:column] [gap:1rem]">
                {col.items.map((t, i) => (
                  <motion.li key={t} className={`[display:flex] [align-items:center] [gap:1rem] [margin:0]! [font-size:max(1.5rem,14px)] [line-height:1.4] ${j === 0 ? '[color:#fff]' : '[color:#4a4f63]'} [&::before]:[display:none]!`}
                    initial={off ? false : { opacity: 0, x: j ? 10 : -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={vp} transition={{ duration: 0.5, ease: ease.out, delay: i * 0.06 }}>
                    <span className={`[flex:none] [display:grid] [place-items:center] [width:2.2rem] [height:2.2rem] [border-radius:50%] ${j === 0 ? '[background:rgba(255,_255,_255,_0.2)]' : '[background:#f1edff] [color:var(--purple)]'}`} aria-hidden>{j === 0 ? <Check size={12} strokeWidth={3} /> : <Plus size={12} strokeWidth={3} />}</span>{t}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="[margin-top:2rem]! [font-size:max(1.4rem,13px)] [line-height:1.55] [color:#6b6f7c]">{b.caption}</p>
      </figure>
    );
  }
  return (
    <figure className="bp-info [margin-inline:0] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#ece8f7] [@media(max-width:_640px)]:[padding:2.4rem_1.6rem]">
      <figcaption className={H3}>{b.title}</figcaption>
      <ol className="[list-style:none] [margin:2.8rem_0_0]! [padding:0]! [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
        {b.steps.map((s, i) => (
          <motion.li key={s.label} className={`[position:relative] [margin:0]! [padding:1.8rem] [border-radius:1.8rem] [display:flex] [flex-direction:column] [gap:0.6rem] [&::before]:[display:none]! ${s.hot ? `${GRAD} [color:#fff]` : '[background:#fff] [border:1px_solid_#ece8f7]'}`}
            initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.55, ease: ease.out, delay: i * 0.06 }}>
            <span className={`[display:flex] [align-items:center] [justify-content:space-between] [font-size:max(1.2rem,12px)] [font-weight:500] ${s.hot ? '[color:rgba(255,_255,_255,_0.85)]' : '[color:#8a8d9c]'}`}>
              {s.hot ? <span className="[display:inline-flex] [align-items:center] [gap:0.4rem]"><Flame size={13} aria-hidden /> Denial hot spot</span> : <span>Step</span>}
              {i < b.steps.length - 1 && <ArrowRight size={14} aria-hidden className={s.hot ? '' : '[color:var(--purple)]'} />}
            </span>
            <b className={`[font-weight:600] [font-size:max(1.7rem,15px)] [line-height:1.25] ${s.hot ? '[color:#fff]' : '[color:var(--ink-2)]'}`}>{s.label}</b>
            <span className={`[font-size:max(1.4rem,13px)] [line-height:1.4] ${s.hot ? '[color:rgba(255,_255,_255,_0.88)]' : '[color:#6b6f7c]'}`}>{s.note}</span>
          </motion.li>
        ))}
      </ol>
      <p className="[margin-top:2rem]! [font-size:max(1.4rem,13px)] [line-height:1.55] [color:#6b6f7c]">{b.caption}</p>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Calculators                                                         */
/* ------------------------------------------------------------------ */
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
function Slider({ id, label, value, min, max, step, fmt, onChange }: { id: string; label: string; value: number; min: number; max: number; step: number; fmt: (n: number) => string; onChange: (n: number) => void }) {
  return (
    <div className="[display:flex] [flex-direction:column] [gap:0.6rem]">
      <label htmlFor={id} className="[display:flex] [justify-content:space-between] [gap:1rem] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]">
        <span>{label}</span><b className="[font-weight:600] [color:var(--purple)] [font-variant-numeric:tabular-nums]">{fmt(value)}</b>
      </label>
      <SkinRange f={(value - min) / (max - min)}>
        <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={fmt(value)} />
      </SkinRange>
    </div>
  );
}
function CalcShell({ b, inputs, out, note }: { b: Extract<Block, { t: 'calc' }>; inputs: ReactNode; out: ReactNode; note: string }) {
  return (
    <section className="bp-calc [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_0.9fr)] [border-radius:2.4rem] [overflow:hidden] [border:1px_solid_#e3dbff] [box-shadow:0_2.4rem_6rem_-2rem_rgba(57,_28,_160,_0.18)] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]" aria-label={b.title}>
      <div className="[padding:3.2rem] [background:#fff] [display:flex] [flex-direction:column] [gap:2.2rem] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
        <div>
          <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.5rem_1.1rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-size:max(1.3rem,12px)] [font-weight:600]"><Calculator size={14} aria-hidden /> Free calculator</span>
          <p className={`${H3} [margin-top:1.2rem]!`}>{b.title}</p>
          <p className={`${SMALL} [margin-top:0.6rem]!`}>{b.lead}</p>
        </div>
        {inputs}
      </div>
      <div className={`[position:relative] [isolation:isolate] [padding:3.2rem] ${GRAD} [color:#fff] [display:flex] [flex-direction:column] [gap:2rem] [@media(max-width:_640px)]:[padding:2.4rem_2rem]`} aria-live="polite">
        <img src={fluted} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.28]" />
        {out}
        <p className="[margin:0]! [font-size:max(1.3rem,12px)] [line-height:1.5] [color:rgba(255,_255,_255,_0.78)]">{note}</p>
        <div className="[margin-top:auto]"><Button light block className="[width:calc(100%_-_6px)]!">Get my exact numbers</Button></div>
      </div>
    </section>
  );
}
function CostCalc({ b }: { b: Extract<Block, { t: 'calc' }> }) {
  const [coll, setColl] = useState(60000);
  const [fee, setFee] = useState(6);
  const [sal, setSal] = useState(51140);
  const [ben, setBen] = useState(30);
  const [sw, setSw] = useState(400);
  const inHouse = sal * (1 + ben / 100) + sw * 12;
  const out = coll * 12 * (fee / 100);
  const diff = inHouse - out;
  const max = Math.max(inHouse, out);
  return (
    <CalcShell b={b}
      inputs={<>
        <Slider id="cc-coll" label="Monthly collections" value={coll} min={10000} max={300000} step={5000} fmt={usd} onChange={setColl} />
        <Slider id="cc-fee" label="Outsourced fee (% of collections)" value={fee} min={3} max={10} step={0.5} fmt={(n) => `${n}%`} onChange={setFee} />
        <Slider id="cc-sal" label="In-house biller salary" value={sal} min={35000} max={85000} step={1000} fmt={usd} onChange={setSal} />
        <Slider id="cc-ben" label="Benefits and payroll taxes" value={ben} min={10} max={45} step={1} fmt={(n) => `${n}% of salary`} onChange={setBen} />
        <Slider id="cc-sw" label="Software and clearinghouse" value={sw} min={0} max={1500} step={50} fmt={(n) => `${usd(n)}/mo`} onChange={setSw} />
      </>}
      out={<>
        {[['In-house, per year', inHouse], ['Outsourced, per year', out]].map(([l, v]) => (
          <div key={l as string}>
            <div className="[display:flex] [justify-content:space-between] [font-size:max(1.5rem,14px)] [color:rgba(255,_255,_255,_0.85)]"><span>{l}</span><b className="[font-weight:600] [color:#fff] [font-variant-numeric:tabular-nums]">{usd(v as number)}</b></div>
            <span className="[display:block] [margin-top:0.8rem] [height:1rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.18)] [overflow:hidden]"><span className="[display:block] [height:100%] [border-radius:999px] [background:#fff] [transition:width_0.4s]" style={{ width: `${((v as number) / max) * 100}%` }} /></span>
          </div>
        ))}
        <div className="[padding-top:1.6rem] [border-top:1px_solid_rgba(255,_255,_255,_0.25)]">
          <span className="[font-size:max(1.4rem,13px)] [color:rgba(255,_255,_255,_0.85)]">{diff >= 0 ? 'Outsourcing costs less by' : 'In-house costs less by'}</span>
          <b className="[display:block] [font-weight:500] [font-size:max(4.4rem,32px)] [line-height:1.05] [letter-spacing:-0.1rem] [font-variant-numeric:tabular-nums]">{usd(Math.abs(diff))}<span className="[font-size:0.4em] [letter-spacing:0]"> /yr</span></b>
        </div>
      </>}
      note="Estimate only. In-house cost excludes training, cover for time off and the cost of denials that go unworked. Default salary: BLS median for medical records specialists, May 2025." />
  );
}
function DenialCalc({ b }: { b: Extract<Block, { t: 'calc' }> }) {
  const [claims, setClaims] = useState(800);
  const [val, setVal] = useState(160);
  const [rate, setRate] = useState(10);
  const [never, setNever] = useState(65);
  const r = useMemo(() => {
    const denied = claims * (rate / 100);
    const deniedUsd = denied * val;
    const lostYr = deniedUsd * (never / 100) * 12;
    return { denied, deniedUsd, lostYr };
  }, [claims, val, rate, never]);
  return (
    <CalcShell b={b}
      inputs={<>
        <Slider id="dc-claims" label="Claims submitted per month" value={claims} min={100} max={5000} step={50} fmt={(n) => n.toLocaleString('en-US')} onChange={setClaims} />
        <Slider id="dc-val" label="Average paid per claim" value={val} min={50} max={800} step={10} fmt={usd} onChange={setVal} />
        <Slider id="dc-rate" label="Denial rate" value={rate} min={2} max={25} step={0.5} fmt={(n) => `${n}%`} onChange={setRate} />
        <Slider id="dc-never" label="Share of denials never reworked" value={never} min={0} max={100} step={5} fmt={(n) => `${n}%`} onChange={setNever} />
      </>}
      out={<>
        <div className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.6rem]">
          {[['Denied claims / month', Math.round(r.denied).toLocaleString('en-US')], ['Denied dollars / month', usd(r.deniedUsd)]].map(([l, v]) => (
            <div key={l}><span className="[display:block] [font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.8)]">{l}</span><b className="[font-weight:500] [font-size:max(2.8rem,22px)] [font-variant-numeric:tabular-nums]">{v}</b></div>
          ))}
        </div>
        <div className="[padding-top:1.6rem] [border-top:1px_solid_rgba(255,_255,_255,_0.25)]">
          <span className="[font-size:max(1.4rem,13px)] [color:rgba(255,_255,_255,_0.85)]">Revenue lost to unworked denials</span>
          <b className="[display:block] [font-weight:500] [font-size:max(4.4rem,32px)] [line-height:1.05] [letter-spacing:-0.1rem] [font-variant-numeric:tabular-nums]">{usd(r.lostYr)}<span className="[font-size:0.4em] [letter-spacing:0]"> /yr</span></b>
        </div>
      </>}
      note="Estimate only, before the staff time spent reworking claims. Default share never reworked: Change Healthcare, 2020 Revenue Cycle Denials Index." />
  );
}


function Codes({ b }: { b: Extract<Block, { t: 'codes' }> }) {
  return (
    <section className="bp-codes [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#ece8f7] [@media(max-width:_640px)]:[padding:2.4rem_1.6rem]" aria-label={b.title ?? 'Codes'}>
      {b.title && <p className={`${H3} [margin:0_0_2rem]!`}>{b.title}</p>}
      <ul className="[list-style:none] [margin:0]! [padding:0]! [display:grid] [grid-template-columns:repeat(auto-fill,_minmax(24rem,_1fr))] [gap:1.2rem]">
        {b.items.map((c) => (
          <li key={c.code + c.label} className="[margin:0]! [padding:2rem] [border-radius:1.8rem] [background:#fff] [border:1px_solid_#ece8f7] [display:flex] [flex-direction:column] [gap:0.6rem] [&::before]:[display:none]!">
            <b className="[align-self:flex-start] [padding:0.4rem_1rem] [border-radius:0.8rem] [background:#f1edff] [color:var(--purple)] [font-family:var(--f-mono)] [font-weight:500] [font-size:max(1.6rem,15px)]">{c.code}</b>
            <span className="[font-weight:500] [font-size:max(1.6rem,15px)] [line-height:1.35] [color:var(--ink-2)]">{c.label}</span>
            {c.note && <span className={SMALL}>{c.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stats({ b }: { b: Extract<Block, { t: 'stats' }> }) {
  const off = useMotionOff();
  return (
    <div className="bp-stats [display:grid] [gap:1px] [background:#ece8f7] [border:1px_solid_#ece8f7] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]!" style={{ gridTemplateColumns: `repeat(${b.items.length}, minmax(0, 1fr))` }}>
      {b.items.map((x, i) => (
        <motion.div key={x.label} className="[padding:2.8rem] [background:#fff] [display:flex] [flex-direction:column] [gap:0.8rem]"
          initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.6, ease: ease.out, delay: i * 0.08 }}>
          <b className="[font-weight:500] [font-size:max(4.8rem,34px)] [line-height:1] [letter-spacing:-0.14rem] [color:var(--purple)] [font-variant-numeric:tabular-nums]">{x.value}</b>
          <span className="[font-size:max(1.6rem,15px)] [line-height:1.45] [color:var(--ink-2)]">{x.label}</span>
          {x.source && <small className="[font-size:max(1.3rem,12px)] [color:#6b6f7c]">{x.source}</small>}
        </motion.div>
      ))}
    </div>
  );
}

function Ranked({ b }: { b: Extract<Block, { t: 'ranked' }> }) {
  return (
    <section className="bp-ranked [display:flex] [flex-direction:column] [gap:1.6rem]" aria-label={b.title ?? 'Ranked list'}>
      {b.title && <p className={`${H3} [margin:0]!`}>{b.title}</p>}
      <ol className="[list-style:none] [margin:0]! [padding:0]! [display:flex] [flex-direction:column] [gap:1.6rem]">
        {b.items.map((x, i) => (
          <li key={i} className={`[margin:0]! [position:relative] [display:grid] [grid-template-columns:5.6rem_minmax(0,_1fr)] [gap:2rem] [padding:2.8rem] [border-radius:2.4rem] [&::before]:[display:none]! [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.4rem_2rem] ${x.ours ? `${GRAD} [color:#fff]` : '[background:#fff] [border:1px_solid_#ece8f7]'}`}>
            <span className={`[display:grid] [place-items:center] [width:5.6rem] [height:5.6rem] [border-radius:1.6rem] [font-weight:600] [font-size:max(2.2rem,18px)] [font-variant-numeric:tabular-nums] ${x.ours ? '[background:rgba(255,_255,_255,_0.18)] [color:#fff]' : '[background:#f1edff] [color:var(--purple)]'}`} aria-hidden>{x.ours ? <Award size={24} /> : i + 1}</span>
            <div className="[display:flex] [flex-direction:column] [gap:0.8rem]">
              <div className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:0.8rem_1.2rem]">
                <b className={`[font-weight:600] [font-size:max(2.2rem,18px)] [line-height:1.25] ${x.ours ? '[color:#fff]' : '[color:var(--ink-2)]'}`}><span className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip:rect(0,0,0,0)]">{i + 1}. </span>{x.name}</b>
                {x.best && <span className={`[padding:0.4rem_1rem] [border-radius:999px] [font-size:max(1.3rem,12px)] [font-weight:500] ${x.ours ? '[background:#fff] [color:var(--purple)]' : '[background:#f1edff] [color:var(--purple)]'}`}>Best for {x.best}</span>}
              </div>
              {x.text && <p className={`[margin:0]! [font-size:max(1.7rem,15px)] [line-height:1.6] ${x.ours ? '[color:rgba(255,_255,_255,_0.9)]' : '[color:#4a4f63]'}`}>{x.text}</p>}
              {x.points && x.points.length > 0 && (
                <ul className="[list-style:none] [margin:0.4rem_0_0]! [padding:0]! [display:flex] [flex-wrap:wrap] [gap:0.8rem]">
                  {x.points.map((pt) => <li key={pt} className={`[margin:0]! [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [font-size:max(1.4rem,13px)] [&::before]:[display:none]! ${x.ours ? '[background:rgba(255,_255,_255,_0.16)] [color:#fff]' : '[background:var(--panel)] [color:#4a4f63] [border:1px_solid_#ece8f7]'}`}><Check size={13} strokeWidth={3} aria-hidden />{pt}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Checklist({ b }: { b: Extract<Block, { t: 'checklist' }> }) {
  const [done, setDone] = useState<boolean[]>(() => b.items.map(() => false));
  const n = done.filter(Boolean).length;
  return (
    <section className="bp-check [padding:3.2rem] [border-radius:2.4rem] [background:#fff] [border:1px_solid_#e3dbff] [box-shadow:0_2rem_5rem_-2.4rem_rgba(57,_28,_160,_0.2)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]" aria-label={b.title}>
      <div className="[display:flex] [justify-content:space-between] [align-items:center] [gap:1.6rem]">
        <p className={`${H3} [margin:0]!`}>{b.title}</p>
        <span className="[flex:none] [padding:0.4rem_1.2rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-size:max(1.4rem,13px)] [font-weight:600] [font-variant-numeric:tabular-nums]">{n} / {b.items.length}</span>
      </div>
      <span className="[display:block] [margin-top:1.6rem] [height:0.6rem] [border-radius:999px] [background:#efebfb] [overflow:hidden]" aria-hidden><span className="[display:block] [height:100%] [border-radius:999px] [background:var(--purple)] [transition:width_0.4s]" style={{ width: `${(n / b.items.length) * 100}%` }} /></span>
      <ul className="[list-style:none] [margin:2rem_0_0]! [padding:0]! [display:flex] [flex-direction:column] [gap:0.4rem]">
        {b.items.map((t, i) => (
          <li key={t} className="[margin:0]! [&::before]:[display:none]!">
            <label className="[display:flex] [gap:1.4rem] [align-items:flex-start] [padding:1.2rem] [border-radius:1.2rem] [cursor:pointer] [transition:background_0.3s] [&:hover]:[background:var(--panel)]">
              <input type="checkbox" checked={done[i]} onChange={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))} className="[position:absolute] [opacity:0] [width:1px] [height:1px]" />
              <span aria-hidden className="[flex:none] [display:grid] [place-items:center] [width:2.4rem] [height:2.4rem] [margin-top:0.2rem] [border-radius:0.7rem] [transition:background_0.25s,border-color_0.25s] [color:#fff]" style={{ background: done[i] ? 'var(--purple)' : '#fff', border: `1.5px solid ${done[i] ? 'var(--purple)' : '#cfc3fb'}` }}>{done[i] && <Check size={14} strokeWidth={3} />}</span>
              <span className="[font-size:max(1.7rem,15px)] [line-height:1.55] [transition:color_0.25s]" style={{ color: done[i] ? '#8a8fa0' : '#2c2f40', textDecoration: done[i] ? 'line-through' : 'none' }}>{t}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Figure({ b }: { b: Extract<Block, { t: 'figure' }> }) {
  return (
    <figure className="bp-fig [margin-inline:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
      <img src={libImg(b.img)} alt={b.alt} loading="lazy" className="[display:block] [width:100%] [aspect-ratio:16_/_9] [object-fit:cover] [border-radius:2.4rem]" />
      {b.caption && <figcaption className="[font-size:max(1.4rem,13px)] [line-height:1.5] [color:#6b6f7c]">{b.caption}</figcaption>}
    </figure>
  );
}

/* Medicare 8-minute rule: total timed minutes → billable units */
function UnitsCalc({ b }: { b: Extract<Block, { t: 'calc' }> }) {
  const [a, setA] = useState(23);
  const [c, setC] = useState(10);
  const total = a + c;
  const units = total < 8 ? 0 : Math.floor(total / 15) + (total % 15 >= 8 ? 1 : 0);
  const per = (m: number) => (m < 8 ? 0 : Math.floor(m / 15) + (m % 15 >= 8 ? 1 : 0));
  const ama = per(a) + per(c);
  return (
    <CalcShell b={b}
      inputs={<>
        <Slider id="uc-a" label="Minutes on the first timed code (e.g. 97110)" value={a} min={0} max={60} step={1} fmt={(n) => `${n} min`} onChange={setA} />
        <Slider id="uc-c" label="Minutes on the second timed code (e.g. 97140)" value={c} min={0} max={60} step={1} fmt={(n) => `${n} min`} onChange={setC} />
      </>}
      out={<>
        <div className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.6rem]">
          <div><span className="[display:block] [font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.8)]">Total timed minutes</span><b className="[font-weight:500] [font-size:max(2.8rem,22px)] [font-variant-numeric:tabular-nums]">{total}</b></div>
          <div><span className="[display:block] [font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.8)]">AMA rule of 8s (per code)</span><b className="[font-weight:500] [font-size:max(2.8rem,22px)] [font-variant-numeric:tabular-nums]">{ama} {ama === 1 ? 'unit' : 'units'}</b></div>
        </div>
        <div className="[padding-top:1.6rem] [border-top:1px_solid_rgba(255,_255,_255,_0.25)]">
          <span className="[font-size:max(1.4rem,13px)] [color:rgba(255,_255,_255,_0.85)]">Medicare billable units</span>
          <b className="[display:block] [font-weight:500] [font-size:max(4.4rem,32px)] [line-height:1.05] [letter-spacing:-0.1rem] [font-variant-numeric:tabular-nums]">{units}<span className="[font-size:0.4em] [letter-spacing:0]"> {units === 1 ? 'unit' : 'units'}</span></b>
        </div>
      </>}
      note="Medicare adds all timed minutes together, divides by 15, and bills one more unit when 8 or more minutes are left. Untimed codes such as evaluations don’t count toward the total." />
  );
}

/* Cash tied up in A/R */
function ArCalc({ b }: { b: Extract<Block, { t: 'calc' }> }) {
  const [coll, setColl] = useState(120000);
  const [days, setDays] = useState(48);
  const [goal, setGoal] = useState(35);
  const daily = (coll * 12) / 365;
  const freed = Math.max(0, (days - goal) * daily);
  return (
    <CalcShell b={b}
      inputs={<>
        <Slider id="ar-coll" label="Monthly collections" value={coll} min={10000} max={1000000} step={10000} fmt={usd} onChange={setColl} />
        <Slider id="ar-days" label="Your days in A/R today" value={days} min={20} max={90} step={1} fmt={(n) => `${n} days`} onChange={setDays} />
        <Slider id="ar-goal" label="Target days in A/R" value={goal} min={20} max={60} step={1} fmt={(n) => `${n} days`} onChange={setGoal} />
      </>}
      out={<>
        <div className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.6rem]">
          <div><span className="[display:block] [font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.8)]">Collected per day</span><b className="[font-weight:500] [font-size:max(2.8rem,22px)] [font-variant-numeric:tabular-nums]">{usd(daily)}</b></div>
          <div><span className="[display:block] [font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.8)]">Days over target</span><b className="[font-weight:500] [font-size:max(2.8rem,22px)] [font-variant-numeric:tabular-nums]">{Math.max(0, days - goal)}</b></div>
        </div>
        <div className="[padding-top:1.6rem] [border-top:1px_solid_rgba(255,_255,_255,_0.25)]">
          <span className="[font-size:max(1.4rem,13px)] [color:rgba(255,_255,_255,_0.85)]">Cash you could free up</span>
          <b className="[display:block] [font-weight:500] [font-size:max(4.4rem,32px)] [line-height:1.05] [letter-spacing:-0.1rem] [font-variant-numeric:tabular-nums]">{usd(freed)}</b>
        </div>
      </>}
      note="Estimate only: each day of A/R above target holds back roughly one day of collections. Payer mix and aged balances change the real figure." />
  );
}

/** Renders the Dec 2026 block types; returns null for the original ones (Blog.tsx handles those). */
export function BlockPart({ b }: { b: Block }) {
  switch (b.t) {
    case 'lead': return <p className="bp-lead [font-size:max(2.4rem,19px)]! [line-height:1.55]! [color:var(--ink-2)]! [font-weight:400]">{b.text}</p>;
    case 'h3': return <h3 className={`${H3} [margin-top:4rem]!`}>{b.text}</h3>;
    case 'takeaways': return (
      <aside className="bp-keys [position:relative] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#e6dfff] [@media(max-width:_640px)]:[padding:2.4rem_2rem]" aria-label="Key takeaways">
        <p className="[margin:0]! [display:flex] [align-items:center] [gap:1rem] [font-weight:600] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]"><span className="[display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:1rem] [background:var(--purple)] [color:#fff]" aria-hidden><Lightbulb size={18} /></span>Key takeaways</p>
        <ul className="[list-style:none] [margin:2rem_0_0]! [padding:0]! [display:flex] [flex-direction:column] [gap:1.2rem]">
          {b.items.map((t, i) => <li key={i} className="[display:flex] [gap:1.2rem] [margin:0]! [font-size:max(1.7rem,15px)] [line-height:1.55] [&::before]:[display:none]!"><Check size={18} strokeWidth={2.6} className="[flex:none] [margin-top:0.4rem] [color:var(--purple)]" aria-hidden />{t}</li>)}
        </ul>
      </aside>
    );
    case 'compare': return <Compare b={b} />;
    case 'faq': return <Faq b={b} />;
    case 'split': return <Split b={b} />;
    case 'quote': return (
      <figure className="bp-quote [margin-inline:0] [position:relative] [padding:3.2rem_0_3.2rem_7.2rem] [border-top:1px_solid_#ece8f7] [border-bottom:1px_solid_#ece8f7] [@media(max-width:_640px)]:[padding-left:0]">
        <Quote size={44} className="[position:absolute] [left:0] [top:3.2rem] [color:#c9bbff] [@media(max-width:_640px)]:[position:static] [@media(max-width:_640px)]:[margin-bottom:1.2rem]" aria-hidden />
        <blockquote className="[margin:0] [font-weight:500] [font-size:max(3rem,22px)] [line-height:1.3] [letter-spacing:-0.06rem] [color:var(--ink-2)] [text-wrap:balance]">{b.text}</blockquote>
        <figcaption className="[margin-top:1.6rem] [font-size:max(1.5rem,14px)] [color:var(--purple)] [font-weight:500]">{b.who}</figcaption>
      </figure>
    );
    case 'cols': return (
      <div className="bp-cols [display:grid] [&>div:last-child:nth-child(odd)]:[grid-column:1_/_-1] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1px] [background:#ece8f7] [border:1px_solid_#ece8f7] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
        {b.items.map(([h, p], i) => (
          <div key={i} className="[padding:2.4rem_2.8rem] [background:#fff]">
            <p className="[margin:0]! [font-weight:600] [font-size:max(1.8rem,16px)] [line-height:1.3] [color:var(--ink-2)]">{h}</p>
            <p className={`${SMALL} [margin-top:0.8rem]!`}>{rt(p)}</p>
          </div>
        ))}
      </div>
    );
    case 'steps': return (
      <ol className="bp-steps [list-style:none] [margin:0] [padding:0]! [display:flex] [flex-direction:column] [counter-reset:none]">
        {b.items.map(([h, p], i) => (
          <li key={i} className="[position:relative] [display:grid] [grid-template-columns:4.4rem_minmax(0,_1fr)] [gap:2rem] [margin:0]! [padding-bottom:3.2rem] [&:last-child]:[padding-bottom:0] [&::before]:[display:none]!">
            {i < b.items.length - 1 && <span aria-hidden className="[position:absolute] [left:2.2rem] [top:4.8rem] [bottom:0.4rem] [width:1px] [background:#d9cfff]" />}
            <span className="[display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#f1edff] [color:var(--purple)]" aria-hidden><Check size={18} strokeWidth={2.4} /></span>
            <div className="[padding-top:0.6rem]">
              <p className="[margin:0]! [font-weight:600] [font-size:max(1.9rem,16px)] [line-height:1.3] [color:var(--ink-2)]">{h}</p>
              <p className="[margin-top:0.6rem]! [font-size:max(1.7rem,15px)] [line-height:1.65] [color:#4a4f63]">{rt(p)}</p>
            </div>
          </li>
        ))}
      </ol>
    );
    case 'cta': return <InlineCta b={b} />;
    case 'infographic': return <Infographic b={b} />;
    case 'calc': return b.kind === 'cost' ? <CostCalc b={b} /> : b.kind === 'units' ? <UnitsCalc b={b} /> : b.kind === 'ar' ? <ArCalc b={b} /> : <DenialCalc b={b} />;
    case 'codes': return <Codes b={b} />;
    case 'stats': return <Stats b={b} />;
    case 'ranked': return <Ranked b={b} />;
    case 'checklist': return <Checklist b={b} />;
    case 'figure': return <Figure b={b} />;
    default: return null;
  }
}

/* ------------------------------------------------------------------ */
/* Side CTA (sticky, beside the article)                               */
/* ------------------------------------------------------------------ */
export function SideCta({ person = 2 }: { person?: number }) {
  return (
    <aside className={`bside [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:2.4rem] ${GRAD} [color:#fff] [display:flex] [flex-direction:column] [align-items:center] [text-align:center] [padding:3.2rem_2.4rem_0]`} aria-label="Talk to a billing specialist">
      <img src={fluted} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-2] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.32]" />
      <img src={grain} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-2] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:overlay] [opacity:0.3]" />
      <Logo light className="[width:12rem]!" />
      <p className="[margin-top:2rem] [font-weight:500] [font-size:max(2.6rem,21px)] [line-height:1.15] [letter-spacing:-0.05rem]">Billing handled.<br />Claims out in 24 hours.</p>
      <p className="[margin-top:1rem] [font-size:max(1.5rem,14px)] [line-height:1.5] [color:rgba(255,_255,_255,_0.86)]">Denials worked in 48. One report a month. HIPAA compliant.</p>
      <div className="[margin-top:2rem]"><Button light>Free assessment</Button></div>
      {/* the wave the photo stands on */}
      <svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden className="[position:relative] [z-index:-1] [display:block] [width:calc(100%_+_4.8rem)] [height:5rem] [margin-top:2.4rem] [margin-bottom:-5rem]"><path d="M0 40 C 80 0 180 70 300 20 L300 60 L0 60 Z" fill="rgba(255,255,255,0.18)" /></svg>
      <img src={PEOPLE[person % PEOPLE.length]} alt="" aria-hidden className="[display:block] [width:84%] [max-height:36rem] [object-fit:contain] [object-position:bottom] [height:auto] [margin-top:-1rem] [filter:drop-shadow(0_1.2rem_2.4rem_rgba(20,_8,_90,_0.35))]" />
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Social share                                                        */
/* ------------------------------------------------------------------ */
export function ShareBar({ a, label = 'Share' }: { a: Article; label?: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href.split('#')[0] : `https://rcm.affinitycore.co/blog/${a.slug}/`;
  const t = encodeURIComponent(a.title), u = encodeURIComponent(url);
  const btn = 'bshare__btn [display:inline-grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [border:1px_solid_#e3def5] [background:#fff] [color:var(--ink-2)] [cursor:pointer] [transition:background_0.3s,color_0.3s,border-color_0.3s] [&:hover]:[background:var(--purple)] [&:hover]:[color:#fff] [&:hover]:[border-color:var(--purple)]';
  return (
    <div className="bshare [display:flex] [align-items:center] [flex-wrap:wrap] [gap:0.8rem]">
      <span className="[font-size:max(1.4rem,13px)] [font-weight:500] [color:#6b6f7c] [margin-right:0.4rem]">{label}</span>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><LinkedIn /></a>
      <a className={btn} href={`https://twitter.com/intent/tweet?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><XMark /></a>
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><Facebook /></a>
      <a className={btn} href={`mailto:?subject=${t}&body=${u}`} aria-label="Share by email"><Mail size={16} /></a>
      <button type="button" className={btn} aria-label={copied ? 'Link copied' : 'Copy link'} onClick={() => { navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {}); }}>
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>
      {copied && <span role="status" className="[font-size:max(1.3rem,12px)] [color:var(--purple)]">Link copied</span>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Author avatar + card                                                */
/* ------------------------------------------------------------------ */
const AUTHOR_ICON: Record<string, typeof Users> = { billing: CircleDollarSign, coding: FileCode2, denials: ShieldCheck };
export function AuthorAvatar({ au, size = 4.4 }: { au: Author; size?: number }) {
  const I = AUTHOR_ICON[au.img] ?? Users;
  return (
    <span className={`bauth__av [flex:none] [display:grid] [place-items:center] [border-radius:50%] ${GRAD} [color:#fff] [box-shadow:0_0_0_0.3rem_#fff,_0_0_0_0.4rem_#e3dbff]`} style={{ width: `${size}rem`, height: `${size}rem` }} aria-hidden>
      <I size={Math.round(size * 4.2)} strokeWidth={1.8} />
    </span>
  );
}
export function AuthorCard({ au, count }: { au: Author; count: number }) {
  return (
    <section className="bauth [display:grid] [grid-template-columns:auto_minmax(0,_1fr)] [gap:2.4rem] [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#ece8f7] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]" aria-label="About the author">
      <AuthorAvatar au={au} size={8} />
      <div>
        <span className="[font-size:max(1.3rem,12px)] [font-weight:500] [color:#6b6f7c]">Written by</span>
        <p className="[margin:0.2rem_0_0]! [font-weight:600] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{au.name}</p>
        <p className="[margin:0.2rem_0_0]! [font-size:max(1.5rem,14px)] [color:var(--purple)]">{au.role}{au.credentials ? ` · ${au.credentials}` : ''}</p>
        <p className={`${SMALL} [margin-top:1.2rem]!`}>{au.bio[0]}</p>
        <div className="[margin-top:1.6rem] [display:flex] [flex-wrap:wrap] [align-items:center] [gap:1.6rem]">
          <Link to={`/blog/author/${au.slug}`} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--purple)]">All {count} articles <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Newsletter                                                          */
/* ------------------------------------------------------------------ */
export function Newsletter({ source, latest }: { source: string; latest: Article[] }) {
  const [sent, setSent] = useState(false);
  return (
    <section className="bnl container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:10rem]" aria-labelledby="bnl-t">
      <div className={`bnl__panel [position:relative] [isolation:isolate] [overflow:hidden] [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_0.95fr)] [gap:6rem] [align-items:center] [padding:6.4rem] [border-radius:3.2rem] ${GRAD} [color:#fff] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:4rem_2.4rem] [@media(max-width:_1099px)]:[gap:4rem]`}>
        <img src={fluted} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.35]" />
        <div className="[display:flex] [flex-direction:column] [gap:2rem]">
          <span className="[align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.16)] [border:1px_solid_rgba(255,_255,_255,_0.3)] [font-size:max(1.4rem,13px)] [font-weight:500]"><Mail size={15} aria-hidden /> The billing briefing</span>
          <h2 id="bnl-t" className="[font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]">One email a month. Only what changed.</h2>
          <p className="[font-size:max(1.8rem,16px)] [line-height:1.6] [color:rgba(255,_255,_255,_0.88)] [max-width:56rem]">Payer rule changes, coding updates and one denial fix you can use the same week. Written by the team that works the claims.</p>
          <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
            {['Rule changes, in plain English', 'One denial fix a month', 'No sales emails'].map((t) => <li key={t} className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)]"><Check size={16} strokeWidth={2.6} aria-hidden />{t}</li>)}
          </ul>
          {sent ? (
            <p role="status" className="[display:flex] [align-items:center] [gap:1rem] [padding:1.8rem_2.4rem] [border-radius:999px] [background:#fff] [color:var(--purple)] [font-weight:500] [font-size:max(1.7rem,15px)]"><Check size={18} /> You’re on the list. The next briefing lands next month.</p>
          ) : (
            <form className="[display:flex] [flex-direction:column] [gap:1rem]" onSubmit={(e) => { e.preventDefault(); const v = (new FormData(e.currentTarget).get('email') as string || '').trim(); subscribe(v, source); setSent(true); }}>
              <label htmlFor={`bnl-${source}`} className="[font-size:max(1.5rem,14px)]">Work email</label>
              <div className="[display:flex] [gap:0.8rem] [padding:0.8rem] [border-radius:999px] [background:#fff] [@media(max-width:_480px)]:[flex-direction:column] [@media(max-width:_480px)]:[border-radius:2rem]">
                <input id={`bnl-${source}`} name="email" type="email" required placeholder="you@yourpractice.com" className="[flex:1] [min-width:0] [border:0] [outline:0] [padding:1.2rem_1.6rem] [font:inherit] [font-size:max(1.7rem,15px)] [color:var(--ink-2)] [background:transparent]" />
                <button type="submit" className="[padding:1.4rem_2.8rem] [border-radius:999px] [border:0] [cursor:pointer] [background:linear-gradient(100deg,_#6a41f9,_#5230e0)] [color:#fff] [font:inherit] [font-weight:500] [font-size:max(1.7rem,15px)]">Subscribe</button>
              </div>
              <small className="[font-size:max(1.3rem,12px)] [color:rgba(255,_255,_255,_0.78)]">Unsubscribe any time. We never share your email.</small>
            </form>
          )}
        </div>
        {/* a preview of the email */}
        <div className="bnl__mock [position:relative] [@media(max-width:_640px)]:[display:none]" aria-hidden>
          <div className="[position:absolute] [inset:4rem_-2rem_-2rem_4rem] [border-radius:2.4rem] [background:rgba(255,_255,_255,_0.18)] [border:1px_solid_rgba(255,_255,_255,_0.28)]" />
          <div className="[position:relative] [border-radius:2.4rem] [background:#fff] [color:var(--ink-2)] [padding:2.8rem] [box-shadow:0_3rem_8rem_rgba(20,_8,_90,_0.35)] [rotate:-2deg]">
            <div className="[display:flex] [justify-content:space-between] [align-items:center] [padding-bottom:1.6rem] [border-bottom:1px_solid_#ece8f7]">
              <Logo className="[width:11rem]!" />
              <span className="[font-size:max(1.3rem,12px)] [color:#6b6f7c]">Monthly briefing</span>
            </div>
            <p className="[margin-top:1.6rem] [font-weight:600] [font-size:max(2rem,17px)] [line-height:1.25]">This month in billing</p>
            <ul className="[list-style:none] [margin:1.4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
              {latest.slice(0, 3).map((a) => (
                <li key={a.slug} className="[display:grid] [grid-template-columns:4.8rem_minmax(0,_1fr)] [gap:1.2rem] [align-items:center]">
                  <span className="[display:grid] [place-items:center] [width:4.8rem] [height:4.8rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)] [font-size:max(1.1rem,11px)] [font-weight:600] [text-align:center] [line-height:1.1] [padding:0.4rem]">{a.topic}</span>
                  <span className="[font-size:max(1.5rem,14px)] [line-height:1.35] [font-weight:500]">{a.title}</span>
                </li>
              ))}
            </ul>
            <span className="[margin-top:2rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:1rem_1.8rem] [border-radius:999px] [background:var(--purple)] [color:#fff] [font-size:max(1.4rem,13px)] [font-weight:500]">Read the briefing <ArrowRight size={14} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
