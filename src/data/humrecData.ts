export type CourseCategory =
  | 'All Courses'
  | 'Health & Safety'
  | 'Operator Training'
  | 'Fire & First Aid'
  | 'Working at Heights'
  | 'Dangerous Goods'
  | 'Refresher';

export type AccreditationKey = 'etdp' | 'teta' | 'ceta' | 'qcto' | 'saiosh' | 'dol';

export type PolicyType = 'privacy' | 'terms' | 'popia';

export interface CourseItem {
  id: string;
  title: string;
  category: Exclude<CourseCategory, 'All Courses' | 'Refresher'>;
  refresher: boolean;
  status: string;
  statusType: 'success' | 'warning';
  summary: string;
  duration: string;
  validity: string;
  delivery: string;
  onsite: boolean;
  prerequisites: string;
  bring: string;
  assessment: string;
}

export interface AccreditationItem {
  key: AccreditationKey;
  shortLabel: string;
  name: string;
  number: string;
  scope: string;
  date: string;
}

export interface CampusLocation {
  id: string;
  badge: string;
  title: string;
  venueValue: string;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  mapsUrl: string;
}

export interface QuoteDrawerOptions {
  course?: string;
  venue?: string;
  notes?: string;
}

export interface SavedQuoteRecord {
  refNum: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  learners: number;
  venue: string;
  courses: string[];
  urgent: boolean;
  targetDate: string;
  notes: string;
  retentionAlerts: boolean;
  createdAt: string;
}

export interface SavedRenewalRecord {
  email: string;
  company: string;
  category: string;
  teamSize: number;
  createdAt: string;
}

export const COURSE_CATEGORY_TABS: Exclude<CourseCategory, 'Refresher'>[] = [
  'All Courses',
  'Health & Safety',
  'Operator Training',
  'Fire & First Aid',
  'Working at Heights',
  'Dangerous Goods',
];

export const VENUE_OPTIONS = [
  'On-Site at Our Facility',
  'Waldrift, Vereeniging',
  'S&J Industrial Precinct, Germiston',
] as const;

export interface ClientLogoItem {
  name: string;
  sector: string;
  logoSrc?: string;
}

export const CLIENT_LOGOS: ClientLogoItem[] = [
  { name: 'Rand Water', sector: 'Water Utility' },
  { name: 'Barloworld', sector: 'Industrial Equipment' },
  { name: 'EnviroServ', sector: 'Waste Management' },
  { name: 'Extrupet', sector: 'PET Recycling' },
  { name: 'Globepak', sector: 'Packaging' },
  { name: 'Mpact', sector: 'Paper & Plastics' },
  { name: 'Mentis', sector: 'Steel Grating' },
  { name: 'Sephaku', sector: 'Cement & Aggregates' },
  { name: 'TCB', sector: 'Industrial Services' },
];

export const SERVICE_AREA_TOWNS = [
  'Vereeniging',
  'Waldrift',
  'Vanderbijlpark',
  'Sasolburg',
  'Germiston',
  'Boksburg',
  'Benoni',
  'Heidelberg',
  'Springs',
  'Randfontein',
  'Krugersdorp',
  'Pretoria',
] as const;

export const RENEWAL_CATEGORIES = [
  'Forklift & Lifting Equipment',
  'First Aid & Fire Fighting',
  'Working at Heights',
  'SHE Rep & Incident Investigation',
  'Dangerous Goods',
] as const;

export const COURSES: CourseItem[] = [
  {
    id: 'first-aid',
    title: 'First Aid Levels 1, 2 & 3',
    category: 'Fire & First Aid',
    refresher: true,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Statutory workplace emergency care, CPR, wound management, and incident stabilization.',
    duration: '2–5 Days',
    validity: '3 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites:
      'Grade 10 literacy / basic English comprehension; Level 2 requires valid Level 1; Level 3 requires valid Level 2.',
    bring: 'South African ID or Passport, closed-toe shoes, and comfortable practical attire.',
    assessment: 'Written theory check plus practical CPR & casualty scenario evaluation.',
  },
  {
    id: 'fire-fighting',
    title: 'Basic Fire Fighting',
    category: 'Fire & First Aid',
    refresher: true,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Fire triangle theory, extinguisher selection, and live controlled fire suppression.',
    duration: '1 Day',
    validity: '2 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Medically fit for light physical exertion; no prior fire training required.',
    bring: 'South African ID or Passport, safety boots, and long-sleeve cotton workwear.',
    assessment: 'Knowledge questionnaire and live extinguisher practical drill.',
  },
  {
    id: 'working-at-heights',
    title: 'Working at Heights',
    category: 'Working at Heights',
    refresher: true,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Fall-arrest harness inspection, anchor selection, and elevated work rescue awareness.',
    duration: '1–2 Days',
    validity: '2 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Valid medical fitness certificate (working at heights) recommended.',
    bring: 'South African ID, safety boots, hard hat with chin strap, and personal harness if issued.',
    assessment: 'Pre-use PPE inspection, theory assessment, and practical harness tie-off.',
  },
  {
    id: 'forklift',
    title: 'Counterbalance Forklift Operator (Novice & Recertification)',
    category: 'Operator Training',
    refresher: true,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Safe load handling, pre-shift inspections, stacking, and yard maneuvering.',
    duration: '1–5 Days',
    validity: '2 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites:
      'Valid eye test & medical fitness; Recertification requires prior expired/expiring certificate.',
    bring: 'South African ID, valid eye/medical certificate, safety boots, and high-vis vest.',
    assessment: 'Theory exam, daily checklist walkthrough, and practical pallet obstacle course.',
  },
  {
    id: 'dangerous-goods',
    title: 'Dangerous Goods Awareness',
    category: 'Dangerous Goods',
    refresher: true,
    status: 'Refresher / Awareness',
    statusType: 'warning',
    summary: 'Hazchem classification, SDS interpretation, spill containment, and transport compliance.',
    duration: '1 Day',
    validity: '2 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Open to warehouse, dispatch, and logistics personnel.',
    bring: 'South African ID or Passport and pen/notebook.',
    assessment: 'Written hazard-placard and SDS comprehension assessment.',
  },
  {
    id: 'she-rep',
    title: 'SHE Representative (Safety Rep)',
    category: 'Health & Safety',
    refresher: false,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'OHS Act duties, monthly workplace inspections, hazard reporting, and committee participation.',
    duration: '2 Days',
    validity: '3 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Appointed or nominated employee representative under OHS Act Section 17.',
    bring: 'South African ID or Passport and copy of site appointment letter (if available).',
    assessment: 'Workplace inspection simulation and OHS Act knowledge check.',
  },
  {
    id: 'incident-investigation',
    title: 'Incident Investigation',
    category: 'Health & Safety',
    refresher: false,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Root-cause analysis, witness interviewing, evidence preservation, and corrective action plans.',
    duration: '2 Days',
    validity: '3 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Recommended for SHE Reps, supervisors, and line managers.',
    bring: 'South African ID or Passport.',
    assessment: 'Case-study root-cause report and theory evaluation.',
  },
  {
    id: 'overhead-crane',
    title: 'Overhead Crane / Lifting Tackle',
    category: 'Operator Training',
    refresher: true,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Pendant/cabin crane operation, load-limit checks, and safe lifting zone control.',
    duration: '2–5 Days',
    validity: '2 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Valid medical & eye test; facility crane access required for on-site practicals.',
    bring: 'South African ID, safety boots, hard hat, and gloves.',
    assessment: 'Pre-use crane check, hand-signal test, and practical load lift.',
  },
  {
    id: 'rigging-slinging',
    title: 'Basic Rigging & Slinging',
    category: 'Operator Training',
    refresher: true,
    status: 'SETA-Aligned',
    statusType: 'success',
    summary: 'Sling angle calculations, hardware inspection, and center-of-gravity load balancing.',
    duration: '2–3 Days',
    validity: '2 Years',
    delivery: 'On-Site / Campus',
    onsite: true,
    prerequisites: 'Basic numeracy and physical fitness for industrial rigging.',
    bring: 'South African ID, safety boots, leather gloves, and hard hat.',
    assessment: 'Sling rejection inspection and practical load-rigging exercise.',
  },
];

export const ACCREDITATIONS: Record<AccreditationKey, AccreditationItem> = {
  etdp: {
    key: 'etdp',
    shortLabel: 'ETDP SETA',
    name: 'ETDP SETA',
    number: 'ETDP-ACC-1990-0142 (Verify)',
    scope: 'Unit-Standard / SETA-Aligned',
    date: '2026-01-15',
  },
  teta: {
    key: 'teta',
    shortLabel: 'TETA',
    name: 'TETA (Transport Education Training Authority)',
    number: 'TETA-ACC-1990-0819 (Verify)',
    scope: 'Unit-Standard / SETA-Aligned',
    date: '2026-01-15',
  },
  ceta: {
    key: 'ceta',
    shortLabel: 'CETA',
    name: 'CETA (Construction Education & Training Authority)',
    number: 'CETA-ACC-1990-0311 (Verify)',
    scope: 'Unit-Standard / SETA-Aligned',
    date: '2026-01-15',
  },
  qcto: {
    key: 'qcto',
    shortLabel: 'QCTO',
    name: 'QCTO (Quality Council for Trades & Occupations)',
    number: 'QCTO-SDP-1990-0504 (Verify)',
    scope: 'Occupational / QCTO Aligned',
    date: '2026-01-15',
  },
  saiosh: {
    key: 'saiosh',
    shortLabel: 'SAIOSH',
    name: 'SAIOSH (SA Institute of Occupational Safety & Health)',
    number: 'SAIOSH-ORG-1990-0277 (Verify)',
    scope: 'Professional Body & Refresher',
    date: '2026-01-15',
  },
  dol: {
    key: 'dol',
    shortLabel: 'Dept. of Labour',
    name: 'Department of Employment and Labour',
    number: 'DOL-CI-1990-0623 (Verify)',
    scope: 'Statutory First Aid / Lifting',
    date: '2026-01-15',
  },
};

export const ACCREDITATION_LIST: AccreditationItem[] = [
  ACCREDITATIONS.etdp,
  ACCREDITATIONS.teta,
  ACCREDITATIONS.ceta,
  ACCREDITATIONS.qcto,
  ACCREDITATIONS.saiosh,
  ACCREDITATIONS.dol,
];

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: 'vereeniging',
    badge: 'Head Office',
    title: 'Vereeniging Campus (Waldrift)',
    venueValue: 'Waldrift, Vereeniging',
    address: '6 Robyn Avenue, Waldrift, Vereeniging, 1939',
    phone: '+27 87 110 0648',
    phoneHref: 'tel:+27871100648',
    email: 'training@humrec.net',
    mapsUrl: 'https://maps.google.com/?q=6+Robyn+Avenue+Waldrift+Vereeniging+1939',
  },
  {
    id: 'germiston',
    badge: 'East Rand Hub',
    title: 'Germiston Campus (S&J Industrial Precinct)',
    venueValue: 'S&J Industrial Precinct, Germiston',
    address: '256 Amalthea Road, S&J Industrial Precinct, Germiston, 1407',
    phone: '+27 87 110 0648',
    phoneHref: 'tel:+27871100648',
    email: 'quotes@humrec.net',
    mapsUrl: 'https://maps.google.com/?q=256+Amalthea+Road+Germiston+1407',
  },
];

export const ROLLOUT_SNAPSHOTS = [
  {
    kicker: 'Multi-site industrial team',
    title: 'Zero Audit Findings',
    description: 'On-site SHE Rep, Fire Fighting, and First Aid rollout timed around shift changes.',
  },
  {
    kicker: 'Warehouse & logistics fleet',
    title: 'Rapid Operator Recertification',
    description: 'Consolidated forklift and lifting equipment renewals completed in minimal downtime windows.',
  },
  {
    kicker: 'Annual SDF training plan',
    title: 'Full Compliance Alignment',
    description: 'Streamlined WSP/ATR documentation with centralized certificate tracking and expiry alerts.',
  },
] as const;

export const POLICY_CONTENT: Record<PolicyType, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'We never sell or share client training schedules or learner records with third parties outside mandated South African regulatory verification bodies.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'On-site and campus bookings are confirmed upon purchase order or deposit. Rescheduling requires 48 hours notice prior to practical assessment dates.',
  },
  popia: {
    title: 'POPIA Notice',
    body: 'Humrec processes learner IDs, medical fitness records, and company contact details solely for SETA/QCTO/DoL accreditation reporting, certificate issuance, and statutory expiry reminders under the Protection of Personal Information Act (POPIA).',
  },
};

export const COMPANY_META = {
  brand: 'Humrec',
  fullName: 'Humrec Human Resource Training Centre',
  established: 'Est. 1990',
  reg: '1990/035000/23',
  vat: '4740249083',
  phoneDisplay: '+27 87 110 0648',
  phoneHref: 'tel:+27871100648',
  whatsappNumber: '27871100648',
  emailTraining: 'training@humrec.net',
  emailQuotes: 'quotes@humrec.net',
};
