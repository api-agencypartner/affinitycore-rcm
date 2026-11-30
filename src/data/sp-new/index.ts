/** All specialty pages added in Dec 2026, in display order within each group. Add each batch's array here. */
import { REHAB_PAGES } from './rehab';
import { LAB_PAGES } from './lab';
import { BEHAVIORAL_PAGES } from './behavioral';
import type { NewSpecialty } from './kit';

export const NEW_SPECIALTIES: NewSpecialty[] = [...REHAB_PAGES, ...LAB_PAGES, ...BEHAVIORAL_PAGES];
