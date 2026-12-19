import { go, goAnchor } from '../router';
import logoSvg from '../assets/logo.svg?raw';
import { Fragment, useEffect, useRef, useState, useId, type ReactNode, type CSSProperties } from 'react';
import { motion, useInView, animate, useMotionValue, useTransform, type MotionValue } from 'motion/react';
import { ease, dur, fadeUp, vp } from '../motion';
import { useMotionOff } from '../motionPref';

/** True while the element is on screen (200px margin) and motion is on. Gate every looping
 *  animation on it: loops that keep running off screen restyle the page every frame and make scrolling stutter. */
export function useLive(ref: React.RefObject<Element | null>) {
  const seen = useInView(ref, { margin: '200px 0px' });
  const off = useMotionOff();
  return seen && !off;
}

/* ---------- Arrow ---------- */
export const Arrow = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M3.5 10h13m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- Pill button + arrow circle (Figma "Button Text Wrap" + "Arrow Right Icon") ----------
 * Hover: the arrow eases a few px away and a liquid neck (SVG "goo" filter) keeps it joined to the
 * pill, with a droplet that runs across. On leave the neck pinches and splits as the arrow springs back.
 * The goo layer sits under the solid pill + circle, so only the neck between them is ever visible. */
export function Button({ children, className = '', wide, onClick, type = 'button', to = '#assessment', outline, light, block, icon, label }: {
  children: ReactNode; className?: string; wide?: boolean; onClick?: () => void; type?: 'button' | 'submit'; to?: string; outline?: boolean;
  /** White pill + circle for purple backgrounds; the liquid neck turns white too. */ light?: boolean;
  /** Label stretches to fill the row. */ block?: boolean; icon?: ReactNode; label?: string;
}) {
  // Default action: route ("/services") or anchor ("#assessment", works from any page).
  const act = onClick ?? (type === 'button' ? () => (to.startsWith('/') ? go(to) : goAnchor(to.slice(1))) : undefined);
  // Perf: the SVG goo filter is only switched on while the hover/split animation can be seen,
  // so idle buttons never pay for a filter pass on scroll.
  const [goo, setGoo] = useState(false);
  const gooT = useRef(0);
  return (
    <motion.button type={type} onClick={act} aria-label={label} className={String.raw`btn [position:relative] [display:inline-flex] [align-items:center] [isolation:isolate] [@media(max-width:_640px)]:[max-width:100%] [.eng\_\_cta_&]:[max-width:100%] [@media(max-width:_1099px)]:[.eng\_\_cta_&]:[width:100%] [@media(max-width:_1099px)]:[.eng\_\_cta_&]:[justify-content:center] [.stp-sv\_\_head_&]:[margin-top:0.8rem] [@media(max-width:_640px)]:[.mc\_\_act_&]:[width:100%] ${wide ? 'btn--wide' : ''} ${outline ? 'btn--outline' : ''} ${light ? 'btn--light' : ''} ${block ? 'btn--block [width:100%]' : ''} ${goo ? 'is-goo' : ''} ${className}`}
      initial="rest" whileHover="hover" whileTap="tap" animate="rest"
      onHoverStart={() => { window.clearTimeout(gooT.current); setGoo(true); }}
      onHoverEnd={() => { window.clearTimeout(gooT.current); gooT.current = window.setTimeout(() => setGoo(false), 900); }}>
      <span className="btn__goo [position:absolute] [inset:0] [z-index:0] [pointer-events:none] [.btn.is-goo_&]:[filter:var(--u1)] [&_i]:[position:absolute] [&_i]:[display:block] [&_i]:[background:var(--purple)] [@media(max-width:_1099px)]:[.nav_&]:[display:none] [.stp-sv\_\_head_&_i]:[background:#fff] [.mc\_\_act_&_i]:[background:#fff] [.btn--light_&_i]:[background:#fff]" aria-hidden>
        <motion.span className="btn__goo-in [position:absolute] [inset:0]" variants={{ rest: { opacity: 0, transition: { delay: 0.35, duration: 0.2 } }, hover: { opacity: 1, transition: { duration: 0.12 } } }}>
          <i className="btn__goo-pill [left:0] [top:0] [bottom:0] [right:5.6rem] [border-radius:11.7rem] [.btn--outline_&]:[right:4.8rem] [.nav_&]:[right:4.8rem] [.ar\_\_toc-cta_&]:[right:4.8rem] [@media(max-width:_640px)]:[right:5.2rem]" />
          <motion.i className="btn__goo-dot [right:0] [top:0] [width:5.6rem] [height:5.6rem] [border-radius:50%] [.btn--outline_&]:[width:4.8rem] [.btn--outline_&]:[height:4.8rem] [.nav_&]:[width:4.8rem] [.nav_&]:[height:4.8rem] [.ar\_\_toc-cta_&]:[width:4.8rem] [.ar\_\_toc-cta_&]:[height:4.8rem] [@media(max-width:_640px)]:[width:5.2rem] [@media(max-width:_640px)]:[height:5.2rem] [@media(max-width:_480px)]:[.nav_&]:[width:4.2rem]! [@media(max-width:_480px)]:[.nav_&]:[height:4.2rem]!" variants={{ rest: { x: 0 }, hover: { x: GAP } }} transition={liquid} />
          <motion.i className="btn__goo-neck [right:3.6rem] [top:50%] [width:4rem] [height:2.4rem] [margin-top:-1.2rem] [border-radius:50%] [.btn--outline_&]:[right:2.9rem] [.nav_&]:[right:2.9rem] [.ar\_\_toc-cta_&]:[right:2.9rem]" variants={{ rest: { scaleX: 0.2, scaleY: 0.2 }, hover: { scaleX: 1, scaleY: 1 } }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, mass: 0.7 }} />
          <motion.i className="btn__goo-drop [right:4.8rem] [top:50%] [width:1.6rem] [height:1.6rem] [margin-top:-0.8rem] [border-radius:50%] [.btn--outline_&]:[right:4rem] [.nav_&]:[right:4rem] [.ar\_\_toc-cta_&]:[right:4rem]" variants={{
            rest: { x: '-1.6rem', scale: 0.4, transition: { duration: 0.2 } },
            hover: { x: ['-1.6rem', '1.2rem', '2.4rem'], scale: [0.4, 1, 0.5], transition: { duration: 0.7, ease: [0.45, 0, 0.2, 1], times: [0, 0.55, 1] } } }} />
        </motion.span>
      </span>
      <motion.span className="btn__label [position:relative] [z-index:1] [display:inline-flex] [align-items:center] [justify-content:center] [height:5.6rem] [padding-inline:3.2rem] [border-radius:11.7rem] [background:var(--purple)] [color:#fff] [font-weight:500] [font-size:max(2rem,16px)] [line-height:1.4] [white-space:nowrap] [.btn--outline_&]:[background:transparent] [.btn--outline_&]:[color:var(--purple)] [.btn--outline_&]:[box-shadow:inset_0_0_0_1.5px_var(--purple)] [.btn--outline_&]:[transition:background_0.35s,_color_0.35s] [.btn--outline:hover_&]:[background:var(--purple)] [.btn--outline:hover_&]:[color:#fff] [.btn--outline_&]:[height:4.8rem] [.btn--outline_&]:[padding-inline:2.4rem] [.btn--outline_&]:[font-size:max(1.7rem,15px)] [.btn--block_&]:[flex:1] [.btn--block_&]:[overflow:hidden] [@media(max-width:_1099px)]:[.nav_&]:[height:44px] [@media(max-width:_1099px)]:[.nav_&]:[padding-inline:16px] [@media(max-width:_1099px)]:[.nav_&]:[font-size:14px] [.nav_&]:[height:4.8rem] [.nav_&]:[padding-inline:2.6rem] [.nav_&]:[font-size:max(1.8rem,16px)] [@media(max-width:_640px)]:[height:5.2rem] [@media(max-width:_640px)]:[padding-inline:2.4rem] [@media(max-width:_640px)]:[font-size:max(1.7rem,15px)] [@media(max-width:_640px)]:[min-width:0] [.stp-sv\_\_head_&]:[background:#fff] [.stp-sv\_\_head_&]:[color:var(--purple)] [.mc\_\_act_&]:[background:#fff] [.mc\_\_act_&]:[color:var(--purple)] [.btn--light_&]:[background:#fff] [.btn--light_&]:[color:var(--purple)] [@media(max-width:_640px)]:[.mc\_\_act_&]:[flex:1] [@media(max-width:_640px)]:[.mc\_\_act_&]:[min-width:0] [@media(max-width:_640px)]:[.mc\_\_act_&]:[padding-inline:1.8rem] [@media(max-width:_640px)]:[.mc\_\_act_&]:[font-size:max(1.6rem,15px)] [.ar\_\_toc-cta_&]:[height:4.8rem] [.ar\_\_toc-cta_&]:[padding-inline:1.4rem] [.ar\_\_toc-cta_&]:[font-size:max(1.6rem,15px)]" variants={{ rest: { x: 0 }, hover: { x: 0 }, tap: { scale: 0.98 } }}
        transition={spring}>{children}</motion.span>
      <motion.span className="btn__icon [@media(max-width:_480px)]:[.nav_&]:[display:none]! [position:relative] [z-index:1] [display:inline-grid] [place-items:center] [width:5.6rem] [height:5.6rem] [border-radius:50%] [background:var(--purple)] [color:#fff] [&_svg]:[width:2rem] [&_svg]:[height:2rem] [.btn--outline_&]:[background:transparent] [.btn--outline_&]:[color:var(--purple)] [.btn--outline_&]:[box-shadow:inset_0_0_0_1.5px_var(--purple)] [.btn--outline_&]:[transition:background_0.35s,_color_0.35s] [.btn--outline:hover_&]:[background:var(--purple)] [.btn--outline:hover_&]:[color:#fff] [.btn--outline_&]:[width:4.8rem] [.btn--outline_&]:[height:4.8rem] [.nav_&]:[width:4.8rem] [.nav_&]:[height:4.8rem] [@media(max-width:_640px)]:[width:5.2rem] [@media(max-width:_640px)]:[height:5.2rem] [@media(max-width:_480px)]:[.nav_&]:[width:4.2rem]! [@media(max-width:_480px)]:[.nav_&]:[height:4.2rem]! [.stp-sv\_\_head_&]:[background:#fff] [.stp-sv\_\_head_&]:[color:var(--purple)] [.mc\_\_act_&]:[background:#fff] [.mc\_\_act_&]:[color:var(--purple)] [.btn--light_&]:[background:#fff] [.btn--light_&]:[color:var(--purple)] [.ar\_\_toc-cta_&]:[width:4.8rem] [.ar\_\_toc-cta_&]:[height:4.8rem]" variants={{ rest: { x: 0, rotate: 0 }, hover: { x: GAP, rotate: -45 }, tap: { scale: 0.92 } }}
        transition={liquid}>
        {icon ?? <Arrow />}
      </motion.span>
    </motion.button>
  );
}
const GAP = 6; // px the arrow eases away on hover (was 8 px apart before)
const liquid = { type: 'spring', stiffness: 320, damping: 15, mass: 0.8 } as const;

/** One shared SVG filter for every button's liquid neck. Render once near the app root. */
export function GooDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      <defs>
        <filter id="btn-goo" x="-20%" y="-50%" width="140%" height="200%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
          <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
        </filter>
      </defs>
    </svg>
  );
}
const spring = { type: 'spring', stiffness: 400, damping: 24 } as const;

/* ---------- Eyebrow: "/ LABEL" with a quick text scramble when it scrolls in ---------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ/0123456789';
export function Eyebrow({ children, className = '', style }: { children: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 1 });
  const reduce = useMotionOff();
  const [text, setText] = useState(children);
  useEffect(() => {
    if (!inView || reduce) return;
    const target = children.toUpperCase();
    const ctrl = animate(0, 1, {
      duration: 0.7, ease: 'linear',
      onUpdate: (p) => {
        const revealed = Math.floor(p * target.length);
        setText(target.split('').map((c, i) => (i < revealed || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''));
      },
      onComplete: () => setText(target) });
    return () => ctrl.stop();
  }, [inView, children, reduce]);
  return (
    <motion.p ref={ref} className={String.raw`eyebrow [font-family:var(--f-mono)] [font-size:max(1.6rem,15px)] [line-height:1.4] [text-transform:uppercase] [color:var(--ink)] [letter-spacing:0.02em] [.hero\_\_copy_&]:[margin-bottom:1.2rem] [.stmac\_\_intro_&]:[grid-column:1_/_-1] ${className}`} style={style}
      initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.3 }}>
      {text}
    </motion.p>
  );
}

/* ---------- Reveal: generic fade-up when in view ---------- */
export function Reveal({ children, className = '', delay = 0, y = 32, as = 'div', amount = 0.3, style }: {
  children: ReactNode; className?: string; delay?: number; y?: number; as?: 'div' | 'p' | 'li' | 'span'; amount?: number; style?: CSSProperties;
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }} transition={{ duration: dur.md, ease: ease.out, delay }}>
      {children}
    </M>
  );
}

/* ---------- SplitWords: masked word-by-word rise. Pass lines as array for hard breaks. ---------- */
export function SplitWords({ lines, className = '', delay = 0, stagger = 0.05, animateNow, as = 'h2', bold }: {
  lines: (string | { text: string; bold?: boolean })[][] | string[]; className?: string; delay?: number; stagger?: number;
  /** if provided, controls play instead of in-view */ animateNow?: boolean; as?: 'h1' | 'h2' | 'h3' | 'p'; bold?: string[];
}) {
  const M = motion[as] as typeof motion.h2;
  const norm = (lines as unknown[]).map((l) => (typeof l === 'string' ? (l as string).split(' ') : (l as string[])));
  let i = 0;
  const trigger = animateNow === undefined ? { whileInView: 'show', viewport: vp } : { animate: animateNow ? 'show' : 'hidden' };
  return (
    <M className={className} initial="hidden" {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {norm.map((words, li) => (
        <span className="split-line [display:block] [@media(max-width:_640px)]:[display:inline] [.hero\_\_title_&]:[white-space:nowrap] [@media(max-width:_1099px)]:[.hero\_\_title_&]:[white-space:normal] [.page-title_&]:[white-space:nowrap] [@media(max-width:_1099px)]:[.page-title_&]:[white-space:normal] [.page-title.csd-title_&]:[white-space:normal] [.page-title.ar\_\_title_&]:[white-space:normal]" key={li}>
          {words.map((w) => {
            const k = i++;
            return (
              <Fragment key={k}>
                <span className="split-mask [display:inline-block] [overflow:hidden] [vertical-align:top] [padding-bottom:0.08em] [margin-bottom:-0.08em]">
                  <motion.span className={String.raw`split-word [display:inline-block] [transform-origin:0_100%] [&.is-bold]:[font-weight:600] [.hero\_\_title_&.is-bold]:[font-weight:500] ${bold?.includes(w) ? String.raw`is-bold [.hero\_\_title_&]:[background:linear-gradient(90deg,_var(--ink-3),_var(--purple)_60%,_var(--ink-3))] [.hero\_\_title_&]:[background-size:200%_100%]! [.hero\_\_title_&]:[-webkit-background-clip:text] [.hero\_\_title_&]:[background-clip:text]! [.hero\_\_title_&]:[color:transparent] [.hero\_\_title_&]:[animation:shimmer_5s_3s_ease-in-out_infinite]` : ''}`}
                    variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: ease.out } } }}>
                    {w}
                  </motion.span>
                </span>{' '}
              </Fragment>
            );
          })}
        </span>
      ))}
    </M>
  );
}




/* ---------- CountUp ---------- */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '', duration = 1.6, start, className, sep = true, delay = 0 }: {
  value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number; start?: boolean; className?: string; sep?: boolean; delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const go = start ?? inView;
  const mv = useMotionValue(0);
  const fmt = (n: number) => {
    const s = n.toFixed(decimals);
    return sep ? Number(s).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : s;
  };
  const txt = useTransform(mv, (v) => `${prefix}${fmt(v)}${suffix}`);
  useEffect(() => {
    if (!go) return;
    const c = animate(mv, value, { duration, ease: ease.out, delay });
    return () => c.stop();
  }, [go, value, duration, mv, delay]);
  return <motion.span ref={ref} className={className}>{txt}</motion.span>;
}

/* ---------- Logo (official AffinityCore Billers wordmark SVG; letters use currentColor so it works on dark) ---------- */
export function Logo({ light, className = '' }: { light?: boolean; className?: string }) {
  // unique gradient ids per instance (nav + footer both inline the SVG)
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <span className={String.raw`logo [display:inline-block] [width:17rem] [aspect-ratio:233_/_60] [color:#000] [line-height:0] [&_svg]:[display:block] [&_svg]:[width:100%] [&_svg]:[height:100%] [&.logo--xl]:[width:25.6rem] [@media(max-width:_1099px)]:[width:14rem] [@media(max-width:_1099px)]:[&.logo--xl]:[width:14rem] [@media(max-width:_480px)]:[width:12rem] [@media(max-width:_480px)]:[&.logo--xl]:[width:12rem] [.cc\_\_mark_&]:[display:block] [.cc\_\_mark_&]:[width:11rem] ${light ? String.raw`logo--light [color:#fff]!` : ''} ${className}`} role="img" aria-label="AffinityCore Billers"
      dangerouslySetInnerHTML={{ __html: logoSvg.replace(/_LOGOID/g, '_' + id) }} />
  );
}

export { fadeUp };

/** U.S. flag (public-domain design), drawn inline so it stays sharp at any size. */
export function UsFlag({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg className={String.raw`us-flag [display:block] [height:auto] [flex:none] ${className}`} viewBox="0 0 7410 3900" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect width="7410" height="3900" fill="#b22234" />
      <path d="M0,450H7410m0,600H0m0,600H7410m0,600H0m0,600H7410m0,600H0" stroke="#fff" strokeWidth="300" />
      <rect width="2964" height="2100" fill="#3c3b6e" />
      <g fill="#fff">
        {Array.from({ length: 9 }).flatMap((_, r) =>
          Array.from({ length: r % 2 ? 5 : 6 }).map((__, c) => (
            <circle key={`${r}-${c}`} cx={247 + c * 494 + (r % 2 ? 247 : 0)} cy={210 + r * 210} r="72" />
          )))}
      </g>
    </svg>
  );
}

/** Label text for a required field, with a purple asterisk. Wraps the text so the asterisk stays on the same line in
 *  column-flex labels. The input's own `required` attribute is what assistive tech announces. */
export const Req = ({ children }: { children: ReactNode }) => (
  <span className="req-label">{children}<span className="req [margin-left:0.2em] [color:var(--purple)] [font-weight:600]" aria-hidden>*</span></span>
);

/**
 * Range slider that looks identical in every browser. Native thumbs differ by browser and OS (size, shape and
 * colour), so the native <input type="range"> (passed as children) stays on top but invisible, for drag, touch,
 * keyboard and screen readers, and the track, fill and thumb are drawn here.
 * `f` is the filled fraction 0–1 (a number, or a motion value for a sprung fill).
 */
export function SkinRange({ f, size = '2.4rem', track = '#e6e0fb', fill = 'var(--purple)', ring = 'var(--purple)', thumb = 'var(--purple)', shadow = '0 0.4rem 1rem rgba(106, 65, 249, 0.3)', className = '', children }: {
  f: number | MotionValue<number>; size?: string; track?: string; fill?: string; ring?: string; thumb?: string; shadow?: string; className?: string; children: ReactNode;
}) {
  const own = useMotionValue(typeof f === 'number' ? f : 0);
  useEffect(() => { if (typeof f === 'number') own.set(f); }, [f, own]);
  const src = typeof f === 'number' ? own : f;
  // Same geometry as a native thumb: its centre runs from size/2 to (width − size/2)
  const at = useTransform(src, (v) => `calc(${size} / 2 + (100% - ${size}) * ${Math.min(1, Math.max(0, v))})`);
  const vars = { '--rs': size, '--rt': track, '--rf': fill, '--rr': ring, '--rb': thumb, '--rsh': shadow } as CSSProperties;
  return (
    <div className={String.raw`rng [position:relative] [display:flex] [align-items:center] [height:max(var(--rs),_24px)] [@media(max-width:_1099px)]:[height:max(var(--rs),_44px)] [@media(max-width:_1099px)]:[&_input]:[height:max(var(--rs),_44px)]! [&_input]:[position:relative]! [&_input]:[z-index:1]! [&_input]:[display:block]! [&_input]:[width:100%]! [&_input]:[height:max(var(--rs),_24px)]! [&_input]:[margin:0]! [&_input]:[opacity:0]! [&_input]:[cursor:pointer]! ${className}`} style={vars}>
      <span className="rng__track [position:absolute] [left:0] [right:0] [height:0.6rem] [border-radius:1rem] [background:var(--rt)] [pointer-events:none]" aria-hidden />
      <motion.span className="rng__fill [position:absolute] [left:0] [height:0.6rem] [border-radius:1rem] [background:var(--rf)] [pointer-events:none]" style={{ width: at }} aria-hidden />
      {children}
      <motion.span className="rng__thumb [position:absolute] [top:50%] [z-index:2] [width:var(--rs)] [height:var(--rs)] [margin:calc(var(--rs)_/_-2)_0_0_calc(var(--rs)_/_-2)] [border-radius:50%] [background:#fff] [border:0.5rem_solid_var(--rb)] [box-shadow:var(--rsh)] [pointer-events:none] [transition:scale_0.25s_cubic-bezier(.16,1,.3,1)] [.rng:active_&]:[scale:1.15] [.rng:has(input:focus-visible)_&]:[outline:2px_solid_var(--rr)] [.rng:has(input:focus-visible)_&]:[outline-offset:3px]" style={{ left: at }} aria-hidden />
    </div>
  );
}
