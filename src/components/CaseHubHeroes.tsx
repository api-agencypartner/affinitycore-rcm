'use client';
/* Case studies hub hero, two directions for review (Dec 2026).
   B · CsStage – one case on stage: result-led headline, big photo with a live before → after scoreboard and a
                 recovery curve, a rail of the other cases that swaps the stage.
   C · CsOrbit – the people behind the numbers: portraits from each case on dashed rings around the AffinityCore
                 mark, each with its result tag; the rings turn slowly (off with reduced motion / Pause).
   Numbers come from data/insights.ts (illustrative). BEM blocks: csb, cso. */
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowDown, ShieldCheck } from 'lucide-react';
import { Button, Logo, SplitWords } from './ui';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import { CASES, METRICS, type Case } from '../data/insights';
import { u } from '../router';

const result = (c: Case) => {
  const m = METRICS.find((x) => x.key === c.headline)!;
  const a = c.before[c.headline], b = c.after[c.headline];
  const delta = m.better === 'down' ? `−${Math.round((1 - b / a) * 100)}%` : `+${b - a} pts`;
  return { m, a, b, delta };
};
const fmt = (k: string, v: number) => `${v}${METRICS.find((m) => m.key === k)!.unit}`;
const LEAD = '[font-size:max(1.9rem,16px)] [line-height:1.6] [color:#4a4f63]';
const TRUST: [string, string][] = [['$20B+', 'collections managed'], ['40+ years', 'in revenue cycle'], ['BAA', 'with every client']];

function Trust() {
  return (
    <ul className="[list-style:none] [margin:0] [padding:2.4rem_0_0] [border-top:1px_solid_var(--lav-border)] [display:flex] [gap:3.2rem] [flex-wrap:wrap]">
      {TRUST.map(([v, l], i) => (
        <li key={l} className="[display:flex] [align-items:center] [gap:1rem]">
          {i === 2 && <ShieldCheck size={22} className="[color:var(--purple)]" aria-hidden />}
          <span><b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{v}</b><span className="[font-size:max(1.4rem,13px)] [color:#6b6f7c]">{l}</span></span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* B · Featured case, on stage                                         */
/* ------------------------------------------------------------------ */
export function CsStage() {
  const off = useMotionOff();
  const [k, setK] = useState(0);
  const c = CASES[k];
  const r = result(c);
  const second = METRICS.filter((m) => m.key !== c.headline)[0];
  const pct = r.m.better === 'down' ? r.b / r.a : r.a / r.b;
  return (
    <section className="csb container [position:relative] [isolation:isolate] [padding:15rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem]">
      <span aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [background:radial-gradient(50%_60%_at_80%_30%,_rgba(138,_107,_255,_0.14),_transparent_70%)]" />
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.85fr)_minmax(0,_1.15fr)] [gap:6.4rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2.8rem]">
          <AnimatePresence mode="wait">
            <motion.div key={c.slug} initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: ease.out }} className="[display:flex] [flex-direction:column] [gap:2rem]">
              <span className="[align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.6rem_1.4rem] [border-radius:999px] [background:#fff] [border:1px_solid_var(--lav-border)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]"><i className="[width:0.8rem] [height:0.8rem] [border-radius:50%] [background:var(--purple)]" />{c.tag}</span>
              <h1 className="[font-weight:500] [font-size:6.12rem] [line-height:1.06] [letter-spacing:-0.18rem] [color:var(--ink-3)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:4.4rem] [@media(max-width:_640px)]:[font-size:3.6rem]">{c.title}</h1>
              <p className={`${LEAD} [max-width:52rem]`}>{c.challenge[0]}</p>
            </motion.div>
          </AnimatePresence>
          <div className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:2.4rem]">
            <Button to={`/case-studies/${c.slug}`}>Read the story</Button>
            <a href="#cases" className="[display:inline-flex] [align-items:center] [gap:0.8rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)]">All {CASES.length} case studies <ArrowDown size={17} /></a>
          </div>
          <Trust />
        </div>

        <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
          <div className="csb__stage [position:relative] [aspect-ratio:1.18] [border-radius:2.4rem] [overflow:hidden] [background:#e9e3ff] [@media(max-width:_640px)]:[aspect-ratio:0.95]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={c.slug} src={c.photo} alt={c.alt} className="[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover]" style={{ objectPosition: c.pos ?? '50% 35%' }}
                initial={off ? false : { opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: ease.out }} />
            </AnimatePresence>
            <span aria-hidden className="[position:absolute] [inset:0] [background:linear-gradient(180deg,_rgba(25,_20,_70,_0)_45%,_rgba(25,_20,_70,_0.45)_100%)]" />
            {/* scoreboard */}
            <motion.div key={`s-${c.slug}`} className="csb__score [position:absolute] [left:2.4rem] [bottom:2.4rem] [width:min(36rem,_calc(100%_-_4.8rem))] [padding:2.4rem] [border-radius:2rem] [background:rgba(255,_255,_255,_0.95)] [box-shadow:0_2rem_5rem_rgba(25,_37,_51,_0.2)] [@media(max-width:_640px)]:[left:1.2rem] [@media(max-width:_640px)]:[bottom:1.2rem] [@media(max-width:_640px)]:[padding:1.6rem]"
              initial={off ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.25 }}>
              <span className="[font-size:max(1.4rem,13px)] [font-weight:500] [color:#6b6f7c]">{r.m.label}</span>
              <div className="[display:flex] [align-items:baseline] [gap:1.2rem] [margin-top:0.4rem]">
                <s className="[font-size:2.6rem] [color:#9a9eac] [text-decoration-thickness:2px]">{fmt(c.headline, r.a)}</s>
                <b className="[font-weight:500] [font-size:5.2rem] [line-height:1] [letter-spacing:-0.14rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{fmt(c.headline, r.b)}</b>
                <span className="[margin-left:auto] [padding:0.4rem_1rem] [border-radius:999px] [background:#f1edff] [color:var(--purple)] [font-size:max(1.4rem,13px)] [font-weight:600]">{r.delta}</span>
              </div>
              <span className="[display:block] [margin-top:1.4rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb] [overflow:hidden]"><motion.i className="[display:block] [height:100%] [background:var(--grad-x)]" initial={off ? false : { width: '100%' }} animate={{ width: `${Math.round(pct * 100)}%` }} transition={{ duration: 1.2, ease: ease.out, delay: 0.5 }} /></span>
              <div className="[display:flex] [justify-content:space-between] [margin-top:1.4rem] [padding-top:1.2rem] [border-top:1px_solid_#f0edf8] [font-size:max(1.4rem,13px)] [color:#4a4f63]">
                <span>{second.label}</span><b className="[font-weight:600] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{fmt(second.key, c.before[second.key])} → {fmt(second.key, c.after[second.key])}</b>
              </div>
            </motion.div>
          </div>
          {/* rail of cases */}
          <div role="tablist" aria-label="Case studies" className="csb__rail [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1rem]">
            {CASES.map((x, i) => (
              <button key={x.slug} type="button" role="tab" aria-selected={i === k} aria-label={x.title} onClick={() => setK(i)}
                className={`[position:relative] [aspect-ratio:1.3] [border-radius:1.4rem] [overflow:hidden] [cursor:pointer] [padding:0] [border:0] [transition:box-shadow_0.3s,opacity_0.3s] ${i === k ? '[box-shadow:0_0_0_3px_var(--purple)]' : '[opacity:0.7] [&:hover]:[opacity:1]'}`}>
                <img src={x.photo} alt="" className="[width:100%] [height:100%] [object-fit:cover]" style={{ objectPosition: x.pos ?? '50% 35%' }} />
                <span className="[position:absolute] [left:0.6rem] [bottom:0.6rem] [padding:0.2rem_0.8rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.94)] [font-size:max(1.2rem,11px)] [font-weight:600] [color:var(--ink-2)] [@media(max-width:_640px)]:[display:none]">{result(x).delta}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* C · The people behind the numbers                                   */
/* ------------------------------------------------------------------ */
export function CsOrbit() {
  const off = useMotionOff();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const spin = inView && !off;
  const [hover, setHover] = useState<number | null>(null);
  // positions on two rings, in degrees
  const SLOTS: [number, number][] = [[-90, 1], [-18, 1], [54, 1], [126, 1], [198, 1]];
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!spin || hover !== null) return;
    let raf = 0, last = performance.now();
    const step = (now: number) => { setT((v) => v + (now - last) / 1000 * 3.5); last = now; raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [spin, hover]);
  return (
    <section className="cso container [position:relative] [isolation:isolate] [padding:15rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem]">
      <span aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [background:radial-gradient(45%_60%_at_75%_45%,_rgba(138,_107,_255,_0.16),_transparent_70%)]" />
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.9fr)_minmax(0,_1.1fr)] [gap:4rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <div className="[display:flex] [flex-direction:column] [gap:2.8rem]">
          <SplitWords as="h1" className="[font-weight:500] [font-size:7.2rem] [line-height:1.04] [letter-spacing:-0.22rem] [color:var(--ink-3)] [@media(max-width:_1099px)]:[font-size:4.8rem] [@media(max-width:_640px)]:[font-size:3.8rem]" lines={['Practices that got paid.', 'Here’s how.']} bold={['paid.']} animateNow />
          <p className={`${LEAD} [max-width:54rem]`}>Physicians, office managers and revenue cycle leads, in their own numbers: where each practice started, what we changed, and where it landed.</p>
          <div className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:2.4rem]">
            <Button to="#cases">Read the case studies</Button>
            <Button outline>Get a free baseline</Button>
          </div>
          <Trust />
        </div>

        <div ref={ref} className="cso__stage [position:relative] [aspect-ratio:1] [width:100%] [max-width:72rem] [justify-self:center] [@media(max-width:_640px)]:[width:84%] [@media(max-width:_640px)]:[margin-block:2rem_4rem]" onMouseLeave={() => setHover(null)}>
          {/* rings */}
          <svg aria-hidden viewBox="0 0 100 100" className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible]">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#c9bdfb" strokeWidth="0.25" strokeDasharray="0.8 1.4" />
            <circle cx="50" cy="50" r="24.8" fill="none" stroke="#c9bdfb" strokeWidth="0.25" strokeDasharray="0.8 1.4" />
            <circle cx="50" cy="50" r="14" fill="rgba(138,107,255,0.08)" />
            {CASES.map((x, i) => {
              const [deg, ring] = SLOTS[i % SLOTS.length];
              const a = ((deg + t) * Math.PI) / 180;
              const R = 40 * ring;
              return <line key={x.slug} x1="50" y1="50" x2={50 + R * Math.cos(a)} y2={50 + R * Math.sin(a)} stroke={hover === i ? '#6a41f9' : '#ddd4ff'} strokeWidth="0.3" />;
            })}
          </svg>
          {/* centre mark */}
          <motion.div className="[position:absolute] [left:50%] [top:50%] [translate:-50%_-50%] [width:22%] [aspect-ratio:1] [border-radius:50%] [background:#fff] [display:grid] [place-items:center] [box-shadow:0_0_0_1.2rem_rgba(255,_255,_255,_0.6),_0_2rem_5rem_rgba(57,_28,_160,_0.18)]"
            initial={off ? false : { scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>
            <Logo className="[width:72%]!" />
          </motion.div>
          {/* portraits */}
          {CASES.map((x, i) => {
            const [deg, ring] = SLOTS[i % SLOTS.length];
            const a = ((deg + t) * Math.PI) / 180;
            const R = 40 * ring;
            const r = result(x);
            const big = ring === 1;
            return (
              <motion.a key={x.slug} href={u(`/case-studies/${x.slug}`)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}
                aria-label={`${x.title} ${r.m.label} ${fmt(x.headline, r.a)} to ${fmt(x.headline, r.b)}`}
                className="cso__p [position:absolute] [translate:-50%_-50%] [display:block]"
                style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%`, width: big ? '20%' : '15%', zIndex: hover === i ? 3 : 2 }}
                initial={off ? false : { opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: hover === i ? 1.08 : 1 }} transition={{ duration: 0.6, ease: ease.out, delay: off ? 0 : 0.5 + i * 0.1 }}>
                <span className="[display:block] [aspect-ratio:1] [border-radius:50%] [overflow:hidden] [box-shadow:0_0_0_0.5rem_#fff,_0_1.6rem_4rem_rgba(57,_28,_160,_0.22)]">
                  <img src={x.photo} alt="" className="[width:100%] [height:100%] [object-fit:cover] [transform:scale(1.35)]" style={{ objectPosition: x.pos ?? '50% 30%' }} />
                </span>
                <span className={`[position:absolute] [left:50%] [translate:-50%_0] [top:calc(100%_+_0.8rem)] [white-space:nowrap] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [font-size:max(1.4rem,12px)] [font-weight:500] [box-shadow:0_0.8rem_2rem_rgba(57,_28,_160,_0.14)] [transition:background_0.3s,color_0.3s] ${hover === i ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:var(--ink-2)]'}`}>
                  <b className="[font-weight:600]">{r.delta}</b> {r.m.short}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
