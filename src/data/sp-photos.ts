/* Licensed Envato photos for the original specialties (Strapi: specialty.heroImage).
   The Dec 2026 specialties keep theirs in sp-new/photos.ts; specialtyPhoto() checks both. */
import sp_0 from '../assets/sp/allergy-and-immunology.webp';
import sp_1 from '../assets/sp/ambulatory-surgery-centers.webp';
import sp_2 from '../assets/sp/anesthesia.webp';
import sp_3 from '../assets/sp/case-ortho.webp';
import sp_4 from '../assets/sp/contact.webp';
import sp_5 from '../assets/sp/dermatology.webp';
import sp_6 from '../assets/sp/gastroenterology.webp';
import sp_7 from '../assets/sp/internal-medicine.webp';
import sp_8 from '../assets/sp/mental-health.webp';
import sp_9 from '../assets/sp/nephrology.webp';
import sp_10 from '../assets/sp/neurology.webp';
import sp_11 from '../assets/sp/obstetrics-and-gynecology.webp';
import sp_12 from '../assets/sp/oncology.webp';
import sp_13 from '../assets/sp/ophthalmology.webp';
import sp_14 from '../assets/sp/orthopedics.webp';
import sp_15 from '../assets/sp/pain-management.webp';
import sp_16 from '../assets/sp/pathology.webp';
import sp_17 from '../assets/sp/pediatrics.webp';
import sp_18 from '../assets/sp/podiatry.webp';
import sp_19 from '../assets/sp/psychiatry.webp';
import sp_20 from '../assets/sp/radiology.webp';
import sp_21 from '../assets/sp/urgent-care.webp';
import sp_22 from '../assets/sp/urology.webp';
import sp_23 from '../assets/sp/wound-care.webp';
import cardiology from '../assets/hero-2.jpg'; // cardiology uses the shared hero photo (SpecialtyFull.photo 'h2')
import { NEW_IMG } from './sp-new/photos';

export const SP_IMG: Record<string, string> = { 'cardiology': cardiology, 'allergy-and-immunology': sp_0, 'ambulatory-surgery-centers': sp_1, 'anesthesia': sp_2, 'case-ortho': sp_3, 'contact': sp_4, 'dermatology': sp_5, 'gastroenterology': sp_6, 'internal-medicine': sp_7, 'mental-health': sp_8, 'nephrology': sp_9, 'neurology': sp_10, 'obstetrics-and-gynecology': sp_11, 'oncology': sp_12, 'ophthalmology': sp_13, 'orthopedics': sp_14, 'pain-management': sp_15, 'pathology': sp_16, 'pediatrics': sp_17, 'podiatry': sp_18, 'psychiatry': sp_19, 'radiology': sp_20, 'urgent-care': sp_21, 'urology': sp_22, 'wound-care': sp_23 };

export const specialtyPhoto = (slug: string): string | undefined => SP_IMG[slug] ?? NEW_IMG[slug];
