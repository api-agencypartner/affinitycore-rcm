'use client';
/**
 * Hero signature widgets for the specialty pages added in Dec 2026 (sp-new). Same glass card (Shell) as the originals.
 * Each loops only while on screen; with motion off it shows its end state, so the point still reads.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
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

/* ---------- Psychology: testing evaluation hours add up from every activity ---------- */
const TEST_ACTS: [string, number][] = [['Integration of results', 60], ['Interpretation', 45], ['Report writing', 60], ['Feedback session', 30]];
function TestingHours() {
  const { ref, k } = useLoop(6, 900);
  const n = Math.min(4, k);
  const mins = TEST_ACTS.slice(0, n).reduce((t, [, m]) => t + m, 0);
  const hours = mins / 60;
  const add = mins >= 91 ? Math.floor((mins - 60 + 29) / 60) : 0; // each additional hour once past its midpoint
  const units = mins >= 31 ? `96130 + ${add} × 96131` : '—';
  return (
    <Shell wref={ref} label="Psychological evaluation · report" value={`${hours.toFixed(2).replace(/\.?0+$/, '')} h`} lines={[['96130', 'Evaluation, first hour', mins >= 31], ['96131', `Each added hour · × ${add}`, n === 4], ['96136', 'Tests given by the psychologist', true]]}>
      <div className="sw-test [display:flex] [flex-direction:column] [gap:0.6rem]"><ul className="[display:flex] [flex-direction:column] [gap:0.6rem]">
        {TEST_ACTS.map(([a, m], i) => (
          <li key={a} className="[display:grid] [grid-template-columns:minmax(0,_1fr)_4.4em] [align-items:center] [gap:1rem] [font-size:max(1.25rem,12px)]">
            <span className="[position:relative] [display:block] [padding:0.7rem_1rem] [border-radius:0.8rem] [overflow:hidden] [background:#fff] [box-shadow:inset_0_0_0_1px_#e6dfff] [color:var(--ink-2)]">
              <i className="[position:absolute] [inset:0_auto_0_0] [background:#ebe5ff] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: i < n ? `${(m / 60) * 100}%` : '0%' }} />
              <span className="[position:relative]">{a}</span>
            </span>
            <small className={`${MONO} [text-align:right] [font-variant-numeric:tabular-nums]`}>{i < n ? `${m} min` : '—'}</small>
          </li>
        ))}
        </ul>
        <p className="sw-note [margin-top:0.2rem] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)]">Bills as <b>{units}</b></p>
      </div>
    </Shell>
  );
}

/* ---------- Substance abuse: a week of daily dosing is one Medicare OTP bundle ---------- */
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function OtpWeek() {
  const { ref, k } = useLoop(9, 700);
  const n = Math.min(7, k);
  const done = n === 7;
  return (
    <Shell wref={ref} label="Medicare OTP · methadone" value={done ? 1 : `${n}/7`} unit={done ? 'claim' : 'days'} lines={[['G2067', 'Weekly bundle, methadone', done], ['Incl.', 'Counseling and drug tests inside it', true], ['Part 2', 'Patient consent on file', true]]}>
      <div className="sw-otp [display:flex] [flex-direction:column] [gap:0.8rem]">
        <div className="[display:grid] [grid-template-columns:repeat(7,_minmax(0,_1fr))] [gap:0.5rem]">
          {WEEK.map((d, i) => (
            <span key={d} className={`[display:flex] [flex-direction:column] [align-items:center] [gap:0.4rem] [padding:0.8rem_0] [border-radius:0.8rem] [font-size:max(1.1rem,11px)] [transition:background_0.35s,_color_0.35s] ${i < n ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:#6b6f7c] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>
              <b className="[font-weight:500]">{d}</b><i className={`[width:0.6rem] [height:0.6rem] [border-radius:50%] ${i < n ? '[background:#fff]' : '[background:#d9d0fb]'}`} />
            </span>
          ))}
        </div>
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{done ? <><b>7 dosing days</b> · billed as one weekly bundle</> : <>Daily dosing, counseling and tests roll into one weekly claim</>}</p>
      </div>
    </Shell>
  );
}

/* ---------- ABA: units used against the week's authorization, by code ---------- */
const ABA_AUTH: [string, string, number, number][] = [['97153', 'RBT treatment', 80, 62], ['97155', 'BCBA protocol', 12, 9], ['97156', 'Family guidance', 4, 2]];
function AbaUnits() {
  const { ref, k } = useLoop(8, 750);
  const f = Math.min(1, k / 6);
  const left = ABA_AUTH.reduce((t, [, , a, u]) => t + a - Math.round(u * f), 0);
  return (
    <Shell wref={ref} label="Client J.R. · this week" value={left} unit="left" lines={[['97153', `${Math.round(62 * f)} of 80 units`, f === 1], ['97155', 'No overlap with RBT minutes', f === 1], ['HN', 'Credential modifier set', true]]}>
      <div className="sw-aba [display:flex] [flex-direction:column] [gap:0.8rem]">
        {ABA_AUTH.map(([c, l, a, u]) => {
          const used = Math.round(u * f);
          return (
            <div key={c} className="[display:grid] [grid-template-columns:auto_minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [font-size:max(1.2rem,12px)]">
              <code className="[font-family:var(--f-mono)] [color:var(--purple)] [min-width:5ch]">{c}</code>
              <span className="[position:relative] [height:1rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]" role="img" aria-label={`${l}: ${used} of ${a} units`}>
                <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(used / a) * 100}%` }} />
              </span>
              <small className={`${MONO} [font-variant-numeric:tabular-nums] [white-space:nowrap]`}>{used}/{a}</small>
            </div>
          );
        })}
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568]">Sessions past the authorization are flagged before they’re scheduled</p>
      </div>
    </Shell>
  );
}

/* ---------- IOP & PHP: weekly hours against the 9-hour and 20-hour minimums ---------- */
const PHP_DAYS: [string, number][] = [['Mon', 6], ['Tue', 5], ['Wed', 6], ['Thu', 4], ['Fri', 3]];
function ProgramWeek() {
  const { ref, k } = useLoop(7, 850);
  const n = Math.min(5, k);
  const hrs = PHP_DAYS.slice(0, n).reduce((t, [, h]) => t + h, 0);
  const MAX = 26;
  const level = hrs >= 20 ? 'PHP' : hrs >= 9 ? 'IOP' : '—';
  return (
    <Shell wref={ref} label="Patient week · day program" value={`${hrs} h`} unit={level === '—' ? undefined : level} lines={[['CC 41', 'Partial hospitalization claim', hrs >= 20], ['Cert', 'Physician certification current', true], ['Plan', 'Individual plan of care on file', true]]}>
      <div className="sw-php [position:relative] [padding:2.8rem_0_2.6rem]">
        <div className="[display:flex] [height:1.4rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden] [gap:2px]">
          {PHP_DAYS.map(([d, h], i) => (
            <i key={d} className="[display:block] [height:100%] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: i < n ? `${(h / MAX) * 100}%` : '0%' }} />
          ))}
        </div>
        {[[9, 'IOP 9 h'], [20, 'PHP 20 h']].map(([v, l]) => (
          <span key={l} className="[position:absolute] [top:0] [bottom:0] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${((v as number) / MAX) * 100}%` }}>
            <small className={`[position:absolute] [top:0] [translate:-50%_0] [white-space:nowrap] ${MONO} ${hrs >= (v as number) ? '[color:var(--purple)]!' : ''}`}>{l}</small>
          </span>
        ))}
        <p className={`[position:absolute] [left:0] [bottom:0] ${MONO}`}>{n ? `${n} program ${n === 1 ? 'day' : 'days'} this week` : 'Week starting'}</p>
      </div>
    </Shell>
  );
}

/* ---------- Primary care: one visit note sorts into a preventive line, a problem line and G2211 ---------- */
const PC_ITEMS: [string, string, string][] = [['Annual physical, age 52', '99396', 'Preventive'], ['BP up · med changed', '99214-25', 'Problem visit'], ['Ongoing PCP relationship', 'G2211', 'Complexity add-on']];
function SameDay() {
  const { ref, k } = useLoop(6, 900);
  const n = Math.min(3, k);
  return (
    <Shell wref={ref} label="One appointment · 9:40 AM" value={n} unit={n === 1 ? 'line' : 'lines'} lines={[['25', 'Problem visit split from the physical', n >= 2], ['G2211', 'Allowed with 25 alongside preventive', n === 3], ['Elig', 'Physical covered this year', true]]}>
      <ul className="sw-pc [display:flex] [flex-direction:column] [gap:0.6rem]">
        {PC_ITEMS.map(([t, c, l], i) => (
          <li key={c} className={`[display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.8rem_1rem] [border-radius:0.8rem] [font-size:max(1.25rem,12px)] [transition:background_0.4s,_box-shadow_0.4s] ${i < n ? '[background:#fff] [box-shadow:inset_0_0_0_1px_#cfc2ff]' : '[background:#f6f3ff] [box-shadow:inset_0_0_0_1px_#ece6ff]'}`}>
            <span className="[min-width:0]"><span className="[display:block] [color:var(--ink-2)]">{t}</span><small className={MONO}>{l}</small></span>
            <code className={`[font-family:var(--f-mono)] [white-space:nowrap] [transition:color_0.4s] ${i < n ? '[color:var(--purple)]' : '[color:#6b6f7c]'}`}>{i < n ? c : '—'}</code>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- Family practice: the patient's age picks the preventive code and the vaccine admin codes ---------- */
const AGES: [number, string, string][] = [[2, '99392', '90460 + 90461'], [8, '99393', '90460 + 90461'], [15, '99394', '90460 + 90461'], [28, '99395', '90471 + 90472'], [52, '99396', '90471 + 90472'], [70, 'G0439', '90471']];
function AgeBands() {
  const { ref, k } = useLoop(AGES.length, 1100);
  const [age, prev, vax] = AGES[k];
  const kid = age <= 18;
  return (
    <Shell wref={ref} label={kid ? 'Well-child visit' : age >= 65 ? 'Medicare wellness visit' : 'Adult physical'} value={age} unit="yrs" lines={[[prev, age >= 65 ? 'AWV, not a physical, for Medicare' : 'Preventive code for this age', true], [kid ? '90460' : '90471', kid ? 'Vaccine admin with counseling, 0–18' : 'Vaccine admin, no counseling code', true], ['VFC', kid ? 'Admin only for VFC stock' : 'Not applicable', kid]]}>
      <div className="sw-age [display:flex] [flex-direction:column] [gap:1rem]">
        <div className="[position:relative] [display:grid] [grid-template-columns:repeat(6,_minmax(0,_1fr))] [gap:0.4rem]">
          {AGES.map(([a], i) => (
            <span key={a} className={`[display:grid] [place-items:center] [padding:0.8rem_0] [border-radius:0.8rem] [font-size:max(1.15rem,11px)] [font-variant-numeric:tabular-nums] [transition:background_0.35s,_color_0.35s] ${i === k ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:#6b6f7c] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>{a}</span>
          ))}
        </div>
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)] [&_b]:[font-weight:500]">Bills as <b>{prev}</b> · vaccines <b>{vax}</b></p>
      </div>
    </Shell>
  );
}

/* ---------- Geriatrics: the TCM clock from discharge to the face-to-face visit ---------- */
const TCM_EVENTS: [number, string][] = [[0, 'Discharged'], [6, 'Seen · day 6']];
function TcmClock() {
  const { ref, k } = useLoop(9, 700);
  const day = Math.min(14, k * 2);
  const seen = day >= 6;
  return (
    <Shell wref={ref} label="Transitional care · Mrs. L." value={`Day ${day}`} lines={[['2 bd', 'Contact within two business days', day >= 1], ['7 d', 'Seen within 7 days, high complexity', seen], ['99496', seen ? 'TCM billed at the visit' : 'Waiting for the visit', seen]]}>
      <div className="sw-tcm [position:relative] [padding:2.6rem_0_2.8rem]">
        <div className="[position:relative] [height:1rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(day / 14) * 100}%` }} />
        </div>
        {[[7, '7 days'], [14, '14 days']].map(([v, l]) => (
          <span key={l} className="[position:absolute] [top:0] [bottom:2.8rem] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${((v as number) / 14) * 100}%` }}>
            <small className={`[position:absolute] [top:0] ${v === 14 ? '[translate:-100%_0]' : '[translate:-50%_0]'} [white-space:nowrap] ${MONO}`}>{l}</small>
          </span>
        ))}
        {TCM_EVENTS.map(([d, l], i) => (
          <span key={l} className={`[position:absolute] [bottom:0] [white-space:nowrap] [transition:opacity_0.4s] ${MONO} ${day >= d ? '[opacity:1] [color:var(--purple)]!' : '[opacity:0]'}`} style={{ left: `${(d / 14) * 100}%`, translate: i === 0 ? '0 0' : '-50% 0' }} aria-hidden={day < d}>{l}</span>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- CCM: staff minutes add up through the month and cross each billing threshold ---------- */
function CcmMinutes() {
  const { ref, k } = useLoop(9, 750);
  const mins = Math.min(47, k * 6);
  const adds = mins >= 60 ? 2 : mins >= 40 ? 1 : 0;
  const code = mins < 20 ? 'Not billable yet' : adds ? `99490 + 99439${adds > 1 ? ' × 2' : ''}` : '99490';
  return (
    <Shell wref={ref} label="CCM · November · R. Diaz" value={`${mins}`} unit="min" lines={[['99490', 'First 20 minutes of staff time', mins >= 20], ['99439', 'Each additional 20 minutes', mins >= 40], ['Consent', 'Documented, care plan on file', true]]}>
      <div className="sw-ccm [position:relative] [padding:2.6rem_0_2.6rem]">
        <div className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(mins / 60) * 100}%` }} />
        </div>
        {[20, 40, 60].map((v) => (
          <span key={v} className="[position:absolute] [top:0] [bottom:2.6rem] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${(v / 60) * 100}%` }}>
            <small className={`[position:absolute] [top:0] ${v === 60 ? '[translate:-100%_0]' : '[translate:-50%_0]'} [white-space:nowrap] ${MONO} ${mins >= v ? '[color:var(--purple)]!' : ''}`}>{v} min</small>
          </span>
        ))}
        <p className="sw-note [position:absolute] [left:0] [bottom:0] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)] [&_b]:[font-weight:500]">Bills as <b>{code}</b></p>
      </div>
    </Shell>
  );
}

/* ---------- Telehealth: the same video visit becomes a different claim line for each payer ---------- */
const TELE_ROWS: [string, string, string][] = [['Medicare · video, home', '99214', 'POS 10'], ['Medicare · audio-only', '99214-93', 'POS 10'], ['Plan A · new codes', '98006', 'POS 10'], ['Plan B · E/M + 95', '99214-95', 'POS 02']];
function PayerLines() {
  const { ref, k } = useLoop(TELE_ROWS.length + 1, 1000);
  const n = Math.min(TELE_ROWS.length, k + 1);
  return (
    <Shell wref={ref} label="Established visit · moderate MDM" value={n} unit={n === 1 ? 'payer' : 'payers'} lines={[['POS', 'Where the patient was, not the doctor', true], ['93', 'Audio-only flagged', n >= 2], ['98000s', 'Never sent to Medicare', true]]}>
      <ul className="sw-tele [display:flex] [flex-direction:column] [gap:0.5rem]">
        {TELE_ROWS.map(([p, c, pos], i) => (
          <li key={p} className={`[display:grid] [grid-template-columns:minmax(0,_1fr)_auto_auto] [align-items:center] [gap:1rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [font-size:max(1.2rem,12px)] [transition:opacity_0.4s,_box-shadow_0.4s] ${i < n ? '[opacity:1] [background:#fff] [box-shadow:inset_0_0_0_1px_#cfc2ff]' : '[opacity:0.45] [background:#f6f3ff]'}`}>
            <span className="[color:var(--ink-2)] [min-width:0]">{p}</span>
            <code className="[font-family:var(--f-mono)] [color:var(--purple)] [white-space:nowrap]">{c}</code>
            <small className={`${MONO} [white-space:nowrap]`}>{pos}</small>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- FQHC: a visit's service lines roll up into one PPS encounter ---------- */
const FQ_LINES: [string, string, number][] = [['99214', 'Office visit', 210], ['G2211', 'Complexity add-on', 18], ['90471', 'Vaccine admin', 28], ['81002', 'Urinalysis', 12]];
function Encounter() {
  const { ref, k } = useLoop(7, 850);
  const n = Math.min(4, k);
  const done = k >= 5;
  const total = FQ_LINES.slice(0, n).reduce((t, [, , c]) => t + c, 0);
  return (
    <Shell wref={ref} label="Medicare · TOB 771" value={done ? 1 : n} unit={done ? 'encounter' : n === 1 ? 'line' : 'lines'} lines={[['G0467', 'Payment code, established patient', done], ['QV', 'Qualifying visit 99214 on the claim', n >= 1], ['PPS', '$207.72 base, adjusted by location', done]]}>
      <div className="sw-fq [display:flex] [flex-direction:column] [gap:0.5rem]">
        <ul className="[display:flex] [flex-direction:column] [gap:0.4rem]">
          {FQ_LINES.map(([c, l, chg], i) => (
            <li key={c} className={`[display:grid] [grid-template-columns:6ch_minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.5rem_1rem] [border-radius:0.6rem] [font-size:max(1.2rem,12px)] [transition:opacity_0.4s] ${i < n ? '[opacity:1] [background:#fff]' : '[opacity:0.4] [background:#f6f3ff]'}`}>
              <code className="[font-family:var(--f-mono)] [color:var(--purple)]">{c}</code><span className="[color:var(--ink-2)] [min-width:0]">{l}</span><small className={`${MONO} [font-variant-numeric:tabular-nums]`}>{usd(chg)}</small>
            </li>
          ))}
        </ul>
        <p className={`sw-note [display:flex] [justify-content:space-between] [gap:1rem] [padding:0.8rem_1rem] [border-radius:0.8rem] [font-size:max(1.3rem,13px)] [transition:background_0.4s,_color_0.4s] ${done ? '[background:var(--purple)] [color:#fff]' : '[background:#ece6ff] [color:#575568]'}`}>
          <span>{done ? 'One encounter · G0467' : 'Charges on the claim'}</span><b className="[font-family:var(--f-mono)] [font-weight:500] [font-variant-numeric:tabular-nums]">{usd(total)}</b>
        </p>
      </div>
    </Shell>
  );
}

/* ---------- Home health: visits in a 30-day period against the LUPA line ---------- */
const HH_VISITS = [2, 5, 9, 13, 17, 23];
function LupaLine() {
  const { ref, k } = useLoop(8, 800);
  const n = Math.min(HH_VISITS.length, k);
  const T = 4;
  const clear = n >= T;
  return (
    <Shell wref={ref} label="30-day period · HIPPS 2HC21" value={n} unit={n === 1 ? 'visit' : 'visits'} lines={[['NOA', 'Filed on day 2', true], ['LUPA', clear ? 'Threshold met · full period' : `${T - n} more to clear the line`, clear], ['485', 'Plan of care signed', n === HH_VISITS.length]]}>
      <div className="sw-hh [position:relative] [padding:2.6rem_0_2.6rem]">
        <div className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff]">
          {HH_VISITS.map((d, i) => (
            <i key={d} className={`[position:absolute] [top:50%] [width:1.4rem] [height:1.4rem] [border-radius:50%] [translate:-50%_-50%] [border:2px_solid_#fff] [transition:background_0.35s,_scale_0.35s] ${i < n ? '[background:var(--purple)] [scale:1]' : '[background:#d9d0fb] [scale:0.7]'}`} style={{ left: `${(d / 30) * 100}%` }} />
          ))}
        </div>
        {[[0, 'Day 1'], [30, 'Day 30']].map(([v, l]) => (
          <small key={l} className={`[position:absolute] [top:0] ${v ? '[right:0]' : '[left:0]'} ${MONO}`}>{l}</small>
        ))}
        <p className="sw-note [position:absolute] [left:0] [bottom:0] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{clear ? <><b>{n} of {T}+</b> visits · paid as a full period</> : <><b>{n} of {T}</b> visits · would pay per visit</>}</p>
      </div>
    </Shell>
  );
}

/* ---------- Nursing home: a Medicaid month is room and board minus the resident's liability ---------- */
function Liability() {
  const { ref, k } = useLoop(6, 900);
  const RATE = 245, DAYS = 30, LIAB = 1240;
  const days = Math.min(DAYS, k * 8);
  const gross = days * RATE;
  const done = k >= 4;
  const rows: [string, string, string, boolean][] = [['0120', `Room and board × ${days}`, usd(gross), true], ['VC 31', 'Patient liability', `−${usd(LIAB)}`, done], ['Medicaid', 'Pays the rest', usd(gross - LIAB), done]];
  return (
    <Shell wref={ref} label="Resident E.M. · November" value={done ? usd(gross - LIAB) : `${days} d`} lines={[['Elig', 'Medicaid approved, level of care on file', true], ['VC 31', 'Liability matches the state notice', done], ['Bed hold', 'No leave days this month', true]]}>
      <ul className="sw-nh [display:flex] [flex-direction:column] [gap:0.5rem]">
        {rows.map(([c, l, v, on], i) => (
          <li key={c} className={`[display:grid] [grid-template-columns:8.5ch_minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [font-size:max(1.25rem,12px)] [transition:opacity_0.4s,_background_0.4s,_color_0.4s] ${!on ? '[opacity:0.4] [background:#f6f3ff]' : i === 2 ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>
            <code className={`[font-family:var(--f-mono)] ${i === 2 && on ? '' : '[color:var(--purple)]'}`}>{c}</code><span className={`[min-width:0] ${i === 2 && on ? '' : '[color:var(--ink-2)]'}`}>{l}</span><b className="[font-family:var(--f-mono)] [font-weight:500] [font-variant-numeric:tabular-nums]">{v}</b>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- SNF: benefit days in a Part A stay, with coinsurance from day 21 ---------- */
function BenefitDays() {
  const { ref, k } = useLoop(8, 800);
  const day = Math.min(42, 1 + k * 6);
  const coins = day > 20;
  return (
    <Shell wref={ref} label="Part A stay · after 4 inpatient days" value={`Day ${day}`} lines={[['3-day', 'Qualifying stay confirmed', true], ['HIPPS', 'Matches the accepted 5-day MDS', true], ['Coins', coins ? `${day - 20} days billed to the supplement` : 'Starts on day 21', coins]]}>
      <div className="sw-snf [position:relative] [padding:2.6rem_0_2.6rem]">
        <div className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(day / 100) * 100}%` }} />
        </div>
        {[[20, 'Day 21'], [100, 'Day 100']].map(([v, l]) => (
          <span key={l} className="[position:absolute] [top:0] [bottom:2.6rem] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${((v as number) / 100) * 100}%` }}>
            <small className={`[position:absolute] [top:0] ${v === 100 ? '[translate:-100%_0]' : '[translate:-50%_0]'} [white-space:nowrap] ${MONO} ${v === 20 && coins ? '[color:var(--purple)]!' : ''}`}>{l}</small>
          </span>
        ))}
        <p className="sw-note [position:absolute] [left:0] [bottom:0] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{coins ? <><b>Coinsurance days</b> · billed to the secondary</> : <>Medicare pays in full through day 20</>}</p>
      </div>
    </Shell>
  );
}

/* ---------- Hospice: routine home care steps down after day 60 ---------- */
function RhcTiers() {
  const { ref, k } = useLoop(9, 750);
  const day = Math.min(84, 12 + k * 9);
  const high = day <= 60;
  return (
    <Shell wref={ref} label="Routine home care · FY 2027" value={high ? '$236.35' : '$186.35'} unit="/ day" lines={[['NOE', 'Filed within five days', true], ['0651', `Day ${day} of the election`, true], ['F2F', 'Due before benefit period 3', false]]}>
      <div className="sw-rhc [position:relative] [padding:2.6rem_0_2.6rem]">
        <div className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(day / 90) * 100}%` }} />
        </div>
        <span className="[position:absolute] [top:0] [bottom:2.6rem] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${(60 / 90) * 100}%` }}>
          <small className={`[position:absolute] [top:0] [translate:-50%_0] [white-space:nowrap] ${MONO} ${!high ? '[color:var(--purple)]!' : ''}`}>Day 61</small>
        </span>
        <p className="sw-note [position:absolute] [left:0] [bottom:0] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{high ? <><b>Days 1–60</b> · higher daily rate</> : <><b>Day 61 on</b> · lower daily rate</>}</p>
      </div>
    </Shell>
  );
}

/* ---------- Palliative care: hospice status decides the modifier ---------- */
const PAL_CASES: [string, string, string][] = [['Not on hospice', '99350', 'Billed as usual'], ['On hospice · our MD is attending · related', '99350-GV', 'Paid outside the hospice'], ['On hospice · unrelated problem', '99350-GW', 'Paid outside the hospice']];
function GvGw() {
  const { ref, k } = useLoop(PAL_CASES.length, 1400);
  return (
    <Shell wref={ref} label="Home visit · 75 minutes" value={PAL_CASES[k][1].split('-')[1] ?? '—'} lines={[['Status', 'Hospice election checked first', true], ['GV', 'Attending, related to terminal condition', k === 1], ['GW', 'Unrelated to terminal condition', k === 2]]}>
      <ul className="sw-pal [display:flex] [flex-direction:column] [gap:0.5rem]">
        {PAL_CASES.map(([c, code, l], i) => (
          <li key={c} className={`[display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [font-size:max(1.2rem,12px)] [transition:background_0.4s,_box-shadow_0.4s,_opacity_0.4s] ${i === k ? '[background:#fff] [box-shadow:inset_0_0_0_1.5px_var(--purple)]' : '[background:#f6f3ff] [opacity:0.8]'}`}>
            <span className="[min-width:0]"><span className="[display:block] [color:var(--ink-2)]">{c}</span><small className={MONO}>{l}</small></span>
            <code className="[font-family:var(--f-mono)] [color:var(--purple)] [white-space:nowrap]">{code}</code>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- Shared: rows that light up one by one (code, label, value) ---------- */
function Rows({ rows, n, hi }: { rows: [string, string, string][]; n: number; hi?: number }) {
  return (
    <ul className="sw-rows [display:flex] [flex-direction:column] [gap:0.5rem]">
      {rows.map(([c, l, v], i) => (
        <li key={c + l} className={`[display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [font-size:max(1.2rem,12px)] [transition:opacity_0.4s,_background_0.4s,_color_0.4s,_box-shadow_0.4s] ${i >= n ? '[opacity:0.45] [background:#f6f3ff]' : i === hi ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>
          <span className="[min-width:0]"><code className={`[font-family:var(--f-mono)] [margin-right:0.8rem] ${i === hi && i < n ? '' : '[color:var(--purple)]'}`}>{c}</code><span className={i === hi && i < n ? '' : '[color:var(--ink-2)]'}>{l}</span></span>
          <b className="[font-family:var(--f-mono)] [font-weight:500] [font-variant-numeric:tabular-nums] [white-space:nowrap]">{i < n ? v : '—'}</b>
        </li>
      ))}
    </ul>
  );
}

/* ---------- General surgery: what happens inside a 90-day global ---------- */
const GLOBAL_EV: [number, string, string][] = [[0, '47562', 'Surgery'], [12, '99024', 'Post-op, bundled'], [41, '99213-24', 'Unrelated visit'], [63, '-78', 'Return to OR']];
function GlobalClock() {
  const { ref, k } = useLoop(9, 750);
  const day = Math.min(90, k * 12);
  const n = GLOBAL_EV.filter(([d]) => d <= day).length;
  return (
    <Shell wref={ref} label="Lap chole · 90-day global" value={`Day ${day}`} lines={[['-57', 'Decision visit billed the day before', true], ['99024', 'Routine post-op care, no charge', n >= 2], ['-24 / -78', 'Outside care billed separately', n >= 3]]}>
      <div className="sw-glob [display:flex] [flex-direction:column] [gap:1rem]">
        <div className="[position:relative] [height:1rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(day / 90) * 100}%` }} />
        </div>
        <Rows rows={GLOBAL_EV.map(([d, c, l]) => [c, l, `day ${d}`])} n={n} />
      </div>
    </Shell>
  );
}

/* ---------- Thoracic: multiple procedures ranked, add-on paid in full ---------- */
function MultiProc() {
  const { ref, k } = useLoop(5, 1000);
  const n = Math.min(3, k + 1);
  return (
    <Shell wref={ref} label="One case · ranked by value" value={n} unit={n === 1 ? 'line' : 'lines'} lines={[['1st', 'Highest-value procedure at 100%', true], ['-51', 'Next procedures at 50%', n >= 2], ['Add-on', 'Exempt from the reduction', n === 3]]}>
      <Rows rows={[['32663', 'VATS lobectomy', '100%'], ['31652-51', 'EBUS bronchoscopy', '50%'], ['32674', 'Node dissection, add-on', '100%']]} n={n} hi={n === 3 ? 2 : undefined} />
    </Shell>
  );
}

/* ---------- Plastic surgery: criteria decide covered vs self-pay ---------- */
const PS_CRIT = ['Photos, front and side', 'Est. grams over the plan’s table', 'Symptoms for 6+ months', 'Conservative care tried'];
function CoverCheck() {
  const { ref, k } = useLoop(7, 800);
  const n = Math.min(4, k);
  const ok = n === 4;
  return (
    <Shell wref={ref} label="Breast reduction · prior auth" value={ok ? 'Covered' : `${n}/4`} lines={[['19318', 'Reduction, billed to the plan', ok], ['Lipo', 'Cosmetic part, self-pay estimate', ok], ['WHCRA', 'Not needed for this case', false]]}>
      <ul className="sw-ps [display:flex] [flex-direction:column] [gap:0.5rem]">
        {PS_CRIT.map((c, i) => (
          <li key={c} className={`[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.25rem,12px)] [transition:color_0.4s] ${i < n ? '[color:var(--ink-2)]' : '[color:#6b6f7c]'}`}>
            <i className={`[flex:none] [display:grid] [place-items:center] [width:1.8rem] [height:1.8rem] [border-radius:50%] [font-style:normal] [font-size:1.1rem] [transition:background_0.35s,_color_0.35s] ${i < n ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [box-shadow:inset_0_0_0_1px_#d9d0fb] [color:transparent]'}`} aria-hidden>✓</i>{c}
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- Neurosurgery: two co-surgeons, each paid 62.5% ---------- */
function CoSurgeons() {
  const { ref, k } = useLoop(5, 1000);
  const f = Math.min(1, k / 3);
  const pct = Math.round(62.5 * f * 10) / 10;
  return (
    <Shell wref={ref} label="Co-surgery · 22558 + 22585" value={`${pct}%`} unit="each" lines={[['-62', 'Both surgeons bill the same codes', true], ['Notes', 'Each documents their own part', f === 1], ['Ind. 1/2', 'Co-surgery allowed for these codes', true]]}>
      <div className="sw-co [display:flex] [flex-direction:column] [gap:0.8rem]">
        {['Neurosurgeon · fusion', 'Spine approach surgeon · exposure'].map((l) => (
          <div key={l} className="[display:flex] [flex-direction:column] [gap:0.4rem] [font-size:max(1.2rem,12px)]">
            <span className="[color:var(--ink-2)]">{l}</span>
            <span className="[position:relative] [height:1rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]" role="img" aria-label={`${l}: ${pct}% of the fee`}>
              <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${pct}%` }} />
            </span>
          </div>
        ))}
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568]">Together 125% of one surgeon’s fee</p>
      </div>
    </Shell>
  );
}

/* ---------- Vascular: duplex reflux time crosses the policy line ---------- */
function Reflux() {
  const { ref, k } = useLoop(8, 750);
  const ms = Math.min(1200, k * 200);
  const MAX = 1400;
  const ok = ms > 500;
  return (
    <Shell wref={ref} label="Venous duplex · right GSV" value={`${ms}`} unit="ms" lines={[['93970', 'Duplex, complete bilateral', true], ['Comp.', '12 weeks of compression on file', true], ['36475', ok ? 'Ablation meets the criteria' : 'Not yet supported', ok]]}>
      <div className="sw-vein [position:relative] [padding:2.6rem_0_2.6rem]">
        <div className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
          <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${(ms / MAX) * 100}%` }} />
        </div>
        <span className="[position:absolute] [top:0] [bottom:2.6rem] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${(500 / MAX) * 100}%` }}>
          <small className={`[position:absolute] [top:0] [translate:-50%_0] [white-space:nowrap] ${MONO} ${ok ? '[color:var(--purple)]!' : ''}`}>500 ms</small>
        </span>
        <p className="sw-note [position:absolute] [left:0] [bottom:0] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{ok ? <><b>Reflux confirmed</b> · meets policy</> : <>Reflux time on duplex</>}</p>
      </div>
    </Shell>
  );
}

/* ---------- Sports medicine: dose in mg becomes HCPCS units ---------- */
function DrugUnits() {
  const { ref, k } = useLoop(6, 850);
  const mg = Math.min(40, k * 10);
  const u = mg / 10;
  return (
    <Shell wref={ref} label="Knee injection · Kenalog" value={u} unit={u === 1 ? 'unit' : 'units'} lines={[['20611', 'Injection with ultrasound, image saved', true], ['J3301', 'Triamcinolone, per 10 mg', true], ['NDC', 'Drug code and quantity on the claim', true]]}>
      <div className="sw-drug [display:flex] [flex-direction:column] [gap:1rem]">
        <div className="[display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:0.5rem]">
          {[10, 20, 30, 40].map((v) => (
            <span key={v} className={`[display:grid] [place-items:center] [padding:1rem_0] [border-radius:0.8rem] [font-size:max(1.2rem,12px)] [font-variant-numeric:tabular-nums] [transition:background_0.35s,_color_0.35s] ${v <= mg ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:#6b6f7c] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>{v} mg</span>
          ))}
        </div>
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)] [&_b]:[font-weight:500]">{mg} mg given · bills as <b>J3301 × {u}</b></p>
      </div>
    </Shell>
  );
}

/* ---------- Traumatology: how the injury happened decides who pays first ---------- */
const TR_CASES: [string, string, string][] = [['Car accident', 'Auto PIP / MedPay', 'Health plan second'], ['Hurt at work', 'Workers’ comp', 'Comp only'], ['Fall at home', 'Health plan', 'As usual']];
function WhoPays() {
  const { ref, k } = useLoop(TR_CASES.length, 1500);
  return (
    <Shell wref={ref} label="Hip fracture · 27245" value={TR_CASES[k][0].split(' ')[0]} lines={[['COB', 'Injury cause asked at registration', true], ['Claim #', k === 2 ? 'Not needed' : 'Carrier claim number on file', k !== 2], ['-57', 'ED decision visit billed', true]]}>
      <ul className="sw-who [display:flex] [flex-direction:column] [gap:0.5rem]">
        {TR_CASES.map(([c, p, n], i) => (
          <li key={c} className={`[display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [font-size:max(1.2rem,12px)] [transition:background_0.4s,_box-shadow_0.4s,_opacity_0.4s] ${i === k ? '[background:#fff] [box-shadow:inset_0_0_0_1.5px_var(--purple)]' : '[background:#f6f3ff] [opacity:0.8]'}`}>
            <span className="[min-width:0]"><span className="[display:block] [color:var(--ink-2)]">{c}</span><small className={MONO}>{n}</small></span>
            <b className="[font-weight:500] [color:var(--purple)] [white-space:nowrap]">{p}</b>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- Spine: a 3-level ACDF builds a stack of codes ---------- */
const ACDF: [string, string, string][] = [['22551', 'ACDF, first interspace · C4–5', '× 1'], ['22552', 'Each added interspace · C5–6, C6–7', '× 2'], ['22853', 'Interbody device, per interspace', '× 3'], ['22846', 'Plate C4–C7 · 4 segments', '× 1'], ['20930', 'Allograft, morselized', '× 1']];
function AcdfStack() {
  const { ref, k } = useLoop(7, 800);
  const n = Math.min(ACDF.length, k + 1);
  return (
    <Shell wref={ref} label="3-level ACDF · C4–C7" value={n} unit={n === 1 ? 'code' : 'codes'} lines={[['Auth', 'Levels match the approval', true], ['Add-ons', 'No 51 on level add-ons', n >= 2], ['NCCI', 'Checked level by level', n === ACDF.length]]}>
      <Rows rows={ACDF} n={n} />
    </Shell>
  );
}

/* ---------- Shared: a value filling a bar against one or two dashed thresholds, with a one-line caption ---------- */
function Meter({ v, max, marks, caption }: { v: number; max: number; marks: [number, string][]; caption: ReactNode }) {
  return (
    <div className="sw-meter [position:relative] [padding:2.6rem_0_2.6rem]">
      <div className="[position:relative] [height:1.2rem] [border-radius:1rem] [background:#ece6ff] [overflow:hidden]">
        <i className="[position:absolute] [inset:0_auto_0_0] [border-radius:inherit] [background:var(--grad-x)] [transition:width_0.6s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${Math.min(100, (v / max) * 100)}%` }} />
      </div>
      {marks.map(([m, l]) => (
        <span key={l} className="[position:absolute] [top:0] [bottom:2.6rem] [width:0] [border-left:1.5px_dashed_#b7a3ff]" style={{ left: `${(m / max) * 100}%` }}>
          <small className={`[position:absolute] [top:0] ${m / max > 0.85 ? '[translate:-100%_0]' : '[translate:-50%_0]'} [white-space:nowrap] ${MONO} ${v >= m ? '[color:var(--purple)]!' : ''}`}>{l}</small>
        </span>
      ))}
      <p className="sw-note [position:absolute] [left:0] [bottom:0] [white-space:nowrap] [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)]">{caption}</p>
    </div>
  );
}

/* ---------- Hepatology: an elastography reading lands in a fibrosis band ---------- */
function Elasto() {
  const { ref, k } = useLoop(8, 750);
  const kpa = Math.min(11.2, Math.round(k * 1.6 * 10) / 10);
  const band = kpa >= 12.5 ? 'F4' : kpa >= 8 ? 'F2–F3' : 'F0–F1';
  return (
    <Shell wref={ref} label="Transient elastography · 91200" value={kpa.toFixed(1)} unit="kPa" lines={[['91200', 'Result recorded in the note', true], ['K75.81', 'Diagnosis with stage', kpa >= 8], ['Auth', 'Stage attached to the drug request', kpa >= 8]]}>
      <Meter v={kpa} max={20} marks={[[8, '8 kPa'], [12.5, '12.5']]} caption={<><b>{band}</b> · illustrative cut-offs</>} />
    </Shell>
  );
}

/* ---------- Pulmonology: a PFT panel, with spirometry bundled into 94060 ---------- */
function PftStack() {
  const { ref, k } = useLoop(6, 900);
  const n = Math.min(4, k + 1);
  return (
    <Shell wref={ref} label="Full PFT panel · one session" value={Math.min(3, n)} unit="billed" lines={[['94060', 'Includes plain spirometry', true], ['Add-on', 'DLCO with its primary test', n >= 3], ['-26', 'Interpretation only, hospital lab', false]]}>
      <Rows rows={[['94060', 'Spirometry, pre and post', 'billed'], ['94726', 'Lung volumes, pleth', 'billed'], ['94729', 'DLCO, add-on', 'billed'], ['94010', 'Plain spirometry', 'bundled']]} n={n} hi={n === 4 ? 3 : undefined} />
    </Shell>
  );
}

/* ---------- Endocrinology: CGM data hours before interpretation can be billed ---------- */
function CgmHours() {
  const { ref, k } = useLoop(8, 750);
  const h = Math.min(96, k * 14);
  const ok = h >= 72;
  return (
    <Shell wref={ref} label="Personal CGM · this period" value={h} unit="hours" lines={[['95249', 'Start-up billed once, at setup', true], ['95251', ok ? 'Interpretation billable' : 'Needs 72 hours of data', ok], ['30 d', 'Last billed 31 days ago', true]]}>
      <Meter v={h} max={110} marks={[[72, '72 h']]} caption={ok ? <><b>95251</b> · ready to bill</> : <>Collecting sensor data</>} />
    </Shell>
  );
}

/* ---------- Rheumatology: a weight-based biologic dose becomes units ---------- */
function BiologicUnits() {
  const { ref, k } = useLoop(6, 900);
  const n = Math.min(4, k + 1);
  return (
    <Shell wref={ref} label="Infliximab · 80 kg patient" value={n >= 3 ? '× 40' : '400 mg'} lines={[['Auth', 'Dose 3 of 6 approved', true], ['NDC', 'Product and quantity on the claim', n >= 3], ['JZ', 'No drug discarded', n === 4]]}>
      <Rows rows={[['Dose', '5 mg/kg × 80 kg', '400 mg'], ['Vials', '4 × 100 mg, none left', '0 waste'], ['J1745', 'Per 10 mg', '× 40'], ['JZ', 'Medicare waste modifier', 'added']]} n={n} hi={n >= 3 ? 2 : undefined} />
    </Shell>
  );
}

/* ---------- Infectious disease: the same consult, coded per payer ---------- */
function ConsultCodes() {
  const { ref, k } = useLoop(4, 1300);
  const n = Math.min(3, k + 1);
  return (
    <Shell wref={ref} label="Inpatient ID consult · 5-day stay" value={n === 3 ? 5 : 1} unit={n === 3 ? 'visits' : 'visit'} lines={[['Policy', 'Consult rules checked per payer', true], ['99232', 'Every rounding day captured', n === 3], ['G0316', 'Prolonged time when it applies', false]]}>
      <Rows rows={[['99223', 'Day 1 · Medicare', 'initial care'], ['99254', 'Day 1 · plan that pays consults', 'consult'], ['99232', 'Days 2–5 · follow-up', '× 4']]} n={n} />
    </Shell>
  );
}

/* ---------- Hematology: IV iron is billed per milligram ---------- */
function IronUnits() {
  const { ref, k } = useLoop(7, 800);
  const mg = Math.min(750, k * 150);
  return (
    <Shell wref={ref} label="Ferric carboxymaltose · dose 1 of 2" value={mg} unit="units" lines={[['J1439', 'Per 1 mg, so units = mg', true], ['96365', 'IV infusion, first hour', true], ['JZ', 'Full vial used, nothing discarded', mg === 750]]}>
      <Meter v={mg} max={1000} marks={[[750, '750 mg']]} caption={mg === 750 ? <><b>J1439 × 750</b> · one vial</> : <>{mg} mg infused</>} />
    </Shell>
  );
}

/* ---------- DME: a capped rental, month by month, with the stage modifier ---------- */
function RentalMonths() {
  const { ref, k } = useLoop(14, 550);
  const m = Math.min(13, k + 1);
  const mod = m === 1 ? 'KH' : m <= 3 ? 'KI' : 'KJ';
  return (
    <Shell wref={ref} label="CPAP · E0601 · capped rental" value={`Month ${m}`} lines={[['SWO', 'Written order on file', true], ['Usage', 'Compliance met before month 4', m >= 4], ['Owned', m === 13 ? 'Title passes to the patient' : 'After month 13', m === 13]]}>
      <div className="sw-dme [display:flex] [flex-direction:column] [gap:1rem]">
        <div className="[display:grid] [grid-template-columns:repeat(13,_minmax(0,_1fr))] [gap:0.3rem]">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className={`[height:2.4rem] [border-radius:0.5rem] [transition:background_0.3s] ${i < m ? (i === 0 ? '[background:var(--purple)]' : i < 3 ? '[background:#8a6bff]' : '[background:#b7a3ff]') : '[background:#ece6ff]'}`} />
          ))}
        </div>
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)] [&_b]:[font-weight:500]">Month {m} bills as <b>E0601-{mod}</b></p>
      </div>
    </Shell>
  );
}

/* ---------- Prostheses: the K-level decides which components are covered ---------- */
const K_PARTS: [string, string, number][] = [['L5970', 'SACH-type foot', 1], ['L5981', 'Dynamic, flex-walk foot', 3], ['L5856', 'Microprocessor knee', 3], ['L5973', 'Powered ankle-foot', 3]];
function KLevel() {
  const { ref, k } = useLoop(4, 1300);
  const lv = k + 1;
  const ok = K_PARTS.filter(([, , min]) => lv >= min).length;
  return (
    <Shell wref={ref} label="Lower-limb prosthesis · K-level" value={`K${lv}`} lines={[['MD notes', 'Physician record supports the level', true], ['Auth', 'Prior auth for listed parts', lv >= 3], ['KX', 'LCD requirements met', true]]}>
      <ul className="sw-k [display:flex] [flex-direction:column] [gap:0.5rem]">
        {K_PARTS.map(([c, l, min]) => {
          const on = lv >= min;
          return (
            <li key={c} className={`[display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [align-items:center] [gap:1rem] [padding:0.7rem_1rem] [border-radius:0.8rem] [font-size:max(1.2rem,12px)] [transition:opacity_0.4s,_background_0.4s] ${on ? '[background:#fff] [box-shadow:inset_0_0_0_1px_#cfc2ff]' : '[background:#f6f3ff] [opacity:0.55]'}`}>
              <span className="[min-width:0]"><code className="[font-family:var(--f-mono)] [color:var(--purple)] [margin-right:0.8rem]">{c}</code><span className="[color:var(--ink-2)]">{l}</span></span>
              <b className={`[font-family:var(--f-mono)] [font-weight:500] [white-space:nowrap] ${on ? '[color:var(--purple)]' : '[color:#6b6f7c]'}`}>{on ? 'covered' : `K${min}+`}</b>
            </li>
          );
        })}
      </ul>
      <span className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip-path:inset(50%)]">{ok} components covered at K{lv}</span>
    </Shell>
  );
}

/* ---------- Orthotics: how the brace was provided decides the code ---------- */
function FitType() {
  const { ref, k } = useLoop(2, 1800);
  const fitted = k === 1;
  return (
    <Shell wref={ref} label="Knee orthosis · hinged" value={fitted ? 'L1832' : 'L1833'} lines={[['OTS', 'Minimal self-adjustment', !fitted], ['Fitted', 'Trimmed and adjusted by an orthotist', fitted], ['Notes', fitted ? 'Fitting and credentials recorded' : 'Delivery and use instructions', true]]}>
      <div className="sw-fit [display:grid] [grid-template-columns:1fr_1fr] [gap:0.6rem]">
        {[['Off the shelf', 'L1833'], ['Custom fitted', 'L1832']].map(([l, c], i) => (
          <div key={c} className={`[display:flex] [flex-direction:column] [gap:0.4rem] [padding:1.2rem] [border-radius:1rem] [transition:background_0.4s,_color_0.4s,_box-shadow_0.4s] ${(i === 1) === fitted ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:var(--ink-2)] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>
            <span className="[font-size:max(1.25rem,12px)]">{l}</span>
            <b className="[font-family:var(--f-mono)] [font-weight:500] [font-size:max(1.6rem,15px)]">{c}</b>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- Hearing care: tests to Medicare, the aid to the hearing benefit ---------- */
function HearingRoute() {
  const { ref, k } = useLoop(5, 1000);
  const n = Math.min(4, k + 1);
  return (
    <Shell wref={ref} label="New hearing loss · Medicare Advantage" value={n} unit={n === 1 ? 'line' : 'lines'} lines={[['AB', 'Direct access, once in 12 months', true], ['Benefit', '$1,500 hearing aid allowance', n >= 3], ['OM', 'Aids never sent to Original Medicare', true]]}>
      <Rows rows={[['92557-AB', 'Audiometry', 'medical'], ['92567', 'Tympanometry', 'medical'], ['V5261', 'Binaural BTE aids', 'benefit'], ['V5011', 'Fitting', 'benefit']]} n={n} />
    </Shell>
  );
}

/* ---------- Dental: scaling and root planing coded per quadrant ---------- */
const QUADS: [string, number][] = [['UR', 5], ['UL', 2], ['LL', 0], ['LR', 4]];
function Quadrants() {
  const { ref, k } = useLoop(6, 900);
  const n = Math.min(4, k);
  const code = (t: number) => (t >= 4 ? 'D4341' : t >= 1 ? 'D4342' : '—');
  return (
    <Shell wref={ref} label="Perio chart · pockets 4 mm+" value={n} unit={n === 1 ? 'quadrant' : 'quadrants'} lines={[['Chart', 'Pocket depths attached', true], ['X-rays', 'Within 24 months', true], ['D4910', 'Perio maintenance after', n === 4]]}>
      <div className="sw-quad [display:grid] [grid-template-columns:1fr_1fr] [gap:0.6rem]">
        {QUADS.map(([q, t], i) => (
          <div key={q} className={`[display:flex] [justify-content:space-between] [align-items:baseline] [gap:0.8rem] [padding:1rem_1.2rem] [border-radius:1rem] [font-size:max(1.2rem,12px)] [transition:background_0.4s,_opacity_0.4s] ${i < n ? '[background:#fff] [box-shadow:inset_0_0_0_1px_#cfc2ff]' : '[background:#f6f3ff] [opacity:0.5]'}`}>
            <span className="[color:var(--ink-2)]"><b className="[font-weight:600]">{q}</b> · {t} {t === 1 ? 'tooth' : 'teeth'}</span>
            <code className="[font-family:var(--f-mono)] [color:var(--purple)]">{i < n ? code(t) : ''}</code>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ---------- EMS: a run report becomes three claim lines ---------- */
function RunReport() {
  const { ref, k } = useLoop(5, 1000);
  const n = Math.min(3, k + 1);
  return (
    <Shell wref={ref} label="Run 26-11842 · chest pain" value={n} unit={n === 1 ? 'line' : 'lines'} lines={[['ALS', 'IV, cardiac monitor, 12-lead', true], ['Miles', 'Loaded miles only, to the tenth', n >= 2], ['PCS', 'Not needed: emergency', true]]}>
      <Rows rows={[['A0427-RH', 'ALS1 emergency, home to hospital', '× 1'], ['A0425-RH', 'Ground mileage', '× 8.4'], ['Dx', 'Chest pain, from the report', 'R07.9']]} n={n} />
    </Shell>
  );
}

/* ---------- Chiropractic: regions treated set the CMT code ---------- */
const REGIONS = ['Cervical', 'Thoracic', 'Lumbar', 'Sacral', 'Pelvic'];
function SpineRegions() {
  const { ref, k } = useLoop(5, 900);
  const n = Math.min(3, k + 1);
  const code = n <= 2 ? '98940' : n <= 4 ? '98941' : '98942';
  return (
    <Shell wref={ref} label="Active care · visit 4 of 12" value={code} unit="AT" lines={[['PART', 'Findings for each region', true], ['AT', 'Active, corrective treatment', true], ['GA', 'Only for maintenance, with ABN', false]]}>
      <div className="sw-reg [display:flex] [flex-direction:column] [gap:1rem]">
        <div className="[display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:0.4rem]">
          {REGIONS.map((r, i) => (
            <span key={r} className={`[display:grid] [place-items:center] [padding:0.9rem_0.2rem] [border-radius:0.8rem] [font-size:max(1.05rem,11px)] [transition:background_0.35s,_color_0.35s] ${i < n ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:#6b6f7c] [box-shadow:inset_0_0_0_1px_#e6dfff]'}`}>{r}</span>
          ))}
        </div>
        <p className="sw-note [font-size:max(1.3rem,13px)] [color:#575568] [&_b]:[color:var(--purple)] [&_b]:[font-family:var(--f-mono)] [&_b]:[font-weight:500]">{n} {n === 1 ? 'region' : 'regions'} · bills as <b>{code}-AT</b></p>
      </div>
    </Shell>
  );
}

/* ---------- Acupuncture: Medicare's chronic low back pain visits ---------- */
function AcuVisits() {
  const { ref, k } = useLoop(9, 700);
  const v = Math.min(20, k * 3);
  return (
    <Shell wref={ref} label="Medicare · chronic low back pain" value={v} unit="visits" lines={[['12', 'Visits in the first 90 days', v >= 12], ['+8', 'If the patient is improving', v > 12], ['20', 'Yearly maximum', v === 20]]}>
      <Meter v={v} max={22} marks={[[12, '12'], [20, '20']]} caption={v > 12 ? <><b>Improving</b> · 8 more allowed</> : <>First 12 visits in 90 days</>} />
    </Shell>
  );
}

export const SIGNATURE_NEW: Record<string, () => JSX.Element> = {
  'rehab-billing': Threshold, 'physical-therapy-billing': EightMinute, 'occupational-therapy-billing': Deficits, 'speech-therapy-billing': PerSession,
  'laboratory-billing': Requisition, 'clinical-lab-billing-services': Panel, 'molecular-lab-billing': ZCode,
  'toxicology-lab-billing': DrugClasses, 'genetic-genomic-testing-billing': AuthGate,
  'psychology-billing': TestingHours, 'substance-abuse-billing-services': OtpWeek, 'aba-therapy-billing': AbaUnits,
  'intensive-outpatient-partial-hospitalization-billing': ProgramWeek,
  'primary-care-billing': SameDay, 'family-practice-medical-billing': AgeBands, 'geriatrics-medical-billing-services': TcmClock,
  'ccm-billing': CcmMinutes, 'telehealth-billing': PayerLines, 'fqhc-billing-services': Encounter,
  'home-health-billing': LupaLine, 'nursing-home-billing': Liability, 'skilled-nursing-facility-billing': BenefitDays,
  'hospice-billing-services': RhcTiers, 'palliative-care-billing': GvGw,
  'general-surgery-billing': GlobalClock, 'thoracic-surgery-billing': MultiProc, 'plastic-surgery-billing': CoverCheck,
  'neurosurgery-billing': CoSurgeons, 'vascular-surgery-billing': Reflux, 'sports-medicine-billing-services': DrugUnits,
  'traumatology-medical-billing-services': WhoPays, 'spine-surgery-billing': AcdfStack,
  'hepatology-billing-services': Elasto, 'pulmonology-billing': PftStack, 'endocrinology-billing': CgmHours,
  'rheumatology-billing': BiologicUnits, 'infectious-disease-billing': ConsultCodes, 'hematology-billing': IronUnits,
  'dme-billing': RentalMonths, 'prostheses-billing': KLevel, 'orthotics-billing': FitType, 'hearing-care-billing': HearingRoute,
  'dental-billing': Quadrants, 'ems-billing-services': RunReport, 'chiropractic-billing': SpineRegions, 'acupuncture-billing-services': AcuVisits,
};
