'use client';
/**
 * Long-form content for the practice-size pages (Dec 2026, content-led rewrite, small practices first).
 * PscGroup renders a run of sections with a sticky side panel (free claims review card, a photo, or pricing).
 * Section layouts: stack (H3 + paragraphs), grid (two columns with rules), steps (icon line), plus an optional
 * semantic <table> and an in-content CTA band. All text is in the server HTML; motion is limited to one reveal per block.
 * Data: data/practice-size-content.ts. BEM block: psc.
 */
import { motion } from 'motion/react';
import {
  UserRound, FileX2, ScrollText, Wallet, Send, RotateCcw, PiggyBank, Users, BarChart3, HeartPulse, ShieldCheck, ClipboardCheck,
  FileCode2, Receipt, PhoneCall, FileSearch, KeyRound, CircleCheckBig, Check, Phone, type LucideIcon,
} from 'lucide-react';
import { Button, Eyebrow, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import type { ArtGroup, ArtSection, SizeArticle } from '../data/practice-size-content';
import smallReception from '../assets/ps/small-reception.webp';
import privateOwner from '../assets/ps/private-owner.webp';
import largeMeeting from '../assets/ps/large-meeting.webp';
import flutedPurple from '../assets/fluted-purple.jpg';

const ICONS: Record<string, LucideIcon> = { UserRound, FileX2, ScrollText, Wallet, Send, RotateCcw, PiggyBank, Users, BarChart3, HeartPulse, ShieldCheck, ClipboardCheck, FileCode2, Receipt, PhoneCall, FileSearch, KeyRound, CircleCheckBig };
const PHOTOS: Record<string, string> = { 'small-reception': smallReception, 'private-owner': privateOwner, 'large-meeting': largeMeeting };

const H2 = 'h-56 [font-weight:500] [font-size:4.8rem] [line-height:1.06] [letter-spacing:-0.12rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const H3 = '[font-weight:500] [font-size:max(2.4rem,19px)] [line-height:1.25] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:balance]';
const P = '[font-size:max(1.8rem,16px)] [line-height:1.7] [color:#4a4f63] [text-wrap:pretty]';
const GRAD = '[background:linear-gradient(100deg,_#6a41f9,_#5230e0)]';

const Ico = ({ name }: { name?: string }) => {
  const I = name ? ICONS[name] : undefined;
  return I ? <span className="[flex:none] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]" aria-hidden><I size={20} strokeWidth={1.8} /></span> : null;
};

/* ------------------------------------------------------------------ */
/* Side panels                                                         */
/* ------------------------------------------------------------------ */
function ReviewCard({ a }: { a: SizeArticle }) {
  return (
    <div className="psc__review [position:relative] [isolation:isolate] [overflow:hidden] [padding:3.2rem] [border-radius:2.4rem] [color:#fff] [background:linear-gradient(150deg,_#8a6bff,_#6a41f9_50%,_#4a26d8)]">
      <img src={flutedPurple} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.28]" />
      <p className="[font-weight:500] [font-size:max(2.8rem,22px)] [line-height:1.15] [letter-spacing:-0.06rem]">{a.review.title}</p>
      <p className="[margin-top:1.2rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:rgba(255,_255,_255,_0.86)]">{a.review.body}</p>
      <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1rem]">
        {a.review.points.map((t) => (
          <li key={t} className="[display:flex] [align-items:center] [gap:1rem] [font-size:max(1.5rem,14px)]">
            <span className="[flex:none] [display:grid] [place-items:center] [width:2.2rem] [height:2.2rem] [border-radius:50%] [background:rgba(255,_255,_255,_0.18)]" aria-hidden><Check size={12} strokeWidth={3} /></span>{t}
          </li>
        ))}
      </ul>
      <div className="[margin-top:2.8rem]"><Button light block>{a.review.button}</Button></div>
      <a href="tel:+12148512698" className="[margin-top:1.6rem] [display:inline-flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:#fff] [opacity:0.9] [&:hover]:[opacity:1]"><Phone size={15} aria-hidden /> Or call 214-851-2698</a>
    </div>
  );
}

function PhotoPanel({ a }: { a: SizeArticle }) {
  return (
    <figure className="psc__photo [margin:0]">
      <img src={PHOTOS[a.photo.img]} alt={a.photo.alt} className="[display:block] [width:100%] [aspect-ratio:0.82] [object-fit:cover] [border-radius:2.4rem]" />
      <figcaption className="[margin-top:1.4rem] [font-size:max(1.5rem,14px)] [line-height:1.5] [color:#6b6f7c]">{a.photo.caption}</figcaption>
      <div className="[margin-top:2.4rem]"><Button>{a.review.button}</Button></div>
    </figure>
  );
}

function PricingPanel({ a }: { a: SizeArticle }) {
  return (
    <div className="psc__price [padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)]">
      <p className="[font-weight:500] [font-size:max(2.4rem,19px)] [line-height:1.2] [color:var(--ink-2)]">Know your real cost before you switch</p>
      <p className="[margin-top:1rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:#4a4f63]">The free review shows what your last month should have paid. The quote that follows is based on those numbers, not a rate card.</p>
      <ul className="[list-style:none] [margin:2rem_0_0] [padding:0] [display:flex] [flex-direction:column]">
        {[['Fee', 'Share of net collections'], ['Setup', 'None'], ['Contract', '60 days’ notice'], ['Your money', 'Paid into your bank']].map(([k, v]) => (
          <li key={k} className="[display:flex] [justify-content:space-between] [gap:1.6rem] [padding:1.2rem_0] [border-top:1px_solid_var(--lav-border)] [font-size:max(1.5rem,14px)]">
            <span className="[color:#6b6f7c]">{k}</span><b className="[font-weight:500] [color:var(--ink-2)] [text-align:right]">{v}</b>
          </li>
        ))}
      </ul>
      <div className="[margin-top:2.4rem]"><Button block>Get my quote</Button></div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* A section                                                           */
/* ------------------------------------------------------------------ */
function Section({ s, first }: { s: ArtSection; first: boolean }) {
  const off = useMotionOff();
  const fade = (i = 0) => (off ? {} : { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: vp, transition: { duration: 0.7, ease: ease.out, delay: i * 0.04 } });
  const layout = s.layout ?? 'stack';
  return (
    <section id={s.id} className={`psc__sec [scroll-margin-top:10rem] ${first ? '' : '[margin-top:12rem] [@media(max-width:_1099px)]:[margin-top:8rem]'}`} aria-labelledby={`psc-${s.id}`}>
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
        <Eyebrow>{s.eyebrow}</Eyebrow>
        <div id={`psc-${s.id}`}><SplitWords className={H2} lines={s.lines} /></div>
      </div>
      <div className="[margin-top:2.8rem] [display:flex] [flex-direction:column] [gap:1.6rem] [max-width:78rem]">
        {s.intro.map((t, i) => <p key={i} className={P}>{t}</p>)}
      </div>

      {s.items && layout === 'stack' && (
        <div className="psc__stack [margin-top:4rem] [display:flex] [flex-direction:column] [border-top:1px_solid_var(--lav-border)]">
          {s.items.map((it, i) => (
            <motion.div key={it.h} {...fade(i)} className={`[display:grid] ${it.icon ? '[grid-template-columns:auto_minmax(0,_1fr)]' : '[grid-template-columns:minmax(0,_1fr)]'} [gap:2.4rem] [padding:3.2rem_0] [border-bottom:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:1.6rem]`}>
              {it.icon && <Ico name={it.icon} />}
              <div className="[max-width:78rem]">
                <h3 className={H3}>{it.h}</h3>
                {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1.2rem]`}>{t}</p>)}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {s.items && layout === 'grid' && (
        <div className="psc__grid [margin-top:4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1px] [background:var(--lav-border)] [border:1px_solid_var(--lav-border)] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {s.items.map((it, i) => (
            <motion.div key={it.h} {...fade(i)} className="[padding:3.2rem] [background:#fff] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
              <Ico name={it.icon} />
              <h3 className={`${H3} [margin-top:2rem]`}>{it.h}</h3>
              {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1rem]`}>{t}</p>)}
            </motion.div>
          ))}
        </div>
      )}

      {s.items && layout === 'steps' && (
        <ol className="psc__steps [list-style:none] [margin:4.8rem_0_0] [padding:0] [position:relative]">
          <span aria-hidden className="[position:absolute] [left:2.2rem] [top:2.2rem] [bottom:2.2rem] [width:1px] [background:linear-gradient(var(--purple),_#e6dfff)]" />
          {s.items.map((it, i) => (
            <motion.li key={it.h} {...fade(i)} className="[position:relative] [display:grid] [grid-template-columns:4.4rem_minmax(0,_1fr)] [gap:2.4rem] [padding-bottom:4rem] [&:last-child]:[padding-bottom:0]">
              <span className="[position:relative] [z-index:1] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#fff] [border:1px_solid_#d9cfff] [color:var(--purple)] [box-shadow:0_0_0_0.6rem_#fff]" aria-hidden>
                {(() => { const I = it.icon ? ICONS[it.icon] : Check; return <I size={19} strokeWidth={1.8} />; })()}
              </span>
              <div className="[max-width:78rem] [padding-top:0.6rem]">
                <h3 className={H3}>{it.h}</h3>
                {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1rem]`}>{t}</p>)}
              </div>
            </motion.li>
          ))}
        </ol>
      )}

      {s.table && (
        <div className="psc__table [margin-top:4rem] [border:1px_solid_var(--lav-border)] [border-radius:2.4rem] [overflow:auto]">
          <table className="[width:100%] [min-width:64rem] [border-collapse:collapse] [font-size:max(1.6rem,15px)] [line-height:1.5]">
            <caption className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip:rect(0_0_0_0)]">{s.table.caption}</caption>
            <thead>
              <tr>
                {s.table.head.map((h, i) => (
                  <th key={i} scope="col" className={`[text-align:left] [padding:2rem_2.4rem] [font-weight:500] [font-size:max(1.7rem,15px)] ${i === 2 ? `${GRAD} [color:#fff]` : '[background:var(--panel)] [color:var(--ink-2)]'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map(([k, a, b]) => (
                <tr key={k} className="[border-top:1px_solid_var(--lav-border)]">
                  <th scope="row" className="[text-align:left] [vertical-align:top] [padding:1.8rem_2.4rem] [font-weight:500] [color:var(--ink-2)] [width:22%]">{k}</th>
                  <td className="[vertical-align:top] [padding:1.8rem_2.4rem] [color:#6b6f7c]">{a}</td>
                  <td className="[vertical-align:top] [padding:1.8rem_2.4rem] [color:var(--ink-2)] [background:#faf8ff]">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {s.after?.map((it) => (
        <div key={it.h} className="[margin-top:4.8rem] [max-width:78rem]">
          <h3 className={H3}>{it.h}</h3>
          {it.p.map((t, j) => <p key={j} className={`${P} [margin-top:1.2rem]`}>{t}</p>)}
        </div>
      ))}

      {s.cta && (
        <motion.aside {...fade()} className={`psc__cta [margin-top:4.8rem] [position:relative] [isolation:isolate] [overflow:hidden] [display:flex] [align-items:center] [justify-content:space-between] [gap:2.4rem] [padding:3.2rem_3.6rem] [border-radius:2.4rem] ${GRAD} [color:#fff] [@media(max-width:_767px)]:[flex-direction:column] [@media(max-width:_767px)]:[align-items:flex-start] [@media(max-width:_640px)]:[padding:2.8rem_2.4rem]`} aria-label={s.cta.title}>
          <img src={flutedPurple} alt="" aria-hidden className="[position:absolute] [inset:0] [z-index:-1] [width:100%] [height:100%] [object-fit:cover] [mix-blend-mode:screen] [opacity:0.25]" />
          <div className="[max-width:56rem]">
            <p className="[font-weight:500] [font-size:max(2.6rem,20px)] [line-height:1.2] [letter-spacing:-0.05rem]">{s.cta.title}</p>
            <p className="[margin-top:0.8rem] [font-size:max(1.6rem,15px)] [line-height:1.55] [color:rgba(255,_255,_255,_0.86)]">{s.cta.body}</p>
          </div>
          <Button light>{s.cta.button}</Button>
        </motion.aside>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* A group of sections with its sticky side panel                      */
/* ------------------------------------------------------------------ */
export function PscGroup({ a, g }: { a: SizeArticle; g: ArtGroup }) {
  return (
    <div className="psc container [padding-inline:var(--gutter)] [padding-top:14rem] [display:grid] [grid-template-columns:minmax(0,_1fr)_36rem] [gap:8rem] [align-items:start] [@media(min-width:_1100px)_and_(max-width:_1399px)]:[grid-template-columns:minmax(0,_1fr)_32rem] [@media(min-width:_1100px)_and_(max-width:_1399px)]:[gap:5.6rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding-inline:2rem] [@media(max-width:_1099px)]:[padding-top:8rem]">
      <div className="psc__main [min-width:0]">
        {g.sections.map((s, i) => <Section key={s.id} s={s} first={i === 0} />)}
      </div>
      <div className="psc__aside [position:sticky] [top:12rem] [@media(max-width:_1099px)]:[display:none]">
        {g.aside === 'review' && <ReviewCard a={a} />}
        {g.aside === 'photo' && <PhotoPanel a={a} />}
        {g.aside === 'pricing' && <PricingPanel a={a} />}
      </div>
    </div>
  );
}
