/* Proof folds for specialty pages: a light results band, and the "what changes" cycle:
   11 capabilities on a ring. The fold pins while you scroll; each step of scroll moves the active
   circle on, its description shows in the centre, and the collections meter fills step by step. */
import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { CountUp, Eyebrow, Reveal, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { GAINS } from '../data/proof';
import { ABOUT_STATS } from '../sections/About';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';

/* ================= Results band: the homepage metrics, as compact cards with the icon on the left ================= */
export function ResultsBand() {
  return (
    <section className={`pf-band ${SEC} [padding-top:4rem]`} aria-label="Results for practices we bill for">
      <motion.ul className="pf-band__grid [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:2.4rem] [list-style:none] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[gap:1.6rem] [@media(max-width:_640px)]:[gap:1rem]"
        initial="hidden" whileInView="show" viewport={vp} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}>
        {ABOUT_STATS.map((c) => (
          <motion.li key={c.label} className="pf-band__card [display:grid] [grid-template-columns:auto_minmax(0,_1fr)] [align-items:start] [align-content:start] [gap:2rem] [padding:3.2rem] [border-radius:3.2rem] [background:var(--lav)] [@media(max-width:_1099px)]:[padding:2.4rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[padding:2.4rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[gap:1.4rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[border-radius:2rem] [@media(max-width:_640px)]:[padding:1.8rem] [@media(max-width:_640px)]:[gap:1.2rem]"
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ease.out } } }} whileHover="hover">
            <motion.span className="pf-band__icon [display:grid] [place-items:center] [width:5.6rem] [height:5.6rem] [color:var(--purple)] [&_svg]:[width:4rem] [&_svg]:[height:4rem] [&_svg]:[stroke-width:1.7] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[width:4.8rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[height:4.8rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[&_svg]:[width:3.6rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[&_svg]:[height:3.6rem] [@media(max-width:_640px)]:[width:3.6rem] [@media(max-width:_640px)]:[height:3.6rem] [@media(max-width:_640px)]:[justify-items:start] [@media(max-width:_640px)]:[&_svg]:[width:3.2rem] [@media(max-width:_640px)]:[&_svg]:[height:3.2rem]" variants={{ hover: c.hover }} aria-hidden>{c.icon}</motion.span>
            <span className="[display:flex] [flex-direction:column] [min-width:0]">
              <CountUp className="pf-band__num [font-weight:600] [font-size:4.8rem] [line-height:1.05] [letter-spacing:-0.096rem] [color:var(--ink)] [@media(max-width:_1099px)]:[font-size:4rem] [@media(max-width:_640px)]:[font-size:3.2rem]" value={c.value} prefix={c.prefix} suffix={c.suffix} duration={1.8} />
              <b className="pf-band__label [margin-top:1.2rem] [font-weight:600] [font-size:max(2.2rem,17px)] [line-height:1.3] [color:var(--ink)] [text-wrap:balance] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:max(2rem,16px)] [@media(max-width:_640px)]:[margin-top:0.8rem] [@media(max-width:_640px)]:[font-size:16px]">{c.label}</b>
              <small className="pf-band__note [margin-top:0.4rem] [font-size:max(1.6rem,15px)] [line-height:1.5] [color:#5b5f72] [text-wrap:pretty] [@media(max-width:_640px)]:[font-size:14px]">{c.note}</small>
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

/* ================= What changes: scroll-driven revenue-cycle ring ================= */
const NODE = 18.5; // node diameter, % of the ring box
const R = 50 - NODE / 2 - 1; // radius of node centres, %
const STEP_VH = 38; // scroll distance per step

function Meter({ n, total, pct, className = '' }: { n: number; total: number; pct: number; className?: string }) {
  return (
    <div className={`pf-gain__meter [display:flex] [flex-direction:column] [gap:1.6rem] [padding:2.4rem_2.8rem] [border-radius:2.4rem] [background:var(--purple)] [color:#fff] [box-shadow:0_2.4rem_6rem_-2.4rem_rgba(80,_40,_220,_0.55)] ${className}`} aria-hidden>
      <div className="[display:flex] [flex-direction:column] [gap:1rem]">
        <span className={`${MONO} [display:flex] [justify-content:space-between] [color:#fff]`}><span>Collections</span><b className="[font-weight:500] [font-variant-numeric:tabular-nums]">+{pct}%</b></span>
        <span className="[display:grid] [grid-template-columns:repeat(11,_minmax(0,_1fr))] [gap:0.4rem]">
          {Array.from({ length: total }, (_, i) => (
            <i key={i} className={`[height:1.2rem] [border-radius:0.6rem] [transition:background_0.4s] ${i < n ? '[background:#fff]' : '[background:rgba(255,_255,_255,_0.22)]'}`} />
          ))}
        </span>
      </div>
      <div className="[display:flex] [flex-direction:column] [gap:1rem]">
        <span className={`${MONO} [display:flex] [justify-content:space-between] [color:#fff]`}><span>Your payroll</span><b className="[font-weight:500]">+0 people</b></span>
        <span className="[height:1.2rem] [border-radius:0.6rem] [background:rgba(255,_255,_255,_0.22)]" />
      </div>
      <small className="[font-size:max(1.3rem,13px)] [color:#fff] [font-variant-numeric:tabular-nums]">Step {n} of {total} working for you</small>
    </div>
  );
}

export function GainsList({ name }: { name: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const total = GAINS.lines.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.max(0, Math.min(total - 1, Math.floor(p * total)))));
  const n = active + 1;
  const pct = Math.round((GAINS.pct * n) / total);
  /* clicking a step scrolls to it, so scroll stays the single source of truth */
  const goTo = (i: number) => {
    const el = rail.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const top = window.scrollY + r.top + ((i + 0.5) / total) * (el.offsetHeight - window.innerHeight);
    const L = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (L) L.scrollTo(top, { duration: 0.9 }); else window.scrollTo({ top, behavior: 'smooth' });
  };
  const pos = (i: number) => {
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    return { left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%`, width: `${NODE}%` };
  };
  const circ = 2 * Math.PI * R;
  return (
    <section className={`pf-gain ${SEC} [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem] [display:grid] [grid-template-columns:minmax(0,_5fr)_minmax(0,_7fr)] [column-gap:6rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]`}>
      {/* left: heading + meter, pinned on desktop */}
      <div className="pf-gain__left">
        <div className="pf-gain__head [display:flex] [flex-direction:column] [gap:2rem] [justify-content:center] [@media(min-width:_1100px)]:[position:sticky] [@media(min-width:_1100px)]:[top:0] [@media(min-width:_1100px)]:[height:100vh] [@media(min-width:_1100px)]:[padding-top:6rem]">
          <Eyebrow>/ What changes when we bill</Eyebrow>
          <SplitWords as="h2" className={H2} lines={[`Up to ${GAINS.pct}% more collected.`, 'No one added to payroll.']} bold={[`${GAINS.pct}%`]} />
          <Reveal as="p" className={`${LEAD} [max-width:52rem]`}>We can boost your {name.toLowerCase()} collections by up to {GAINS.pct}% without adding a single person to your payroll. Scroll through the cycle: every step is one more way we bring money in.</Reveal>
          <Meter n={n} total={total} pct={pct} className="[margin-top:1.2rem] [@media(max-width:_1099px)]:[display:none]!" />
        </div>
      </div>

      {/* right: the rail is as tall as the steps need; the ring pins inside it */}
      <div ref={rail} className="pf-gain__rail [position:relative] [@media(max-width:_1099px)]:[margin-top:3.2rem]" style={{ height: `calc(100vh + ${total * STEP_VH}vh)` }}>
        <div className="pf-gain__pin [position:sticky] [top:0] [height:100vh] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:2.4rem] [padding-top:6rem] [@media(max-width:_1099px)]:[top:7rem] [@media(max-width:_1099px)]:[height:calc(100svh_-_7rem)] [@media(max-width:_1099px)]:[padding-top:0]">
          <Meter n={n} total={total} pct={pct} className="[width:100%] [max-width:56rem] [padding:1.8rem_2rem]! [gap:1.2rem]! [@media(min-width:_1100px)]:[display:none]!" />
          <div className="pf-gain__ring [position:relative] [width:min(100%,_86rem,_calc(100vh_-_14rem))] [aspect-ratio:1] [container-type:inline-size] [@media(max-width:_1099px)]:[width:min(100%,_calc(100svh_-_26rem))]">
            <svg className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible]" viewBox="0 0 100 100" aria-hidden>
              <circle cx="50" cy="50" r={R} fill="none" stroke="#e2daff" strokeWidth="0.35" strokeDasharray="0.8 1.2" />
              <circle cx="50" cy="50" r={R} fill="none" stroke="var(--purple)" strokeWidth="0.5" strokeLinecap="round" transform="rotate(-90 50 50)"
                strokeDasharray={`${(circ * active) / total} ${circ}`} style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(.16,1,.3,1)' }} />
              {GAINS.lines.map((_, i) => {
                const a = ((i + 0.5) / total) * 360 - 90;
                return <path key={i} d="M -0.9 -1.1 L 0.6 0 L -0.9 1.1" fill="none" stroke={i < active ? 'var(--purple)' : '#c9bcff'} strokeWidth="0.45" strokeLinecap="round" strokeLinejoin="round"
                  style={{ transition: 'stroke 0.4s' }} transform={`translate(${50 + R * Math.cos((a * Math.PI) / 180)} ${50 + R * Math.sin((a * Math.PI) / 180)}) rotate(${a + 90})`} />;
              })}
            </svg>

            {/* centre: the active step's description (all eleven in the markup, one shown) */}
            <div className="pf-gain__core [position:absolute] [left:50%] [top:50%] [width:54%] [aspect-ratio:1] [translate:-50%_-50%] [border-radius:50%] [background:#fff] [box-shadow:0_0_0_1.4cqw_#efeaff,_0_0_0_calc(1.4cqw_+_1px)_#e2daff,_0_3rem_8rem_-2rem_rgba(80,_40,_220,_0.25)] [display:grid] [place-items:center]">
              <div className="[position:relative] [width:72%] [height:64%]">
                {GAINS.lines.map(([Icon, tag, text], i) => (
                  <div key={tag} id={`pf-gain-d${i}`} className={`pf-gain__desc [position:absolute] [inset:0] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:1.4cqw] [text-align:center] [transition:opacity_0.45s,_transform_0.55s_cubic-bezier(.16,1,.3,1)] ${i === active ? '[opacity:1] [transform:none]' : `[opacity:0] [pointer-events:none] ${i < active ? '[transform:translateY(-1.2rem)]' : '[transform:translateY(1.2rem)]'}`}`} aria-hidden={i !== active}>
                    <span className="[display:grid] [place-items:center] [width:9cqw] [height:9cqw] [border-radius:2.4cqw] [background:var(--grad)] [color:#fff] [&_svg]:[width:4.6cqw] [&_svg]:[height:4.6cqw] [&_svg]:[stroke-width:1.6]"><Icon aria-hidden /></span>
                    <small className={`${MONO} [color:var(--purple)] [font-size:clamp(11px,2.1cqw,1.4rem)]`}>{String(i + 1).padStart(2, '0')} / {total} · {tag}</small>
                    <p className="[font-size:clamp(14px,3.3cqw,2.2rem)] [line-height:1.35] [color:var(--ink-2)] [font-weight:500] [text-wrap:balance]">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {GAINS.lines.map(([Icon, tag, text], i) => {
              const on = i === active;
              const done = i < active;
              return (
                <button key={tag} type="button" onClick={() => goTo(i)} aria-current={on ? 'step' : undefined} aria-controls={`pf-gain-d${i}`} aria-label={`Step ${i + 1}, ${tag}: ${text}`}
                  className={`pf-gain__node [position:absolute] [aspect-ratio:1] [translate:-50%_-50%] [border-radius:50%] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [gap:0.8cqw] [padding:1.4cqw] [cursor:pointer] [transition:scale_0.5s_cubic-bezier(.16,1,.3,1),_background_0.4s,_box-shadow_0.4s,_color_0.4s] [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:3px] ${on ? '[background:var(--grad)] [color:#fff] [scale:1.08] [box-shadow:0_0_0_0.9cqw_#d9ceff,_0_1.6rem_4rem_-1rem_rgba(80,_40,_220,_0.5)]' : done ? '[background:#fff] [color:var(--ink-2)] [box-shadow:inset_0_0_0_0.9cqw_var(--purple),_0_1rem_3rem_-1.6rem_rgba(80,_40,_220,_0.35)]' : '[background:#fff] [color:var(--ink-2)] [box-shadow:inset_0_0_0_0.9cqw_#d9ceff,_0_1rem_3rem_-1.6rem_rgba(80,_40,_220,_0.2)] [&:hover]:[scale:1.04]'}`}
                  style={pos(i)}>
                  <Icon aria-hidden className={`[width:4cqw] [height:4cqw] [stroke-width:1.7] [transition:color_0.4s] ${on ? '[color:#fff]' : '[color:var(--purple)]'}`} />
                  <span className="[font-size:clamp(11px,2cqw,1.5rem)] [line-height:1.15] [font-weight:500] [text-align:center] [@container(max-width:_520px)]:[display:none]">{tag}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
