/**
 * Purple services panel: sticky heading + CTA on the left, service rows with icons linking to each service page on the right.
 * Used on state pages and practice-size pages. BEM block: stp-sv (kept from the state page, where it started).
 */
import { ArrowUpRight, RefreshCw, Receipt, FileCheck2, BadgeCheck, ClipboardCheck, MessageSquareText, ShieldAlert, Hourglass, UserCheck, PhoneCall, type LucideIcon } from 'lucide-react';
import { Button, Eyebrow } from './ui';
import { Link } from '../router';

/** Same icon per service as the Services menu. */
const ICON: Record<string, LucideIcon> = {
  'revenue-cycle-management': RefreshCw, 'medical-billing': Receipt, 'medical-coding': FileCheck2, credentialing: BadgeCheck, 'charge-entry': ClipboardCheck,
  'payment-posting': MessageSquareText, 'denial-management': ShieldAlert, 'ar-recovery': Hourglass, 'medical-billing-audits': UserCheck, 'peer-to-peer-review': PhoneCall,
};

export type PanelItem = { slug: string; name: string; line: string };

export function ServicesPanel({ eyebrow = '/ Services', heading, lead, items, id }: { eyebrow?: string; heading: string; lead: string; items: PanelItem[]; id?: string }) {
  return (
    <section id={id} className="stp-sv container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:12rem] [@media(max-width:_1099px)]:[padding-top:8rem] [scroll-margin-top:10rem]">
      <div className="stp-sv__panel [display:grid] [grid-template-columns:minmax(0,_0.85fr)_minmax(0,_1.15fr)] [gap:6.4rem] [padding:7.2rem] [border-radius:4rem] [background:linear-gradient(150deg,_#7a55ff_0%,_var(--purple)_45%,_#5430e6_100%)] [color:#fff] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem] [@media(max-width:_1099px)]:[padding:5.6rem_4rem] [@media(max-width:_767px)]:[padding:4.8rem_2.4rem] [@media(max-width:_767px)]:[border-radius:3.2rem]">
        <div className="stp-sv__head [display:flex] [flex-direction:column] [align-items:flex-start] [gap:2rem] [position:sticky] [top:12rem] [align-self:start] [&_h2]:[color:#fff] [&_p]:[font-size:max(1.8rem,16px)] [&_p]:[line-height:1.6] [&_p]:[color:rgba(255,_255,_255,_0.82)] [@media(max-width:_1099px)]:[position:static]">
          <Eyebrow className="eyebrow--light [color:#fff]! [.process\_\_panel_&]:[color:var(--purple)]! [.stp-sv\_\_head_&]:[color:rgba(255,_255,_255,_0.82)]! [.se\_\_panel_&]:[color:var(--ink)]!">{eyebrow}</Eyebrow>
          <h2 className="h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.08] [letter-spacing:-0.12rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.4rem]">{heading}</h2>
          <p>{lead}</p>
          <Button>Get a free revenue assessment</Button>
        </div>
        <ol className="stp-sv__list [display:flex] [flex-direction:column] [&_a]:[display:grid] [&_a]:[grid-template-columns:4rem_minmax(0,_1fr)_2rem] [&_a]:[gap:1.6rem] [&_a]:[align-items:center] [&_a]:[padding:2rem_0] [&_a]:[border-bottom:1px_solid_rgba(255,_255,_255,_0.16)] [&_a]:[color:#fff] [&_a]:[transition:padding_0.4s_cubic-bezier(.16,1,.3,1)] [&_li:first-child_a]:[border-top:1px_solid_rgba(255,_255,_255,_0.16)] [&_small]:[font-family:var(--f-mono)] [&_small]:[font-size:max(1.3rem,13px)] [&_small]:[color:rgba(255,_255,_255,_0.6)] [&_b]:[display:block] [&_b]:[font-weight:500] [&_b]:[font-size:max(2rem,16px)] [&_em]:[display:block] [&_em]:[margin-top:0.4rem] [&_em]:[font-style:normal] [&_em]:[font-size:max(1.5rem,14px)] [&_em]:[color:rgba(255,_255,_255,_0.72)] [&_a>svg]:[opacity:0.6] [&_a>svg]:[transition:opacity_0.3s,_transform_0.3s] [&_a:hover]:[padding-left:1rem] [&_a:hover>svg]:[opacity:1] [&_a:hover>svg]:[transform:translate(0.3rem,_-0.3rem)] [@media(max-width:_767px)]:[&_b]:[font-size:max(1.8rem,16px)] [list-style:none] [padding:0] [margin:0]">
          {items.map((x) => {
            const Ico = ICON[x.slug] ?? Receipt;
            return (
            <li key={x.slug}>
              <Link to={`/services/${x.slug}`}>
                <i className="stp-sv__ico [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:rgba(255,_255,_255,_0.14)] [color:#fff]" aria-hidden><Ico size={19} strokeWidth={1.8} /></i>
                <span><b>{x.name}</b><em>{x.line}</em></span>
                <ArrowUpRight size={18} />
              </Link>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
