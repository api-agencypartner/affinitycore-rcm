'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, FileCheck2, ShieldCheck } from 'lucide-react';
import { useLive } from './ui';
import { useMotionOff } from '../motionPref';
import { ease } from '../motion';
import type { ServiceStage as Stage } from '../data/service-stage';

/* Service hero stage (block `svst`): a real photo with three live widgets that read left to right as the service:
   01 the provider file fills in → 02 each payer application moves submitted → in review → approved
   → 03 the count reaches every payer and the practice is ready to bill. Loops while on screen; with motion off
   (OS setting or the footer Pause toggle) it shows the finished state. */

const TICK = 0.42; // seconds per beat
const END = 27; // beats before the loop restarts (the last ~3s hold the finished state)
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';
const CARD = 'svst__card [position:absolute] [z-index:2] [background:rgba(255,_255,_255,_0.94)] [border:1px_solid_rgba(106,_65,_249,_0.14)] [border-radius:2rem] [box-shadow:0_2.4rem_6rem_-2.4rem_rgba(40,_20,_120,_0.35)] [padding:2rem_2.2rem]';

type Status = 'idle' | 'sent' | 'review' | 'ok';
const rowStatus = (t: number, r: number): Status => (t >= 9 + r * 2 ? 'ok' : t >= 6 + r ? 'review' : t >= 5 ? 'sent' : 'idle');

export function ServiceStage({ d, photo }: { d: Stage; photo: string }) {
  const box = useRef<HTMLDivElement>(null);
  const live = useLive(box);
  const off = useMotionOff();
  const [t, setT] = useState(END);
  const [hold, setHold] = useState(false);

  // start from the top the first time the stage is seen
  const started = useRef(false);
  useEffect(() => { if (live && !started.current) { started.current = true; setT(0); } }, [live]);
  useEffect(() => {
    if (off) { setT(END); return; }
    if (!live || hold) return;
    const id = setTimeout(() => setT((v) => (v >= END ? 0 : v + 1)), TICK * 1000);
    return () => clearTimeout(id);
  }, [t, live, hold, off]);

  const rows = d.track.rows;
  const approved = rows.filter((_, r) => rowStatus(t, r) === 'ok').length;
  const done = approved === rows.length;
  const checks = d.file.checks.map((_, i) => t >= 1 + i);
  const fileDone = checks.every(Boolean);
  const R = 30, C = 2 * Math.PI * R;
  const label = `${d.file.eyebrow}: ${d.file.checks.join(', ')}. ${d.track.eyebrow}: ${rows.map((x) => x.name).join(', ')}. ${d.result.eyebrow}: ${rows.length} of ${rows.length} ${d.result.title}.`;

  return (
    <div ref={box} className="svst [position:absolute] [inset:0] [overflow:hidden] [isolation:isolate]" role="img" aria-label={label}
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {/* photo, softly graded into the brand lavender */}
      <motion.img src={photo} alt="" className="svst__photo [position:absolute] [left:0] [top:-15%] [width:134%] [height:auto] [max-width:none] [z-index:-2] [transform-origin:65%_30%] [@media(max-width:_640px)]:[inset:0] [@media(max-width:_640px)]:[width:100%] [@media(max-width:_640px)]:[height:100%] [@media(max-width:_640px)]:[object-fit:cover] [@media(max-width:_640px)]:[object-position:50%_18%]"
        initial={{ scale: 1.08 }} animate={{ scale: live ? 1.02 : 1.05 }} transition={{ duration: live ? 14 : 0.6, ease: ease.out }} />
      <div className="svst__grade [position:absolute] [inset:0] [z-index:-1] [pointer-events:none] [background:linear-gradient(180deg,_rgba(249,_248,_255,_0)_45%,_rgba(106,_65,_249,_0.22)_100%),_linear-gradient(90deg,_rgba(249,_248,_255,_0.7)_0%,_rgba(249,_248,_255,_0)_45%)]" aria-hidden />

      {/* 01 · provider file */}
      <motion.div aria-hidden className={`${CARD} [left:2.4rem] [top:2.4rem] [width:29rem] [@media(max-width:_1599px)]:[display:none]`}
        initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.5 }}>
        <p className={`${MONO} [color:var(--purple)]`}>{d.file.eyebrow}</p>
        <div className="[display:flex] [align-items:center] [gap:1.2rem] [margin-top:1.4rem]">
          <span className="[flex:none] [width:4rem] [height:4rem] [border-radius:50%] [overflow:hidden] [border:2px_solid_#fff] [box-shadow:0_0_0_1px_var(--lav-border)] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[max-width:none] [&_img]:[object-fit:cover] [&_img]:[object-position:50%_18%] [&_img]:[transform:scale(2.2)] [&_img]:[transform-origin:50%_22%]"><img src={photo} alt="" /></span>
          <span className="[min-width:0]">
            <b className="[display:block] [font-weight:600] [font-size:max(1.6rem,14px)] [color:var(--ink-2)] [white-space:nowrap]">{d.file.name}</b>
            <small className="[display:block] [font-size:max(1.3rem,12px)] [color:#6b6f7c] [white-space:nowrap]">{d.file.meta}</small>
            <small className={`${MONO} [display:block] [margin-top:0.2rem] [font-size:max(1.1rem,11px)]! [color:#8a8ea0] [white-space:nowrap]`}>{d.file.npi}</small>
          </span>
        </div>
        <ul className="[list-style:none] [margin:1.4rem_0_0] [padding:0] [display:grid] [gap:0.8rem]">
          {d.file.checks.map((c, i) => (
            <li key={c} className="[display:flex] [align-items:center] [gap:1rem] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]">
              <span className={`[flex:none] [width:2rem] [height:2rem] [border-radius:50%] [display:grid] [place-items:center] [transition:background_0.35s,_border-color_0.35s] ${checks[i] ? '[background:var(--purple)] [border:1px_solid_var(--purple)]' : '[background:#fff] [border:1px_dashed_#cfc6f2]'}`}>
                <AnimatePresence>{checks[i] && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }} className="[display:grid] [color:#fff]"><Check size={12} strokeWidth={3} /></motion.span>}</AnimatePresence>
              </span>
              <span className={`[transition:color_0.35s] ${checks[i] ? '' : '[color:#9a9db0]'}`}>{c}</span>
            </li>
          ))}
        </ul>
        <p className={`[display:flex] [align-items:center] [gap:0.6rem] [margin-top:1.4rem] [padding-top:1.2rem] [border-top:1px_solid_#f0ecff] [font-size:max(1.3rem,12px)] [transition:color_0.4s] ${fileDone ? '[color:var(--purple)]' : '[color:#9a9db0]'}`}>
          <FileCheck2 size={14} /> {fileDone ? 'File complete, sent to payers' : 'Collecting documents…'}
        </p>
      </motion.div>

      {/* 02 · payer applications */}
      <motion.div aria-hidden className={`${CARD} [left:2.4rem] [bottom:2.4rem] [width:38rem] [max-width:calc(100%_-_4.8rem)] [@media(min-width:_641px)_and_(max-width:_1099px)]:[width:34rem] [padding:2rem_2rem_1.2rem] [@media(max-width:_640px)]:[left:1.2rem] [@media(max-width:_640px)]:[right:1.2rem] [@media(max-width:_640px)]:[bottom:1.2rem] [@media(max-width:_640px)]:[width:auto] [@media(max-width:_640px)]:[padding:1.4rem_1.4rem_0.6rem]`}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.75 }}>
        <p className={`${MONO} [color:var(--purple)]`}>{d.track.eyebrow}</p>
        <ul className="[list-style:none] [margin:1rem_0_0] [padding:0]">
          {rows.map((row, r) => {
            const st = rowStatus(t, r);
            return (
              <li key={row.code} className="[display:grid] [grid-template-columns:4.4rem_minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.9rem_0] [border-top:1px_solid_#f3f0fc] first:[border-top:0] [@media(max-width:_640px)]:[padding:0.6rem_0]">
                <span className={`${MONO} [font-size:max(1.1rem,11px)]! [color:#6b6f7c]`}>{row.code}</span>
                <span className="[font-size:max(1.45rem,13px)] [color:var(--ink-2)] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{row.name}</span>
                <Pill st={st} days={row.days} />
              </li>
            );
          })}
        </ul>
      </motion.div>

      {/* 03 · in-network */}
      <motion.div aria-hidden className={`${CARD} [right:2.4rem] [top:58%] [display:flex] [align-items:center] [gap:1.2rem] [padding:1rem_2rem_1rem_1rem] [border-radius:999px] [white-space:nowrap] [transition:box-shadow_0.6s] ${done ? '[box-shadow:0_0_0_0.6rem_rgba(106,_65,_249,_0.16),_0_2.4rem_6rem_-2rem_rgba(80,_40,_220,_0.6)]' : ''} [@media(max-width:_1599px)]:[top:2.4rem] [@media(max-width:_1599px)]:[left:2.4rem] [@media(max-width:_1599px)]:[right:auto] [@media(max-width:_640px)]:[top:1.2rem] [@media(max-width:_640px)]:[left:1.2rem] [@media(max-width:_640px)]:[right:auto]`}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 1 }}>
        <span className="[position:relative] [flex:none] [width:5.6rem] [height:5.6rem] [display:grid] [place-items:center] [@media(max-width:_640px)]:[width:4.6rem] [@media(max-width:_640px)]:[height:4.6rem]">
          <svg viewBox="0 0 72 72" className="[position:absolute] [inset:0] [width:100%] [height:100%] [transform:rotate(-90deg)]">
            <circle cx="36" cy="36" r={R} fill="none" stroke="#ece6ff" strokeWidth="6" />
            <motion.circle cx="36" cy="36" r={R} fill="none" stroke="var(--purple)" strokeWidth="6" strokeLinecap="round" strokeDasharray={C}
              animate={{ strokeDashoffset: C * (1 - approved / rows.length) }} transition={{ duration: 0.7, ease: ease.out }} />
          </svg>
          <AnimatePresence mode="wait" initial={false}>
            {done
              ? <motion.span key="ok" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 20 }} className="[width:60%] [height:60%] [border-radius:50%] [display:grid] [place-items:center] [background:var(--grad)] [color:#fff]"><ShieldCheck size={20} /></motion.span>
              : <motion.b key="n" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="[font-weight:600] [font-size:max(1.6rem,13px)] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{approved}/{rows.length}</motion.b>}
          </AnimatePresence>
        </span>
        <span className="[min-width:0]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={done ? 'done' : 'wait'} className="[display:block]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
              <b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:max(1.9rem,16px)] [line-height:1.2] [white-space:nowrap] [color:var(--ink-2)] [@media(max-width:_640px)]:[margin-top:0]">{done ? d.result.done : `${approved} of ${rows.length} ${d.result.title}`}</b>
              <small className="[display:block] [margin-top:0.2rem] [font-size:max(1.3rem,12px)] [color:#6b6f7c]">{done ? d.result.sub : d.result.wait}</small>
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.div>
    </div>
  );
}

function Pill({ st, days }: { st: Status; days: number }) {
  const base = `${MONO} [font-size:max(1.1rem,11px)]! [display:inline-flex] [align-items:center] [gap:0.5rem] [height:2.6rem] [padding:0_1rem] [border-radius:999px] [white-space:nowrap]`;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={st} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }}
        className={`${base} ${st === 'ok' ? '[background:var(--grad)] [color:#fff]' : st === 'review' ? '[background:var(--lav)] [color:var(--purple)] [border:1px_solid_var(--lav-border)]' : '[background:#f5f4f9] [color:#8a8ea0]'}`}>
        {st === 'ok' && <><Check size={11} strokeWidth={3} /> Day {days}</>}
        {st === 'review' && <><span className="svst__dot [width:0.6rem] [height:0.6rem] [border-radius:50%] [background:var(--purple)] [animation:svst-pulse_1.2s_ease-in-out_infinite]" />In review</>}
        {st === 'sent' && 'Submitted'}
        {st === 'idle' && 'Queued'}
      </motion.span>
    </AnimatePresence>
  );
}
