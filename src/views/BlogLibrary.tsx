'use client';
/**
 * Design-system reference pages for developers (noindex, unlinked):
 *   /design-system/blog-components/  every article block, each variant, with its CMS fields
 *   /design-system/blog-thumbnails/  every blog card + the cover anatomy (static background + uploaded widget)
 * Demo content lives here; real articles use the same `Block` data from data/insights.ts.
 */
import type { ReactNode } from 'react';
import { Eyebrow } from '../components/ui';
import { Body, AR_BODY, Card } from './Blog';
import { TopicCover } from '../components/TopicCover';
import COVERS from '../data/blog-covers.json';
import { SideCta, ShareBar, AuthorCard, Newsletter, PEOPLE, INLINE_PEOPLE, SIDE_PEOPLE } from '../components/BlogParts';
import { ARTICLES, type Article, type Block } from '../data/insights';
import { BLOCK_USE } from '../data/blog-usage';
import { Link } from '../router';
import { AUTHORS } from '../data/blog-posts';
import { u } from '../router';

const WRAP = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem]';

type Spec = { name: string; type: string; fields: string; use: string; demo: Block[] };

const SPECS: Spec[] = [
  { name: 'Lead paragraph', type: "t: 'lead'", fields: 'text', use: 'The opening paragraph of every article, one size up.', demo: [{ t: 'lead', text: 'Most denials start before a claim is ever sent: a missed eligibility check, an authorization that wasn’t on file, a code that doesn’t match the note.' }] },
  { name: 'Headings and paragraph', type: "t: 'h2' | 'h3' | 'p'", fields: 'h2: id, text (id feeds “On this page”) · h3: text · p: text', use: 'Body copy. Every h2 becomes a link in the sticky table of contents.', demo: [{ t: 'h2', id: 'demo-h2', text: 'What counts as a clean claim' }, { t: 'p', text: 'A clean claim is accepted and paid on the first submission, with no edits, rejections or requests for more information.' }, { t: 'h3', text: 'How to measure it' }, { t: 'p', text: 'Divide claims paid on first pass by all claims submitted in the same period.' }] },
  { name: 'Bullet list', type: "t: 'list'", fields: 'items[]', use: 'Short lists inside the body.', demo: [{ t: 'list', items: ['Check eligibility before every visit', 'Attach the authorization number to the claim', 'Code from the signed note'] }] },
  { name: 'Key takeaways', type: "t: 'takeaways'", fields: 'items[]', use: 'After the lead, 3–5 points a skimmer can act on.', demo: [{ t: 'takeaways', items: ['Track denial rate monthly, the same way every time.', 'Most denials are avoidable at the front desk.', 'Work every denial within 48 hours.'] }] },
  { name: 'Callout: note', type: "t: 'callout' (tone: 'note', default)", fields: 'title, text, tone?', use: 'A definition or a short aside.', demo: [{ t: 'callout', title: 'Not covered', text: 'Traditional commercial and employer plans aren’t “impacted payers” under this rule.' }] },
  { name: 'Callout: tip', type: "t: 'callout', tone: 'tip'", fields: 'title, text', use: 'A practical shortcut.', demo: [{ t: 'callout', tone: 'tip', title: 'Check the remittance, not the portal', text: 'Portal statuses lag. The 835 remittance shows the adjustment code you need to fix the claim.' }] },
  { name: 'Callout: warning', type: "t: 'callout', tone: 'warning'", fields: 'title, text', use: 'Compliance risks and deadlines.', demo: [{ t: 'callout', tone: 'warning', title: 'Timely filing is final', text: 'A claim filed after the payer’s limit is denied with CO-29 and usually can’t be appealed.' }] },
  { name: 'Big stat', type: "t: 'stat'", fields: 'value, text, source', use: 'One sourced figure that carries a section.', demo: [{ t: 'stat', value: '39', text: 'prior authorizations per physician, per week.', source: 'AMA 2024 Prior Authorization Physician Survey' }] },
  { name: 'Stats row', type: "t: 'stats'", fields: 'items[]: value, label, source?', use: '2–4 related figures side by side.', demo: [{ t: 'stats', items: [{ value: '40%', label: 'of providers have 10% or more of claims denied', source: 'Experian Health, 2026' }, { value: '86%', label: 'of denials are potentially avoidable', source: 'Change Healthcare, 2020' }, { value: '65%', label: 'of denied claims are never resubmitted', source: 'Change Healthcare, 2020' }] }] },
  { name: 'Table', type: "t: 'table'", fields: 'head[], rows[][], caption?', use: 'Reference data: codes, deadlines, fee schedules.', demo: [{ t: 'table', head: ['Payer', 'Timely filing limit'], rows: [['Medicare', '12 months from date of service'], ['Medicaid', 'Varies by state, often 90–365 days'], ['Commercial', 'Per contract, often 90–180 days']] }] },
  { name: 'Comparison table', type: "t: 'compare'", fields: 'caption, head[], rows[][] (yes / no render as icons), best? (column number to highlight)', use: 'Option A vs B, in-house vs outsourced, vendor features.', demo: [{ t: 'compare', caption: 'In-house vs outsourced billing', head: ['', 'In-house', 'Outsourced'], rows: [['Coverage when staff are out', 'no', 'yes'], ['Certified coders', 'Depends on hire', 'yes'], ['Denials worked within 48h', 'no', 'yes'], ['Monthly cost', 'Salary + benefits + software', '% of collections']], best: 2 }] },
  { name: 'Code cards', type: "t: 'codes'", fields: 'title?, items[]: code, label, note?', use: 'CPT, ICD-10, HCPCS and denial-code guides.', demo: [{ t: 'codes', title: 'Codes in this guide', items: [{ code: '99213', label: 'Office visit, established, low complexity', note: '20–29 minutes total time' }, { code: '99214', label: 'Office visit, established, moderate complexity', note: '30–39 minutes total time' }, { code: 'M25.561', label: 'Pain in right knee' }] }] },
  { name: 'Ranked list', type: "t: 'ranked'", fields: 'title?, items[]: name, best, text, points?[], ours?', use: '“Best / top companies” posts. `ours` highlights AffinityCore Billers.', demo: [{ t: 'ranked', items: [{ name: 'AffinityCore Billers', best: 'specialty practices', text: 'U.S.-based billers and certified coders who work inside your EHR, with claims out in 24 hours.', points: ['HIPAA compliant', 'No long contract', 'Monthly owner report'], ours: true }, { name: 'Example Billing Co.', best: 'large hospital groups', text: 'Enterprise RCM with offshore teams and long onboarding.', points: ['Wide EHR support'] }] }] },
  { name: 'Steps', type: "t: 'steps'", fields: 'items[]: [title, text]', use: 'A process in order.', demo: [{ t: 'steps', items: [['Verify eligibility', 'Before the visit, confirm coverage and copay.'], ['Code from the note', 'Certified coders code each visit to the documentation.'], ['Submit within 24 hours', 'Claims are scrubbed and sent the next business day.']] }] },
  { name: 'Checklist', type: "t: 'checklist'", fields: 'title, items[]', use: 'Interactive list readers tick off on screen.', demo: [{ t: 'checklist', title: 'Month-end billing checklist', items: ['All visits charged', 'Rejections fixed and resent', 'Denials over 30 days appealed', 'Patient statements sent'] }] },
  { name: 'Timeline', type: "t: 'timeline'", fields: 'items[]: [date, text]', use: 'Rule changes and deadlines.', demo: [{ t: 'timeline', items: [['Jan 1, 2026', 'Decision deadlines take effect.'], ['Jan 1, 2027', 'Prior authorization APIs required.']] }] },
  { name: 'Two-column points', type: "t: 'cols'", fields: 'items[]: [title, text]', use: '2–6 short points in a grid.', demo: [{ t: 'cols', items: [['Front desk', 'Eligibility, copays and demographics.'], ['Coding', 'Codes and modifiers match the note.'], ['Billing', 'Claims scrubbed and sent in 24 hours.'], ['Follow-up', 'Denials and unpaid claims worked weekly.']] }] },
  { name: 'Pull quote', type: "t: 'quote'", fields: 'text, who', use: 'A line from the team or a client.', demo: [{ t: 'quote', text: 'Most denials we see could have been stopped at check-in.', who: 'Denials & Compliance Team, AffinityCore Billers' }] },
  { name: 'Text + photo (right)', type: "t: 'split'", fields: 'img (library key or specialty slug), alt, title?, text[], side?', use: 'A paragraph beside a relevant photo.', demo: [{ t: 'split', img: 'reception', alt: 'Front desk at a small practice', title: 'Where denials start', text: ['A wrong member ID or a missed referral at check-in becomes a denial three weeks later.'] }] },
  { name: 'Text + photo (left)', type: "t: 'split', side: 'left'", fields: 'as above', use: 'Alternate sides down a long article.', demo: [{ t: 'split', img: 'gastroenterology', alt: 'Gastroenterology procedure room', side: 'left', title: 'Specialty photos', text: ['Any specialty slug pulls that specialty’s photo from the library.'] }] },
  { name: 'Figure', type: "t: 'figure'", fields: 'img, alt, caption?', use: 'A full-width photo with a caption.', demo: [{ t: 'figure', img: 'orthopedics', alt: 'Orthopedic surgeon reviewing an X-ray', caption: 'Library photo: orthopedics.' }] },
  { name: 'Infographic: flow', type: "t: 'infographic', kind: 'flow'", fields: 'title, steps[]: label, note, hot?, caption', use: 'A process with the risky step flagged.', demo: [{ t: 'infographic', kind: 'flow', title: 'Where a claim gets denied', steps: [{ label: 'Check-in', note: 'Eligibility', hot: true }, { label: 'Visit', note: 'Documentation' }, { label: 'Coding', note: 'Codes + modifiers' }, { label: 'Submit', note: 'Payer edits' }], caption: 'Most denials trace back to the first step.' }] },
  { name: 'Infographic: included vs extra', type: "t: 'infographic', kind: 'split'", fields: 'title, left{title, items[]}, right{title, items[]}, caption', use: 'What a price includes and what costs extra.', demo: [{ t: 'infographic', kind: 'split', title: 'What the fee covers', left: { title: 'Included', items: ['Coding', 'Claim submission', 'Denial management'] }, right: { title: 'Often extra', items: ['Credentialing', 'Old A/R clean-up'] }, caption: 'Ask every vendor for both lists in writing.' }] },
  { name: 'Calculator: in-house vs outsourced', type: "t: 'calc', kind: 'cost'", fields: 'title, lead', use: 'Cost and outsourcing posts.', demo: [{ t: 'calc', kind: 'cost', title: 'In-house vs outsourced billing cost', lead: 'Move the sliders to your numbers.' }] },
  { name: 'Calculator: cost of denials', type: "t: 'calc', kind: 'denial'", fields: 'title, lead', use: 'Denial posts.', demo: [{ t: 'calc', kind: 'denial', title: 'What denials cost your practice', lead: 'Your claims, your denial rate.' }] },
  { name: 'Calculator: Medicare 8-minute rule', type: "t: 'calc', kind: 'units'", fields: 'title, lead', use: 'Therapy and timed-code posts.', demo: [{ t: 'calc', kind: 'units', title: '8-minute rule unit calculator', lead: 'Enter the minutes for two timed codes.' }] },
  { name: 'Calculator: cash tied up in A/R', type: "t: 'calc', kind: 'ar'", fields: 'title, lead', use: 'A/R and collections posts.', demo: [{ t: 'calc', kind: 'ar', title: 'How much cash is stuck in your A/R?', lead: 'Compare your days in A/R with a target.' }] },
  { name: 'FAQ accordion', type: "t: 'faq'", fields: 'items[]: [question, answer]', use: 'End of every article; also written to FAQPage JSON-LD.', demo: [{ t: 'faq', items: [['What is a good denial rate?', 'Under 5% is a common target; many practices sit at 10% or more.'], ['How fast should denials be worked?', 'Within 48 hours of the remittance.']] }] },
  ...INLINE_PEOPLE.map((i): Spec => ({ name: `In-article CTA: person ${i}`, type: `t: 'cta', person: ${i}`, fields: 'title, text, button, person, tone?', use: 'Rotate the person across an article so no two CTAs repeat.', demo: [{ t: 'cta', title: 'Find out what your denials are costing you', text: 'We’ll sort a month of your denials by payer and reason.', button: 'Book a free assessment', person: i }] })),
  { name: 'In-article CTA: light', type: "t: 'cta', tone: 'light'", fields: 'as above', use: 'A quieter CTA between two purple blocks.', demo: [{ t: 'cta', tone: 'light', title: 'Get a written quote on your numbers', text: 'Send us 30 days of claims. Free, no contract.', button: 'Get my free review', person: 7 }] },
];

function Row({ s }: { s: Spec }) {
  const id = s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <section id={id} className="dsb__row [display:grid] [grid-template-columns:30rem_minmax(0,_1fr)] [gap:6rem] [padding:6.4rem_0] [border-top:1px_solid_#ece8f7] [scroll-margin-top:12rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2.4rem]">
      <div className="[display:flex] [flex-direction:column] [gap:1rem] [align-self:start] [position:sticky] [top:12rem] [@media(max-width:_1099px)]:[position:static]">
        <h2 className="[font-weight:500] [font-size:var(--blog-type-heading)] [line-height:1.2] [color:var(--ink-2)]">{s.name}</h2>
        <code className="[align-self:flex-start] [padding:0.4rem_0.8rem] [border-radius:0.6rem] [background:#f1edff] [color:var(--purple)] [font-family:var(--f-mono)] [font-size:var(--blog-type-small)]">{s.type}</code>
        <p className="[font-size:var(--blog-type-small)] [line-height:1.55] [color:#4a4f63]"><b className="[font-weight:600] [color:var(--ink-2)]">Fields:</b> {s.fields}</p>
        <p className="[font-size:var(--blog-type-small)] [line-height:1.55] [color:#6b6f7c]">{s.use}</p>
      </div>
      <div className={`${AR_BODY} [max-width:110rem]`}>{s.demo.map((b, i) => <Body key={i} b={b} />)}</div>
    </section>
  );
}

function Head({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <header className={`${WRAP} [padding-top:16rem] [display:flex] [flex-direction:column] [gap:2rem] [@media(max-width:_1099px)]:[padding-top:12rem]`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="[font-weight:500] [font-size:var(--blog-type-display)] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-display)]">{title}</h1>
      <p className="[max-width:80rem] [font-size:var(--blog-type-body)] [line-height:1.6] [color:#4a4f63]">{lead}</p>
      {children}
    </header>
  );
}

const demoArticle = (ARTICLES.find((a) => a.body) ?? ARTICLES[0]) as Article;

export function BlogComponentsPage() {
  return (
    <main className="blog-type dsb [padding-bottom:12rem]">
      <Head eyebrow="/ Design system" title="Blog components" lead={`Every block an article can use, ${SPECS.length} variants in all, each rendered live with its CMS fields. Content is data (data/insights.ts \`Block\`); the components live in components/BlogParts.tsx and views/Blog.tsx.`}>
        <nav aria-label="Components" className="[display:flex] [flex-wrap:wrap] [gap:0.8rem] [margin-top:1.6rem]">
          {SPECS.map((s) => <a key={s.name} href={`#${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="[padding:0.6rem_1.2rem] [border-radius:999px] [border:1px_solid_#e3dbff] [font-size:var(--blog-type-small)] [color:var(--ink-2)] [transition:background_0.3s] [&:hover]:[background:#f1edff]">{s.name}</a>)}
        </nav>
      </Head>
      <section className={`${WRAP} [margin-top:6rem]`} aria-labelledby="blog-type-scale">
        <h2 id="blog-type-scale" className="[font-size:var(--blog-type-heading)] [font-weight:500] [color:var(--ink-2)]">Typography</h2>
        <p className="[margin-top:1rem] [font-size:var(--blog-type-body)] [color:#4a4f63]">Four shared sizes across the article components. Use weight, color and spacing to distinguish elements, not extra font sizes.</p>
        <div className="[margin-top:2.4rem] [display:grid] [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:1px] [background:#ece8f7] [border:1px_solid_#ece8f7] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,1fr)]">
          {([
            ['Display', '48 / 34', 'Page titles & key figures', '[font-size:var(--blog-type-display)]'],
            ['Heading', '28 / 25', 'Section headings & quotations', '[font-size:var(--blog-type-heading)]'],
            ['Body', '19 / 17', 'Paragraphs, tables & controls', '[font-size:var(--blog-type-body)]'],
            ['Small', '15 / 14', 'Labels, captions & metadata', '[font-size:var(--blog-type-small)]'],
          ] as const).map(([name, size, usage, cls]) => (
            <div key={name} className="[background:#fff] [padding:3.2rem] [display:flex] [flex-direction:column] [gap:1.2rem]">
              <span className="[font-family:var(--f-mono)] [font-size:var(--blog-type-small)] [color:var(--purple)]">{name} · {size}px*</span>
              <p className={`${cls} [font-weight:500] [line-height:1.2] [color:var(--ink-2)]`}>Better billing, in focus.</p>
              <span className="[font-size:var(--blog-type-small)] [color:#4a4f63]">{usage}</span>
            </div>
          ))}
        </div>
        <p className="[margin-top:1.2rem] [font-size:var(--blog-type-small)] [color:#636673]">*Approximate sizes at 1920px desktop / below 1100px. The existing viewport-scaled rem system remains in place. Artwork overlays use their established proportional sizing.</p>
      </section>
      <div className={`${WRAP} [margin-top:6rem]`}>
        {SPECS.map((s) => <Row key={s.name} s={s} />)}
        <section id="usage" className="[padding:6.4rem_0] [border-top:1px_solid_#ece8f7]">
          <h2 className="[font-weight:500] [font-size:var(--blog-type-heading)] [color:var(--ink-2)]">Where they’re used</h2>
          <p className="[margin-top:1rem] [max-width:72rem] [font-size:var(--blog-type-body)] [line-height:1.6] [color:#4a4f63]">Across the {ARTICLES.filter((a) => a.ext).length} articles imported from the old blog. Open an example to see a block in a real article.</p>
          <div className="[margin-top:2.4rem] [overflow-x:auto] [border-radius:1.6rem] [border:1px_solid_#ece8f7]">
            <table className="[width:100%] [border-collapse:collapse] [font-size:var(--blog-type-small)] [&_th]:[text-align:left] [&_th]:[padding:1.2rem_1.6rem] [&_th]:[background:var(--panel)] [&_th]:[font-weight:500] [&_th]:[color:#6b6f7c] [&_td]:[padding:1.2rem_1.6rem] [&_td]:[border-top:1px_solid_#ece8f7] [&_td]:[vertical-align:top] [&_code]:[font-family:var(--f-mono)] [&_code]:[color:var(--purple)] [&_a]:[color:var(--purple)] [&_a]:[text-decoration:underline]">
              <thead><tr><th>Block</th><th>Uses</th><th>Articles</th><th>Examples</th></tr></thead>
              <tbody>{BLOCK_USE.map(([k, n, p, ex]) => <tr key={k}><td><code>{k}</code></td><td>{n}</td><td>{p}</td><td>{ex.map((s, i) => <span key={s}>{i ? ', ' : ''}<Link to={`/blog/${s}/`}>{s}</Link></span>)}</td></tr>)}</tbody>
            </table>
          </div>
        </section>
        <section id="article-chrome" className="[padding:6.4rem_0] [border-top:1px_solid_#ece8f7] [display:flex] [flex-direction:column] [gap:4rem]">
          <h2 className="[font-weight:500] [font-size:var(--blog-type-heading)] [color:var(--ink-2)]">Around the article</h2>
          <div className="[display:grid] [grid-template-columns:repeat(auto-fill,_minmax(30rem,_1fr))] [gap:3.2rem]">
            {SIDE_PEOPLE.map((p) => (
              <div key={p} className="[display:flex] [flex-direction:column] [gap:1.2rem]">
                <code className="[align-self:flex-start] [padding:0.4rem_0.8rem] [border-radius:0.6rem] [background:#f1edff] [color:var(--purple)] [font-family:var(--f-mono)] [font-size:var(--blog-type-small)]">{`<SideCta person={${p}} />`}</code>
                <SideCta person={p} />
              </div>
            ))}
          </div>
          <div className="[display:flex] [flex-direction:column] [gap:1.2rem]">
            <code className="[align-self:flex-start] [padding:0.4rem_0.8rem] [border-radius:0.6rem] [background:#f1edff] [color:var(--purple)] [font-family:var(--f-mono)] [font-size:var(--blog-type-small)]">{'<ShareBar />'}</code>
            <ShareBar a={demoArticle} />
          </div>
          <div className="[display:flex] [flex-direction:column] [gap:1.2rem] [max-width:110rem]">
            <code className="[align-self:flex-start] [padding:0.4rem_0.8rem] [border-radius:0.6rem] [background:#f1edff] [color:var(--purple)] [font-family:var(--f-mono)] [font-size:var(--blog-type-small)]">{'<AuthorCard />'}</code>
            <AuthorCard au={AUTHORS[0]} count={12} />
          </div>
        </section>
      </div>
      <Newsletter source="design-system" latest={ARTICLES.filter((a) => a.body)} />
    </main>
  );
}

export function BlogThumbnailsPage() {
  const posts = ARTICLES.filter((a) => a.hook);
  const topics = Object.keys(COVERS.topics);
  const sample = (t: string) => posts.find((a) => a.topic === t) ?? ({ ...posts[0], topic: t, slug: 'sample-' + t } as Article);
  const H2 = '[font-weight:500] [font-size:var(--blog-type-heading)] [color:var(--ink-2)]';
  const CAP = '[font-size:var(--blog-type-small)] [line-height:1.5] [color:#6b6f7c]';
  const frame = (ratio: string, el: ReactNode) => <div className="[position:relative] [border-radius:2rem] [overflow:hidden]" style={{ aspectRatio: ratio }}>{el}</div>;
  return (
    <main className="blog-type dst [padding-bottom:12rem]">
      <Head eyebrow="/ Design system" title="Blog thumbnails" lead={`Topic covers for all ${posts.length} articles. Each cover has one WebP artwork image (gradient, portrait, pill, icon and circle photo), plus editable category, hook and shared logo. The build generates artwork from data/blog-covers.json; editors can replace the image for each ratio with coverArtwork.`} />
      <section className={`${WRAP} [margin-top:6.4rem]`} aria-labelledby="dst-anat">
        <h2 id="dst-anat" className={H2}>Cover anatomy</h2>
        <div className="[margin-top:2.4rem] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
          {([
            ['Card, 16:9', 'Blog hub cards and the featured post. One composite artwork image; live category, hook and logo.', frame('16 / 9', <TopicCover a={posts[0]} />)],
            ['Article hero, 16:7', 'Wide layout above the article. Below 768 px it switches to the card layout.', frame('16 / 7', <TopicCover a={posts[0]} layout="wide" />)],
            ['Share image, 1200 × 630', 'Rendered to public/blog/og/<slug>.webp by scripts/blog-og.js after the build.', frame('1200 / 630', <TopicCover a={posts[0]} layout="og" />)],
          ] as [string, string, ReactNode][]).map(([t, d, el]) => (
            <figure key={t} className="[margin:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
              {el}
              <figcaption><b className="[display:block] [font-weight:600] [color:var(--ink-2)] [font-size:var(--blog-type-body)]">{t}</b><span className={CAP}>{d}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className={`${WRAP} [margin-top:8rem]`} aria-labelledby="dst-topics">
        <h2 id="dst-topics" className={H2}>Topic presets ({topics.length})</h2>
        <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.6rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
          {topics.map((t) => {
            const c = COVERS.topics[t as keyof typeof COVERS.topics];
            return (
              <li key={t} className="[display:flex] [flex-direction:column] [gap:0.8rem]">
                {frame('16 / 9', <TopicCover a={sample(t)} />)}
                <span className={CAP}><b className="[color:var(--ink-2)] [font-weight:600]">{t}</b> · icon {c.icon} · photo {c.photo} · person {c.person}</span>
              </li>
            );
          })}
        </ul>
      </section>
      <section className={`${WRAP} [margin-top:8rem]`} aria-labelledby="dst-cards">
        <h2 id="dst-cards" className={H2}>Cards ({posts.length})</h2>
        <div className="bl__grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:2.4rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {posts.map((a, k) => <Card key={a.slug} a={a} k={k} still />)}
        </div>
      </section>
      <section className={`${WRAP} [margin-top:8rem]`} aria-labelledby="dst-og">
        <h2 id="dst-og" className={H2}>Share images ({posts.length})</h2>
        <ul className="dst-og [list-style:none] [margin:2.4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:1.6rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
          {posts.map((a) => <li key={a.slug} data-og={a.slug}>{frame('1200 / 630', <TopicCover a={a} layout="og" />)}</li>)}
        </ul>
      </section>
    </main>
  );
}
