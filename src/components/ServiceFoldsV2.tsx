'use client';
/**
 * Service page v2 folds (preview: /services/revenue-cycle-management-2/).
 * Text-rich folds for organic search, each with a working visual:
 *  ScopeTable   – what's included / on request / not included, every included item an H3.
 *  CycleTimeline – day 0 → day 90 track that fills with scroll, plus the recurring cadence.
 *  RefLibrary   – dark index of denial codes, forms and terms: tabs + live search, every card in the HTML.
 *  SpecNotes    – written notes per specialty in a tabbed reader, with links to the specialty pages.
 *  Ledger       – in-house vs outsourced, two columns side by side (after Ploy's comparison).
 *  Benchmarks   – KPI gauges with definition, formula, target and reporting cadence.
 *  WhoFor       – practice-size columns and the Medicare contractors of the top states.
 *  Byline       – written by / reviewed by / updated, shown above the guide.
 * Content: data/service-v2/*. All folds keep a static end state when motion is off.
 */
import { motion, useInView, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { ArrowRight, Check, Minus, Plus, Search, UserCheck } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Eyebrow, SplitWords } from './ui';
import { Link } from '../router';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import { getSpecialtyLite } from '../data/specialties';
import { getState } from '../data/states';
import { StateFlag } from './StateFlag';
import type { Kpi, LedgerRow, RefTab, ScopeItem, SpecNote, Stop, Who } from '../data/service-v2/rcm';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = '[font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.3rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';
const H3 = '[font-weight:500] [font-size:max(2.2rem,18px)] [line-height:1.25] [letter-spacing:-0.03rem] [color:var(--ink-2)]';
const BODY = '[font-size:max(1.6rem,15px)] [line-height:1.6] [color:#4a4f63]';

type Head = { eyebrow: string; lines: string[]; lead: string };

/** Heading left, lead right (the WhySpecialty pattern). */
function FoldHead({ h, dark, id }: { h: Head; dark?: boolean; id: string }) {
  return (
    <div className="svhead [display:grid] [grid-template-columns:minmax(0,_1.15fr)_minmax(0,_0.85fr)] [gap:2.4rem_8rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
      <div className="[display:flex] [flex-direction:column] [gap:2.4rem]">
        <Eyebrow className={dark ? '[color:#c9bbff]!' : ''}>{h.eyebrow}</Eyebrow>
        <div id={id}><SplitWords lines={h.lines} className={`${H2} ${dark ? '[color:#fff]!' : ''}`} /></div>
      </div>
      <p className={`${LEAD} [max-width:56rem] [justify-self:end] [@media(max-width:_1099px)]:[justify-self:start] ${dark ? '[color:rgba(255,_255,_255,_0.72)]!' : ''}`}>{h.lead}</p>
    </div>
  );
}

/* ================= Scope ================= */
export function ScopeTable({ d }: { d: Head & { included: ScopeItem[]; onRequest: string[]; notIncluded: string[] } }) {
  const off = useMotionOff();
  return (
    <section className="svscope container [padding-inline:2.4rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-inline:1.2rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="svscope-t">
      <div className="svscope__panel [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:3.2rem] [background:var(--soft-bg)] [padding:10rem_calc(var(--gutter)_-_2.4rem)] [@media(max-width:_1099px)]:[padding:6.4rem_2rem] [@media(max-width:_1099px)]:[border-radius:2.4rem]">
        <span className="[position:absolute] [inset:0] [z-index:-1] [background:var(--soft-grain)] [opacity:0.5]" aria-hidden />
        <FoldHead h={d} id="svscope-t" />
        <div className="svscope__grid [display:grid] [grid-template-columns:minmax(0,_2fr)_minmax(0,_1fr)] [gap:6rem] [margin-top:7.2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[margin-top:4.8rem] [@media(max-width:_1099px)]:[gap:4.8rem]">
          <div>
            <p className={`${MONO} [color:var(--purple)] [margin-bottom:1.6rem]`}>Included in the monthly fee</p>
            <ul className="svscope__inc [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [column-gap:4rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
              {d.included.map((it, i) => (
                <motion.li key={it.title} className="[display:grid] [grid-template-columns:2.8rem_minmax(0,_1fr)] [gap:0.4rem_1.2rem] [padding:2.4rem_0] [border-top:1px_solid_rgba(106,_65,_249,_0.16)]"
                  initial={off ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, ease: ease.out, delay: (i % 2) * 0.08 }}>
                  <span className="[grid-row:span_2] [display:grid] [place-items:center] [width:2.8rem] [height:2.8rem] [border-radius:50%] [background:var(--purple)] [color:#fff]" aria-hidden><Check size={14} strokeWidth={2.6} /></span>
                  <h3 className={H3}>{it.title}</h3>
                  <p className={BODY}>{it.body}</p>
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="svscope__side [display:flex] [flex-direction:column] [gap:4.8rem]">
            {([['On request', d.onRequest, Plus, 'var(--ink-2)'], ['Stays with your practice', d.notIncluded, Minus, '#6b6f7c']] as const).map(([label, list, Icon, color]) => (
              <div key={label}>
                <p className={`${MONO} [color:#6b6f7c] [margin-bottom:1.6rem]`}>{label}</p>
                <ul>
                  {list.map((t) => (
                    <li key={t} className="[display:flex] [align-items:center] [gap:1.2rem] [padding:1.6rem_0] [border-top:1px_solid_rgba(106,_65,_249,_0.16)] [font-size:max(1.7rem,15px)]" style={{ color }}>
                      <Icon size={16} className="[flex:none] [color:var(--purple)]" aria-hidden />{t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= Timeline ================= */
export function CycleTimeline({ d }: { d: Head & { stops: Stop[]; cadence: string[][]; note: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const off = useMotionOff();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [at, setAt] = useState(off ? d.stops.length : 0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => { if (!off) setAt(Math.round(v * (d.stops.length - 1) + 0.5)); });
  return (
    <section className={`svtime ${SEC}`} aria-labelledby="svtime-t">
      <FoldHead h={d} id="svtime-t" />
      <div ref={ref} className="svtime__track [position:relative] [margin-top:8rem] [@media(max-width:_1099px)]:[margin-top:5.6rem]">
        {/* the line: horizontal on desktop, vertical below 1100 */}
        <div className="svtime__line [position:absolute] [left:0] [right:0] [top:3.4rem] [height:2px] [background:#ece6ff] [@media(max-width:_1099px)]:[left:0.7rem] [@media(max-width:_1099px)]:[right:auto] [@media(max-width:_1099px)]:[top:0.6rem] [@media(max-width:_1099px)]:[bottom:0] [@media(max-width:_1099px)]:[width:2px] [@media(max-width:_1099px)]:[height:auto]" aria-hidden>
          <motion.span className="[position:absolute] [inset:0] [background:var(--grad-x)] [transform-origin:left] [@media(max-width:_1099px)]:[transform-origin:top] [@media(max-width:_1099px)]:[background:var(--grad)] [@media(max-width:_1099px)]:[scale:1_var(--f)] [@media(min-width:_1100px)]:[scale:var(--f)_1]"
            style={{ ['--f' as string]: off ? 1 : fill }} />
        </div>
        <ol className="svtime__stops [position:relative] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:3.2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem] [@media(max-width:_1099px)]:[padding-left:4rem]">
          {d.stops.map((s, i) => {
            const on = at > i || off;
            return (
              <li key={s.day} className={`svtime__stop [display:flex] [flex-direction:column] [gap:1.2rem] [transition:opacity_0.5s] ${on ? '[opacity:1]' : '[opacity:0.42]'}`}>
                <span className={`${MONO} [color:var(--purple)] [height:2.4rem]`}>{s.day}</span>
                <span className={`svtime__dot [position:relative] [width:1.6rem] [height:1.6rem] [border-radius:50%] [border:2px_solid] [transition:background_0.4s,_border-color_0.4s,_box-shadow_0.4s] [@media(max-width:_1099px)]:[position:absolute] [@media(max-width:_1099px)]:[left:0] [@media(max-width:_1099px)]:[margin-top:0.2rem] ${on ? '[background:var(--purple)] [border-color:var(--purple)] [box-shadow:0_0_0_0.6rem_rgba(106,_65,_249,_0.14)]' : '[background:#fff] [border-color:#d6cdf7]'}`} aria-hidden />
                <h3 className={`${H3} [margin-top:1.2rem] [@media(max-width:_1099px)]:[margin-top:0]`}>{s.title}</h3>
                <p className={BODY}>{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="svtime__cadence [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:8rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[margin-top:5.6rem]">
        {d.cadence.map(([k, v]) => (
          <div key={k} className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding-top:2rem] [border-top:1px_solid_#ece8fa]">
            <span className={`${MONO} [color:#6b6f7c]`}>{k}</span>
            <span className="[font-size:max(1.8rem,16px)] [font-weight:500] [color:var(--ink-2)]">{v}</span>
          </div>
        ))}
      </div>
      <p className="[margin-top:2.4rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">{d.note}</p>
    </section>
  );
}

/* ================= Reference library ================= */
export function RefLibrary({ d }: { d: Head & { tabs: RefTab[] } }) {
  const [tab, setTab] = useState(d.tabs[0].id);
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const hits = useMemo(() => {
    if (!query) return null;
    const m = new Set<string>();
    d.tabs.forEach((t) => t.cards.forEach((c) => { if ([c.code, c.title, c.means, c.fix, c.prevent].join(' ').toLowerCase().includes(query)) m.add(t.id + c.code); }));
    return m;
  }, [query, d.tabs]);
  return (
    <section className="svlib container [padding-inline:2.4rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-inline:1.2rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="svlib-t" id="reference">
      <div className="svlib__panel [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:3.2rem] [background:radial-gradient(60%_50%_at_100%_0%,_rgba(106,_65,_249,_0.35),_transparent_70%),_radial-gradient(50%_40%_at_0%_100%,_rgba(138,_107,_255,_0.2),_transparent_70%),_var(--navy)] [color:#fff] [padding:10rem_calc(var(--gutter)_-_2.4rem)] [@media(max-width:_1099px)]:[padding:6.4rem_2rem] [@media(max-width:_1099px)]:[border-radius:2.4rem]">
        <span className="[position:absolute] [inset:0] [z-index:-1] [background:repeating-linear-gradient(90deg,_rgba(255,_255,_255,_0.035)_0_1px,_transparent_1px_8rem)]" aria-hidden />
        <FoldHead h={d} dark id="svlib-t" />
        <div className="svlib__bar [display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:1.6rem] [margin-top:6.4rem] [@media(max-width:_1099px)]:[margin-top:4rem]">
          <div className="svlib__tabs [display:flex] [gap:0.8rem] [overflow-x:auto] [scrollbar-width:none] [max-width:100%]" role="tablist" aria-label="Reference sections">
            {d.tabs.map((t) => {
              const sel = !hits && tab === t.id;
              return (
                <button key={t.id} type="button" role="tab" aria-selected={sel} aria-controls={`svlib-${t.id}`} onClick={() => { setTab(t.id); setQ(''); }}
                  className={`[flex:none] [height:4.8rem] [padding-inline:2.2rem] [border-radius:999px] [font-size:max(1.6rem,14px)] [font-weight:500] [transition:background_0.3s,_color_0.3s,_border-color_0.3s] [border-width:1px] [border-style:solid] ${sel ? '[background:#fff] [color:var(--ink-2)] [border-color:#fff]' : '[background:transparent] [color:rgba(255,_255,_255,_0.8)] [border-color:rgba(255,_255,_255,_0.22)] [&:hover]:[border-color:#fff]'}`}>
                  {t.label} <span className="[opacity:0.55] [font-family:var(--f-mono)] [font-size:0.8em]">{t.cards.length}</span>
                </button>
              );
            })}
          </div>
          <label className="svlib__search [position:relative] [display:flex] [align-items:center] [width:36rem] [max-width:100%] [@media(max-width:_640px)]:[width:100%]">
            <Search size={18} className="[position:absolute] [left:1.8rem] [color:rgba(255,_255,_255,_0.6)]" aria-hidden />
            <span className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip:rect(0_0_0_0)]">Search codes, forms and terms</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, e.g. CO-197 or CAQH"
              className="[width:100%] [height:4.8rem] [padding:0_2rem_0_4.8rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.08)] [border:1px_solid_rgba(255,_255,_255,_0.22)] [color:#fff] [font-size:max(1.6rem,16px)] [outline:none] [&::placeholder]:[color:rgba(255,_255,_255,_0.5)] [&:focus]:[border-color:#b6a2ff] [&:focus]:[box-shadow:0_0_0_3px_rgba(182,_162,_255,_0.3)]" />
          </label>
        </div>
        {d.tabs.map((t) => {
          const visible = hits ? t.cards.some((c) => hits.has(t.id + c.code)) : tab === t.id;
          return (
            <div key={t.id} id={`svlib-${t.id}`} role="tabpanel" aria-label={t.label} hidden={!visible}
              className="svlib__grid [&[hidden]]:[display:none]! [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:1.6rem] [margin-top:2.4rem] [@media(max-width:_1399px)]:[grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
              {t.cards.map((c) => (
                <article key={c.code} hidden={!!hits && !hits.has(t.id + c.code)}
                  className="svlib__card [&[hidden]]:[display:none]! [display:flex] [flex-direction:column] [gap:1.6rem] [padding:2.8rem] [border-radius:2rem] [background:rgba(255,_255,_255,_0.06)] [border:1px_solid_rgba(255,_255,_255,_0.12)] [transition:background_0.3s,_border-color_0.3s] [&:hover]:[background:rgba(255,_255,_255,_0.1)] [&:hover]:[border-color:rgba(182,_162,_255,_0.5)]">
                  <span className="[align-self:flex-start] [padding:0.6rem_1.2rem] [border-radius:0.8rem] [background:var(--grad-x)] [font-family:var(--f-mono)] [font-size:max(1.4rem,13px)] [letter-spacing:0.04em]">{c.code}</span>
                  <h3 className="[font-weight:500] [font-size:max(2.2rem,18px)] [line-height:1.25] [color:#fff]">{c.title}</h3>
                  <dl className="[display:flex] [flex-direction:column] [gap:1.2rem] [margin-top:auto] [&_dt]:[font-family:var(--f-mono)] [&_dt]:[font-size:max(1.2rem,11px)] [&_dt]:[letter-spacing:0.06em] [&_dt]:[text-transform:uppercase] [&_dt]:[color:#b6a2ff] [&_dd]:[margin:0.2rem_0_0] [&_dd]:[font-size:max(1.5rem,14px)] [&_dd]:[line-height:1.55] [&_dd]:[color:rgba(255,_255,_255,_0.78)]">
                    <div><dt>What it means</dt><dd>{c.means}</dd></div>
                    <div><dt>How we fix it</dt><dd>{c.fix}</dd></div>
                    <div><dt>How we stop it</dt><dd>{c.prevent}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          );
        })}
        {hits && hits.size === 0 && <p className="[margin-top:3.2rem] [color:rgba(255,_255,_255,_0.72)]">No match for “{q}”. Try CO-16, CAQH or A/R.</p>}
      </div>
    </section>
  );
}

/* ================= Specialty notes ================= */
export function SpecNotes({ d, more }: { d: Head & { notes: SpecNote[] }; more: string[] }) {
  const [i, setI] = useState(0);
  const off = useMotionOff();
  return (
    <section className={`svspec ${SEC}`} aria-labelledby="svspec-t">
      <FoldHead h={d} id="svspec-t" />
      <div className="svspec__reader [display:grid] [grid-template-columns:36rem_minmax(0,_1fr)] [gap:8rem] [margin-top:7.2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem] [@media(max-width:_1099px)]:[margin-top:4.8rem]">
        <div className="svspec__list [display:flex] [flex-direction:column] [@media(max-width:_1099px)]:[flex-direction:row] [@media(max-width:_1099px)]:[overflow-x:auto] [@media(max-width:_1099px)]:[gap:0.8rem] [scrollbar-width:none]" role="tablist" aria-label="Specialties">
          {d.notes.map((n, k) => {
            const Icon = getSpecialtyLite(n.slug)?.icon;
            const sel = k === i;
            return (
              <button key={n.slug} type="button" role="tab" aria-selected={sel} aria-controls={`svspec-${n.slug}`} onClick={() => setI(k)}
                className={`[display:flex] [align-items:center] [gap:1.4rem] [padding:1.8rem_0] [border-top:1px_solid_#ece8fa] [text-align:left] [font-size:max(2rem,16px)] [font-weight:500] [transition:color_0.3s,_padding_0.4s] [@media(max-width:_1099px)]:[flex:none] [@media(max-width:_1099px)]:[padding:1.2rem_1.8rem] [@media(max-width:_1099px)]:[border:1px_solid_#e6dfff] [@media(max-width:_1099px)]:[border-radius:999px] ${sel ? '[color:var(--purple)] [@media(min-width:_1100px)]:[padding-left:1.2rem] [@media(max-width:_1099px)]:[background:var(--purple)] [@media(max-width:_1099px)]:[color:#fff]' : '[color:var(--ink-2)] [&:hover]:[color:var(--purple)]'}`}>
                {Icon && <Icon size={20} strokeWidth={1.8} aria-hidden />}{n.name}
              </button>
            );
          })}
        </div>
        <div className="svspec__panels [position:relative]">
          {d.notes.map((n, k) => (
            <motion.div key={n.slug} id={`svspec-${n.slug}`} role="tabpanel" hidden={k !== i} className="[&[hidden]]:[display:none]! [display:flex] [flex-direction:column] [gap:3.2rem]"
              initial={false} animate={k === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: off ? 0 : 0.6, ease: ease.out }}>
              <h3 className={`${MONO} [color:var(--purple)]`}>Revenue cycle management for {n.name.toLowerCase()}</h3>
              <p className="[font-size:max(2.8rem,20px)] [line-height:1.45] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:pretty]">{n.body}</p>
              <Link to={`/specialties/${n.slug}`} className="[align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.8rem] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--purple)] [border-bottom:1px_solid_currentColor] [padding-bottom:0.4rem]">{n.name} billing services <ArrowRight size={16} aria-hidden /></Link>
            </motion.div>
          ))}
        </div>
      </div>
      <p className={`${BODY} [margin-top:6.4rem] [padding-top:2.4rem] [border-top:1px_solid_#ece8fa]`}>
        <span className={`${MONO} [color:#6b6f7c] [margin-right:1.2rem]`}>Also billed</span>
        {more.map((slug, k) => { const s = getSpecialtyLite(slug); return s ? <span key={slug}><Link to={`/specialties/${slug}`} className="[color:var(--ink-2)] [&:hover]:[color:var(--purple)] [text-decoration:underline] [text-decoration-color:#d9d1fb] [text-underline-offset:0.3em]">{s.name}</Link>{k < more.length - 1 ? ', ' : ' '}</span> : null; })}
        and <Link to="/specialties" className="[color:var(--purple)] [font-weight:500]">every specialty we bill</Link>.
      </p>
    </section>
  );
}

/* ================= Ledger ================= */
export function Ledger({ d }: { d: Head & { rows: LedgerRow[]; source: { label: string; href: string } } }) {
  const off = useMotionOff();
  return (
    <section className={`svledger ${SEC}`} aria-labelledby="svledger-t">
      <FoldHead h={d} id="svledger-t" />
      <div className="svledger__table [position:relative] [margin-top:6.4rem] [border-radius:2.4rem] [border:1px_solid_#ece8fa] [overflow:hidden] [background:#fff] [@media(max-width:_1099px)]:[margin-top:4rem]" role="table" aria-label="In-house billing compared with AffinityCore">
        <div className="[display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [border-bottom:1px_solid_#ece8fa]" role="row">
          <div role="columnheader" className="[display:flex] [align-items:center] [gap:1.2rem] [padding:2.4rem_3.2rem] [font-weight:500] [font-size:max(1.8rem,15px)] [color:#6b6f7c] [@media(max-width:_640px)]:[padding:1.8rem_1.6rem]"><span className="[display:grid] [place-items:center] [width:2.4rem] [height:2.4rem] [border-radius:50%] [border:1px_solid_#d6d3e0]"><Minus size={12} aria-hidden /></span>Billing in-house</div>
          <div role="columnheader" className="[display:flex] [align-items:center] [gap:1.2rem] [padding:2.4rem_3.2rem] [font-weight:500] [font-size:max(1.8rem,15px)] [color:var(--ink-2)] [background:#faf8ff] [@media(max-width:_640px)]:[padding:1.8rem_1.6rem]"><span className="[display:grid] [place-items:center] [width:2.4rem] [height:2.4rem] [border-radius:50%] [background:var(--purple)] [color:#fff]"><Check size={12} strokeWidth={3} aria-hidden /></span>With AffinityCore</div>
        </div>
        <span className="svledger__arrow [position:absolute] [left:50%] [top:3.6rem] [translate:-50%_-50%] [display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:50%] [background:var(--ink-2)] [color:#fff] [@media(max-width:_640px)]:[top:2.9rem] [@media(max-width:_640px)]:[width:2.8rem] [@media(max-width:_640px)]:[height:2.8rem]" aria-hidden><ArrowRight size={16} /></span>
        {d.rows.map((r, i) => (
          <motion.div key={r.topic} role="row" className="[display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [border-top:1px_solid_#f1eefb] [&:first-of-type]:[border-top:0]"
            initial={off ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.04 }}>
            <div role="cell" className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding:2.8rem_3.2rem] [@media(max-width:_640px)]:[padding:2rem_1.6rem]">
              <span className={`${MONO} [color:#8a8fa0]`}>{r.topic}</span>
              <b className="[font-weight:500] [font-size:max(1.9rem,16px)] [color:var(--ink-2)]">{r.inHouse}</b>
              <span className={`${BODY} [color:#6b6f7c]!`}>{r.inHouseNote}</span>
            </div>
            <div role="cell" className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding:2.8rem_3.2rem] [background:#faf8ff] [@media(max-width:_640px)]:[padding:2rem_1.6rem]">
              <span className={`${MONO} [color:var(--purple)]`}>{r.topic}</span>
              <b className="[font-weight:500] [font-size:max(1.9rem,16px)] [color:var(--ink-2)]">{r.us}</b>
              <span className={BODY}>{r.usNote}</span>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="[margin-top:1.6rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">Source: <a href={d.source.href} target="_blank" rel="noopener" className="[text-decoration:underline]">{d.source.label}</a>.</p>
    </section>
  );
}

/* ================= Benchmarks ================= */
function Gauge({ k, play }: { k: Kpi; play: boolean }) {
  // semicircle 0–180°, the target marker at k.at; the healthy side is filled
  const r = 80, cx = 100, cy = 96;
  const pt = (t: number) => [cx - r * Math.cos(Math.PI * t), cy - r * Math.sin(Math.PI * t)];
  const arc = (a: number, b: number) => { const [x1, y1] = pt(a); const [x2, y2] = pt(b); return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  const [mx, my] = pt(k.at);
  const healthy = k.dir === 'up' ? arc(k.at, 1) : arc(0, k.at);
  return (
    <svg viewBox="0 0 200 110" className="[width:100%] [height:auto] [overflow:visible]" aria-hidden>
      <defs><linearGradient id={`g-${k.code}`} x1="0" x2="1"><stop offset="0" stopColor="#8a6bff" /><stop offset="1" stopColor="#6a41f9" /></linearGradient></defs>
      <path d={arc(0, 1)} fill="none" stroke="#e6dfff" strokeWidth="14" strokeLinecap="round" />
      <motion.path d={healthy} fill="none" stroke={`url(#g-${k.code})`} strokeWidth="14" strokeLinecap="round" initial={{ pathLength: play ? 0 : 1 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: ease.out, delay: 0.2 }} />
      <circle cx={mx} cy={my} r="9" fill="#fff" stroke="var(--ink-2)" strokeWidth="3" />
      <text x="100" y="92" textAnchor="middle" fontFamily="var(--f-mono)" fontSize="15" fill="var(--ink-2)">{k.code}</text>
    </svg>
  );
}
export function Benchmarks({ d }: { d: Head & { items: Kpi[]; note: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const off = useMotionOff();
  return (
    <section className="svkpi container [padding-inline:2.4rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-inline:1.2rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="svkpi-t">
      <div className="svkpi__panel [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:3.2rem] [background:var(--soft-bg)] [padding:10rem_calc(var(--gutter)_-_2.4rem)] [@media(max-width:_1099px)]:[padding:6.4rem_2rem] [@media(max-width:_1099px)]:[border-radius:2.4rem]">
        <span className="[position:absolute] [inset:0] [z-index:-1] [background:var(--soft-grain)] [opacity:0.5]" aria-hidden />
        <FoldHead h={d} id="svkpi-t" />
        <div ref={ref} className="svkpi__grid [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.6rem] [margin-top:6.4rem] [@media(max-width:_1399px)]:[grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {d.items.map((k) => (
            <article key={k.code} className="svkpi__card [display:flex] [flex-direction:column] [gap:1.2rem] [padding:2.8rem_2.4rem] [border-radius:2.4rem] [background:#fff] [box-shadow:0_2rem_5rem_-2.4rem_rgba(40,_20,_120,_0.18)]">
              <div className="[padding:0.8rem_1.6rem_0]">{(seen || off) ? <Gauge k={k} play={!off} /> : <svg viewBox="0 0 200 110" aria-hidden />}</div>
              <p className={`${MONO} [color:var(--purple)] [text-align:center]`}>Target: {k.target}</p>
              <h3 className={`${H3} [margin-top:1.2rem]`}>{k.name}</h3>
              <p className={BODY}>{k.means}</p>
              <p className="[margin-top:auto] [padding-top:1.6rem] [border-top:1px_solid_#f1eefb] [font-family:var(--f-mono)] [font-size:max(1.3rem,12px)] [line-height:1.5] [color:#4a4f63]">{k.formula}</p>
              <p className={`${MONO} [color:#8a8fa0]`}>Reported {k.cadence.toLowerCase()}</p>
            </article>
          ))}
        </div>
        <p className="[margin-top:2.4rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">{d.note}</p>
      </div>
    </section>
  );
}

/* ================= Who it's for ================= */
export function WhoFor({ d }: { d: Head & { cards: Who[]; states: string[] } }) {
  const states = d.states.map((s) => getState(s)).filter(Boolean);
  return (
    <section className={`svwho ${SEC}`} aria-labelledby="svwho-t">
      <FoldHead h={d} id="svwho-t" />
      <div className="svwho__cols [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:4rem] [margin-top:7.2rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem] [@media(max-width:_1099px)]:[margin-top:4.8rem]">
        {d.cards.map((c) => (
          <div key={c.title} className="[display:flex] [flex-direction:column] [gap:1.6rem] [padding-top:2.8rem] [border-top:2px_solid_var(--ink-2)]">
            <span className={`${MONO} [color:var(--purple)]`}>{c.size}</span>
            <h3 className={`${H3} [font-size:max(2.8rem,22px)]!`}>{c.title}</h3>
            <p className={BODY}>{c.body}</p>
            <ul className="[display:flex] [flex-direction:column] [gap:1rem] [margin-top:0.8rem]">
              {c.points.map((p) => <li key={p} className="[display:flex] [align-items:center] [gap:1rem] [font-size:max(1.6rem,15px)] [color:var(--ink-2)]"><Check size={16} className="[color:var(--purple)] [flex:none]" aria-hidden />{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="svwho__macs [margin-top:8rem] [@media(max-width:_1099px)]:[margin-top:5.6rem]">
        <p className={`${MONO} [color:#6b6f7c] [margin-bottom:1.6rem]`}>Medicare contractors we bill, by state</p>
        <ul className="[display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {states.map((s) => {
            const mac = s!.facts.find((f) => f.k === 'Medicare')?.title ?? '';
            return (
              <li key={s!.slug}>
                <Link to={`/states/${s!.slug}`} className="[display:flex] [align-items:center] [gap:1.4rem] [padding:1.6rem] [border-radius:1.6rem] [border:1px_solid_#ece8fa] [transition:border-color_0.3s,_background_0.3s] [&:hover]:[border-color:#d9d1fb] [&:hover]:[background:var(--panel)]">
                  <StateFlag abbr={s!.abbr} className="[width:4rem] [flex:none] [border-radius:0.5rem]!" />
                  <span className="[display:flex] [flex-direction:column] [gap:0.2rem] [min-width:0]"><b className="[font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">{s!.name}</b><small className="[font-size:max(1.3rem,12px)] [color:#6b6f7c] [line-height:1.4]">{mac}</small></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ================= Byline ================= */
export function Byline({ b }: { b: { by: string; reviewer: string; updated: string } }) {
  return (
    <div className="svby container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:12rem] [@media(max-width:_1099px)]:[padding-top:8rem] [margin-bottom:-8rem] [@media(max-width:_1099px)]:[margin-bottom:-5rem]">
      <p className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:0.8rem_2.4rem] [font-size:max(1.5rem,14px)] [color:#4a4f63]">
        <span className="[display:inline-flex] [align-items:center] [gap:1rem]"><span className="[display:grid] [place-items:center] [width:3.2rem] [height:3.2rem] [border-radius:50%] [background:var(--lav)] [color:var(--purple)]"><UserCheck size={16} aria-hidden /></span>Written by <b className="[font-weight:500] [color:var(--ink-2)]">{b.by}</b></span>
        <span>Reviewed by <b className="[font-weight:500] [color:var(--ink-2)]">{b.reviewer}</b></span>
        <span>Updated <time dateTime="2026-12-03" className="[font-weight:500] [color:var(--ink-2)]">{b.updated}</time></span>
      </p>
    </div>
  );
}

