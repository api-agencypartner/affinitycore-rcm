/* Proof folds for specialty pages: a light results band, and the "what changes" cycle:
   11 capabilities on a ring, the active one described in the centre, each adding to a
   collections meter while payroll stays at +0. */
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { CountUp, Eyebrow, Reveal, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { RESULTS, GAINS } from '../data/proof';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';

/* ================= Results band ================= */
export function ResultsBand() {
  return (
    <section className={`pf-band ${SEC} [padding-top:4rem]`} aria-label="Affinity Core in numbers">
      <motion.div className="pf-band__panel [position:relative] [overflow:hidden] [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [align-items:start] [gap:3.2rem] [padding:4.8rem_5.6rem] [border-radius:3.2rem] [background:var(--panel)] [box-shadow:inset_0_0_0_1px_var(--lav-border)] [color:var(--ink-2)] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[padding:3.2rem_2.8rem] [@media(max-width:_1099px)]:[gap:3.2rem_2.4rem]"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.9, ease: ease.out }}>
        {RESULTS.map((r) => (
          <div key={r.label} className="pf-band__stat [position:relative] [display:flex] [flex-direction:column] [gap:1rem] [padding-left:2.4rem] [border-left:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding-left:1.6rem]">
            <CountUp value={r.value} prefix={r.prefix} suffix={r.suffix} className="pf-band__num [font-weight:500] [font-size:5.6rem] [line-height:1] [letter-spacing:-0.14rem] [font-variant-numeric:tabular-nums] [@media(max-width:_1099px)]:[font-size:4rem] [@media(max-width:_640px)]:[font-size:3.4rem]" />
            <span className="pf-band__label [font-size:max(1.6rem,15px)] [line-height:1.45] [color:#4a4f63]">{r.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

/* ================= What changes: a revenue-cycle ring, each capability adds to collections ================= */
const NODE = 18.5; // node diameter, % of the ring box
const R = 50 - NODE / 2 - 1; // radius of node centres, %
const STEP = 2800;

export function GainsList({ name }: { name: string }) {
  const off = useMotionOff();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.35 });
  const total = GAINS.lines.length;
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false); // user picked a node: stop the tour
  const [seen, setSeen] = useState(0); // furthest node reached, drives the meter
  useEffect(() => {
    if (off || held || !inView) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % total), STEP);
    return () => window.clearInterval(t);
  }, [off, held, inView, total]);
  useEffect(() => { if (inView) setSeen((v) => Math.max(v, active + 1)); }, [active, inView]);
  const n = off ? total : seen;
  const pct = Math.round((GAINS.pct * n) / total);
  const pick = (i: number) => { setHeld(true); setActive(i); };
  const pos = (i: number) => {
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    return { left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` };
  };
  const circ = 2 * Math.PI * R;
  return (
    <section className={`pf-gain ${SEC} [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem] [display:grid] [grid-template-columns:minmax(0,_5fr)_minmax(0,_7fr)] [gap:6rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]`}>
      <div className="pf-gain__head [display:flex] [flex-direction:column] [gap:2rem]">
        <Eyebrow>/ What changes when we bill</Eyebrow>
        <SplitWords as="h2" className={H2} lines={[`Up to ${GAINS.pct}% more collected.`, 'No one added to payroll.']} bold={[`${GAINS.pct}%`]} />
        <Reveal as="p" className={`${LEAD} [max-width:52rem]`}>We can boost your {name.toLowerCase()} collections by up to {GAINS.pct}% without adding a single person to your payroll. Every step of the revenue cycle, handled by one team.</Reveal>
        <div className="pf-gain__meter [margin-top:1.2rem] [display:flex] [flex-direction:column] [gap:1.8rem] [padding:2.8rem] [border-radius:2.4rem] [background:var(--purple)] [color:#fff] [box-shadow:0_2.4rem_6rem_-2.4rem_rgba(80,_40,_220,_0.55)]" aria-hidden>
          <div className="[display:flex] [flex-direction:column] [gap:1rem]">
            <span className={`${MONO} [display:flex] [justify-content:space-between] [color:#fff]`}><span>Collections</span><b className="[font-weight:500] [color:#fff] [font-variant-numeric:tabular-nums]">+{pct}%</b></span>
            <span className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:rgba(255,_255,_255,_0.22)] [overflow:hidden]">
              <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:#fff] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(n / total) * 100}%` }} />
            </span>
          </div>
          <div className="[display:flex] [flex-direction:column] [gap:1rem]">
            <span className={`${MONO} [display:flex] [justify-content:space-between] [color:#fff]`}><span>Your payroll</span><b className="[font-weight:500] [color:#fff]">+0 people</b></span>
            <span className="[height:1.2rem] [border-radius:1rem] [background:rgba(255,_255,_255,_0.22)]" />
          </div>
          <small className="[font-size:max(1.3rem,13px)] [color:#fff]">{n} of {total} working for you</small>
        </div>
      </div>

      <div ref={box} className="pf-gain__ring [position:relative] [width:100%] [max-width:86rem] [aspect-ratio:1] [justify-self:center] [container-type:inline-size]">
        {/* ring, progress arc and clockwise arrows */}
        <svg className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible]" viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r={R} fill="none" stroke="#e2daff" strokeWidth="0.35" strokeDasharray="0.8 1.2" />
          <circle cx="50" cy="50" r={R} fill="none" stroke="var(--purple)" strokeWidth="0.5" strokeLinecap="round" transform="rotate(-90 50 50)"
            strokeDasharray={`${(circ * (off ? total - 1 : active)) / total} ${circ}`} style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(.16,1,.3,1)' }} />
          {GAINS.lines.map((_, i) => {
            const a = ((i + 0.5) / total) * 360 - 90;
            return <path key={i} d="M -0.9 -1.1 L 0.6 0 L -0.9 1.1" fill="none" stroke={i < active || off ? 'var(--purple)' : '#c9bcff'} strokeWidth="0.45" strokeLinecap="round" strokeLinejoin="round"
              transform={`translate(${50 + R * Math.cos((a * Math.PI) / 180)} ${50 + R * Math.sin((a * Math.PI) / 180)}) rotate(${a + 90})`} />;
          })}
        </svg>

        {/* centre: description of the active step (all eleven in the markup, one shown) */}
        <div className="pf-gain__core [position:absolute] [left:50%] [top:50%] [width:54%] [aspect-ratio:1] [translate:-50%_-50%] [border-radius:50%] [background:#fff] [box-shadow:0_0_0_1.4cqw_#efeaff,_0_0_0_calc(1.4cqw_+_1px)_#e2daff,_0_3rem_8rem_-2rem_rgba(80,_40,_220,_0.25)] [display:grid] [place-items:center]">
          <div className="[position:relative] [width:72%] [height:64%]">
            {GAINS.lines.map(([Icon, tag, text], i) => (
              <div key={tag} id={`pf-gain-d${i}`} className={`pf-gain__desc [position:absolute] [inset:0] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:1.4cqw] [text-align:center] [transition:opacity_0.5s,_transform_0.6s_cubic-bezier(.16,1,.3,1)] ${i === active ? '[opacity:1] [transform:none]' : '[opacity:0] [transform:translateY(1.2rem)] [pointer-events:none]'}`} aria-hidden={i !== active}>
                <span className="[display:grid] [place-items:center] [width:9cqw] [height:9cqw] [border-radius:2.4cqw] [background:var(--grad)] [color:#fff] [&_svg]:[width:4.6cqw] [&_svg]:[height:4.6cqw] [&_svg]:[stroke-width:1.6]"><Icon aria-hidden /></span>
                <small className={`${MONO} [color:var(--purple)] [font-size:clamp(11px,2.1cqw,1.4rem)]`}>{String(i + 1).padStart(2, '0')} / {total} · {tag}</small>
                <p className="[font-size:clamp(14px,3.3cqw,2.2rem)] [line-height:1.35] [color:var(--ink-2)] [font-weight:500] [text-wrap:balance]">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* nodes */}
        {GAINS.lines.map(([Icon, tag], i) => {
          const on = i === active;
          const done = off || i < active;
          return (
            <button key={tag} type="button" onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)} aria-pressed={on} aria-controls={`pf-gain-d${i}`} aria-label={`${tag}: ${GAINS.lines[i][2]}`}
              className={`pf-gain__node [position:absolute] [aspect-ratio:1] [translate:-50%_-50%] [border-radius:50%] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:0.8cqw] [padding:1.4cqw] [cursor:pointer] [transition:transform_0.5s_cubic-bezier(.16,1,.3,1),_background_0.4s,_box-shadow_0.4s,_color_0.4s] [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:3px] ${on ? '[background:var(--grad)] [color:#fff] [scale:1.08] [box-shadow:0_0_0_0.9cqw_#d9ceff,_0_1.6rem_4rem_-1rem_rgba(80,_40,_220,_0.5)]' : done ? '[background:#fff] [color:var(--ink-2)] [box-shadow:inset_0_0_0_0.9cqw_var(--purple),_0_1rem_3rem_-1.6rem_rgba(80,_40,_220,_0.35)]' : '[background:#fff] [color:var(--ink-2)] [box-shadow:inset_0_0_0_0.9cqw_#d9ceff,_0_1rem_3rem_-1.6rem_rgba(80,_40,_220,_0.2)] [&:hover]:[scale:1.04]'}`}
              style={{ ...pos(i), width: `${NODE}%` }}>
              <Icon aria-hidden className={`[width:4cqw] [height:4cqw] [stroke-width:1.7] ${on ? '[color:#fff]' : '[color:var(--purple)]'}`} />
              <span className="[font-size:clamp(11px,2cqw,1.5rem)] [line-height:1.15] [font-weight:500] [text-align:center] [@container(max-width:_520px)]:[display:none]">{tag}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
