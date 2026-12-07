/* Proof folds for specialty pages: a light results band, and the "what changes" steps:
   11 capabilities as a quiet vertical list. The list pins while you scroll; each step of scroll
   moves the active row on and opens its description, and the collections meter fills step by step. */
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { CountUp, Eyebrow, Reveal, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { GAINS, BAND_NOTES } from '../data/proof';
import { ABOUT_STATS } from '../sections/About';
import { Check } from 'lucide-react';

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
          <motion.li key={c.label} className="pf-band__card [display:grid] [grid-template-columns:auto_minmax(0,_1fr)] [align-items:center] [align-content:start] [column-gap:1.6rem] [row-gap:0] [padding:3.2rem] [border-radius:3.2rem] [background:var(--lav)] [@media(max-width:_1099px)]:[padding:2.4rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[padding:2.4rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[column-gap:1.2rem] [@media(max-width:_640px)]:[border-radius:2rem] [@media(max-width:_640px)]:[padding:1.8rem] [@media(max-width:_640px)]:[column-gap:1rem]"
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: ease.out } } }} whileHover="hover">
            <motion.span className="pf-band__icon [display:grid] [place-items:center] [color:var(--purple)] [&_svg]:[width:4rem] [&_svg]:[height:4rem] [&_svg]:[stroke-width:1.7] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[&_svg]:[width:3.6rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[&_svg]:[height:3.6rem] [@media(max-width:_640px)]:[&_svg]:[width:3.2rem] [@media(max-width:_640px)]:[&_svg]:[height:3.2rem]" variants={{ hover: c.hover }} aria-hidden>{c.icon}</motion.span>
            <CountUp className="pf-band__num [font-weight:600] [font-size:4.8rem] [line-height:1.05] [letter-spacing:-0.096rem] [color:var(--ink)] [@media(max-width:_1099px)]:[font-size:4rem] [@media(max-width:_640px)]:[font-size:3.2rem]" value={c.value} prefix={c.prefix} suffix={c.suffix} duration={1.8} />
              <b className="pf-band__label [grid-column:1/-1] [margin-top:2rem] [font-weight:600] [font-size:max(2.2rem,17px)] [line-height:1.3] [color:var(--ink)] [text-wrap:balance] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:max(2rem,16px)] [@media(max-width:_640px)]:[margin-top:1.2rem] [@media(max-width:_640px)]:[font-size:16px]">{c.label}</b>
              <small className="pf-band__note [grid-column:1/-1] [margin-top:0.4rem] [font-size:max(1.6rem,15px)] [line-height:1.5] [color:#5b5f72] [@media(min-width:_641px)]:[white-space:nowrap] [@media(max-width:_640px)]:[font-size:14px]">{BAND_NOTES[c.label] ?? c.note}</small>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

/* ================= What changes: scroll-driven step list ================= */
const STEP_VH = 32; // scroll distance per step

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
      <small className="[font-size:max(1.3rem,13px)] [color:#fff] [font-variant-numeric:tabular-nums]">Step {n} of {total} working for you</small>
    </div>
  );
}

export function GainsList({ name }: { name: string }) {
  const rail = useRef<HTMLDivElement>(null);
  const total = GAINS.lines.length;
  const [active, setActive] = useState(0);
  const pin = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  /* Desktop: the head and the list are only as tall as their content and pin centred in the viewport,
     so the fold opens and closes on the same 14rem section gap as every other fold (no 100vh boxes). */
  const [m, setM] = useState<{ top: number; h: number; hh: number; run: number } | null>(null);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const measure = () => {
      if (!pin.current || !head.current) { setM(null); return; }
      const h = pin.current.offsetHeight, hh = head.current.offsetHeight, vh = window.innerHeight;
      /* desktop: centred in the viewport; tablet and phone: centred in the space under the nav (7rem),
         so the white space while the list is pinned splits evenly above and below instead of pooling under it */
      const nav = 7 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      setM({ top: mq.matches ? Math.max(0, (vh - h) / 2) : nav + Math.max(0, (vh - nav - h) / 2), h, hh, run: (total * STEP_VH * vh) / 100 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (pin.current) ro.observe(pin.current);
    if (head.current) ro.observe(head.current);
    window.addEventListener('resize', measure); mq.addEventListener('change', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); mq.removeEventListener('change', measure); };
  }, [total]);
  /* progress = how far the list has travelled while pinned (0 → 1) */
  const span = () => {
    const el = rail.current; if (!el) return null;
    const vh = window.innerHeight;
    return m ? { stick: m.top, run: m.run } : { stick: 0, run: el.offsetHeight - vh };
  };
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', () => {
    const el = rail.current; const sp = span(); if (!el || !sp || sp.run <= 0) return;
    const p = (sp.stick - el.getBoundingClientRect().top) / sp.run;
    setActive(Math.max(0, Math.min(total - 1, Math.floor(Math.max(0, Math.min(0.9999, p)) * total))));
  });
  const n = active + 1;
  const pct = Math.round((GAINS.pct * n) / total);
  /* clicking a step scrolls to it, so scroll stays the single source of truth */
  const goTo = (i: number) => {
    const el = rail.current; const sp = span(); if (!el || !sp) return;
    const top = window.scrollY + el.getBoundingClientRect().top - sp.stick + ((i + 0.5) / total) * sp.run;
    const L = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (L) L.scrollTo(top, { duration: 0.9 }); else window.scrollTo({ top, behavior: 'smooth' });
  };
  const headOff = 0; // head top-aligned with the list, so the eyebrow sits on the same section gap as other folds
  return (
    <section className={`pf-gain ${SEC} [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem] [display:grid] [grid-template-columns:minmax(0,_5fr)_minmax(0,_6fr)] [column-gap:10rem] [@media(max-width:_1599px)]:[column-gap:6rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]`}>
      {/* left: heading + meter, pinned on desktop */}
      <div className="pf-gain__left">
        <div ref={head} className="pf-gain__head [display:flex] [flex-direction:column] [gap:2rem] [@media(min-width:_1100px)]:[position:sticky]"
          style={m ? { top: m.top + headOff, marginTop: headOff } : undefined}>
          <Eyebrow>/ What changes when we bill</Eyebrow>
          <SplitWords as="h2" className={H2} lines={[`Up to ${GAINS.pct}% more collected.`, 'No one added to payroll.']} bold={[`${GAINS.pct}%`]} />
          <Reveal as="p" className={`${LEAD} [max-width:52rem]`}>We can boost your {name} collections by up to {GAINS.pct}% without adding a single person to your payroll. Scroll through the steps: each one is another way we bring money in.</Reveal>
          <Meter n={n} total={total} pct={pct} className="[margin-top:1.2rem] [@media(max-width:_1099px)]:[display:none]!" />
        </div>
      </div>

      {/* right: the rail is as tall as the steps need; the list pins inside it */}
      <div ref={rail} className="pf-gain__rail [position:relative] [@media(max-width:_1099px)]:[margin-top:3.2rem]" style={{ height: m ? m.h + m.run : `calc(100vh + ${total * STEP_VH}vh)` }}>
        <div ref={pin} style={m ? { top: m.top } : undefined} className="pf-gain__pin [position:sticky] [top:0] [display:flex] [flex-direction:column] [justify-content:center] [gap:2rem] [@media(max-width:_1099px)]:[top:7rem] [@media(max-width:_1099px)]:[padding-top:0] [@media(max-width:_1099px)]:[justify-content:flex-start]">
          <Meter n={n} total={total} pct={pct} className="[width:100%] [padding:1.6rem_2rem]! [gap:1rem]! [@media(min-width:_1100px)]:[display:none]!" />

          <div className="pf-gain__steps [position:relative] [padding-left:2.8rem]">
            {/* progress line: thin track, purple fill up to the active step */}
            <span className="[position:absolute] [left:0] [top:0.4rem] [bottom:0.4rem] [width:2px] [border-radius:2px] [background:#ece6ff]" aria-hidden>
              <span className="[display:block] [width:100%] [border-radius:2px] [background:var(--purple)] [transition:height_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ height: `${(n / total) * 100}%` }} />
            </span>
            <ol className="[display:flex] [flex-direction:column] [list-style:none] [margin:0] [padding:0]">
              {GAINS.lines.map(([Icon, tag, text], i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <li key={tag} className={`pf-gain__step [border-bottom:1px_solid_#f0ecff] last:[border-bottom:0]`}>
                    <button type="button" onClick={() => goTo(i)} aria-current={on ? 'step' : undefined} aria-expanded={on}
                      className="[width:100%] [display:grid] [grid-template-columns:2.4rem_minmax(0,_1fr)_2rem] [align-items:center] [column-gap:1.4rem] [padding-block:1.3rem] [text-align:left] [cursor:pointer] [border-radius:0.6rem] [@media(max-width:_1099px)]:[padding-block:0.9rem] [@media(max-width:_1099px)]:[grid-template-columns:2rem_minmax(0,_1fr)_1.8rem] [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:2px]">
                      <Icon aria-hidden className={`[width:2rem] [height:2rem] [stroke-width:1.5] [transition:color_0.4s] ${on || done ? '[color:var(--purple)]' : '[color:#b3b6c4]'}`} />
                      <span className={`[font-size:max(1.9rem,16px)] [line-height:1.3] [transition:color_0.4s] ${on ? '[color:var(--ink-2)] [font-weight:600]' : done ? '[color:var(--ink-2)] [font-weight:500]' : '[color:#6b6f7c] [font-weight:400]'}`}>{tag}</span>
                      <Check aria-hidden className={`[width:1.6rem] [height:1.6rem] [stroke-width:2] [color:var(--purple)] [transition:opacity_0.4s] ${done ? '[opacity:1]' : '[opacity:0]'}`} />
                    </button>
                    {/* description opens under the active row */}
                    <div className={`[display:grid] [transition:grid-template-rows_0.5s_cubic-bezier(.16,1,.3,1),_opacity_0.4s] ${on ? '[grid-template-rows:1fr] [opacity:1]' : '[grid-template-rows:0fr] [opacity:0]'}`}>
                      <p className="[overflow:hidden] [padding-left:3.8rem] [@media(max-width:_1099px)]:[padding-left:3.4rem]">
                        <span className="[display:block] [padding-bottom:1.6rem] [font-size:max(1.7rem,15px)] [line-height:1.55] [color:#4a4f63] [max-width:52rem]">{text}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
