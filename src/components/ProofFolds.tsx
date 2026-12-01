/* Proof folds for specialty pages: a results band with the HIPAA seal, and the "what changes" list
   where each capability adds to a collections meter while payroll stays at +0. */
import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { CountUp, Eyebrow, Reveal, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { RESULTS, GAINS } from '../data/proof';
import hipaaSeal from '../assets/hipaa-badge.png';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';

/* ================= Results band ================= */
export function ResultsBand() {
  return (
    <section className={`pf-band ${SEC} [padding-top:4rem]`} aria-label="Affinity Core in numbers">
      <motion.div className="pf-band__panel [position:relative] [overflow:hidden] [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))_auto] [align-items:center] [gap:3.2rem] [padding:4.8rem_5.6rem] [border-radius:3.2rem] [background:var(--navy)] [color:#fff] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[right:-12rem] [&::before]:[top:-20rem] [&::before]:[width:56rem] [&::before]:[height:56rem] [&::before]:[border-radius:50%] [&::before]:[background:radial-gradient(circle,_rgba(138,_107,_255,_0.35),_transparent_65%)] [&::before]:[pointer-events:none] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[padding:3.2rem_2.8rem] [@media(max-width:_1099px)]:[gap:3.2rem_2.4rem]"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.9, ease: ease.out }}>
        {RESULTS.map((r) => (
          <div key={r.label} className="pf-band__stat [position:relative] [display:flex] [flex-direction:column] [gap:1rem] [padding-left:2.4rem] [border-left:1px_solid_rgba(255,_255,_255,_0.14)] [@media(max-width:_640px)]:[padding-left:1.6rem]">
            <CountUp value={r.value} prefix={r.prefix} suffix={r.suffix} className="pf-band__num [font-weight:500] [font-size:5.6rem] [line-height:1] [letter-spacing:-0.14rem] [font-variant-numeric:tabular-nums] [@media(max-width:_1099px)]:[font-size:4rem] [@media(max-width:_640px)]:[font-size:3.4rem]" />
            <span className="pf-band__label [font-size:max(1.6rem,15px)] [line-height:1.45] [color:#c3bde3]">{r.label}</span>
          </div>
        ))}
        <div className="pf-band__seal [position:relative] [display:flex] [align-items:center] [gap:1.6rem] [padding:1.6rem_2.4rem_1.6rem_1.6rem] [border-radius:2.4rem] [background:rgba(255,_255,_255,_0.06)] [box-shadow:inset_0_0_0_1px_rgba(255,_255,_255,_0.12)] [@media(max-width:_1099px)]:[grid-column:1_/_-1] [@media(max-width:_1099px)]:[justify-self:start]">
          <span className="[flex:none] [display:grid] [place-items:center] [width:9.6rem] [height:9.6rem] [border-radius:50%] [background:#fff] [&_img]:[width:8.4rem] [&_img]:[height:8.4rem] [&_img]:[object-fit:contain]"><img src={hipaaSeal} alt="HIPAA compliant seal" /></span>
          <span className="[display:flex] [flex-direction:column] [gap:0.4rem] [&_b]:[font-weight:500] [&_b]:[font-size:max(2rem,17px)] [&_small]:[font-size:max(1.5rem,14px)] [&_small]:[color:#c3bde3] [&_small]:[line-height:1.4]"><b>HIPAA compliant</b><small>BAA signed with<br />every client</small></span>
        </div>
      </motion.div>
    </section>
  );
}

/* ================= What changes: each capability adds to collections, payroll stays at +0 ================= */
export function GainsList({ name }: { name: string }) {
  const off = useMotionOff();
  const list = useRef<HTMLOListElement>(null);
  const total = GAINS.lines.length;
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 55%'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setLit(Math.max(0, Math.min(total, Math.round(p * total)))));
  const n = off ? total : lit;
  const pct = Math.round((GAINS.pct * n) / total);
  return (
    <section className={`pf-gain ${SEC} [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem] [display:grid] [grid-template-columns:minmax(0,_5fr)_minmax(0,_7fr)] [gap:8rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]`}>
      <div className="pf-gain__head [position:sticky] [top:12rem] [display:flex] [flex-direction:column] [gap:2rem] [@media(max-width:_1099px)]:[position:static]">
        <Eyebrow>/ What changes when we bill</Eyebrow>
        <SplitWords as="h2" className={H2} lines={[`Up to ${GAINS.pct}% more collected.`, 'No one added to payroll.']} bold={[`${GAINS.pct}%`]} />
        <Reveal as="p" className={`${LEAD} [max-width:52rem]`}>We can boost your {name.toLowerCase()} collections by up to {GAINS.pct}% without adding a single person to your payroll. Here’s how, line by line.</Reveal>
        <div className="pf-gain__meter [margin-top:1.2rem] [display:flex] [flex-direction:column] [gap:1.8rem] [padding:2.8rem] [border-radius:2.4rem] [background:var(--navy)] [color:#fff]" aria-hidden>
          <div className="[display:flex] [flex-direction:column] [gap:1rem]">
            <span className={`${MONO} [display:flex] [justify-content:space-between] [color:#c3bde3]`}><span>Collections</span><b className="[font-weight:500] [color:#fff] [font-variant-numeric:tabular-nums]">+{pct}%</b></span>
            <span className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:rgba(255,_255,_255,_0.12)] [overflow:hidden]">
              <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(n / total) * 100}%` }} />
            </span>
          </div>
          <div className="[display:flex] [flex-direction:column] [gap:1rem]">
            <span className={`${MONO} [display:flex] [justify-content:space-between] [color:#c3bde3]`}><span>Your payroll</span><b className="[font-weight:500] [color:#fff]">+0 people</b></span>
            <span className="[height:1.2rem] [border-radius:1rem] [background:rgba(255,_255,_255,_0.12)]" />
          </div>
          <small className="[font-size:max(1.3rem,13px)] [color:#a9a2cc]">{n} of {total} working for you</small>
        </div>
      </div>
      <ol ref={list} className="pf-gain__list [display:flex] [flex-direction:column] [gap:1.2rem] [list-style:none]" aria-label={`How we raise ${name.toLowerCase()} collections`}>
        {GAINS.lines.map(([Icon, tag, text], i) => {
          const on = i < n;
          return (
            <li key={tag} className={`pf-gain__row [display:grid] [grid-template-columns:6.4rem_minmax(0,_1fr)] [align-items:center] [gap:2.4rem] [padding:1.6rem_2.4rem_1.6rem_1.6rem] [border-radius:2rem] [transition:background_0.5s,_box-shadow_0.5s,_transform_0.6s_cubic-bezier(.16,1,.3,1)] [@media(max-width:_640px)]:[grid-template-columns:5.2rem_minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:1.6rem] [@media(max-width:_640px)]:[padding:1.4rem] ${on ? '[background:#fff] [box-shadow:0_1.6rem_4rem_-1.6rem_rgba(80,_40,_220,_0.22),_inset_0_0_0_1px_#e6dfff] [transform:translateX(0)]' : '[background:var(--panel)] [box-shadow:inset_0_0_0_1px_#efebfb] [transform:translateX(1.2rem)] [@media(max-width:_1099px)]:[transform:none]'}`}>
              <span className={`pf-gain__icon [display:grid] [place-items:center] [width:6.4rem] [height:6.4rem] [border-radius:1.6rem] [transition:background_0.5s,_color_0.5s] [&_svg]:[width:2.8rem] [&_svg]:[height:2.8rem] [&_svg]:[stroke-width:1.6] [@media(max-width:_640px)]:[width:5.2rem] [@media(max-width:_640px)]:[height:5.2rem] ${on ? '[background:var(--grad)] [color:#fff]' : '[background:#ece6ff] [color:var(--purple)]'}`}><Icon aria-hidden /></span>
              <span className="[display:flex] [flex-direction:column] [gap:0.4rem]">
                <small className={`${MONO} [color:var(--purple)]`}>{String(i + 1).padStart(2, '0')} · {tag}</small>
                <span className="[font-size:max(1.9rem,16px)] [line-height:1.4] [color:var(--ink-2)]">{text}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
