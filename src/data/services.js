/**
 * Complete 12 Services offered by Abhinav Enterprises.
 * Easily editable in source code.
 */

export const serviceCategories = [
  'All Services',
  'Buildings & Structural',
  'Transport & Civil Infra',
  'EPC & Turnkey Solutions',
];

export const servicesData = [
  {
    id: 'residential-construction',
    slug: 'residential-construction',
    number: '01',
    title: 'Residential Construction',
    category: 'Buildings & Structural',
    iconName: 'Building2',
    image: '/images/service-residential.webp',
    shortSummary:
      'High-rise apartments, gated villa townships, and custom residential complexes engineered for structural longevity and modern living.',
    fullDescription:
      'We execute full-scope residential construction spanning deep foundation piling, reinforced concrete superstructures, precision masonry, waterproofing systems, and refined architectural finishes for multi-tower developments and private estates.',
    deliverables: [
      'Multi-storey RCC & shear-wall residential towers',
      'Gated villa communities & clubhouse structures',
      'Basement waterproofing & utility infrastructure',
      'Complete MEP integration & architectural finishing',
    ],
    standards: 'NBC & IS 456 / IS 1893 Seismic Compliance',
  },
  {
    id: 'commercial-construction',
    slug: 'commercial-construction',
    number: '02',
    title: 'Commercial Construction',
    category: 'Buildings & Structural',
    iconName: 'Landmark',
    image: '/images/hero-commercial.webp',
    shortSummary:
      'Corporate office towers, retail plazas, institutional campuses, and hospitality facilities delivered with tight schedule discipline.',
    fullDescription:
      'Our commercial construction division delivers high-span structural frames, multi-level basements, curtain-wall ready cores, and energy-conscious building envelopes tailored to commercial developers and institutional enterprises.',
    deliverables: [
      'Grade-A corporate office parks & business hubs',
      'Retail malls, showrooms & multi-level parking decks',
      'Educational institutions & healthcare facilities',
      'Post-tensioned slabs & high-load structural cores',
    ],
    standards: 'NBC Part IV Fire & Structural Grade Standards',
  },
  {
    id: 'industrial-construction',
    slug: 'industrial-construction',
    number: '03',
    title: 'Industrial Construction',
    category: 'Buildings & Structural',
    iconName: 'Factory',
    image: '/images/service-industrial.webp',
    shortSummary:
      'Heavy manufacturing plants, PEB logistics warehouses, machine foundations, and industrial utility parks.',
    fullDescription:
      'Built for continuous industrial operations, our team constructs laser-leveled heavy-duty industrial floors, pre-engineered steel buildings (PEB), crane-girder foundations, ETP/STP civil tanks, and perimeter utility corridors.',
    deliverables: [
      'Pre-engineered steel warehouses & factories',
      'FM2/high-tolerance vacuum-dewatered floor slabs',
      'Heavy equipment & vibrating machine foundations',
      'Loading docks, weighbridge & utility civil works',
    ],
    standards: 'IS 800 Steel & Industrial Floor Tolerance Specs',
  },
  {
    id: 'road-construction',
    slug: 'road-construction',
    number: '04',
    title: 'Road Construction',
    category: 'Transport & Civil Infra',
    iconName: 'Route',
    image: '/images/service-road.webp',
    shortSummary:
      'Bituminous and rigid concrete arterial roads, industrial internal road networks, and urban streetscapes.',
    fullDescription:
      'From earthwork clearing, sub-base stabilization, and Wet Mix Macadam (WMM) compaction to precision asphalt paving and PQC rigid pavements, we build all-weather roads designed for sustained axle loads.',
    deliverables: [
      'Bituminous DBM/BC & PQC concrete carriageways',
      'Stormwater roadside drains & box culverts',
      'Kerb stones, road markings & crash barriers',
      'Industrial estate & township internal road grids',
    ],
    standards: 'MORTH & IRC Pavement Quality Guidelines',
  },
  {
    id: 'bridge-construction',
    slug: 'bridge-construction',
    number: '05',
    title: 'Bridge Construction',
    category: 'Transport & Civil Infra',
    iconName: 'Construction',
    image: '/images/hero-bridge.webp',
    shortSummary:
      'River bridges, rail over-bridges (ROBs), box culverts, prestressed girders, and elevated urban viaducts.',
    fullDescription:
      'Our bridge engineering teams execute deep bored cast-in-situ pile foundations, well foundations, pier caps, PSC/RCC girder launching, elastomeric bearings, expansion joints, and load-tested deck slabs.',
    deliverables: [
      'Major & minor river bridges with deep piling',
      'Prestressed concrete (PSC) & composite steel spans',
      'Flyovers, grade separators & underpasses',
      'Abutment RE walls & river protection gabions',
    ],
    standards: 'IRC:112 / IRC:6 Bridge Load & Seismic Codes',
  },
  {
    id: 'highway-development',
    slug: 'highway-development',
    number: '06',
    title: 'Highway Development',
    category: 'Transport & Civil Infra',
    iconName: 'Compass',
    image: '/images/hero-highway.webp',
    shortSummary:
      'Multi-lane expressway corridors, highway widening, interchanges, toll plazas, and corridor safety works.',
    fullDescription:
      'Combining survey-grade alignment execution, heavy earthmoving fleets, embankment reinforcement, and paved shoulder engineering, we construct high-speed highway corridors that connect economic zones reliably.',
    deliverables: [
      '4-lane & 6-lane highway widening & strengthening',
      'Grade-separated trumpet & cloverleaf interchanges',
      'Service roads, median plantations & signage',
      'Highway drainage & slope erosion stabilization',
    ],
    standards: 'NHAI / MORTH & IRC Expressway Specifications',
  },
  {
    id: 'civil-engineering',
    slug: 'civil-engineering',
    number: '07',
    title: 'Civil Engineering',
    category: 'EPC & Engineering',
    iconName: 'DraftingCompass',
    image: '/images/expertise-bim.webp',
    shortSummary:
      'End-to-end civil engineering execution, soil investigation coordination, structural RCC works, and site grading.',
    fullDescription:
      'Foundational civil engineering across excavation, shoring, dewatering, mass concreting, retaining structures, water retaining tanks, and structural execution supervised by experienced field engineers.',
    deliverables: [
      'Topographical survey & bulk earthwork grading',
      'Deep excavation shoring & diaphragm/pile walls',
      'Overhead & underground RCC water reservoirs',
      'Technical supervision, BBS & QA/QC laboratory audits',
    ],
    standards: 'IS Codes & Third-Party Quality Verification',
  },
  {
    id: 'infrastructure-development',
    slug: 'infrastructure-development',
    number: '08',
    title: 'Infrastructure Development',
    category: 'EPC & Engineering',
    iconName: 'Network',
    image: '/images/project-turnkey.webp',
    shortSummary:
      'Integrated trunk infrastructure: stormwater networks, underground utilities, substations, and civic parks.',
    fullDescription:
      'We build the essential backbone behind thriving developments—combining bulk water supply pipelines, sewerage networks, stormwater harvesting, electrical duct banks, boundary security walls, and street lighting.',
    deliverables: [
      'Trunk water supply, STP & stormwater drainage grids',
      'Underground power & fiber utility ducting corridors',
      'Substation civil buildings & transformer plinths',
      'Integrated township & SEZ site development',
    ],
    standards: 'CPHEEO & Municipal Engineering Norms',
  },
  {
    id: 'building-renovation',
    slug: 'building-renovation',
    number: '09',
    title: 'Building Renovation',
    category: 'Buildings & Structural',
    iconName: 'Hammer',
    image: '/images/service-renovation.webp',
    shortSummary:
      'Structural retrofitting, facade modernization, interior shell upgrades, and adaptive reuse of existing buildings.',
    fullDescription:
      'Extend the structural life and commercial value of existing facilities through non-destructive testing (NDT), carbon-fiber/jacketing reinforcement, waterproofing rehabilitation, and modern architectural facade upgrades.',
    deliverables: [
      'Structural rehabilitation & column jacketing',
      'Modern ACP, glazing & terracotta facade upgrades',
      'Commercial office shell & core remodeling',
      'Roof waterproofing & structural crack remediation',
    ],
    standards: 'IS 15988 Seismic Retrofitting & NDT Audits',
  },
  {
    id: 'government-private-projects',
    slug: 'government-private-projects',
    number: '10',
    title: 'Government & Private Projects',
    category: 'EPC & Engineering',
    iconName: 'ShieldCheck',
    image: '/images/project-civil.webp',
    shortSummary:
      'Compliant tender execution for PWD, municipal bodies, PSU mandates, and private enterprise capital works.',
    fullDescription:
      'Disciplined contract administration, transparent measurement book (MB) billing, statutory labor adherence, and timely milestone reporting built to satisfy both public-sector audit norms and private corporate governance.',
    deliverables: [
      'Public works & municipal infrastructure tenders',
      'Institutional, civic & utility public buildings',
      'Private corporate capex expansion contracts',
      'Audit-ready documentation & RA billing precision',
    ],
    standards: 'CPWD / PWD GCC & Statutory Compliance',
  },
  {
    id: 'turnkey-construction-projects',
    slug: 'turnkey-construction-projects',
    number: '11',
    title: 'Turnkey Construction Projects',
    category: 'EPC & Engineering',
    iconName: 'Layers',
    image: '/images/hero-engineer.webp',
    shortSummary:
      'Single-contract design-to-handover delivery integrating engineering, procurement, construction, and commissioning.',
    fullDescription:
      'Clients entrust a single point of accountability from concept drawings and material procurement to civil erection, MEP testing, and ready-to-occupy handover—eliminating multi-vendor coordination bottlenecks.',
    deliverables: [
      'Concept-to-commissioning EPC project management',
      'Centralized material sourcing & vendor control',
      'Integrated Civil, Electrical, HVAC & Fire safety',
      'As-built drawings & operational commissioning',
    ],
    standards: 'FIDIC / Turnkey EPC Milestone Framework',
  },
  {
    id: 'general-contracting',
    slug: 'general-contracting',
    number: '12',
    title: 'General Contracting',
    category: 'EPC & Engineering',
    iconName: 'HardHat',
    image: '/images/about-team.webp',
    shortSummary:
      'Reliable on-site construction management, BOQ execution, resource mobilization, and multi-trade coordination.',
    fullDescription:
      'Working seamlessly alongside client-appointed architects and PMC consultants, our general contracting teams mobilize skilled labor, formwork systems, and site machinery to execute approved blueprints on cost and schedule.',
    deliverables: [
      'Item-rate & lump-sum civil contracting execution',
      'Rapid resource, shuttering & crane mobilization',
      'Multi-trade contractor sequencing & quality checks',
      'Weekly progress dashboards & cost reconciliation',
    ],
    standards: 'ISO 9001 & PMC Execution Protocols',
  },
];
