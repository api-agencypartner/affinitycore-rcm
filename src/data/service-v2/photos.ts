/**
 * Hero photos for the v2 service pages: top tile (people at work) + bottom tile (close-up).
 * All Envato, licensed to project "Affinity Core Website" (Dec 2026), graded to the lavender palette
 * (colour 0.9, 6% #8064FA), 1800px wide, in src/assets/sv/<slug>-top.jpg / -bottom.jpg.
 * `pos` is the CSS object-position that keeps the subject in frame inside the cropped tile.
 */
import dnPhone from '../../assets/dn-phone.jpg';
import dnChart from '../../assets/dn-chart.jpg';
import credTop from '../../assets/sv/credentialing-top.jpg';
import credBottom from '../../assets/sv/credentialing-bottom.jpg';
import ceTop from '../../assets/sv/charge-entry-top.jpg';
import ceBottom from '../../assets/sv/charge-entry-bottom.jpg';
import codTop from '../../assets/sv/medical-coding-top.jpg';
import mbTop from '../../assets/sv/medical-billing-top.jpg';
import mbBottom from '../../assets/sv/medical-billing-bottom.jpg';
import ppTop from '../../assets/sv/payment-posting-top.jpg';
import ppBottom from '../../assets/sv/payment-posting-bottom.jpg';
import arTop from '../../assets/sv/ar-recovery-top.jpg';
import arBottom from '../../assets/sv/ar-recovery-bottom.jpg';
import rcmTop from '../../assets/sv/revenue-cycle-management-top.jpg';
import rcmBottom from '../../assets/sv/revenue-cycle-management-bottom.jpg';
import auTop from '../../assets/sv/medical-billing-audits-top.jpg';
import auBottom from '../../assets/sv/medical-billing-audits-bottom.jpg';
import p2pTop from '../../assets/sv/peer-to-peer-review-top.jpg';
import p2pBottom from '../../assets/sv/peer-to-peer-review-bottom.jpg';

type P = { src: string; pos: string };
export const PHOTOS: Record<string, { top: P; bottom: P }> = {
  'credentialing': { top: { src: credTop, pos: '50% 62%' }, bottom: { src: credBottom, pos: '60% 40%' } },
  'charge-entry': { top: { src: ceTop, pos: '50% 35%' }, bottom: { src: ceBottom, pos: '50% 78%' } },
  'medical-coding': { top: { src: codTop, pos: '60% 35%' }, bottom: { src: dnChart, pos: '70% 40%' } },
  'medical-billing': { top: { src: mbTop, pos: '45% 40%' }, bottom: { src: mbBottom, pos: '50% 60%' } },
  'payment-posting': { top: { src: ppTop, pos: '55% 55%' }, bottom: { src: ppBottom, pos: '50% 60%' } },
  'denial-management': { top: { src: dnPhone, pos: '40% 60%' }, bottom: { src: dnChart, pos: '70% 40%' } },
  'ar-recovery': { top: { src: arTop, pos: '50% 30%' }, bottom: { src: arBottom, pos: '50% 70%' } },
  'revenue-cycle-management': { top: { src: rcmTop, pos: '50% 30%' }, bottom: { src: rcmBottom, pos: '55% 55%' } },
  'medical-billing-audits': { top: { src: auTop, pos: '45% 35%' }, bottom: { src: auBottom, pos: '40% 45%' } },
  'peer-to-peer-review': { top: { src: p2pTop, pos: '35% 45%' }, bottom: { src: p2pBottom, pos: '65% 45%' } },
};
