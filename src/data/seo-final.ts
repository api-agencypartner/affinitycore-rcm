import { fromUrl, toUrl } from './url-slugs';

/** Final SEO titles and meta descriptions from the marketing copy doc (Dec 2026). Overrides by route path. */
export const SEO_FINAL: Record<string, { title?: string; description?: string }> = {
 "/services/": {
  "description": "Medical billing and RCM services for U.S. practices: coding, charge entry, denials, A/R recovery, credentialing and audits, by one accountable team.",
  "title": "Medical Billing & RCM Services for Practices | AffinityCore Billers"
 },
 "/specialties/": {
  "description": "Specialty medical billing for 70 specialties, from cardiology to ABA therapy: certified coders who know each specialty’s codes, modifiers and payer rules.",
  "title": "Specialty Medical Billing Services | AffinityCore Billers"
 },
 "/states/": {
  "description": "Medical billing companies in every state: find your Medicare contractor, Medicaid program and prompt-pay rules, then get a free revenue review.",
  "title": "Medical Billing Companies in All 50 States | AffinityCore Billers"
 },
 "/case-studies/": {
  "description": "Medical billing case studies in practices’ own numbers: denials cut by more than half, aged A/R cleared and time-based codes matched to the notes.",
  "title": "Medical Billing Case Studies & Results | AffinityCore Billers"
 },
 "/blog/": {
  "description": "Medical billing blog: plain-English guides to coding, denials, A/R, credentialing and payer rules, written by the AffinityCore Billers billing team.",
  "title": "Medical Billing Blog: Coding, Denials & RCM | AffinityCore Billers"
 },
 "/about/": {
  "description": "AffinityCore Billers is a U.S. medical billing company in Plano, Texas: certified coders, billers and denial specialists who work inside your systems.",
  "title": "About AffinityCore Billers | U.S. Medical Billing Company"
 },
 "/contact/": {
  "description": "Contact AffinityCore Billers to talk to a U.S.-based medical billing specialist. Get a free revenue assessment of your claims, denials and A/R in 20 seconds.",
  "title": "Contact AffinityCore Billers | Talk to a Medical Billing Expert"
 },
 "/careers/": {
  "description": "Medical billing and coding jobs at AffinityCore Billers: remote and Plano, Texas roles for billers, certified coders and A/R specialists. See open positions.",
  "title": "Medical Billing & Coding Careers | AffinityCore Billers"
 },
 "/services/credentialing/": {
  "title": "Credentialing & Payer Enrollment Services | AffinityCore Billers"
 },
 "/services/medical-coding/": {
  "title": "Medical Coding Services for Practices | AffinityCore Billers"
 },
 "/services/revenue-cycle-management/": {
  "title": "Revenue Cycle Management Services | AffinityCore Billers"
 },
 "/specialties/aba-therapy-billing/": {
  "title": "ABA Therapy Billing Services | AffinityCore Billers",
  "description": "ABA therapy billing services for autism providers: 97151–97158 by credential, units tracked against authorizations and no concurrent billing."
 },
 "/specialties/acupuncture-billing-services/": {
  "title": "Acupuncture Billing Services | AffinityCore Billers",
  "description": "Acupuncture billing services: 97810–97814 by 15-minute unit, Medicare chronic low back pain coverage, visit limits, auto claims and self-pay."
 },
 "/specialties/ccm-billing/": {
  "title": "CCM Billing Services | AffinityCore Billers",
  "description": "CCM billing for chronic care management: 99490, 99439, 99491, PCM and APCM (G0556–G0558) by monthly time, with consent and care plans on file."
 },
 "/specialties/cardiology/": {
  "title": "Cardiology Billing Services | Cardiology Medical Billing"
 },
 "/specialties/chiropractic-billing/": {
  "title": "Chiropractic Billing Services | AffinityCore Billers",
  "description": "Chiropractic billing services: CMT by region (98940–98942), AT, GA and GY modifiers, PART notes, ABNs for maintenance care and auto claims."
 },
 "/specialties/clinical-lab-billing-services/": {
  "title": "Clinical Lab Billing Services | AffinityCore Billers"
 },
 "/specialties/dme-billing/": {
  "title": "DME Billing Services | AffinityCore Billers",
  "description": "DME billing services for DMEPOS suppliers: written orders, prior auth, capped rentals, CPAP compliance, oxygen and KX, ready for Medicare audits."
 },
 "/specialties/dental-billing/": {
  "title": "Dental Billing Services | AffinityCore Billers",
  "description": "Dental billing services: CDT coding, frequency limits, perio by quadrant, crowns with narratives and X-rays, pre-determinations and medical cross-coding."
 },
 "/specialties/ems-billing-services/": {
  "description": "EMS and ambulance billing services: BLS, ALS1 and ALS2 from the run report, loaded mileage, origin and destination modifiers and PCS forms."
 },
 "/specialties/endocrinology-billing/": {
  "description": "Endocrinology medical billing for diabetes and thyroid care: CGM (95249–95251), thyroid FNA, DXA, insulin pumps, DSMT and remote monitoring.",
  "title": "Endocrinology Medical Billing Services | AffinityCore Billers"
 },
 "/specialties/fqhc-billing-services/": {
  "title": "FQHC Billing Services | AffinityCore Billers",
  "description": "FQHC billing services: Medicare PPS encounters (G0466–G0470) on 77X claims, Medicaid wraparound, sliding fee scale and care management."
 },
 "/specialties/family-practice-medical-billing/": {
  "title": "Family Practice Medical Billing Services | AffinityCore Billers",
  "description": "Family practice billing from newborns to seniors: age-based preventive codes, vaccines and VFC, Medicare AWVs and same-day problem visits."
 },
 "/specialties/general-surgery-billing/": {
  "description": "General surgery billing: global periods, modifiers 57, 24, 58, 78 and 79, multiple procedures, assistants and co-surgeons, coded from the op note."
 },
 "/specialties/genetic-genomic-testing-billing/": {
  "title": "Genetic Testing Billing Services | AffinityCore Billers"
 },
 "/specialties/geriatrics-medical-billing-services/": {
  "title": "Geriatrics Medical Billing Services | AffinityCore Billers",
  "description": "Geriatric billing for older-adult care: Medicare AWVs, transitional care management, cognitive assessment (99483), advance care planning and G2211."
 },
 "/specialties/hearing-care-billing/": {
  "title": "Hearing Care Billing Services | AffinityCore Billers",
  "description": "Audiology billing services: diagnostic audiometry, Medicare direct access with modifier AB, hearing aid V-codes, MA hearing benefits and self-pay."
 },
 "/specialties/hematology-billing/": {
  "description": "Hematology billing for blood disorder care: IV iron and drug units, transfusions, bone marrow biopsy (38222), phlebotomy and prior auth."
 },
 "/specialties/hepatology-billing-services/": {
  "description": "Hepatology billing services for liver practices: elastography (91200), paracentesis, liver biopsy, hepatitis and MASH care and drug prior auth."
 },
 "/specialties/home-health-billing/": {
  "title": "Home Health Billing Services | AffinityCore Billers",
  "description": "Home health billing services for Medicare agencies: PDGM 30-day periods, OASIS and HIPPS codes, NOA in 5 days, LUPA thresholds and face-to-face."
 },
 "/specialties/hospice-billing-services/": {
  "title": "Hospice Billing Services | AffinityCore Billers",
  "description": "Hospice billing services for Medicare hospices: NOE within 5 days, four levels of care, RHC rates by day 60, SIA, benefit periods and the cap."
 },
 "/specialties/intensive-outpatient-partial-hospitalization-billing/": {
  "title": "IOP & PHP Billing Services | AffinityCore Billers",
  "description": "IOP and PHP billing for mental health and SUD programs: per diem claims, weekly hour minimums, condition codes 92 and 41 and concurrent reviews."
 },
 "/specialties/infectious-disease-billing/": {
  "description": "Infectious disease billing for ID physicians: hospital consults by payer, OPAT and infusion, HIV care and PrEP, and prolonged services."
 },
 "/specialties/laboratory-billing/": {
  "title": "Laboratory Billing Services | AffinityCore Billers"
 },
 "/specialties/molecular-lab-billing/": {
  "title": "Molecular Lab Billing Services | AffinityCore Billers"
 },
 "/specialties/neurosurgery-billing/": {
  "title": "Neurosurgery Billing Services | AffinityCore Billers",
  "description": "Neurosurgery billing for brain and spine surgeons: craniotomy, laminectomy and fusion by level, navigation, co-surgery, prior auth and globals."
 },
 "/specialties/nursing-home-billing/": {
  "title": "Nursing Home Billing Services | AffinityCore Billers",
  "description": "Nursing home billing for long-term care: Medicaid room and board, patient liability, Medicaid pending, bed holds, Part B and private pay."
 },
 "/specialties/occupational-therapy-billing/": {
  "title": "Occupational Therapy Billing Services | AffinityCore Billers"
 },
 "/specialties/orthotics-billing/": {
  "description": "Orthotics billing for O&P practices: off-the-shelf vs custom L-codes, fitting notes, KX, diabetic shoes and inserts, and each payer’s rules."
 },
 "/specialties/palliative-care-billing/": {
  "title": "Palliative Care Billing Services | AffinityCore Billers",
  "description": "Palliative care billing for physicians and NPs: home, facility and hospital visits, advance care planning, prolonged services and GV/GW."
 },
 "/specialties/physical-therapy-billing/": {
  "title": "Physical Therapy Billing Services | AffinityCore Billers"
 },
 "/specialties/plastic-surgery-billing/": {
  "title": "Plastic Surgery Billing Services | AffinityCore Billers",
  "description": "Plastic surgery billing: medical necessity and prior auth with photos, breast reconstruction and reduction, flaps and grafts, cosmetic kept apart."
 },
 "/specialties/primary-care-billing/": {
  "title": "Primary Care Billing Services | AffinityCore Billers",
  "description": "Primary care billing services: E/M by MDM or time, G2211, preventive and problem visits on the same day, AWVs, care management and quality codes."
 },
 "/specialties/prostheses-billing/": {
  "description": "Prosthetics billing for O&P practices: K-level documentation, base L-codes and additions, microprocessor knees, prior auth and Medicare LCDs."
 },
 "/specialties/psychology-billing/": {
  "title": "Psychology Billing Services | AffinityCore Billers"
 },
 "/specialties/pulmonology-billing/": {
  "description": "Pulmonology billing for lung practices: PFTs and bundling, bronchoscopy, sleep studies, pulmonary rehab, critical care and pro/tech splits."
 },
 "/specialties/rehab-billing/": {
  "title": "Rehab Billing Services | AffinityCore Billers"
 },
 "/specialties/rheumatology-billing/": {
  "description": "Rheumatology billing for arthritis and autoimmune care: biologic infusions, drug units and JZ/JW, biosimilars, prior auth and joint injections."
 },
 "/specialties/skilled-nursing-facility-billing/": {
  "title": "Skilled Nursing Facility Billing | AffinityCore Billers",
  "description": "SNF billing for Medicare Part A stays: PDPM and HIPPS from the 5-day MDS, the 3-day qualifying stay, day-21 coinsurance and consolidated billing."
 },
 "/specialties/speech-therapy-billing/": {
  "title": "Speech Therapy Billing Services | AffinityCore Billers"
 },
 "/specialties/spine-surgery-billing/": {
  "title": "Spine Surgery Billing Services | AffinityCore Billers",
  "description": "Spine surgery billing for orthopedic and neurosurgical spine surgeons: ACDF and lumbar fusion by level, cages, grafts, prior auth and co-surgery."
 },
 "/specialties/sports-medicine-billing-services/": {
  "title": "Sports Medicine Billing Services | AffinityCore Billers",
  "description": "Sports medicine billing: joint injections with ultrasound, drug units, arthroscopy, bracing and DME, concussion care, modifier 25 and fracture care."
 },
 "/specialties/substance-abuse-billing-services/": {
  "title": "Substance Abuse Billing Services | AffinityCore Billers"
 },
 "/specialties/telehealth-billing/": {
  "title": "Telehealth Billing Services | AffinityCore Billers",
  "description": "Telehealth billing for video and audio-only visits: POS 02 and 10, modifiers 95 and 93, Medicare rules through 2027 and each payer’s policy."
 },
 "/specialties/thoracic-surgery-billing/": {
  "title": "Thoracic Surgery Billing Services | AffinityCore Billers",
  "description": "Thoracic surgery billing: VATS and robotic lung resections, bronchoscopy, CABG and valves, add-on codes, co-surgery, assistants and 90-day globals."
 },
 "/specialties/toxicology-lab-billing/": {
  "title": "Toxicology Lab Billing Services | AffinityCore Billers",
  "description": "Toxicology billing for drug testing labs: presumptive 80305–80307 and definitive G0480–G0483 by method and drug class, medical necessity on file."
 },
 "/specialties/traumatology-medical-billing-services/": {
  "title": "Traumatology Medical Billing Services | AffinityCore Billers",
  "description": "Trauma billing for orthopedic trauma and acute care surgeons: fracture care and globals, ORIF, auto PIP, workers’ comp, liens and subrogation."
 },
 "/specialties/vascular-surgery-billing/": {
  "title": "Vascular Surgery Billing Services | AffinityCore Billers",
  "description": "Vascular surgery billing for vein, arterial and dialysis access care: duplex criteria for ablation, revascularization by territory and office labs."
 },
 "/states/alabama/": {
  "title": "Medical Billing Company in Alabama | AffinityCore Billers",
  "description": "Medical billing services in Alabama: Palmetto GBA (JJ) Medicare, Alabama Medicaid and Alabama prompt-pay deadlines tracked on every claim by a U.S. team."
 },
 "/states/alaska/": {
  "title": "Medical Billing Company in Alaska | Alaska Billing Services",
  "description": "Medical billing services in Alaska: Noridian (JF) Medicare, Alaska Medicaid (DenaliCare) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/arizona/": {
  "title": "Medical Billing Company in Arizona | AffinityCore Billers",
  "description": "Medical billing company for Arizona practices in Phoenix, Tucson and beyond: Noridian (JF) Medicare, AHCCCS (Arizona Medicaid) and state prompt-pay rules."
 },
 "/states/arkansas/": {
  "title": "Medical Billing Company in Arkansas | AffinityCore Billers",
  "description": "Medical billing services in Arkansas: Novitas (JH) Medicare, Arkansas Medicaid and Arkansas prompt-pay deadlines tracked on every claim by a U.S. team."
 },
 "/states/california/": {
  "title": "Medical Billing Company in California | AffinityCore Billers",
  "description": "Medical billing company for California practices: Noridian (JE) Medicare, Medi-Cal managed care and the 30-day claim payment rule, tracked daily."
 },
 "/states/colorado/": {
  "title": "Medical Billing Company in Colorado | AffinityCore Billers",
  "description": "Medical billing services in Colorado: Novitas (JH) Medicare, Health First Colorado and Colorado prompt-pay deadlines tracked on every claim by a U.S. team."
 },
 "/states/connecticut/": {
  "title": "Medical Billing Company in Connecticut | AffinityCore Billers",
  "description": "Medical billing company for Connecticut practices in Hartford, New Haven and beyond: NGS (JK) Medicare, HUSKY Health and state prompt-pay rules."
 },
 "/states/delaware/": {
  "title": "Medical Billing Company in Delaware | AffinityCore Billers",
  "description": "Medical billing services in Delaware: Novitas (JL) Medicare, Diamond State Health Plan and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/florida/": {
  "title": "Medical Billing Company in Florida | AffinityCore Billers",
  "description": "Medical billing services in Florida: First Coast (JN) Medicare, Statewide Medicaid Managed Care plans and state prompt-pay rules handled."
 },
 "/states/georgia/": {
  "title": "Medical Billing Company in Georgia | AffinityCore Billers",
  "description": "Medical billing company for Georgia practices in Atlanta, Savannah and beyond: Palmetto GBA (JJ) Medicare, Georgia Medicaid and state prompt-pay rules."
 },
 "/states/hawaii/": {
  "title": "Medical Billing Company in Hawaii | Hawaii Billing Services",
  "description": "Medical billing services in Hawaii: Noridian (JE) Medicare, Med-QUEST (QUEST Integration) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/idaho/": {
  "title": "Medical Billing Company in Idaho | Idaho Billing Services",
  "description": "Medical billing company for Idaho practices in Boise, Meridian and beyond: Noridian (JF) Medicare, Idaho Medicaid and state prompt-pay rules."
 },
 "/states/illinois/": {
  "title": "Medical Billing Company in Illinois | AffinityCore Billers",
  "description": "Medical billing company for Illinois practices in Chicago, Naperville and beyond: NGS (J6) Medicare, Illinois Medicaid and state prompt-pay rules."
 },
 "/states/indiana/": {
  "title": "Medical Billing Company in Indiana | AffinityCore Billers",
  "description": "Medical billing services in Indiana: WPS (J8) Medicare, Indiana Medicaid (HIP and Hoosier plans) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/iowa/": {
  "title": "Medical Billing Company in Iowa | Iowa Billing Services",
  "description": "Medical billing company for Iowa practices in Des Moines, Cedar Rapids and beyond: WPS (J5) Medicare, IA Health Link and state prompt-pay rules."
 },
 "/states/kansas/": {
  "title": "Medical Billing Company in Kansas | Kansas Billing Services",
  "description": "Medical billing company for Kansas practices in Wichita, Overland Park and beyond: WPS (J5) Medicare, KanCare and state prompt-pay rules."
 },
 "/states/kentucky/": {
  "title": "Medical Billing Company in Kentucky | AffinityCore Billers",
  "description": "Medical billing services in Kentucky: CGS (J15) Medicare, Kentucky Medicaid managed care and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/louisiana/": {
  "title": "Medical Billing Company in Louisiana | AffinityCore Billers",
  "description": "Medical billing services in Louisiana: Novitas (JH) Medicare, Healthy Louisiana and Louisiana prompt-pay deadlines tracked on every claim by a U.S. team."
 },
 "/states/maine/": {
  "title": "Medical Billing Company in Maine | Maine Billing Services",
  "description": "Medical billing company for Maine practices in Portland, Bangor and beyond: NGS (JK) Medicare, MaineCare and state prompt-pay rules."
 },
 "/states/maryland/": {
  "title": "Medical Billing Company in Maryland | AffinityCore Billers",
  "description": "Medical billing services in Maryland: Novitas (JL) Medicare, Maryland Medicaid HealthChoice and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/massachusetts/": {
  "title": "Medical Billing Company in Massachusetts | AffinityCore Billers",
  "description": "Medical billing company for Massachusetts practices in Boston, Worcester and beyond: NGS (JK) Medicare, MassHealth and state prompt-pay rules."
 },
 "/states/michigan/": {
  "title": "Medical Billing Company in Michigan | AffinityCore Billers",
  "description": "Medical billing company for Michigan practices in Detroit, Grand Rapids and beyond: WPS (J8) Medicare, Michigan Medicaid and state prompt-pay rules."
 },
 "/states/minnesota/": {
  "title": "Medical Billing Company in Minnesota | AffinityCore Billers",
  "description": "Medical billing services in Minnesota: NGS (J6) Medicare, Minnesota Medical Assistance and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/mississippi/": {
  "title": "Medical Billing Company in Mississippi | AffinityCore Billers",
  "description": "Medical billing company for Mississippi practices in Jackson, Gulfport and beyond: Novitas (JH) Medicare, Mississippi Medicaid and state prompt-pay rules."
 },
 "/states/missouri/": {
  "title": "Medical Billing Company in Missouri | AffinityCore Billers",
  "description": "Medical billing company for Missouri practices in Kansas City, St and beyond: WPS (J5) Medicare, MO HealthNet and state prompt-pay rules."
 },
 "/states/montana/": {
  "title": "Medical Billing Company in Montana | AffinityCore Billers",
  "description": "Medical billing company for Montana practices in Billings, Missoula and beyond: Noridian (JF) Medicare, Montana Medicaid and state prompt-pay rules."
 },
 "/states/nebraska/": {
  "title": "Medical Billing Company in Nebraska | AffinityCore Billers",
  "description": "Medical billing services in Nebraska: WPS (J5) Medicare, Nebraska Medicaid Heritage Health and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/nevada/": {
  "title": "Medical Billing Company in Nevada | Nevada Billing Services",
  "description": "Medical billing company for Nevada practices in Las Vegas, Henderson and beyond: Noridian (JE) Medicare, Nevada Medicaid and state prompt-pay rules."
 },
 "/states/new-hampshire/": {
  "title": "Medical Billing Company in New Hampshire | AffinityCore Billers",
  "description": "Medical billing services in New Hampshire: NGS (JK) Medicare, New Hampshire Medicaid managed care and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/new-jersey/": {
  "title": "Medical Billing Company in New Jersey | AffinityCore Billers",
  "description": "Medical billing company for New Jersey practices in Newark, Jersey City and beyond: Novitas (JL) Medicare, NJ FamilyCare and state prompt-pay rules."
 },
 "/states/new-mexico/": {
  "title": "Medical Billing Company in New Mexico | AffinityCore Billers",
  "description": "Medical billing services in New Mexico: Novitas (JH) Medicare, Turquoise Care (New Mexico Medicaid) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/new-york/": {
  "title": "Medical Billing Company in New York | AffinityCore Billers",
  "description": "Medical billing services in New York: NGS (JK) Medicare, New York Medicaid managed care and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/north-carolina/": {
  "title": "Medical Billing Company in North Carolina | AffinityCore Billers",
  "description": "Medical billing services in North Carolina: Palmetto GBA (JM) Medicare, NC Medicaid Managed Care and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/north-dakota/": {
  "title": "Medical Billing Company in North Dakota | AffinityCore Billers",
  "description": "Medical billing company for North Dakota practices in Fargo, Bismarck and beyond: Noridian (JF) Medicare, North Dakota Medicaid and state prompt-pay rules."
 },
 "/states/ohio/": {
  "title": "Medical Billing Company in Ohio | Ohio Billing Services",
  "description": "Medical billing company for Ohio practices in Columbus, Cleveland and beyond: CGS (J15) Medicare, Ohio Medicaid managed care and state prompt-pay rules."
 },
 "/states/oklahoma/": {
  "title": "Medical Billing Company in Oklahoma | AffinityCore Billers",
  "description": "Medical billing services in Oklahoma: Novitas (JH) Medicare, SoonerCare (Oklahoma Medicaid) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/oregon/": {
  "title": "Medical Billing Company in Oregon | Oregon Billing Services",
  "description": "Medical billing company for Oregon practices in Portland, Salem and beyond: Noridian (JF) Medicare, Oregon Health Plan and state prompt-pay rules."
 },
 "/states/pennsylvania/": {
  "title": "Medical Billing Company in Pennsylvania | AffinityCore Billers",
  "description": "Medical billing services in Pennsylvania: Novitas (JL) Medicare, Pennsylvania Medical Assistance (HealthChoices) and state prompt-pay rules handled."
 },
 "/states/rhode-island/": {
  "title": "Medical Billing Company in Rhode Island | AffinityCore Billers",
  "description": "Medical billing services in Rhode Island: NGS (JK) Medicare, Rhode Island Medicaid (RIte Care) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/south-carolina/": {
  "title": "Medical Billing Company in South Carolina | AffinityCore Billers",
  "description": "Medical billing services in South Carolina: Palmetto GBA (JM) Medicare, Healthy Connections (SC Medicaid) and state prompt-pay rules handled."
 },
 "/states/south-dakota/": {
  "title": "Medical Billing Company in South Dakota | AffinityCore Billers",
  "description": "Medical billing services in South Dakota: Noridian (JF) Medicare, South Dakota Medicaid and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/tennessee/": {
  "title": "Medical Billing Company in Tennessee | AffinityCore Billers",
  "description": "Medical billing company for Tennessee practices in Nashville, Memphis and beyond: Palmetto GBA (JJ) Medicare, TennCare and state prompt-pay rules."
 },
 "/states/texas/": {
  "title": "Medical Billing Company in Texas | Texas Billing Services",
  "description": "Medical billing services in Texas: Novitas (JH) Medicare, Texas Medicaid and STAR plans, and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/utah/": {
  "title": "Medical Billing Company in Utah | Utah Billing Services",
  "description": "Medical billing company for Utah practices in Salt Lake City, Provo and beyond: Noridian (JF) Medicare, Utah Medicaid and state prompt-pay rules."
 },
 "/states/vermont/": {
  "title": "Medical Billing Company in Vermont | AffinityCore Billers",
  "description": "Medical billing services in Vermont: NGS (JK) Medicare, Green Mountain Care (Vermont Medicaid) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/virginia/": {
  "title": "Medical Billing Company in Virginia | AffinityCore Billers",
  "description": "Medical billing services in Virginia: Palmetto GBA (JM) Medicare, Cardinal Care (Virginia Medicaid) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/washington/": {
  "title": "Medical Billing Company in Washington | AffinityCore Billers",
  "description": "Medical billing services in Washington: Noridian (JF) Medicare, Apple Health (Washington Medicaid) and state prompt-pay deadlines, tracked by a U.S. team."
 },
 "/states/west-virginia/": {
  "title": "Medical Billing Company in West Virginia | AffinityCore Billers",
  "description": "Medical billing services in West Virginia: Palmetto GBA (JM) Medicare, West Virginia Medicaid (Mountain Health Trust) and state prompt-pay rules handled."
 },
 "/states/wisconsin/": {
  "title": "Medical Billing Company in Wisconsin | AffinityCore Billers",
  "description": "Medical billing company for Wisconsin practices in Milwaukee, Madison and beyond: NGS (J6) Medicare, Wisconsin Medicaid and state prompt-pay rules."
 },
 "/states/wyoming/": {
  "title": "Medical Billing Company in Wyoming | AffinityCore Billers",
  "description": "Medical billing company for Wyoming practices in Cheyenne, Casper and beyond: Noridian (JF) Medicare, Wyoming Medicaid and state prompt-pay rules."
 }
};

/** Merge the final SEO copy for a route into its metadata. */
export function withSeoFinal<T extends { title?: unknown; description?: unknown }>(path: string, meta: T): T {
  const f = SEO_FINAL[path] ?? SEO_FINAL[fromUrl(path)];
  /* canonicals follow the public slugs (data/url-slugs.ts) */
  const m = meta as T & { alternates?: { canonical?: string } };
  if (m.alternates?.canonical) m.alternates = { ...m.alternates, canonical: toUrl(m.alternates.canonical) };
  if (!f) return m;
  return { ...m, ...(f.title ? { title: { absolute: f.title } } : {}), ...(f.description ? { description: f.description } : {}) };
}

/** Client-side title/description for views that still set document.title: use the final SEO copy for the current route. */
const routeKey = () => {
  if (typeof window === 'undefined') return undefined;
  const raw = fromUrl(window.location.pathname.replace(process.env.NEXT_PUBLIC_BASE ?? '', '') || '/');
  const p = raw.endsWith('/') ? raw : `${raw}/`;
  return Object.keys(SEO_FINAL).filter((k) => k.length > 1 && p.endsWith(k)).sort((a, b) => b.length - a.length)[0];
};
export const finalTitle = (fallback: string) => { const k = routeKey(); return (k && SEO_FINAL[k].title) || fallback; };
export const finalDesc = (fallback: string) => { const k = routeKey(); return (k && SEO_FINAL[k].description) || fallback; };
