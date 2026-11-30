/** All specialty pages added in Dec 2026, in display order within each group. Add each batch's array here. */
import { REHAB_PAGES } from './rehab';
import { LAB_PAGES } from './lab';
import { BEHAVIORAL_PAGES } from './behavioral';
import { PRIMARY_NEW_PAGES } from './primary';
import { POSTACUTE_PAGES } from './postacute';
import { SURGICAL_PAGES } from './surgical';
import { MEDICAL_PAGES } from './medical';
import { SUPPLIER_PAGES } from './suppliers';
import type { NewSpecialty } from './kit';

export const NEW_SPECIALTIES: NewSpecialty[] = [...REHAB_PAGES, ...LAB_PAGES, ...BEHAVIORAL_PAGES, ...PRIMARY_NEW_PAGES, ...POSTACUTE_PAGES, ...SURGICAL_PAGES, ...MEDICAL_PAGES, ...SUPPLIER_PAGES];
