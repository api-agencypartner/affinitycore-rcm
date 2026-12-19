import type { Metadata } from 'next';
import { CaseTemplatePage } from '../../../views/CaseTemplates';

export const metadata: Metadata = {
  title: 'Case study template A · Design system',
  description: 'Review preview of a case study detail template.',
  robots: { index: false, follow: false },
};
export default function Page() { return <CaseTemplatePage t="a" />; }
