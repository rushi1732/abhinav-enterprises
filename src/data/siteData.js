/**
 * Central editable configuration for Abhinav Enterprises.
 * Replace placeholder values below with verified company details before final launch.
 */

export const siteConfig = {
  companyName: 'ABHINAV ENTERPRISES',
  shortName: 'Abhinav Enterprises',
  tagline: 'Civil Construction & Infrastructure EPC',
  heroHeadline: 'Building Tomorrow Through Excellence in Construction & Infrastructure',
  heroSubheadline:
    'Abhinav Enterprises delivers engineered civil construction, highways, bridges, commercial complexes, industrial plants, and turnkey infrastructure projects built to exacting quality and safety benchmarks.',
  contact: {
    phoneDisplay: '+91 00000 00000 (Placeholder)',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '910000000000', // Replace with active WhatsApp number (country code + digits, no +)
    whatsappDefaultMessage:
      'Hello Abhinav Enterprises, I would like to discuss a civil construction / infrastructure project inquiry.',
    email: 'info@abhinaventerprises-placeholder.com',
    tenderEmail: 'tenders@abhinaventerprises-placeholder.com',
    officeTitle: 'Registered Head Office (Placeholder)',
    addressLine1: '[Corporate Office Address Line 1 — Placeholder]',
    addressLine2: '[City, State — PIN Code, India — Placeholder]',
    workingHours: 'Monday – Saturday: 09:30 AM – 06:30 PM IST',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Connaught%20Place%2C%20New%20Delhi%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=New+Delhi+India',
  },
  contactForm: {
    // Configure VITE_CONTACT_FORM_ENDPOINT or VITE_WEB3FORMS_ACCESS_KEY in .env
    endpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
    recipientEmailPlaceholder: 'info@abhinaventerprises-placeholder.com',
  },
  socialLinks: [
    { name: 'LinkedIn', href: 'https://linkedin.com', placeholder: true },
    { name: 'X (Twitter)', href: 'https://x.com', placeholder: true },
    { name: 'Instagram', href: 'https://instagram.com', placeholder: true },
    { name: 'YouTube', href: 'https://youtube.com', placeholder: true },
  ],
};

/**
 * Placeholder Client Slots — Do NOT invent real brand partnerships.
 * Replace label, sector, and optional logoSrc once client authorization is confirmed.
 */
export const clientPlaceholders = [
  {
    id: 'client-01',
    slotCode: 'PARTNER SLOT 01',
    name: 'State Highway & PWD Authority',
    sector: 'Government Infrastructure [Placeholder]',
    engagement: 'Road & Bridge Corridor Contracts',
  },
  {
    id: 'client-02',
    slotCode: 'PARTNER SLOT 02',
    name: 'Industrial Manufacturing Group',
    sector: 'Industrial EPC [Placeholder]',
    engagement: 'Pre-Engineered Plants & Logistics Parks',
  },
  {
    id: 'client-03',
    slotCode: 'PARTNER SLOT 03',
    name: 'Commercial Development Trust',
    sector: 'Commercial Real Estate [Placeholder]',
    engagement: 'Multi-Storey Towers & Deep Basements',
  },
  {
    id: 'client-04',
    slotCode: 'PARTNER SLOT 04',
    name: 'Urban Township Consortium',
    sector: 'Residential & Civic [Placeholder]',
    engagement: 'Integrated Residential & Utility Works',
  },
  {
    id: 'client-05',
    slotCode: 'PARTNER SLOT 05',
    name: 'Municipal Urban Authority',
    sector: 'Civic Infrastructure [Placeholder]',
    engagement: 'Drainage, Flyover & Road Rehabilitation',
  },
  {
    id: 'client-06',
    slotCode: 'PARTNER SLOT 06',
    name: 'Private Institutional Client',
    sector: 'Turnkey Contracting [Placeholder]',
    engagement: 'Campus Construction & Structural Retrofits',
  },
];

/**
 * Editable Company Statistics Placeholders.
 * Update numbers once verified company credentials are provided.
 */
export const companyStats = [
  {
    id: 'stat-years',
    value: 'XX+',
    label: 'Years of Civil Experience',
    note: 'Verified figure placeholder',
  },
  {
    id: 'stat-projects',
    value: 'XXX+',
    label: 'Completed & Ongoing Projects',
    note: 'Portfolio count placeholder',
  },
  {
    id: 'stat-area',
    value: 'XX.X M',
    label: 'Sq. Ft. & Lane-Km Delivered',
    note: 'Execution volume placeholder',
  },
  {
    id: 'stat-safety',
    value: 'Zero',
    label: 'Target Safety Incident Standard',
    note: 'HSE operational benchmark',
  },
];

export const whyChooseUsPillars = [
  {
    id: 'pillar-engineering',
    title: 'Precision Civil & Structural Engineering',
    description:
      'Every project begins with rigorous geotechnical testing, IS-code structural verification, and constructability reviews before ground excavation.',
    metricLabel: 'IS / IRC / NBC Aligned',
  },
  {
    id: 'pillar-schedule',
    title: 'Predictable Milestones & Cost Discipline',
    description:
      'Critical-path scheduling, digitized BOQ monitoring, and dedicated material supply chains minimize site delays across complex government and private mandates.',
    metricLabel: 'Milestone-Tracked Delivery',
  },
  {
    id: 'pillar-turnkey',
    title: 'Single-Point EPC Accountability',
    description:
      'From earthworks, piling, and structural concrete to MEP coordination and architectural handover, one integrated leadership team owns every phase.',
    metricLabel: 'Design-Build Readiness',
  },
  {
    id: 'pillar-safety',
    title: 'Zero-Compromise Site Safety & QA/QC',
    description:
      'On-site cube testing, steel batch traceability, daily PPE audits, and structured HSE tool-box briefings protect both our workforce and asset longevity.',
    metricLabel: 'Dedicated QA/QC Protocols',
  },
];

/**
 * Editable Testimonial Placeholders.
 * Replace quotes and client attributions with signed client references.
 */
export const testimonialPlaceholders = [
  {
    id: 'test-01',
    quote:
      '[Client Testimonial Placeholder — Example template: The structural coordination, concrete quality testing, and milestone reporting maintained by Abhinav Enterprises kept our commercial complex strictly on schedule.]',
    author: '[Authorized Representative Name — Placeholder]',
    role: 'Project Director',
    organization: '[Commercial Real Estate Client — Placeholder]',
    projectRef: 'Commercial Construction',
  },
  {
    id: 'test-02',
    quote:
      '[Client Testimonial Placeholder — Example template: Executing heavy highway earthworks and bridge abutment piling during peak monsoon demanded disciplined planning and site safety compliance throughout.]',
    author: '[Chief Engineer / Authority Name — Placeholder]',
    role: 'Infrastructure Division Lead',
    organization: '[Public / Private Infra Body — Placeholder]',
    projectRef: 'Highway & Bridge Works',
  },
  {
    id: 'test-03',
    quote:
      '[Client Testimonial Placeholder — Example template: From industrial floor slab flatness tolerances to turnkey utility handover, Abhinav Enterprises delivered reliable general contracting under tight production deadlines.]',
    author: '[Operations Head Name — Placeholder]',
    role: 'VP Manufacturing Operations',
    organization: '[Industrial Plant Client — Placeholder]',
    projectRef: 'Industrial Turnkey EPC',
  },
];

/**
 * Editable Certifications & Statutory Compliance Placeholders.
 */
export const certificationPlaceholders = [
  {
    id: 'cert-iso-9001',
    code: 'ISO 9001:2015',
    title: 'Quality Management System',
    status: 'Placeholder — Insert Certificate No.',
    issuingBody: '[Accredited Certification Body — Placeholder]',
    validity: '[DD/MM/YYYY — Placeholder]',
    summary:
      'Structured quality assurance procedures covering material procurement, concrete mix verification, reinforcement inspection, and handover documentation.',
  },
  {
    id: 'cert-iso-14001',
    code: 'ISO 14001:2015',
    title: 'Environmental Management System',
    status: 'Placeholder — Insert Certificate No.',
    issuingBody: '[Accredited Certification Body — Placeholder]',
    validity: '[DD/MM/YYYY — Placeholder]',
    summary:
      'Dust suppression, construction debris segregation, water recycling at batching yards, and responsible site environmental stewardship.',
  },
  {
    id: 'cert-iso-45001',
    code: 'ISO 45001:2018',
    title: 'Occupational Health & Safety (HSE)',
    status: 'Placeholder — Insert Certificate No.',
    issuingBody: '[Accredited Certification Body — Placeholder]',
    validity: '[DD/MM/YYYY — Placeholder]',
    summary:
      'Zero-harm construction site governance including height-work permits, crane load certification, PPE enforcement, and emergency drill readiness.',
  },
  {
    id: 'cert-pwd',
    code: 'PWD / CPWD CLASS',
    title: 'Government Contractor Enlistment',
    status: 'Placeholder — Insert Registration Class & ID',
    issuingBody: '[Public Works Department / Authority — Placeholder]',
    validity: '[DD/MM/YYYY — Placeholder]',
    summary:
      'Authorized civil contractor registration slot for public road corridors, civic infrastructure, bridges, and institutional buildings.',
  },
  {
    id: 'cert-statutory',
    code: 'GST / PAN / EPFO / ESIC',
    title: 'Statutory & Labor Compliance',
    status: 'Placeholder — Verified Upon Onboarding',
    issuingBody: '[Government of India Statutory Bodies]',
    validity: 'Active Compliance Slot',
    summary:
      'Complete tax, worker welfare, PF/ESIC remittance, and contractor labor license compliance ready for enterprise tender pre-qualification.',
  },
  {
    id: 'cert-lab',
    code: 'QA / QC TESTING',
    title: 'Material & Concrete Testing Alignment',
    status: 'IS / MORTH / IRC Standards',
    issuingBody: '[NABL Accredited Lab Partners — Placeholder]',
    validity: 'Ongoing Project Basis',
    summary:
      'Third-party NABL lab validation for cube compressive strength, aggregate sieve analysis, bitumen penetration, and steel tensile verification.',
  },
];

export const careerOpenings = [
  {
    id: 'job-pm-civil',
    title: 'Senior Project Manager — Civil & Infrastructure',
    department: 'Project Execution',
    location: '[Site / Regional HQ — Placeholder]',
    experience: '10+ Years (Placeholder)',
    type: 'Full-Time',
    summary:
      'Lead end-to-end execution of multi-crore commercial or highway packages, client billing reconciliation, subcontractor scheduling, and HSE governance.',
  },
  {
    id: 'job-highway-eng',
    title: 'Site Engineer — Roads & Highway Development',
    department: 'Transport Infrastructure',
    location: '[Project Corridor — Placeholder]',
    experience: '3–6 Years (Placeholder)',
    type: 'Full-Time',
    summary:
      'Supervise subgrade compaction, WMM/DBM/BC laying, drainage culverts, total-station surveying, and daily MORTH quality checklists.',
  },
  {
    id: 'job-structural-eng',
    title: 'Structural & Bridge Design Engineer',
    department: 'Engineering & Design',
    location: '[Head Office — Placeholder]',
    experience: '4–8 Years (Placeholder)',
    type: 'Full-Time',
    summary:
      'Prepare structural RCC/PSC reinforcement drawings, BBS verification, temporary formwork design, and value-engineering reviews.',
  },
  {
    id: 'job-qs-billing',
    title: 'Quantity Surveyor & Contracts Engineer',
    department: 'Tendering & Commercial',
    location: '[Head Office / Site — Placeholder]',
    experience: '4–7 Years (Placeholder)',
    type: 'Full-Time',
    summary:
      'Manage BOQ rate analysis, RA billing, variation claims, reconciliation of steel/cement, and tender bid documentation.',
  },
  {
    id: 'job-hse-officer',
    title: 'Safety Officer (HSE / EHS)',
    department: 'Health, Safety & Environment',
    location: '[Active Project Sites — Placeholder]',
    experience: '3+ Years (Placeholder)',
    type: 'Full-Time',
    summary:
      'Enforce height-work and excavation safety permits, conduct daily tool-box talks, inspect scaffolding, and maintain zero-incident logs.',
  },
];
