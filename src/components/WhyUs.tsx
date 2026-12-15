/**
 * "Why AffinityCore Billers" fold for service pages, two text-first layouts on the same data (src/data/service-v2/why.ts):
 * WhyReasons (A): sticky heading + facts on the left, six argued reasons on the right.
 * WhyCompare (B): AffinityCore Billers vs common outsourced billing vs in-house, as a real <table> (cards on phones).
 * Under test on /services/denial-management-4/ (Dec 2026).
 */
import { motion } from 'motion/react';
import { Check, ListChecks, Wrench, CalendarClock, Stethoscope, ShieldCheck, BarChart3, Clock, SearchCheck, BadgeCheck, Banknote, PhoneCall, Users, type LucideIcon } from 'lucide-react';
import { Button, Eyebrow, SplitWords } from './ui';
import { ease, vp } from '../motion';
import type { WhyData, WhyIcon } from '../data/service-v2/why';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [letter-spacing:0.06em] [text-transform:uppercase]';
const clean = (t: string) => t.replace(/\s*\[Confirm with Affinity ?Core\]/g, '').trim();
const ICONS: Record<WhyIcon, LucideIcon> = { list: ListChecks, root: Wrench, calendar: CalendarClock, specialty: Stethoscope, shield: ShieldCheck, report: BarChart3, clock: Clock, search: SearchCheck, badge: BadgeCheck, money: Banknote, phone: PhoneCall, users: Users };
const rise = (k: number) => ({ initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: vp, transition: { duration: 0.8, ease: ease.out, delay: (k % 2) * 0.08 } });

/* ================================================================== */
/* A: reasons                                                          */
/* ================================================================== */
export function WhyReasons({ d }: { d: WhyData }) {
  return (
    <section className={`swy ${SEC} [padding-bottom:8rem] [@media(max-width:_1099px)]:[padding-bottom:4rem]`}>
      <div className="swy__grid [display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [gap:8rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4.8rem]">
        <div className="swy__side [position:sticky] [top:12rem] [display:flex] [flex-direction:column] [gap:2.4rem] [@media(max-width:_1099px)]:[position:static]">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SplitWords className={H2} lines={d.lines} />
          <p className={LEAD}>{d.lead}</p>
          <dl className="swy__facts [margin-top:1.6rem] [border-top:1px_solid_#ece8f8] [@media(max-width:_1099px)]:[display:grid] [@media(max-width:_1099px)]:[grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[border-bottom:1px_solid_#ece8f8]">
            {d.facts.map(([v, l]) => (
              <div key={v} className="[display:flex] [align-items:baseline] [gap:2rem] [padding:2rem_0] [border-bottom:1px_solid_#ece8f8] [@media(max-width:_1099px)]:[flex-direction:column] [@media(max-width:_1099px)]:[gap:0.6rem] [@media(max-width:_1099px)]:[border-bottom:0] [@media(max-width:_1099px)]:[padding:2rem_1.2rem_2rem_0]">
                <dt className="[flex:none] [min-width:19rem] [@media(max-width:_1099px)]:[min-width:0] [@media(max-width:_1099px)]:[font-size:3.2rem] [@media(max-width:_1099px)]:[white-space:nowrap] [font-weight:500] [font-size:3.6rem] [line-height:1] [letter-spacing:-0.08rem] [color:var(--purple)]">{v}</dt>
                <dd className="[font-size:max(1.7rem,15px)] [color:var(--ink-2)] [@media(max-width:_767px)]:[font-size:14px] [@media(max-width:_767px)]:[line-height:1.35]">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="[margin-top:1.6rem]"><Button>Get a free revenue assessment</Button></div>
        </div>
        <ol className="swy__list [list-style:none] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [column-gap:4.8rem] [row-gap:0] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {d.reasons.map((r, k) => {
            const Ic = ICONS[r.icon];
            return (
              <motion.li key={r.title} className="swy__item [display:flex] [flex-direction:column] [gap:1.4rem] [padding:3.6rem_0] [border-top:1px_solid_#ece8f8] [@media(max-width:_1099px)]:[padding:2.8rem_0]" {...rise(k)}>
                <span className="[display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:1.2rem] [background:#f1ecff] [color:var(--purple)]" aria-hidden><Ic size={20} strokeWidth={1.8} /></span>
                <h3 className="[font-weight:500] [font-size:max(2.4rem,18px)] [line-height:1.25] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:balance]">{r.title}</h3>
                <p className="[font-size:max(1.7rem,15px)] [line-height:1.6] [color:#4a4f63]">{r.body}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ================================================================== */
/* B: comparison                                                       */
/* ================================================================== */
export function WhyCompare({ d }: { d: WhyData }) {
  if (!d.compare || !d.close) return null;
  const cmp = d.compare; const [us, them, inhouse] = cmp.cols; const close = d.close;
  const cell = '[padding:2.4rem_2.4rem] [vertical-align:top] [text-align:left] [font-size:max(1.7rem,15px)] [line-height:1.5] [@media(max-width:_767px)]:[display:block] [@media(max-width:_767px)]:[padding:1.2rem_2rem]';
  const lab = `${MONO} [display:none] [margin-bottom:0.4rem] [font-size:max(1.1rem,11px)] [color:#5f6373] [@media(max-width:_767px)]:[display:block]`;
  return (
    <section className={`swc ${SEC}`}>
      <div className="swc__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2rem]"><Eyebrow>{d.eyebrow}</Eyebrow><SplitWords className={H2} lines={d.lines} /></div>
        <p className={`${LEAD} [max-width:56rem]`}>{d.lead}</p>
      </div>
      <motion.div className="swc__wrap [margin-top:5.6rem] [@media(max-width:_1099px)]:[margin-top:4rem]" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.9, ease: ease.out }}>
        <table className="swc__table [width:100%] [border-collapse:separate] [border-spacing:0] [table-layout:fixed] [@media(max-width:_767px)]:[display:block]">
          <caption className="sr-only">{`${us} compared with ${them.toLowerCase()} and an ${inhouse.toLowerCase()}`}</caption>
          <colgroup><col className="[width:22%]" /><col className="[width:30%]" /><col className="[width:24%]" /><col className="[width:24%]" /></colgroup>
          <thead className="[@media(max-width:_767px)]:[display:none]">
            <tr>
              <th scope="col" className="[padding:0_2.4rem_2rem]"><span className="sr-only">What you get</span></th>
              <th scope="col" className="[padding:2.4rem] [border-radius:2rem_2rem_0_0] [background:var(--purple)] [color:#fff] [text-align:left] [font-weight:500] [font-size:max(2rem,16px)]">{us}</th>
              <th scope="col" className={`${MONO} [padding:2.4rem] [vertical-align:bottom] [text-align:left] [font-weight:400] [font-size:max(1.2rem,12px)] [color:#5f6373]`}>{them}</th>
              <th scope="col" className={`${MONO} [padding:2.4rem] [vertical-align:bottom] [text-align:left] [font-weight:400] [font-size:max(1.2rem,12px)] [color:#5f6373]`}>{inhouse}</th>
            </tr>
          </thead>
          <tbody className="[@media(max-width:_767px)]:[display:flex] [@media(max-width:_767px)]:[flex-direction:column] [@media(max-width:_767px)]:[gap:1.6rem]">
            {cmp.rows.map((r, k) => {
              const last = k === cmp.rows.length - 1;
              return (
                <tr key={r.label} className="swc__row [@media(max-width:_767px)]:[display:block] [@media(max-width:_767px)]:[border:1px_solid_#ece8f8] [@media(max-width:_767px)]:[border-radius:2rem] [@media(max-width:_767px)]:[overflow:hidden] [@media(max-width:_767px)]:[padding-bottom:0.8rem]">
                  <th scope="row" className={`${cell} [font-weight:500] [color:var(--ink-2)] [border-top:1px_solid_#ece8f8] [@media(max-width:_767px)]:[border-top:0] [@media(max-width:_767px)]:[padding-top:2rem] [@media(max-width:_767px)]:[font-size:max(1.9rem,17px)]`}>{r.label}</th>
                  <td className={`${cell} [background:#f4f0ff] [color:var(--ink-2)] [border-top:1px_solid_#e2d9ff] ${last ? '[border-radius:0_0_2rem_2rem]' : ''} [@media(max-width:_767px)]:[border-radius:1.2rem] [@media(max-width:_767px)]:[margin:0.4rem_1.2rem] [@media(max-width:_767px)]:[border-top:0]`}>
                    <span className={`${lab} [color:var(--purple)]!`}>{us}</span>
                    <span className="[display:flex] [gap:1rem]"><Check size={18} strokeWidth={2.6} className="[flex:none] [margin-top:0.3rem] [color:var(--purple)]" aria-hidden /><span>{clean(r.us)}</span></span>
                  </td>
                  <td className={`${cell} [color:#4a4f63] [border-top:1px_solid_#ece8f8] [@media(max-width:_767px)]:[border-top:0]`}><span className={lab}>{them}</span>{r.them}</td>
                  <td className={`${cell} [color:#4a4f63] [border-top:1px_solid_#ece8f8] [@media(max-width:_767px)]:[border-top:0]`}><span className={lab}>{inhouse}</span>{r.inhouse}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="swc__note [margin-top:2rem] [font-size:max(1.4rem,13px)] [color:#5f6373]">{cmp.note}</p>
      </motion.div>
      <div className="swc__close [display:flex] [align-items:center] [justify-content:space-between] [gap:3.2rem] [margin-top:4.8rem] [padding:4rem_4.8rem] [border-radius:3.2rem] [background:var(--panel)] [border:1px_solid_#ece8f8] [@media(max-width:_1099px)]:[flex-direction:column] [@media(max-width:_1099px)]:[align-items:flex-start] [@media(max-width:_1099px)]:[padding:3.2rem_2.4rem]">
        <div className="[max-width:72rem]">
          <b className="[display:block] [font-weight:500] [font-size:max(3.2rem,22px)] [line-height:1.15] [letter-spacing:-0.06rem] [color:var(--ink-2)]">{close.title}</b>
          <p className={`${LEAD} [margin-top:1.2rem]`}>{close.body}</p>
        </div>
        <Button>Get a free revenue assessment</Button>
      </div>
    </section>
  );
}
