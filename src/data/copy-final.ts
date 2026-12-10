/**
 * Per-page versions of template lines, from the marketing copy doc (Dec 2026).
 * Each page names its own specialty or state; the template line stays as the fallback.
 */
type Lines = Partial<Record<'ehr' | 'gains' | 'statesP' | 'cycle' | 'hours' | 'live' | 'process', string>>;
export const COPY_FINAL: Record<'specialties' | 'services' | 'states', Record<string, Lines>> = {
 "specialties": {
  "aba-therapy-billing": {
   "ehr": "ABA therapy billing done in the EHR you use.",
   "gains": "Up to 30% more ABA therapy cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill ABA therapy practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "ambulatory-surgery-centers": {
   "ehr": "ASC billing, done in the EHR your team uses.",
   "gains": "Up to 30% more ASC revenue, with no added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill ASC practices nationwide from our Plano, Texas office, in your time zone, with every state’s rules built into the work."
  },
  "acupuncture-billing-services": {
   "ehr": "Acupuncture billing done in the EHR you use.",
   "gains": "Up to 30% more acupuncture cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill acupuncture practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "allergy-and-immunology": {
   "ehr": "Allergy billing done inside the EHR you use.",
   "gains": "Up to 30% more allergy revenue, with no new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill allergy groups nationwide from our Plano, Texas office, in your time zone, with each state’s rules built into the work."
  },
  "anesthesia": {
   "ehr": "Anesthesia billing done inside your own EHR.",
   "gains": "Up to 30% more anesthesia revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill anesthesia practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "ccm-billing": {
   "ehr": "CCM billing, done in the EHR your team uses.",
   "gains": "Up to 30% more CCM revenue, with no added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill CCM practices nationwide from our Plano, Texas office, in your time zone, with every state’s rules built into the work."
  },
  "cardiology": {
   "ehr": "Cardiology billing done inside your own EHR.",
   "gains": "Up to 30% more cardiology revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill cardiology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "chiropractic-billing": {
   "ehr": "Chiropractic billing inside the EHR you use.",
   "gains": "Up to 30% more chiropractic revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill chiropractic groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "clinical-lab-billing-services": {
   "ehr": "Clinical lab billing inside the EHR you use.",
   "gains": "Up to 30% more clinical lab revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill clinical lab groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "dme-billing": {
   "ehr": "DME billing, done in the EHR your team uses.",
   "gains": "Up to 30% more DME revenue, with no added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill DME practices nationwide from our Plano, Texas office, in your time zone, with every state’s rules built into the work."
  },
  "dental-billing": {
   "ehr": "Dental billing, done inside the EHR you use.",
   "gains": "Up to 30% more dental cash, with no added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill dental practices across the U.S. from our Plano, Texas office, in your time zone, with local rules built into the work."
  },
  "dermatology": {
   "ehr": "Dermatology billing done in the EHR you use.",
   "gains": "Up to 30% more dermatology cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill dermatology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "ems-billing-services": {
   "ehr": "EMS billing, done in the EHR your team uses.",
   "gains": "Up to 30% more EMS revenue, with no added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill EMS practices nationwide from our Plano, Texas office, in your time zone, with every state’s rules built into the work."
  },
  "endocrinology-billing": {
   "ehr": "Endocrinology billing, done inside your EHR.",
   "gains": "Up to 30% more endocrinology cash. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill endocrinology groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in.",
   "process": "How our endocrinology medical billing is run."
  },
  "fqhc-billing-services": {
   "ehr": "FQHC billing inside the EHR you already use.",
   "gains": "Up to 30% more FQHC cash. No one added to payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill FQHC practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built into the work."
  },
  "family-practice-medical-billing": {
   "ehr": "Family practice billing inside your own EHR.",
   "gains": "Up to 30% more family practice cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill family practice practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "gastroenterology": {
   "ehr": "Gastroenterology billing in the EHR you use.",
   "gains": "Up to 30% more gastroenterology revenue collected.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay clock. We bill gastroenterology groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "general-surgery-billing": {
   "ehr": "General surgery billing inside your own EHR.",
   "gains": "Up to 30% more general surgery cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill general surgery practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "genetic-genomic-testing-billing": {
   "ehr": "Genetic testing billing inside your own EHR.",
   "gains": "Up to 30% more genetic testing cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill genetic testing practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "geriatrics-medical-billing-services": {
   "ehr": "Geriatrics billing done inside your own EHR.",
   "gains": "Up to 30% more geriatrics revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill geriatrics practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "hearing-care-billing": {
   "ehr": "Hearing care billing inside the EHR you use.",
   "gains": "Up to 30% more hearing care revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill hearing care groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in.",
   "process": "How our audiology billing services get done."
  },
  "hematology-billing": {
   "ehr": "Hematology billing done inside your own EHR.",
   "gains": "Up to 30% more hematology revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill hematology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "hepatology-billing-services": {
   "ehr": "Hepatology billing done inside your own EHR.",
   "gains": "Up to 30% more hepatology revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill hepatology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "home-health-billing": {
   "ehr": "Home health billing done in the EHR you use.",
   "gains": "Up to 30% more home health cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill home health practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "hospice-billing-services": {
   "ehr": "Hospice billing done inside the EHR you use.",
   "gains": "Up to 30% more hospice revenue, with no new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill hospice groups nationwide from our Plano, Texas office, in your time zone, with each state’s rules built into the work."
  },
  "intensive-outpatient-partial-hospitalization-billing": {
   "ehr": "IOP and PHP billing done in the EHR you use.",
   "gains": "Up to 30% more IOP and PHP cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill IOP and PHP practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "infectious-disease-billing": {
   "ehr": "Infectious disease billing done in your EHR.",
   "gains": "Up to 30% more infectious disease cash each month.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill infectious disease groups nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "internal-medicine": {
   "ehr": "Internal medicine billing, done in your EHR.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill internal medicine practices across the U.S. from our Plano, Texas office, in your time zone, with local rules built in.",
   "gains": "Internal medicine: up to 30% more cash. No hiring."
  },
  "laboratory-billing": {
   "ehr": "Laboratory billing done inside your own EHR.",
   "gains": "Up to 30% more laboratory revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill laboratory practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "mental-health": {
   "ehr": "Mental health billing, done inside your EHR.",
   "gains": "Up to 30% more mental health cash. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill mental health groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "molecular-lab-billing": {
   "ehr": "Molecular lab billing, done inside your EHR.",
   "gains": "Up to 30% more molecular lab cash. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill molecular lab groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "nephrology": {
   "ehr": "Nephrology billing done inside your own EHR.",
   "gains": "Up to 30% more nephrology revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill nephrology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "neurology": {
   "ehr": "Neurology billing, done inside your own EHR.",
   "gains": "Up to 30% more neurology revenue. No hires needed.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill neurology practices across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in.",
   "process": "How we deliver neurology medical billing."
  },
  "neurosurgery-billing": {
   "ehr": "Neurosurgery billing inside the EHR you use.",
   "gains": "Up to 30% more neurosurgery revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill neurosurgery groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "nursing-home-billing": {
   "ehr": "Nursing home billing inside the EHR you use.",
   "gains": "Up to 30% more nursing home revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill nursing home groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "obstetrics-and-gynecology": {
   "ehr": "OB/GYN billing, done inside the EHR you use.",
   "gains": "Up to 30% more OB/GYN cash, with no added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill OB/GYN practices across the U.S. from our Plano, Texas office, in your time zone, with local rules built into the work.",
   "process": "How our OB/GYN medical billing is done."
  },
  "occupational-therapy-billing": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill occupational therapy groups across the U.S. from our Plano, Texas office, in your time zone, with local rules built in.",
   "ehr": "Occupational therapy billing inside the EHR.",
   "gains": "OT billing: up to 30% more revenue, no new hiring."
  },
  "oncology": {
   "ehr": "Oncology billing in the EHR you already use.",
   "gains": "Up to 30% more oncology revenue. No added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid program and prompt-pay deadline. We bill oncology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "ophthalmology": {
   "ehr": "Ophthalmology billing, done inside your EHR.",
   "gains": "Up to 30% more ophthalmology cash. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill ophthalmology groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in.",
   "process": "How we deliver ophthalmology medical billing."
  },
  "orthopedics": {
   "ehr": "Orthopedic billing done inside your own EHR.",
   "gains": "Up to 30% more orthopedic revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill orthopedic practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in.",
   "process": "How our orthopedic medical billing is done."
  },
  "orthotics-billing": {
   "ehr": "Orthotics billing, done inside your own EHR.",
   "gains": "Up to 30% more orthotics revenue. No hires needed.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill orthotics practices across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "pain-management": {
   "ehr": "Pain management billing inside your own EHR.",
   "gains": "Up to 30% more pain management cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill pain management practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "palliative-care-billing": {
   "ehr": "Palliative care billing inside your own EHR.",
   "gains": "Up to 30% more palliative care cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill palliative care practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "pathology": {
   "ehr": "Pathology billing, done inside your own EHR.",
   "gains": "Up to 30% more pathology revenue. No hires needed.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill pathology practices across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "pediatrics": {
   "ehr": "Pediatric billing, done inside your own EHR.",
   "gains": "Up to 30% more pediatric revenue. No hires needed.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill pediatric practices across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "physical-therapy-billing": {
   "ehr": "Physical therapy billing in the EHR you use.",
   "gains": "Up to 30% more physical therapy revenue collected.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay clock. We bill physical therapy groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "plastic-surgery-billing": {
   "ehr": "Plastic surgery billing inside your own EHR.",
   "gains": "Up to 30% more plastic surgery cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill plastic surgery practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "podiatry": {
   "ehr": "Podiatry billing in the EHR you already use.",
   "gains": "Up to 30% more podiatry revenue. No added payroll.",
   "statesP": "Every state has its own Medicare contractor, Medicaid program and prompt-pay deadline. We bill podiatry practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "primary-care-billing": {
   "ehr": "Primary care billing inside the EHR you use.",
   "gains": "Up to 30% more primary care revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill primary care groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "prostheses-billing": {
   "ehr": "Prosthetics billing done in the EHR you use.",
   "gains": "Up to 30% more prosthetics cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill prosthetics practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "psychiatry": {
   "ehr": "Psychiatry billing done inside your own EHR.",
   "gains": "Up to 30% more psychiatry revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill psychiatry practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "psychology-billing": {
   "ehr": "Psychology billing done inside your own EHR.",
   "gains": "Up to 30% more psychology revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill psychology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "pulmonology-billing": {
   "ehr": "Pulmonology billing done in the EHR you use.",
   "gains": "Up to 30% more pulmonology cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill pulmonology practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "radiology": {
   "ehr": "Radiology billing, done inside your own EHR.",
   "gains": "Up to 30% more radiology revenue. No hires needed.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill radiology practices across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "rehab-billing": {
   "ehr": "Rehab billing inside the EHR your team uses.",
   "gains": "Up to 30% more rehab revenue, with no extra staff.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay clock. We bill rehab groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built into the work."
  },
  "rheumatology-billing": {
   "ehr": "Rheumatology billing inside the EHR you use.",
   "gains": "Up to 30% more rheumatology revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill rheumatology groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "skilled-nursing-facility-billing": {
   "ehr": "Skilled nursing facility billing in the EHR.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay clock. We bill skilled nursing facility groups across the U.S. from our Plano, Texas office, in your time zone, with local rules built in.",
   "gains": "Up to 30% more skilled nursing cash. No new hires."
  },
  "speech-therapy-billing": {
   "ehr": "Speech therapy billing done inside your EHR.",
   "gains": "Speech therapy: up to 30% more cash, no new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill speech therapy practices nationwide from our Plano, Texas office, in your time zone, with every state’s rules built in."
  },
  "spine-surgery-billing": {
   "ehr": "Spine surgery billing, done inside your EHR.",
   "gains": "Up to 30% more spine surgery cash. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill spine surgery groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "sports-medicine-billing-services": {
   "ehr": "Sports medicine billing inside your own EHR.",
   "gains": "Up to 30% more sports medicine cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill sports medicine practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "substance-abuse-billing-services": {
   "ehr": "Substance abuse billing inside your own EHR.",
   "gains": "Up to 30% more substance abuse cash. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill substance abuse practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "telehealth-billing": {
   "ehr": "Telehealth billing done inside your own EHR.",
   "gains": "Up to 30% more telehealth revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill telehealth practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "thoracic-surgery-billing": {
   "ehr": "Thoracic surgery billing in the EHR you use.",
   "gains": "Up to 30% more thoracic surgery revenue collected.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay clock. We bill thoracic surgery groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "toxicology-lab-billing": {
   "ehr": "Toxicology lab billing done inside your EHR.",
   "gains": "Toxicology lab: up to 30% more cash, no new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill toxicology lab practices nationwide from our Plano, Texas office, in your time zone, with every state’s rules built in.",
   "process": "Our toxicology billing and lab coding process."
  },
  "traumatology-medical-billing-services": {
   "ehr": "Traumatology billing inside the EHR you use.",
   "gains": "Up to 30% more traumatology revenue. No new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill traumatology groups across the U.S. from our Plano, Texas office, in your time zone, with every state’s rules built in.",
   "process": "How our trauma billing and coding gets done."
  },
  "urgent-care": {
   "ehr": "Urgent care billing done in the EHR you use.",
   "gains": "Up to 30% more urgent care cash. No added payroll.",
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill urgent care practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "urology": {
   "ehr": "Urology billing done inside the EHR you use.",
   "gains": "Up to 30% more urology revenue, with no new hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill urology groups nationwide from our Plano, Texas office, in your time zone, with each state’s rules built into the work.",
   "process": "How we deliver urology medical billing."
  },
  "vascular-surgery-billing": {
   "ehr": "Vascular surgery billing in the EHR you use.",
   "gains": "Up to 30% more vascular surgery revenue collected.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay clock. We bill vascular surgery groups across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "wound-care": {
   "ehr": "Wound care billing done inside your own EHR.",
   "gains": "Up to 30% more wound care revenue. No extra hires.",
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We bill wound care practices across the U.S. from our Plano, Texas office, in your time zone, with each state’s rules built in."
  }
 },
 "services": {
  "ar-recovery": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run A/R recovery for practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "charge-entry": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run charge entry for practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "credentialing": {
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run credentialing for practices nationwide from our Plano, Texas office, in your time zone, with each state’s rules built in."
  },
  "denial-management": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run denial management for practices across the U.S. from Plano, Texas, in your time zone, with every state’s rules built in."
  },
  "medical-billing": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We handle medical billing for practices across the U.S. from Plano, Texas, in your time zone, with each state’s rules built in."
  },
  "medical-billing-audits": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run billing audits for practices across the U.S. from our Plano, Texas office, in your time zone, with local rules built in."
  },
  "medical-coding": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run medical coding for practices across the U.S. from our Plano, Texas office, in your time zone, with local rules built in."
  },
  "payment-posting": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We handle payment posting for practices across the U.S. from Plano, Texas, in your time zone, with each state’s rules built in."
  },
  "peer-to-peer-review": {
   "statesP": "Every state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We handle peer-to-peer reviews for practices nationwide from Plano, Texas, in your time zone, with each state’s rules built in."
  },
  "revenue-cycle-management": {
   "statesP": "Each state has its own Medicare contractor, Medicaid plans and prompt-pay deadline. We run revenue cycle management for practices nationwide from Plano, Texas, in your time zone, with each state’s rules built in."
  }
 },
 "states": {
  "alabama": {
   "cycle": "All of your Alabama billing, or just the piece you need.",
   "live": "Live in 30 days, no Alabama cash flow gap.",
   "hours": "Alabama billers that keep your hours."
  },
  "alaska": {
   "cycle": "One team for Alaska billing, or just the piece you need.",
   "hours": "An Alaska billing team on your hours.",
   "live": "Moved over in 30 days, no Alaska cash gap."
  },
  "arizona": {
   "cycle": "All of your Arizona billing, or just the piece you need.",
   "live": "Live in 30 days, no Arizona cash flow gap.",
   "hours": "Arizona billers that keep your hours."
  },
  "arkansas": {
   "cycle": "Full-cycle Arkansas billing, or just the piece you need.",
   "hours": "Arkansas billing, done on your hours.",
   "live": "Live in 30 days with no Arkansas cash gap."
  },
  "california": {
   "cycle": "Complete California billing, or just the piece you need.",
   "hours": "California billing in your time zone.",
   "live": "California billing live by day 30, no gap."
  },
  "colorado": {
   "cycle": "Full-cycle Colorado billing, or just the piece you need.",
   "hours": "Colorado billing, done on your hours.",
   "live": "Live in 30 days with no Colorado cash gap."
  },
  "connecticut": {
   "cycle": "All of your Connecticut RCM, or just the piece you need.",
   "hours": "Billing that keeps Connecticut hours.",
   "live": "Connecticut: live in 30 days, no cash gap."
  },
  "delaware": {
   "cycle": "Full-cycle Delaware billing, or just the piece you need.",
   "hours": "Delaware billing, done on your hours.",
   "live": "Live in 30 days with no Delaware cash gap."
  },
  "florida": {
   "cycle": "All of your Florida billing, or just the piece you need.",
   "hours": "A Florida billing team on your hours.",
   "live": "Live in 30 days, no Florida cash flow gap."
  },
  "georgia": {
   "cycle": "All of your Georgia billing, or just the piece you need.",
   "hours": "A Georgia billing team on your hours.",
   "live": "Live in 30 days, no Georgia cash flow gap."
  },
  "hawaii": {
   "cycle": "One team for Hawaii billing, or just the piece you need.",
   "hours": "A Hawaii billing team, on your hours.",
   "live": "Moved over in 30 days, no Hawaii cash gap."
  },
  "idaho": {
   "cycle": "Complete Idaho revenue cycle work, or the part you need.",
   "hours": "Idaho billing done in your time zone.",
   "live": "Live in 30 days, no Idaho cash gap at all."
  },
  "illinois": {
   "cycle": "Full-cycle Illinois billing, or just the piece you need.",
   "hours": "Illinois billing, done on your hours.",
   "live": "Live in 30 days with no Illinois cash gap."
  },
  "indiana": {
   "cycle": "All of your Indiana billing, or just the piece you need.",
   "live": "Live in 30 days, no Indiana cash flow gap.",
   "hours": "Indiana billers that keep your hours."
  },
  "iowa": {
   "cycle": "Complete Iowa revenue cycle work, or the piece you need.",
   "hours": "Iowa billing, done in your time zone.",
   "live": "Switched in 30 days with no Iowa cash gap."
  },
  "kansas": {
   "cycle": "One team for Kansas billing, or just the piece you need.",
   "hours": "A Kansas billing team, on your hours.",
   "live": "Moved over in 30 days, no Kansas cash gap."
  },
  "kentucky": {
   "cycle": "Full-cycle Kentucky billing, or just the piece you need.",
   "hours": "Kentucky billing, done on your hours.",
   "live": "Live in 30 days with no Kentucky cash gap."
  },
  "louisiana": {
   "cycle": "Full-cycle Louisiana billing, or just the part you need.",
   "hours": "Louisiana billing done on your hours.",
   "live": "Louisiana billing live in 30 days, no gap."
  },
  "maine": {
   "cycle": "Complete Maine revenue cycle work, or the part you need.",
   "hours": "Maine billing done in your time zone.",
   "live": "Live in 30 days, no Maine cash gap at all."
  },
  "maryland": {
   "cycle": "Full-cycle Maryland billing, or just the piece you need.",
   "hours": "Maryland billing, done on your hours.",
   "live": "Live in 30 days with no Maryland cash gap."
  },
  "massachusetts": {
   "cycle": "Full-cycle Massachusetts RCM, or just the part you need.",
   "hours": "Billers on Massachusetts time, daily.",
   "live": "Massachusetts billing switched in 30 days."
  },
  "michigan": {
   "cycle": "Full-cycle Michigan billing, or just the piece you need.",
   "hours": "Michigan billing, done on your hours.",
   "live": "Live in 30 days with no Michigan cash gap."
  },
  "minnesota": {
   "cycle": "Full-cycle Minnesota billing, or just the part you need.",
   "hours": "Minnesota billing done on your hours.",
   "live": "Minnesota billing live in 30 days, no gap."
  },
  "mississippi": {
   "cycle": "All of your Mississippi RCM, or just the piece you need.",
   "hours": "Billing that keeps Mississippi hours.",
   "live": "Mississippi: live in 30 days, no cash gap."
  },
  "missouri": {
   "cycle": "Full-cycle Missouri billing, or just the piece you need.",
   "hours": "Missouri billing, done on your hours.",
   "live": "Live in 30 days with no Missouri cash gap."
  },
  "montana": {
   "cycle": "All of your Montana billing, or just the piece you need.",
   "hours": "A Montana billing team on your hours.",
   "live": "Live in 30 days, no Montana cash flow gap."
  },
  "nebraska": {
   "cycle": "Full-cycle Nebraska billing, or just the piece you need.",
   "hours": "Nebraska billing, done on your hours.",
   "live": "Live in 30 days with no Nebraska cash gap."
  },
  "nevada": {
   "cycle": "One team for Nevada billing, or just the piece you need.",
   "hours": "A Nevada billing team, on your hours.",
   "live": "Moved over in 30 days, no Nevada cash gap."
  },
  "new-hampshire": {
   "cycle": "Full-cycle New Hampshire RCM, or just the part you need.",
   "hours": "Billers on New Hampshire time, daily.",
   "live": "New Hampshire billing switched in 30 days."
  },
  "new-jersey": {
   "cycle": "Complete New Jersey billing, or just the piece you need.",
   "hours": "New Jersey billing in your time zone.",
   "live": "New Jersey billing live by day 30, no gap."
  },
  "new-mexico": {
   "cycle": "Complete New Mexico billing, or just the piece you need.",
   "hours": "New Mexico billing in your time zone.",
   "live": "New Mexico billing live by day 30, no gap."
  },
  "new-york": {
   "cycle": "Full-cycle New York billing, or just the piece you need.",
   "hours": "New York billing, done on your hours.",
   "live": "Live in 30 days with no New York cash gap."
  },
  "north-carolina": {
   "cycle": "Full-cycle North Carolina billing, or the part you need.",
   "hours": "North Carolina billing on your hours.",
   "live": "North Carolina billing is live in 30 days."
  },
  "north-dakota": {
   "cycle": "Full-cycle North Dakota RCM, or just the piece you need.",
   "hours": "A team that keeps North Dakota hours.",
   "live": "Live in 30 days, no North Dakota cash gap."
  },
  "ohio": {
   "cycle": "Complete Ohio revenue cycle work, or the piece you need.",
   "hours": "Ohio billing, done in your time zone.",
   "live": "Switched in 30 days with no Ohio cash gap."
  },
  "oklahoma": {
   "cycle": "Full-cycle Oklahoma billing, or just the piece you need.",
   "hours": "Oklahoma billing, done on your hours.",
   "live": "Live in 30 days with no Oklahoma cash gap."
  },
  "oregon": {
   "cycle": "One team for Oregon billing, or just the piece you need.",
   "hours": "An Oregon billing team on your hours.",
   "live": "Moved over in 30 days, no Oregon cash gap."
  },
  "pennsylvania": {
   "cycle": "Full-cycle Pennsylvania RCM, or just the piece you need.",
   "hours": "A team that keeps Pennsylvania hours.",
   "live": "Live in 30 days, no Pennsylvania cash gap."
  },
  "rhode-island": {
   "cycle": "Full-cycle Rhode Island RCM, or just the piece you need.",
   "hours": "A team that keeps Rhode Island hours.",
   "live": "Live in 30 days, no Rhode Island cash gap."
  },
  "south-carolina": {
   "cycle": "Full-cycle South Carolina billing, or the part you need.",
   "hours": "South Carolina billing on your hours.",
   "live": "South Carolina billing is live in 30 days."
  },
  "south-dakota": {
   "cycle": "Full-cycle South Dakota RCM, or just the piece you need.",
   "hours": "A team that keeps South Dakota hours.",
   "live": "Live in 30 days, no South Dakota cash gap."
  },
  "tennessee": {
   "cycle": "Full-cycle Tennessee billing, or just the part you need.",
   "hours": "Tennessee billing done on your hours.",
   "live": "Tennessee billing live in 30 days, no gap."
  },
  "texas": {
   "cycle": "Complete Texas revenue cycle work, or the part you need.",
   "hours": "Texas billing done in your time zone.",
   "live": "Live in 30 days, no Texas cash gap at all."
  },
  "utah": {
   "cycle": "Complete Utah revenue cycle work, or the piece you need.",
   "hours": "Utah billing, done in your time zone.",
   "live": "Switched in 30 days with no Utah cash gap."
  },
  "vermont": {
   "cycle": "All of your Vermont billing, or just the piece you need.",
   "hours": "A Vermont billing team on your hours.",
   "live": "Live in 30 days, no Vermont cash flow gap."
  },
  "virginia": {
   "cycle": "Full-cycle Virginia billing, or just the piece you need.",
   "hours": "Virginia billing, done on your hours.",
   "live": "Live in 30 days with no Virginia cash gap."
  },
  "washington": {
   "cycle": "Complete Washington billing, or just the piece you need.",
   "hours": "Washington billing in your time zone.",
   "live": "Washington billing live by day 30, no gap."
  },
  "west-virginia": {
   "cycle": "Full-cycle West Virginia RCM, or just the part you need.",
   "hours": "Billers on West Virginia time, daily.",
   "live": "West Virginia billing switched in 30 days."
  },
  "wisconsin": {
   "cycle": "Full-cycle Wisconsin billing, or just the part you need.",
   "hours": "Wisconsin billing done on your hours.",
   "live": "Wisconsin billing live in 30 days, no gap."
  },
  "wyoming": {
   "cycle": "All of your Wyoming billing, or just the piece you need.",
   "hours": "A Wyoming billing team on your hours.",
   "live": "Live in 30 days, no Wyoming cash flow gap."
  }
 }
};

/**
 * Split a heading into two lines for SplitWords, as evenly as possible (the template lines it replaces
 * are split near the middle). A clause break (after . , ; :) wins when it is within 4 characters of the
 * most even split. If either half is longer than `max` (the template's longest line), the heading is
 * returned whole so text-wrap: balance spreads it evenly.
 */
export function twoLines(text: string, max = 26): string[] {
  const spaces = [...text.matchAll(/ /g)].map((m) => m.index ?? 0);
  if (!spaces.length) return [text, ''];
  const cost = (i: number) => Math.max(i, text.length - i - 1);
  const best = Math.min(...spaces.map(cost));
  const clause = spaces.filter((i) => /[.,;:]/.test(text[i - 1]) && cost(i) - best <= 4).sort((a, b) => cost(a) - cost(b))[0];
  const i = clause ?? spaces.sort((a, b) => cost(a) - cost(b))[0];
  const two = [text.slice(0, i), text.slice(i + 1)];
  // Halves longer than the template's longest line would wrap to a third line; let the browser balance it instead.
  return two.every((l) => l.length <= max) ? two : [text];
}
