'use client';
/**
 * Practice-size hero media: one signature widget per page, like the specialty heroes.
 *  SmallWeek     – /medical-billing-for-small-practices/: the week the biller was out. Photo of the front desk above a
 *                  Mon–Fri strip of claims sent; a toggle compares in-house billing (Wednesday empty, backlog) with AffinityCore Billers.
 *  PrivateKeys   – /private-practice-billing-services/: you keep the keys. The owner in a rounded photo, an owner-report card
 *                  with a collections line you can scrub, and switches for what stays yours (they can't be turned off).
 *  LargeNetwork  – /medical-billing-for-large-practices/: one view across every site. The team photo with four sites wired
 *                  to a centre card with claims moving along the lines; pick a site to read its numbers there.
 * All numbers are illustrative. Every loop stops for reduced motion / Pause animations and when off screen.
 * BEM blocks: psw (small), psk (private), psn (large).
 */
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Check, Lock, UserX, ArrowUpRight } from 'lucide-react';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import smallHero from '../assets/ps/small-hero.webp';
import privateOwner from '../assets/ps/private-owner.webp';
import largeHero from '../assets/ps/large-hero.webp';
import { specialtyPhoto } from '../data/sp-photos';
import { SPECIALTIES } from '../data/specialties';

type Img = string | { src: string };
const src = (i: Img) => (typeof i === 'string' ? i : i.src);
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';
const CARD = '[background:#fff] [border-radius:2rem] [box-shadow:0_2.4rem_6rem_rgba(40,_20,_120,_0.14)] [border:1px_solid_#efecf7]';

function useLive(ref: React.RefObject<HTMLElement | null>) {
  const off = useMotionOff();
  const inView = useInView(ref, { amount: 0.2 });
  return { off, run: inView && !off };
}


/* Rotating hero photo: the page's own photo first, then the photos of its featured specialties, each with a name pill. */
const ROT_MS = 3800;
function useRotation(n: number, run: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!run || n < 2) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % n), ROT_MS);
    return () => window.clearInterval(t);
  }, [run, n]);
  return i;
}
function slidesFor(featured: string[] = []) {
  return featured.flatMap((slug) => {
    const img = specialtyPhoto(slug);
    const name = SPECIALTIES.find((x) => x.slug === slug)?.name;
    return img && name ? [{ img: src(img as Img), name }] : [];
  });
}
/** Stack of photos that cross-fade; slide 0 is the page's own photo (children render it). */
function PhotoStack({ idx, slides, pill }: { idx: number; slides: { img: string; name: string }[]; pill: 'tl' | 'bl' }) {
  return (
    <>
      {slides.map((sl, k) => (
        <img key={sl.img} src={sl.img} alt="" aria-hidden loading="lazy"
          className="psx__slide [position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [object-position:50%_30%] [transition:opacity_1.2s_ease,scale_6s_linear] [z-index:1]"
          style={{ opacity: idx === k + 1 ? 1 : 0, scale: idx === k + 1 ? '1.06' : '1' }} />
      ))}
      <AnimatePresence mode="wait">
        {idx > 0 && slides[idx - 1] && (
          <motion.span key={slides[idx - 1].name} className={`psx__pill [position:absolute] [z-index:2] ${pill === 'tl' ? '[left:2rem] [top:2rem]' : '[left:2rem] [bottom:2rem]'} [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.8rem_1.4rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.94)] [color:var(--ink-2)] [font-size:max(1.4rem,13px)] [font-weight:500] [box-shadow:0_0.8rem_2.4rem_rgba(40,_20,_120,_0.14)]`}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4, ease: ease.out }}>
            <span className="[width:0.8rem] [height:0.8rem] [border-radius:50%] [background:var(--purple)]" aria-hidden />{slides[idx - 1].name}
          </motion.span>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Small practices: the week the biller was out                        */
/* ------------------------------------------------------------------ */
const WEEK = [
  { d: 'Mon', us: 42, own: 42 },
  { d: 'Tue', us: 38, own: 38 },
  { d: 'Wed', us: 40, own: 0, out: true },
  { d: 'Thu', us: 45, own: 61 },
  { d: 'Fri', us: 37, own: 44 },
];
export function SmallWeek({ alt, featured }: { alt: string; featured?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { off, run } = useLive(ref);
  const slides = slidesFor(featured);
  const idx = useRotation(slides.length + 1, run);
  const [us, setUs] = useState(true);
  const max = 64;
  const late = us ? 0 : 40;
  return (
    <div ref={ref} className="psw [position:relative] [width:100%] [height:100%] [display:grid] [grid-template-rows:minmax(0,_1fr)_auto] [gap:1.6rem] [@media(max-width:_1099px)]:[grid-template-rows:36rem_auto] [@media(max-width:_640px)]:[grid-template-rows:30rem_auto]">
      <motion.figure className="psw__photo [position:relative] [isolation:isolate] [margin:0] [border-radius:2.4rem] [overflow:hidden] [min-height:24rem]"
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: ease.out, delay: 0.2 }}>
        <img src={src(smallHero)} alt={alt} fetchPriority="high" className="[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [object-position:78%_22%]" />
        <PhotoStack idx={idx} slides={slides} pill="bl" />
        {/* hand-drawn style marker: the one person billing depends on */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="[position:absolute] [z-index:2] [inset:0] [width:100%] [height:100%] [overflow:visible] [pointer-events:none] [transition:opacity_0.6s]" style={{ opacity: idx === 0 ? 1 : 0 }} aria-hidden>
          <motion.ellipse cx="78" cy="30" rx="14" ry="26" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" vectorEffect="non-scaling-stroke"
            initial={off ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.95 }} transition={{ duration: 1.4, ease: ease.out, delay: 0.8 }} />
        </svg>
        <motion.span className={`${MONO} [position:absolute] [z-index:2] [left:2rem] [top:2rem] [padding:0.8rem_1.2rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.94)] [color:var(--ink-2)] [display:flex] [align-items:center] [gap:0.8rem]`}
          initial={off ? false : { opacity: 0, y: -8 }} animate={{ opacity: idx === 0 ? 1 : 0, y: 0 }} transition={{ duration: 0.7, ease: ease.out, delay: idx === 0 ? 1 : 0 }}>
          <span className="[width:0.8rem] [height:0.8rem] [border-radius:50%] [background:var(--purple)]" />Your only biller
        </motion.span>
      </motion.figure>

      <motion.div className={`psw__week ${CARD} [padding:2rem_2.2rem_1.8rem]`}
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: ease.out, delay: 0.4 }}>
        <div className="[display:flex] [justify-content:space-between] [align-items:center] [gap:1.2rem] [flex-wrap:wrap]">
          <b className="[font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--ink-2)]">Claims sent this week</b>
          <div className="psw__toggle [display:flex] [padding:0.3rem] [border-radius:999px] [background:var(--panel)] [border:1px_solid_var(--lav-border)]" role="group" aria-label="Who bills">
            {[['In-house', false], ['With AffinityCore Billers', true]].map(([l, v]) => (
              <button key={String(l)} type="button" aria-pressed={us === v} onClick={() => setUs(v as boolean)}
                className={`[border:0] [cursor:pointer] [border-radius:999px] [padding:0.7rem_1.2rem] [font:inherit] [font-size:max(1.3rem,12px)] [transition:background_0.4s,color_0.4s] ${us === v ? '[background:var(--purple)] [color:#fff]' : '[background:transparent] [color:#4a4f63]'}`}>{l as string}</button>
            ))}
          </div>
        </div>
        <div className="psw__bars [margin-top:1.6rem] [height:12rem] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.2rem] [align-items:end]">
          {WEEK.map((w) => {
            const v = us ? w.us : w.own;
            return (
              <div key={w.d} className="[height:100%] [display:flex] [flex-direction:column] [justify-content:flex-end] [align-items:stretch] [gap:0.6rem]">
                <div className="[position:relative] [flex:1] [display:flex] [align-items:flex-end]">
                  {w.out && (
                    <span className={`[position:absolute] [inset:0] [border:1.5px_dashed_var(--purple-2)] [border-radius:1rem] [display:grid] [place-items:center] [color:var(--purple)] [transition:opacity_0.4s] ${us ? '[opacity:0.35]' : '[opacity:1]'}`} aria-hidden><UserX size={18} /></span>
                  )}
                  <motion.span className={`[display:block] [width:100%] [border-radius:0.8rem] ${!us && w.d === 'Thu' ? '[background:repeating-linear-gradient(135deg,_#8a6bff_0_6px,_#6a41f9_6px_12px)]' : '[background:var(--grad)]'}`}
                    initial={false} animate={{ height: `${(v / max) * 100}%` }} transition={off ? { duration: 0 } : { duration: 0.8, ease: ease.out }} />
                </div>
                <span className="[display:flex] [justify-content:space-between] [font-size:max(1.2rem,12px)] [color:#6b6f7c]"><span>{w.d}</span><b className="[font-weight:500] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{v}</b></span>
              </div>
            );
          })}
        </div>
        <div className="[margin-top:1.4rem] [padding-top:1.2rem] [border-top:1px_solid_#efecf7] [display:flex] [justify-content:space-between] [gap:1.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]">
          <span>{us ? 'Wednesday: your biller is out, claims still go out.' : 'Wednesday: nothing goes out. Thursday catches up late.'}</span>
          <b className={`[font-weight:600] [white-space:nowrap] [font-variant-numeric:tabular-nums] ${us ? '[color:var(--purple)]' : '[color:var(--ink-2)]'}`}>{late} late</b>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Private practices: you keep the keys                                */
/* ------------------------------------------------------------------ */
const MONTHS = [['Jun', 148], ['Jul', 156], ['Aug', 152], ['Sep', 163], ['Oct', 170], ['Nov', 184]] as const;
const KEEP = ['Your EHR', 'Your staff', 'Your payer contracts'];
export function PrivateKeys({ alt, featured }: { alt: string; featured?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { off, run } = useLive(ref);
  const slides = slidesFor(featured);
  const idx = useRotation(slides.length + 1, run);
  const [m, setM] = useState(MONTHS.length - 1);
  const [nudge, setNudge] = useState<number | null>(null);
  const W = 300, H = 90, lo = 140, hi = 190;
  const pts = MONTHS.map(([, v], i) => [(i / (MONTHS.length - 1)) * W, H - ((v - lo) / (hi - lo)) * H] as const);
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return (
    <div ref={ref} className="psk [position:relative] [width:100%] [height:100%]">
      {/* the owner, in a rounded rectangle like the other site heroes */}
      <motion.figure className="psk__photo [position:absolute] [isolation:isolate] [inset:0] [margin:0] [overflow:hidden] [border-radius:2.4rem]"
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
        <img src={src(privateOwner)} alt={alt} fetchPriority="high" className="[width:100%] [height:100%] [object-fit:cover] [object-position:100%_40%]" />
        <PhotoStack idx={idx} slides={slides} pill="tl" />
      </motion.figure>

      {/* owner report: scrub the months */}
      <motion.div className={`psk__report ${CARD} [position:absolute] [z-index:3] [right:2.4rem] [top:2.4rem] [width:44%] [@media(max-width:_640px)]:[width:56%] [padding:2rem_2.2rem]`}
        initial={off ? false : { opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: ease.out, delay: 0.5 }}>
        <span className={`${MONO} [color:var(--purple)]`}>Owner report · {MONTHS[m][0]}</span>
        <div className="[display:flex] [align-items:baseline] [gap:1rem] [margin-top:0.6rem]">
          <b className="[font-weight:500] [font-size:3.6rem] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [line-height:1]">${MONTHS[m][1]}k</b>
          <span className="[font-size:max(1.3rem,12px)] [color:#6b6f7c]">collected</span>
        </div>
        <svg viewBox={`-6 -10 ${W + 12} ${H + 26}`} className="[width:100%] [margin-top:1.2rem] [overflow:visible] [touch-action:pan-y]"
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setM(Math.max(0, Math.min(MONTHS.length - 1, Math.round(((e.clientX - r.left) / r.width) * (MONTHS.length - 1))))); }}
          role="img" aria-label={`Collections rose from $${MONTHS[0][1]}k in ${MONTHS[0][0]} to $${MONTHS[MONTHS.length - 1][1]}k in ${MONTHS[MONTHS.length - 1][0]}`}>
          <defs><linearGradient id="pskFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8a6bff" stopOpacity="0.28" /><stop offset="1" stopColor="#8a6bff" stopOpacity="0" /></linearGradient></defs>
          <motion.path d={`${path} L ${W} ${H} L 0 ${H} Z`} fill="url(#pskFill)" initial={off ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }} />
          <motion.path d={path} fill="none" stroke="#6a41f9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
            initial={off ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: ease.out, delay: 0.8 }} />
          <line x1={pts[m][0]} x2={pts[m][0]} y1={-6} y2={H} stroke="#6a41f9" strokeOpacity="0.25" strokeDasharray="3 4" />
          <circle cx={pts[m][0]} cy={pts[m][1]} r="5.5" fill="#fff" stroke="#6a41f9" strokeWidth="2.4" />
          {MONTHS.map(([l], i) => <text key={l} x={pts[i][0]} y={H + 16} textAnchor="middle" fontSize="12" fill={i === m ? '#192533' : '#6b6f7c'} fontFamily="var(--f-mono)">{l.toUpperCase()}</text>)}
        </svg>
      </motion.div>

      {/* what stays yours: switches that can't be switched off */}
      <motion.ul className={`psk__keys ${CARD} [position:absolute] [z-index:3] [left:2.4rem] [bottom:2.4rem] [width:min(max(50%,_250px),_calc(100%_-_4.8rem))] [list-style:none] [margin:0] [padding:1.2rem_1.6rem]`}
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: ease.out, delay: 0.7 }}>
        {KEEP.map((k, i) => (
          <li key={k} className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.2rem] [padding:1rem_0] [border-top:1px_solid_#f1eef8] [first:border-top:0]">
            {/* tapping a switch swaps the row's label to "Always yours" in place, so nothing overlaps (QA Dec 19) */}
            <span className="[display:flex] [align-items:center] [gap:0.8rem] [min-width:0] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]"><Lock size={15} className="[flex:none] [color:var(--purple)]" />
              <AnimatePresence mode="wait" initial={false}>
                {nudge === i
                  ? <motion.span key="a" className="[font-weight:500] [color:var(--purple)]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>Always yours</motion.span>
                  : <motion.span key="k" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>{k}</motion.span>}
              </AnimatePresence>
            </span>
            <span className="[position:relative] [display:flex] [align-items:center] [gap:0.8rem]">
              <motion.button type="button" role="switch" aria-checked="true" aria-label={`${k}: stays yours`}
                onClick={() => { setNudge(i); window.setTimeout(() => setNudge((n) => (n === i ? null : n)), 1600); }}
                className="psk__switch [display:grid] [place-items:center] [width:44px] [height:44px] [margin:-0.9rem_-0.4rem] [border:0] [background:none] [cursor:pointer] [padding:0]"
                animate={nudge === i && !off ? { x: [0, -4, 4, -2, 0] } : { x: 0 }} transition={{ duration: 0.45 }}>
                {/* 44px hit area around the 44×26 track */}
                <span className="[position:relative] [display:block] [width:4.4rem] [height:2.6rem] [border-radius:999px] [background:var(--purple)]">
                  <span className="[position:absolute] [right:0.3rem] [top:0.3rem] [width:2rem] [height:2rem] [border-radius:50%] [background:#fff] [display:grid] [place-items:center] [color:var(--purple)]"><Check size={12} strokeWidth={3} /></span>
                </span>
              </motion.button>
            </span>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Large practices: one view across every site                         */
/* ------------------------------------------------------------------ */
/* The photo sits high in the frame (faces in the top half); the network lives in the bottom half, over the table. */
const HUB = { x: 50, y: 71 };
const SITES = [
  { n: 'North', ar: 29, den: '3.8%', x: 17, y: 56 },
  { n: 'East', ar: 34, den: '4.6%', x: 83, y: 56 },
  { n: 'West', ar: 38, den: '5.1%', x: 17, y: 88 },
  { n: 'Downtown', ar: 27, den: '3.2%', x: 83, y: 88 },
];
export function LargeNetwork({ alt, featured }: { alt: string; featured?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { off, run } = useLive(ref);
  /* cardiology’s photo already rotates on the private practice page */
  const slides = slidesFor(featured?.filter((x) => x !== 'cardiology'));
  const idx = useRotation(slides.length + 1, run);
  const [sel, setSel] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);
  useEffect(() => {
    if (!run || sel !== null) return;
    const t = window.setInterval(() => setAuto((a) => (a + 1) % SITES.length), 2600);
    return () => window.clearInterval(t);
  }, [run, sel]);
  const cur = sel ?? auto;
  const s = SITES[cur];
  const curve = (x: number, y: number) => `M ${x} ${y} Q ${(x + HUB.x) / 2} ${y + (HUB.y - y) * 0.15 + (y < HUB.y ? -3 : 3)} ${HUB.x} ${HUB.y}`;
  return (
    <div ref={ref} className="psn [position:relative] [width:100%] [height:100%]" onMouseLeave={() => setSel(null)}>
      {/* the team, in a rounded rectangle like the other site heroes */}
      <motion.figure className="psn__photo [position:absolute] [isolation:isolate] [inset:0] [margin:0] [border-radius:2.4rem] [overflow:hidden]"
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
        <img src={src(largeHero)} alt={alt} fetchPriority="high" className="[position:absolute] [left:0] [top:-18%] [width:100%] [height:124%] [max-width:none] [object-fit:cover] [object-position:64%_0%]" />
        <PhotoStack idx={idx} slides={slides} pill="tl" />
        <span className="[position:absolute] [z-index:2] [inset:0] [pointer-events:none] [background:linear-gradient(180deg,_rgba(17,_22,_69,_0.1)_0%,_rgba(17,_22,_69,_0.1)_40%,_rgba(17,_22,_69,_0.6)_100%)]" aria-hidden />
      </motion.figure>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="[position:absolute] [inset:0] [width:100%] [height:100%] [overflow:visible] [pointer-events:none]" aria-hidden>
        {SITES.map((t, i) => (
          <g key={t.n}>
            <motion.path d={curve(t.x, t.y)} fill="none" stroke={i === cur ? '#fff' : 'rgba(255,255,255,0.5)'} strokeWidth={i === cur ? 2.2 : 1.4} vectorEffect="non-scaling-stroke"
              initial={off ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: ease.out, delay: 0.6 + i * 0.12 }} />
            {run && [0, 1].map((k) => (
              <circle key={k} r="1.3" fill={i === cur ? '#fff' : '#cdbfff'}>
                <animateMotion dur={`${2.6 + i * 0.3}s`} begin={`${k * 1.3 + i * 0.2}s`} repeatCount="indefinite" path={curve(t.x, t.y)} />
              </circle>
            ))}
          </g>
        ))}
      </svg>

      {/* the team at the centre: the selected site's numbers */}
      <motion.div className={`psn__hub ${CARD} [position:absolute] [left:50%] [top:71%] [translate:-50%_-50%] [min-width:22rem] [padding:1.8rem_2.2rem] [text-align:center] [@media(max-width:_640px)]:[min-width:0] [@media(max-width:_640px)]:[padding:1.2rem_1.4rem] [@media(max-width:_640px)]:[white-space:nowrap]`}
        initial={off ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: ease.out, delay: 0.5 }}>
        <span className={`${MONO} [color:var(--purple)]`}>Your team</span>
        <AnimatePresence mode="wait">
          <motion.div key={s.n} initial={off ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: ease.out }} aria-live="off">
            <b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:3.2rem] [line-height:1.1] [letter-spacing:-0.08rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [@media(max-width:_640px)]:[font-size:2.6rem]">{s.ar} days</b>
            <span className="[font-size:max(1.3rem,12px)] [color:#6b6f7c]">{s.n} · {s.den} denials</span>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* the sites */}
      {SITES.map((t, i) => (
        <motion.button key={t.n} type="button" aria-pressed={i === cur} onMouseEnter={() => setSel(i)} onFocus={() => setSel(i)} onClick={() => setSel(i)}
          className={`psn__site [position:absolute] [translate:-50%_-50%] [white-space:nowrap] [@media(max-width:_640px)]:[padding:0.8rem_1.1rem] [@media(max-width:_640px)]:[border-radius:1.2rem] [display:flex] [flex-direction:column] [align-items:flex-start] [gap:0.2rem] [padding:1.2rem_1.6rem] [border-radius:1.6rem] [cursor:pointer] [font:inherit] [text-align:left] [transition:background_0.4s,color_0.4s,box-shadow_0.4s] ${i === cur ? '[background:var(--purple)] [color:#fff] [border:1px_solid_var(--purple)] [box-shadow:0_1.6rem_4rem_rgba(106,_65,_249,_0.35)]' : '[background:#fff] [color:var(--ink-2)] [border:1px_solid_#efecf7] [box-shadow:0_1.2rem_3rem_rgba(40,_20,_120,_0.1)]'}`}
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
          initial={off ? false : { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.9 + i * 0.1 }}>
          <span className={`${MONO} [@media(max-width:_640px)]:[display:none] ${i === cur ? '[color:#e4dcff]' : '[color:#6b6f7c]'}`}>Site</span>
          <b className="[font-weight:500] [font-size:max(1.6rem,14px)] [display:flex] [align-items:center] [gap:0.4rem]">{t.n}<ArrowUpRight size={14} /></b>
          <span className="[font-size:max(1.3rem,12px)] [opacity:0.85] [font-variant-numeric:tabular-nums]">{t.ar}d A/R</span>
        </motion.button>
      ))}
    </div>
  );
}
