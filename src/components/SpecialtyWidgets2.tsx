'use client';
/**
 * Hero signature widgets for the specialty pages added in Dec 2026 (sp-new). Same glass card (Shell) as the originals.
 * Each loops only while on screen; with motion off it shows its end state, so the point still reads.
 */
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { Shell } from './SpecialtyWidgets';
import { useMotionOff } from '../motionPref';

/** Steps k = 0…n-1 while visible; holds the last frame when motion is off. */
function useLoop(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { amount: 0.2 });
  const off = useMotionOff();
  const [k, setK] = useState(n - 1);
  useEffect(() => {
    if (off) { setK(n - 1); return; }
    if (!on) return;
    setK(0);
    const id = setInterval(() => setK((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [on, off, n, ms]);
  return { ref, k };
}

const MONO = '[font-family:var(--f-mono)] [font-size:max(1.1rem,11px)] [color:#636673]';
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/* ---------- Rehab: a patient's yearly Medicare therapy spend crosses the KX threshold ---------- */
function Threshold() {
  const { ref, k } = useLoop(10, 1000); // visits
  const spend = 1960 + k * 90; // year-to-date PT + SLP, illustrative
  const MAX = 3200, T = 2480, MR = 3000;
  const past = spend > T;
  const crossVisit = 7; // first visit over $2,480 (1960 + 6 × 90 = 2500 at k = 6 → visit 7 of the loop)
  return (
    <Shell wref={ref} label="PT + speech, Medicare, 2026" value={usd(spend)} lines={[['GP', 'Physical therapy lines', true], ['GN', 'Speech therapy lines', true], ['KX', past ? `Added from visit ${crossVisit}` : 'Not needed yet', past]]}>
      <div className="sw-kx [position:relative] [padding:3.2rem_0_0.4rem]">
        <div className="sw-kx__track [position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="sw-kx__fill [position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.7s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(spend / MAX) * 100}%` }} />
        </div>
        {[[T, 'KX $2,480'], [MR, 'Review $3,000']].map(([v, l]) => (
          <span key={l} className="sw-kx__mark [position:absolute] [top:0] [bottom:0] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${((v as number) / MAX) * 100}%` }}>
            <small className={`[position:absolute] ${l === 'KX $2,480' ? '[top:0] [translate:-50%_0]' : '[bottom:0] [translate:calc(-100%_-_0.6rem)_0]'} [white-space:nowrap] ${MONO} ${l === 'KX $2,480' && past ? '[color:var(--purple)]!' : ''}`}>{l}</small>
          </span>
        ))}
        <p className={`[margin-top:1.6rem] ${MONO}`}>Visit {k + 1} · {usd(90)} per visit</p>
      </div>
    </Shell>
  );
}

/* ---------- Physical therapy: the 8-minute rule turns total timed minutes into units ---------- */
const PT_CODES: [string, string, number][] = [['97110', 'Ther ex', 24], ['97140', 'Manual', 15], ['97112', 'Neuro re-ed', 8]];
const PT_TOTAL = 47;
function EightMinute() {
  const { ref, k } = useLoop(9, 750);
  const elapsed = Math.min(PT_TOTAL, k * 6);
  const units = elapsed < 8 ? 0 : Math.min(4, Math.floor((elapsed - 8) / 15) + 1);
  const done = elapsed === PT_TOTAL;
  let start = 0;
  return (
    <Shell wref={ref} label="Medicare PT visit · timed codes" value={units} unit={units === 1 ? 'unit' : 'units'} lines={[['97110', '24 min → 2 units', done], ['97140', '15 min → 1 unit', done], ['97112', '8 min → 0, counted in total', done]]}>
      <div className="sw-8m [display:flex] [flex-direction:column] [gap:0.8rem]">
        {PT_CODES.map(([code, label, m]) => {
          const s = start; start += m;
          const f = Math.max(0, Math.min(1, (elapsed - s) / m));
          return (
            <div key={code} className="sw-8m__row [display:grid] [grid-template-columns:auto_minmax(0,_1fr)_3.6em] [align-items:center] [gap:1rem]">
              <code className={`[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [color:var(--purple)] [min-width:5ch]`}>{code}</code>
              <span className="[position:relative] [height:1rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
                <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_linear]" style={{ width: `${f * (m / 24) * 100}%` }} />
              </span>
              <small className={`${MONO} [text-align:right] [font-variant-numeric:tabular-nums]`}>{Math.round(f * m)} min</small>
            </div>
          );
        })}
        <p className="sw-note [margin-top:0.4rem] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)]">Total timed <b>{elapsed} min</b> · 38–52 min bills 3 units</p>
      </div>
    </Shell>
  );
}

/* ---------- Occupational therapy: performance deficits set the evaluation level ---------- */
const OT_AREAS = ['Dressing', 'Bathing', 'Grooming', 'Meal prep', 'Fine motor', 'Balance'];
const OT_FOUND = [0, 1, 4, 5]; // the four deficits this evaluation documents
function Deficits() {
  const { ref, k } = useLoop(7, 900);
  const found = OT_FOUND.slice(0, Math.min(k, 4));
  const level = found.length === 0 ? '—' : found.length < 3 ? '97165' : '97166';
  return (
    <Shell wref={ref} label="OT evaluation · post-stroke" value={level} lines={[['97166', 'Eval, moderate · 4 deficits', found.length === 4], ['97535', 'Self-care training · 23 min', k >= 5], ['GO', 'OT plan of care', true]]}>
      <div className="sw-ot [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:0.6rem]">
        {OT_AREAS.map((a, i) => {
          const hit = found.includes(i);
          return (
            <span key={a} className={`[display:flex] [align-items:center] [justify-content:center] [min-height:4rem] [padding:0.6rem] [border-radius:0.8rem] [border:1px_solid] [font-size:max(1.2rem,12px)] [text-align:center] [transition:background_0.4s,_color_0.4s,_border-color_0.4s] ${hit ? '[background:var(--purple)] [border-color:var(--purple)] [color:#fff]' : '[background:#fff] [border-color:#e6dfff] [color:#575568]'}`}>{a}</span>
          );
        })}
        <p className="sw-note [grid-column:1_/_-1] [margin-top:0.4rem] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]"><b>{found.length}</b> performance deficits · 3–5 is moderate complexity</p>
      </div>
    </Shell>
  );
}

/* ---------- Speech therapy: an untimed code is one unit, however long the session ---------- */
function PerSession() {
  const { ref, k } = useLoop(10, 700);
  const mins = Math.round((k / 9) * 45);
  const wrong = mins < 8 ? 0 : Math.floor((mins - 8) / 15) + 1;
  const done = k === 9;
  return (
    <Shell wref={ref} label="Speech session · articulation" value={1} unit="unit" lines={[['92523', 'Eval: sound + language', true], ['92507', done ? '45 min · 1 unit, per session' : 'Session running', done], ['GN', 'Speech plan of care', true]]}>
      <div className="sw-sp [display:flex] [flex-direction:column] [gap:1rem]">
        <div className="[display:flex] [justify-content:space-between] [align-items:baseline]">
          <span className={MONO}>Session</span>
          <b className="[font-family:var(--f-mono)] [font-size:2.4rem] [font-weight:500] [color:var(--purple)] [font-variant-numeric:tabular-nums]">{mins} min</b>
        </div>
        <span className="[position:relative] [height:1rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_linear]" style={{ width: `${(mins / 45) * 100}%` }} />
        </span>
        <div className="[display:grid] [grid-template-columns:1fr_1fr] [gap:0.6rem] [font-size:max(1.25rem,12px)] [@media(max-width:_480px)]:[grid-template-columns:1fr]">
          <span className="[display:flex] [justify-content:space-between] [gap:0.6rem] [padding:0.8rem_1rem] [border-radius:0.8rem] [background:#fff] [border:1px_solid_#e6dfff] [color:#6b6f7c]">By 15-min units <s className="[font-family:var(--f-mono)] [white-space:nowrap]">{wrong} {wrong === 1 ? 'unit' : 'units'}</s></span>
          <span className="[display:flex] [justify-content:space-between] [gap:0.6rem] [padding:0.8rem_1rem] [border-radius:0.8rem] [background:#f1edff] [color:var(--purple)] [font-weight:600]">Per session <b className="[font-family:var(--f-mono)] [font-weight:600] [white-space:nowrap]">1 unit</b></span>
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Laboratory: a requisition passes five checks before it becomes a claim ---------- */
const REQ_CHECKS = ['Ordering NPI', 'Diagnosis', 'CLIA number', 'ABN on file', 'Z-Code'];
function Requisition() {
  const { ref, k } = useLoop(7, 800);
  const n = Math.min(k, 5);
  return (
    <Shell wref={ref} label="Requisition R-20418 · 3 tests" value={`${n}/5`} unit="checks" lines={[['80053', 'CMP · all 14 analytes', n >= 2], ['87633', 'Respiratory panel · Z-Code', n >= 5], ['36415', 'Venipuncture', true]]}>
      <ul className="sw-req [display:flex] [flex-direction:column] [gap:0.6rem]">
        {REQ_CHECKS.map((c, i) => (
          <li key={c} className={`[display:flex] [align-items:center] [justify-content:space-between] [padding:0.7rem_1rem] [border-radius:0.8rem] [border:1px_solid] [font-size:max(1.25rem,12px)] [transition:background_0.4s,_border-color_0.4s,_color_0.4s] ${i < n ? '[background:#f1edff] [border-color:#d9d0fb] [color:var(--ink-2)]' : '[background:#fff] [border-color:#ece8fa] [color:#6b6f7c]'}`}>
            <span>{c}</span><b className={`[font-family:var(--f-mono)] [font-weight:500] ${i < n ? '[color:var(--purple)]' : ''}`}>{i < n ? '✓ on file' : 'checking'}</b>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- Clinical lab: a panel is billed as a panel only when every analyte ran ---------- */
const CMP = ['Glu', 'BUN', 'Cr', 'Na', 'K', 'Cl', 'CO2', 'Ca', 'TP', 'Alb', 'Bili', 'ALP', 'AST', 'ALT'];
function Panel() {
  const { ref, k } = useLoop(9, 650);
  const n = Math.min(14, k * 2);
  const full = n === 14;
  return (
    <Shell wref={ref} label="Comprehensive metabolic panel" value={full ? '80053' : `${n}/14`} lines={[['80053', full ? 'All 14 ran · bill as panel' : `${n} of 14 · not a panel yet`, full], ['85025', 'CBC with automated diff', true], ['36415', 'Venipuncture', true]]}>
      <div className="sw-cmp [display:grid] [grid-template-columns:repeat(7,_minmax(0,_1fr))] [gap:0.5rem]">
        {CMP.map((a, i) => (
          <span key={a} className={`[display:grid] [place-items:center] [min-height:3.6rem] [border-radius:0.7rem] [font-family:var(--f-mono)] [font-size:max(1.1rem,11px)] [transition:background_0.35s,_color_0.35s] ${i < n ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:#6b6f7c] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>{a}</span>
        ))}
        <p className="sw-note [grid-column:1_/_-1] [margin-top:0.4rem] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{full ? <><b>14 of 14</b> analytes · billed as 80053</> : <>One missing analyte and each test is billed singly</>}</p>
      </div>
    </Shell>
  );
}

/* ---------- Molecular lab: the DEX Z-Code goes on the claim line ---------- */
const ZC = 'ZB7K4';
function ZCode() {
  const { ref, k } = useLoop(9, 600);
  const typed = Math.max(0, Math.min(5, k - 2));
  const done = typed === 5;
  return (
    <Shell wref={ref} label="Molecular claim · line 1" value={done ? 'Accepted' : 'Hold'} lines={[['81479', 'Unlisted molecular test', done], ['Z-Code', 'In the claim line note', done], ['NPI', 'Matches the DEX registration', done]]}>
      <div className="sw-zc [display:flex] [flex-direction:column] [gap:0.8rem]">
        <div className="[display:grid] [grid-template-columns:auto_auto_minmax(0,_1fr)] [gap:0.6rem] [align-items:stretch] [font-size:max(1.2rem,12px)]">
          {[['CPT', '81479'], ['Units', '1']].map(([l, v]) => (
            <span key={l} className="[display:flex] [flex-direction:column] [gap:0.2rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [background:#fff] [box-shadow:inset_0_0_0_1px_#e6dfff]"><small className={MONO}>{l}</small><b className="[font-family:var(--f-mono)] [font-weight:500] [color:var(--ink-2)]">{v}</b></span>
          ))}
          <span className={`[display:flex] [flex-direction:column] [gap:0.2rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [transition:background_0.4s] ${done ? '[background:#f1edff] [box-shadow:inset_0_0_0_1.5px_var(--purple)]' : '[background:#fff] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>
            <small className={MONO}>Z-Code</small>
            <b className="[font-family:var(--f-mono)] [font-weight:500] [color:var(--purple)] [letter-spacing:0.12em]">{ZC.slice(0, typed)}<span className="[color:#d9d0fb]">{'·····'.slice(typed)}</span></b>
          </span>
        </div>
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{done ? <><b>Accepted</b> · Z-Code matched to CPT and NPI</> : <>No Z-Code yet · would return unprocessable</>} <span className={MONO}>(illustrative)</span></p>
      </div>
    </Shell>
  );
}

/* ---------- Toxicology: definitive testing is coded by the drug classes confirmed ---------- */
const CLASSES = ['Opiates', 'Oxycodone', 'Fentanyl', 'Buprenorphine', 'Methadone', 'Benzodiazepines', 'Amphetamines', 'Cocaine', 'Cannabinoids', 'Barbiturates', 'Tramadol', 'Gabapentin'];
function DrugClasses() {
  const { ref, k } = useLoop(11, 600);
  const n = Math.min(9, k);
  const code = n === 0 ? '—' : n <= 7 ? 'G0480' : 'G0481';
  return (
    <Shell wref={ref} label="Definitive testing · ordered classes" value={code} lines={[['80307', 'Presumptive screen · 1 per day', true], [code === '—' ? 'G0480' : code, `${n} classes confirmed`, n === 9], ['SVT', 'Validity testing · included, not billed', true]]}>
      <div className="sw-tox [display:flex] [flex-wrap:wrap] [gap:0.5rem]">
        {CLASSES.map((c, i) => (
          <span key={c} className={`[padding:0.5rem_0.9rem] [border-radius:2rem] [font-size:max(1.15rem,11px)] [transition:background_0.35s,_color_0.35s] ${i < n ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:#6b6f7c] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>{c}</span>
        ))}
        <p className="sw-note [width:100%] [margin-top:0.4rem] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)]"><b>{n}</b> of 9 ordered · 1–7 is G0480, 8–14 is G0481</p>
      </div>
    </Shell>
  );
}

/* ---------- Genetic testing: the specimen waits for the authorization ---------- */
const GATE = ['Order received', 'Criteria met · family history', 'Auth requested · lab benefit manager', 'Approved · 81162 × 1', 'Specimen released to the lab'];
function AuthGate() {
  const { ref, k } = useLoop(7, 900);
  const n = Math.min(5, k);
  return (
    <Shell wref={ref} label="Hereditary cancer panel · BRCA1/2" value={n >= 4 ? 'Approved' : 'Pending'} lines={[['81162', 'Code and units match the auth', n >= 5], ['Hx', 'Personal and family history on file', n >= 2], ['Z-Code', 'Attached where required', n >= 5]]}>
      <ol className="sw-gate [display:flex] [flex-direction:column] [gap:0.5rem]">
        {GATE.map((g, i) => (
          <li key={g} className="[display:flex] [align-items:center] [gap:1rem] [font-size:max(1.25rem,12px)]">
            <i className={`[flex:none] [width:1.4rem] [height:1.4rem] [border-radius:50%] [transition:background_0.35s,_box-shadow_0.35s] ${i < n ? '[background:var(--purple)]' : '[background:#fff] [box-shadow:inset_0_0_0_1.5px_#d9d0fb]'}`} />
            <span className={i < n ? '[color:var(--ink-2)]' : '[color:#6b6f7c]'}>{g}</span>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export const SIGNATURE_NEW: Record<string, () => JSX.Element> = {
  'rehab-billing': Threshold, 'physical-therapy-billing': EightMinute, 'occupational-therapy-billing': Deficits, 'speech-therapy-billing': PerSession,
  'laboratory-billing': Requisition, 'clinical-lab-billing-services': Panel, 'molecular-lab-billing': ZCode,
  'toxicology-lab-billing': DrugClasses, 'genetic-genomic-testing-billing': AuthGate,
};
