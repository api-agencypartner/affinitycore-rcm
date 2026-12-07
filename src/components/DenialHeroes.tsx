'use client';
/**
 * Two hero iterations for the denial-management page (Dec 2026, preview duplicates only):
 * - DenialHeroAura  (block `dha`): copy left, two licensed photos stacked right (payer call + appeal on the chart),
 *   each with one live widget: a payer call that connects and times, and an overturn gauge that counts up.
 * - DenialHeroPomio (block `dhp`): centred headline, a live work panel (open denials that tick over to paid,
 *   recovered-by-payer bars) between two tilted photo cards, with tool chips floating around it.
 * Photos: Envato, licensed to "Affinity Core Website", lavender graded. Every loop stops on useMotionOff()
 * (end state shown) and pauses off screen via useLive.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, animate } from 'motion/react';
import { ChevronLeft, Check, Phone, FileText, CalendarClock, SearchCheck, ShieldCheck, Undo2 } from 'lucide-react';
import { Link } from '../router';
import { Button, CountUp, useLive } from './ui';
import { HeroCapture } from './HeroCapture';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import phoneWide from '../assets/dn-phone.jpg';
import chartWide from '../assets/dn-chart.jpg';
import phoneTall from '../assets/dn-phone-tall.jpg';
import chartTall from '../assets/dn-chart-tall.jpg';

const PAYERS = ['Medicare', 'Aetna', 'Cigna', 'UnitedHealthcare', 'Blue Cross', 'Humana'];
const MONO = '[font-family:var(--f-mono)] [text-transform:uppercase] [letter-spacing:0.06em]';
const GLASS = String.raw`[isolation:isolate] [overflow:hidden] [border-radius:2.4rem] [background:linear-gradient(135deg,rgba(255,255,255,.52),rgba(255,255,255,.18))] [backdrop-filter:blur(2.4rem)_saturate(170%)] [-webkit-backdrop-filter:blur(2.4rem)_saturate(170%)] [border:1px_solid_rgba(255,255,255,.6)] [box-shadow:inset_0_1px_0_rgba(255,255,255,.85),inset_0_-1px_0_rgba(255,255,255,.18),0_3rem_6rem_-2.4rem_rgba(30,20,90,.45)] [color:var(--ink-2)] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:-1] [&::before]:[pointer-events:none] [&::before]:[background:radial-gradient(120%_80%_at_0%_0%,rgba(255,255,255,.55),transparent_55%),radial-gradient(90%_70%_at_100%_100%,rgba(138,107,255,.16),transparent_60%)]`;
const up = (d: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: ease.out, delay: d } });

/* A tick counter that runs while `live`, and jumps to `end` when motion is off. */
function useTick(live: boolean, off: boolean, every: number, n: number, end: number) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (off) { setT(end); return; }
    if (!live) return;
    const id = window.setInterval(() => setT((v) => (v + 1) % n), every);
    return () => window.clearInterval(id);
  }, [live, off, every, n, end]);
  return t;
}

function Crumbs() {
  return (
    <motion.nav className={`dh-crumbs [display:flex] [align-items:center] [gap:1rem] ${MONO} [font-size:max(1.4rem,14px)] [color:#636673] [&_a]:[display:inline-flex] [&_a]:[align-items:center] [&_a]:[gap:0.4rem] [&_a]:[color:var(--purple)]`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} aria-label="Breadcrumb">
      <Link to="/services"><ChevronLeft size={16} /> Services</Link><span>/</span><span>Denial management</span>
    </motion.nav>
  );
}

/* ================================================================== */
/* Iteration A · Aura: copy left, two-photo stack right                */
/* ================================================================== */
function CallCard() {
  // Live call: the wave moves and the timer runs while on screen
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref); const off = useMotionOff();
  // Already connected on load: the wave and timer show at once (no ringing phase with empty dashes)
  const t = useTick(live, off, 1000, 600, 2);
  const on = true;
  const secs = 12 * 60 + 41 + t;
  const clock = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  return (
    <motion.div ref={ref} className={`dha__call [position:absolute] [left:2.4rem] [top:2.4rem] [width:min(40rem,_calc(100%_-_4.8rem))] [padding:2rem_2.2rem] ${GLASS}`} {...up(1.1)}>
      <div className="dha__call-top [display:flex] [align-items:center] [gap:1.2rem]">
        <span className={`dha__call-ic [position:relative] [width:4rem] [height:4rem] [border-radius:50%] [display:grid] [place-items:center] [color:#fff] [transition:background_0.5s] ${on ? '[background:var(--purple)]' : '[background:#b9a8ff]'}`}>
          <Phone size={18} />
          {!on && !off && <span className="dha__ring [position:absolute] [inset:0] [border-radius:50%] [animation:xt-pulse_1.2s_ease-out_infinite]" aria-hidden />}
        </span>
        <span className="[flex:1] [min-width:0]">
          <b className="[display:block] [font-weight:500] [font-size:max(1.6rem,14px)]">{on ? 'On the line with Aetna' : 'Calling Aetna'}</b>
        </span>
      </div>
      <div className="dha__call-wave [display:flex] [align-items:center] [gap:1.2rem] [margin-top:1.6rem]">
        <span className="[display:flex] [align-items:center] [gap:0.3rem] [height:2.4rem] [flex:1]" aria-hidden>
          {Array.from({ length: 26 }, (_, i) => (
            <i key={i} className="[display:block] [flex:1] [border-radius:1rem] [background:linear-gradient(180deg,#b7a6ff,#6a41f9)] [transform-origin:center] [transition:height_0.4s]"
              style={{ height: on ? `${30 + ((i * 37 + t * 23) % 70)}%` : '12%' }} />
          ))}
        </span>
        <b className="[font-weight:500] [font-size:max(1.6rem,14px)] [font-variant-numeric:tabular-nums]" aria-live="off">{on ? clock : '—:—'}</b>
      </div>
    </motion.div>
  );
}

function OverturnGauge() {
  const ref = useRef<HTMLDivElement>(null);
  const off = useMotionOff();
  const [v, setV] = useState(off ? 92 : 0);
  useEffect(() => {
    if (off) { setV(92); return; }
    const c = animate(0, 92, { duration: 1.8, ease: ease.out, delay: 1.3, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [off]);
  const arc = (138.2 * v / 100).toFixed(1);
  return (
    <motion.div ref={ref} className={`dha__gauge [position:absolute] [left:2.4rem] [top:2.4rem] [width:min(32rem,_calc(100%_-_4.8rem))] [padding:2rem_2.2rem] ${GLASS}`} {...up(1.25)}>
      <div className="[display:flex] [align-items:center] [justify-content:space-between]">
        <span className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.4rem,13px)] [color:#4a4f63]">Overturned on appeal</span>
      </div>
      <div className="[display:flex] [align-items:flex-end] [justify-content:space-between] [margin-top:1.4rem]">
        <div>
          <b className="[display:block] [font-weight:500] [font-size:5.6rem] [line-height:1] [letter-spacing:-0.14rem] [font-variant-numeric:tabular-nums]">{v}%</b>
        </div>
        <svg width="104" height="60" viewBox="0 0 104 60" aria-hidden className="[width:10.4rem] [height:auto]">
          <defs><linearGradient id="dha-arc" x1="0" x2="1"><stop offset="0" stopColor="#b7a6ff" /><stop offset="1" stopColor="#6a41f9" /></linearGradient></defs>
          <path d="M8 56 A44 44 0 0 1 96 56" fill="none" stroke="rgba(106,65,249,.14)" strokeWidth="8" strokeLinecap="round" />
          <path d="M8 56 A44 44 0 0 1 96 56" fill="none" stroke="url(#dha-arc)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${arc} 200`} />
        </svg>
      </div>
    </motion.div>
  );
}

function AppealChip() {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref); const off = useMotionOff();
  const t = useTick(live, off, 1600, 6, 5);
  const steps = ['Reason found', 'Auth attached', 'Appeal filed'];
  const done = Math.min(3, t);
  return (
    <motion.div ref={ref} className={`dha__appeal [position:absolute] [right:2.4rem] [bottom:2.4rem] [width:min(26rem,_calc(100%_-_4.8rem))] [padding:2rem_2.2rem] ${GLASS} [@media(max-width:_640px)]:[display:none]`} {...up(1.4)}>
      <div className="[display:flex] [align-items:center] [justify-content:space-between]">
        <b className="[font-weight:500] [font-size:max(1.5rem,14px)] [white-space:nowrap]">Appeal</b>
      </div>
      <ul className="[list-style:none] [margin-top:1.2rem] [display:flex] [flex-direction:column] [gap:0.8rem]">
        {steps.map((s, i) => (
          <li key={s} className="[display:flex] [align-items:center] [gap:1rem] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]">
            <span className={`[width:1.8rem] [height:1.8rem] [border-radius:50%] [display:grid] [place-items:center] [flex:none] [transition:background_0.4s,_border-color_0.4s] [border:1.5px_solid] ${i < done ? '[background:var(--purple)] [border-color:var(--purple)] [color:#fff]' : '[background:rgba(255,255,255,.5)] [border-color:rgba(106,65,249,.35)] [color:transparent]'}`}><Check size={10} strokeWidth={3.4} /></span>{s}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

const LEFT_BULLETS = ['Every denial worked, by reason code', 'Appeals filed inside the payer window', 'Root cause fixed so it doesn’t come back'];

export function DenialHeroAura({ source }: { source: string }) {
  const off = useMotionOff();
  const stackRef = useRef<HTMLDivElement>(null);
  const live = useLive(stackRef);
  const zoom = `[animation:jy-drift_22s_ease-in-out_infinite_alternate] ${live ? '' : '[animation-play-state:paused]'}`;
  return (
    <section className="dha [padding:13.2rem_var(--gutter)_0] [@media(max-width:_1099px)]:[padding-top:11rem]">
      <div className="dha__grid [display:grid] [grid-template-columns:minmax(0,_0.95fr)_minmax(0,_1.05fr)] [gap:7.2rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="dha__copy [display:flex] [flex-direction:column] [gap:2.8rem]">
          <Crumbs />
          <motion.span className="dha__chip [align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.7rem_1.4rem] [border:1px_solid_#e4e1f0] [border-radius:99rem] [background:#fff] [font-size:max(1.4rem,13px)] [color:#4a4f63] [&_svg]:[color:var(--purple)]" {...up(0.25)}><ShieldCheck size={15} />HIPAA compliant · BAA with every client</motion.span>
          <h1 className="dha__title [font-weight:500] [font-size:6.4rem] [line-height:1.04] [letter-spacing:-0.2rem] [color:var(--ink-3)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:4.4rem] [@media(max-width:_640px)]:[font-size:4rem]">
            <motion.span className="[display:block]" {...up(0.3)}>Denied isn’t done.</motion.span>
            <motion.span className="[display:block] [color:var(--purple)]" {...up(0.42)}>We work it back to paid.</motion.span>
          </h1>
          <motion.p className="dha__sub [font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63] [max-width:54rem]" {...up(0.6)}>Denial specialists decode every payer reason, fix and resubmit the claim, appeal when it’s worth it and close the gap that caused it.</motion.p>
          <motion.div {...up(0.75)}><HeroCapture source={source} /></motion.div>
          <motion.ul className="dha__list [list-style:none] [display:flex] [flex-direction:column] [gap:1.2rem] [margin-top:0.8rem]" {...up(0.9)}>
            {LEFT_BULLETS.map((b) => (
              <li key={b} className="[display:flex] [align-items:center] [gap:1.2rem] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]"><span className="[width:2.2rem] [height:2.2rem] [border-radius:50%] [display:grid] [place-items:center] [flex:none] [background:var(--ink-2)] [color:#fff]"><Check size={12} strokeWidth={3} /></span>{b}</li>
            ))}
          </motion.ul>
        </div>
        <motion.div ref={stackRef} className="dha__stack [display:grid] [grid-template-rows:minmax(0,_1fr)_minmax(0,_1fr)] [gap:1.2rem] [height:clamp(64rem,_calc(100svh_-_17rem),_86rem)] [@media(max-width:_1099px)]:[height:auto] [@media(max-width:_1099px)]:[grid-template-rows:none] [@media(max-width:_1099px)]:[grid-auto-rows:38rem] [@media(max-width:_640px)]:[grid-auto-rows:34rem]"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
          <div className="dha__tile [position:relative] [overflow:hidden] [border-radius:3.2rem] [background:#ece9f6] [isolation:isolate]">
            <img src={phoneWide} alt="A billing specialist on the phone with a payer, laptop open on the desk" className={`[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [object-position:40%_60%] [z-index:-1] ${off ? '' : zoom}`} />
            <CallCard />
          </div>
          <div className="dha__tile [position:relative] [overflow:hidden] [border-radius:3.2rem] [background:#e4e0f4] [isolation:isolate]">
            <img src={chartWide} alt="A clinician signing an appeal on a clipboard" className={`[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [object-position:70%_40%] [z-index:-1] ${off ? '' : zoom}`} />
            <OverturnGauge />
            <AppealChip />
          </div>
        </motion.div>
      </div>
      <motion.div className="dha__payers [display:flex] [align-items:center] [justify-content:space-between] [gap:3.2rem] [margin-top:4.8rem] [padding:3.2rem_0] [border-top:1px_solid_#ecebf5] [border-bottom:1px_solid_#ecebf5] [@media(max-width:_1099px)]:[flex-wrap:wrap] [@media(max-width:_1099px)]:[justify-content:flex-start] [@media(max-width:_1099px)]:[gap:1.6rem_3.2rem]" {...up(1.2)} aria-label="Payers we work denials with">
        <span className="[font-size:max(1.5rem,14px)] [color:#6b6f7c] [max-width:22rem] [line-height:1.4] [@media(max-width:_1099px)]:[max-width:none] [@media(max-width:_1099px)]:[width:100%]">Denials worked with every major payer, in all 50 states</span>
        {PAYERS.map((p) => <span key={p} className="[font-weight:600] [font-size:max(2.2rem,17px)] [letter-spacing:-0.05rem] [color:#3d4152] [opacity:0.7]">{p}</span>)}
      </motion.div>
    </section>
  );
}

/* ================================================================== */
/* Iteration B · Pomio: centred headline, live work panel, photo cards */
/* ================================================================== */
const ROWS = [
  ['Aetna · CO-197', 'Auth on file, not attached', 'Paid', 'Appealed'],
  ['Cigna · CO-16', 'Missing modifier 25', 'Paid', 'Corrected'],
  ['UHC · PR-204', 'Non-covered, patient billed', 'Closed', 'Reviewing'],
];
const BARS: [string, number, string][] = [['BCBS', 2100, '$2,100'], ['AETNA', 1240, '$1,240'], ['UHC', 610, '$610'], ['CIGNA', 380, '$380']];
const CHIPS: [string, typeof Phone, string, number][] = [
  ['Reason codes', SearchCheck, '[left:max(var(--gutter),_9%)] [top:24rem]', 0], ['Appeals', FileText, '[left:max(calc(var(--gutter)_+_6rem),_15%)] [top:40rem]', 1.2],
  ['Payer deadlines', CalendarClock, '[right:max(var(--gutter),_9%)] [top:22rem]', 0.6], ['Root causes', Undo2, '[right:max(calc(var(--gutter)_+_6rem),_15%)] [top:38rem]', 1.8],
];

export function DenialHeroPomio() {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref); const off = useMotionOff();
  const t = useTick(live, off, 1500, 6, 5);
  const grow = off || t >= 1;
  return (
    <section className="dhp [position:relative] [overflow:hidden] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[left:0] [&::after]:[right:0] [&::after]:[bottom:0] [&::after]:[height:5rem] [&::after]:[background:linear-gradient(180deg,rgba(255,255,255,0),#fff)] [&::after]:[pointer-events:none] [padding:17rem_var(--gutter)_0] [background:radial-gradient(90rem_42rem_at_50%_108%,#8fa4ff_0%,rgba(143,164,255,.5)_35%,rgba(186,170,255,.22)_62%,rgba(255,255,255,0)_82%),linear-gradient(180deg,#fff_0%,#f7f5ff_100%)] [@media(max-width:_1099px)]:[padding-top:12rem]">
      <div className="dhp__dots [position:absolute] [inset:0] [pointer-events:none] [background-image:radial-gradient(rgba(106,65,249,.16)_1px,transparent_1px)] [background-size:1.8rem_1.8rem] [mask-image:linear-gradient(180deg,transparent_50%,#000_100%)]" aria-hidden />
      {CHIPS.map(([label, Ic, pos, d]) => (
          <motion.span key={label} className={`dhp__chip [position:absolute] ${pos} [z-index:2] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.8rem_1.4rem_0.8rem_0.8rem] [border-radius:1rem] [background:#fff] [box-shadow:0_1.2rem_2.8rem_-1.4rem_rgba(40,30,120,.45)] [font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--ink-2)] [animation:ab-float_6s_ease-in-out_infinite] [@media(max-width:_1279px)]:[display:none]`} style={{ animationDelay: `${d}s` }} {...up(1 + d / 4)}>
            <span className="[width:2.6rem] [height:2.6rem] [border-radius:0.7rem] [display:grid] [place-items:center] [background:#f1ecff] [color:var(--purple)]"><Ic size={14} /></span>{label}
          </motion.span>
        ))}
      <div className="dhp__copy [position:relative] [display:flex] [flex-direction:column] [align-items:center] [text-align:center] [gap:2.4rem]">
        <Crumbs />
        <h1 className="dhp__title [font-weight:500] [font-size:8rem] [line-height:1.02] [letter-spacing:-0.28rem] [color:var(--ink-3)] [@media(max-width:_1099px)]:[font-size:5.2rem] [@media(max-width:_640px)]:[font-size:4.2rem]">
          <motion.span className="[display:block]" {...up(0.3)}>Denials worked</motion.span>
          <motion.span className="[display:block]" {...up(0.42)}>back to <span className="[color:var(--purple)]">paid.</span></motion.span>
        </h1>
        <motion.p className="dhp__sub [max-width:62rem] [font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]" {...up(0.6)}>Denial specialists decode every payer reason, fix and resubmit the claim, appeal when it’s worth it and close the gap that caused it.</motion.p>
        <motion.div className="dhp__cta [display:flex] [gap:1.6rem] [flex-wrap:wrap] [justify-content:center] [align-items:center]" {...up(0.75)}>
          <Button>Get a free revenue assessment</Button>
          <Button outline to="#how">See how it works</Button>
        </motion.div>
      </div>

      <div ref={ref} className="dhp__stage [position:relative] [z-index:1] [max-width:150rem] [margin:7.2rem_auto_0] [display:grid] [grid-template-columns:26rem_minmax(0,_1fr)_26rem] [gap:4rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:1fr_1fr] [@media(max-width:_1099px)]:[gap:1.6rem] [@media(max-width:_1099px)]:[margin-top:5.6rem]">

        <motion.figure className="dhp__photo dhp__photo--l [position:relative] [margin:0_0_9rem] [align-self:end] [transform:rotate(-4deg)] [@media(max-width:_1099px)]:[margin:0] [@media(max-width:_1099px)]:[transform:none] [@media(max-width:_1099px)]:[order:1]" {...up(0.9)}>
          <div className="dhp__tilt [position:relative] [rotate:-4deg] [@media(max-width:_1099px)]:[rotate:none]">
          <img src={phoneTall} alt="A billing specialist calling a payer about a denied claim" className="[display:block] [width:100%] [aspect-ratio:4/5] [object-fit:cover] [border-radius:2.4rem] [box-shadow:0_3rem_6rem_-3rem_rgba(40,30,120,.5)] [border:0.6rem_solid_#fff]" />
          <figcaption className="dhp__cap [position:absolute] [left:-1.6rem] [bottom:2.4rem] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.8rem_1.4rem_0.8rem_0.8rem] [border-radius:1rem] [background:#fff] [box-shadow:0_1.2rem_2.8rem_-1.4rem_rgba(40,30,120,.45)] [font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--ink-2)] [white-space:nowrap] [@media(max-width:_1099px)]:[left:0.8rem]"><span className="[width:2.6rem] [height:2.6rem] [border-radius:0.7rem] [display:grid] [place-items:center] [background:var(--purple)] [color:#fff]"><Phone size={13} /></span>Payer call · 14 min</figcaption>
          </div>
        </motion.figure>

        <motion.div className="dhp__panel [position:relative] [z-index:1] [display:grid] [grid-template-columns:minmax(0,_1.35fr)_minmax(0,_1fr)] [gap:1.6rem] [@media(max-width:_1099px)]:[order:3] [@media(max-width:_1099px)]:[grid-column:1/-1] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.85 }}>
          <div className="dhp__card [padding:2.4rem_2.4rem_3.2rem] [border-radius:2.4rem_2.4rem_0_0] [background:rgba(255,255,255,.94)] [box-shadow:0_3rem_6rem_-3rem_rgba(60,50,180,.45)] [@media(max-width:_767px)]:[border-radius:2.4rem]">
            <div className="[display:flex] [align-items:center] [justify-content:space-between]">
              <b className="[font-weight:500] [font-size:max(1.8rem,15px)] [color:var(--ink-2)]">Open denials</b>
              <span className={`${MONO} [font-size:max(1.1rem,10px)] [color:#7a7e8e]`}>Worked today</span>
            </div>
            <ul className="[list-style:none] [margin-top:1.6rem] [display:flex] [flex-direction:column] [gap:0.8rem]" aria-live="off">
              {ROWS.map(([title, sub, done, doing], i) => {
                const ok = t >= (i === 0 ? 1 : i === 1 ? 3 : 5);
                return (
                  <li key={title} className={`[display:flex] [align-items:center] [gap:1.2rem] [padding:1.2rem_1.4rem] [border-radius:1.2rem] [border:1px_solid_#efedf7] [transition:background_0.5s] ${ok ? '[background:#f8f6ff]' : '[background:#fff]'}`}>
                    <span className={`[width:2rem] [height:2rem] [border-radius:50%] [flex:none] [display:grid] [place-items:center] [border:1.5px_solid] [transition:background_0.5s,_border-color_0.5s] ${ok ? '[background:var(--purple)] [border-color:var(--purple)] [color:#fff]' : '[background:#fff] [border-color:#cfc6f2] [color:transparent]'}`}><Check size={11} strokeWidth={3.2} /></span>
                    <span className="[flex:1] [min-width:0] [text-align:left]"><b className="[display:block] [font-weight:500] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]">{title}</b><small className="[display:block] [margin-top:0.2rem] [font-size:max(1.3rem,12px)] [color:#7a7e8e]">{sub}</small></span>
                    <span className={`${MONO} [padding:0.5rem_0.9rem] [border-radius:99rem] [font-size:max(1rem,10px)] [transition:background_0.5s,_color_0.5s] ${ok ? '[background:var(--purple)] [color:#fff]' : '[background:#efeafe] [color:#5b3be0]'}`}>{ok ? done : doing}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="dhp__card [padding:2.4rem_2.4rem_3.2rem] [border-radius:2.4rem_2.4rem_0_0] [background:rgba(255,255,255,.94)] [box-shadow:0_3rem_6rem_-3rem_rgba(60,50,180,.45)] [text-align:left] [@media(max-width:_767px)]:[border-radius:2.4rem]">
            <b className="[display:block] [font-weight:500] [font-size:max(1.8rem,15px)] [color:var(--ink-2)]">Recovered by payer</b>
            <span className="[display:block] [margin-top:0.3rem] [font-size:max(1.3rem,12px)] [color:#7a7e8e]">This month · illustrative</span>
            <div className="[margin-top:2rem] [display:flex] [flex-direction:column] [gap:1.4rem]">
              {BARS.map(([k, n, v]) => (
                <div key={k} className="[display:grid] [grid-template-columns:6.4rem_minmax(0,_1fr)_6.4rem] [align-items:center] [gap:0.8rem]">
                  <span className={`${MONO} [font-size:max(1.1rem,10px)] [color:#5a5f70]`}>{k}</span>
                  <span className="[height:1.6rem] [border-radius:0.5rem] [background:#f2effc] [overflow:hidden]"><span className="[display:block] [height:100%] [border-radius:0.5rem] [background:linear-gradient(90deg,#b7a6ff,#6a41f9)] [transition:width_1.4s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${grow ? Math.round((n / 2300) * 100) : 4}%` }} /></span>
                  <span className={`${MONO} [font-size:max(1.1rem,10px)] [color:var(--purple)] [text-align:right]`}>{v}</span>
                </div>
              ))}
            </div>
            <div className="[margin-top:2.4rem] [padding-top:1.6rem] [border-top:1px_solid_#efedf7] [display:flex] [align-items:baseline] [justify-content:space-between]">
              <span className="[font-size:max(1.3rem,12px)] [color:#7a7e8e]">Total recovered</span>
              <b className="[font-weight:500] [font-size:max(2.4rem,18px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]"><CountUp value={4330} prefix="$" delay={1.2} /></b>
            </div>
          </div>
        </motion.div>

        <motion.figure className="dhp__photo dhp__photo--r [position:relative] [margin:0_0_9rem] [align-self:end] [transform:rotate(4deg)] [@media(max-width:_1099px)]:[margin:0] [@media(max-width:_1099px)]:[transform:none] [@media(max-width:_1099px)]:[order:2]" {...up(1)}>
          <div className="dhp__tilt [position:relative] [rotate:4deg] [@media(max-width:_1099px)]:[rotate:none]">
          <img src={chartTall} alt="A clinician signing an appeal letter" className="[display:block] [width:100%] [aspect-ratio:4/5] [object-fit:cover] [border-radius:2.4rem] [box-shadow:0_3rem_6rem_-3rem_rgba(40,30,120,.5)] [border:0.6rem_solid_#fff]" />
          <figcaption className="dhp__cap [position:absolute] [right:-1.6rem] [top:2.4rem] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.8rem_1.4rem_0.8rem_0.8rem] [border-radius:1rem] [background:#fff] [box-shadow:0_1.2rem_2.8rem_-1.4rem_rgba(40,30,120,.45)] [font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--ink-2)] [white-space:nowrap] [@media(max-width:_1099px)]:[right:0.8rem]"><span className="[width:2.6rem] [height:2.6rem] [border-radius:0.7rem] [display:grid] [place-items:center] [background:var(--purple)] [color:#fff]"><FileText size={13} /></span>Appeal signed · day 11</figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
