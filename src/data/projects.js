/**
 * EDITABLE PROJECT PORTFOLIO DATA — ABHINAV ENTERPRISES
 *
 * How to edit or add projects:
 * 1. Update any field below (`name`, `category`, `status`, `location`, `client`, `description`, etc.).
 * 2. Keep `status` as either "Completed" or "Ongoing" for status filtering & badges.
 * 3. Place new project photos in `/public/images/` and update the `image` and `gallery` paths.
 *
 * Note: Entries below currently contain representative sample templates with explicit
 * placeholders for unprovided client/location specifics. Replace with verified project
 * records prior to production publishing.
 */

export const projectCategories = [
  'All Projects',
  'Highways & Roads',
  'Bridges & Flyovers',
  'Commercial & Institutional',
  'Industrial & Logistics',
  'Residential Townships',
  'Renovation & Urban Infra',
];

export const projectsData = [
  {
    id: 'proj-01',
    slug: 'regional-expressway-corridor-package',
    name: 'Regional Expressway & Interchange Package',
    category: 'Highways & Roads',
    status: 'Completed',
    featured: true,
    location: '[Highway Corridor Location — Placeholder]',
    client: '[State / National Highway Authority — Placeholder]',
    contractType: 'EPC Highway & Civil Works',
    timeline: '[Timeline Placeholder: 24 Months]',
    scaleMetric: '[Length / Lane-Km — Placeholder]',
    image: '/images/hero-highway.webp',
    gallery: ['/images/hero-highway.webp', '/images/service-road.webp', '/images/project-civil.webp'],
    shortDescription:
      'Multi-lane flexible bituminous carriageway construction, grade-separated interchange ramps, stormwater culverts, and highway safety furniture.',
    overview:
      'Representative infrastructure portfolio template illustrating full-width earthwork embankment, sub-base stabilization, hot-mix asphalt paving, and roadside drainage structures designed for heavy commercial corridor traffic.',
    scopeOfWork: [
      'Clearing, grubbing, and high-compaction embankment earthworks',
      'GSB, WMM, Dense Bituminous Macadam (DBM) & Bituminous Concrete (BC)',
      'RCC box culverts, retaining walls & roadside lined stormwater drains',
      'Thermoplastic lane markings, W-beam crash barriers & highway signage',
    ],
    engineeringHighlights: [
      'Total-station and automated grade control for surface riding smoothness.',
      'Dedicated on-site material testing lab for aggregate & bitumen quality checks.',
      'Phased traffic diversion governance ensuring uninterrupted commuter movement.',
    ],
  },
  {
    id: 'proj-02',
    slug: 'multi-span-river-bridge-viaduct',
    name: 'Multi-Span River Bridge & Approach Viaduct',
    category: 'Bridges & Flyovers',
    status: 'Ongoing',
    featured: true,
    location: '[River Crossing Site — Placeholder]',
    client: '[Public Works / Infra Corporation — Placeholder]',
    contractType: 'Turnkey Bridge Engineering',
    timeline: '[Timeline Placeholder: In Execution]',
    scaleMetric: '[Span Length & Piers — Placeholder]',
    image: '/images/hero-bridge.webp',
    gallery: ['/images/hero-bridge.webp', '/images/project-civil.webp', '/images/hero-engineer.webp'],
    shortDescription:
      'Deep bored pile foundations, RCC piers, prestressed concrete girder launching, and reinforced-earth approach embankments.',
    overview:
      'Representative bridge portfolio template covering deep foundation piling beneath seasonal water tables, pier cap shuttering, PSC box/I-girder casting yards, and approach road integration.',
    scopeOfWork: [
      'Geotechnical borehole verification & 1200mm bored cast-in-situ piles',
      'Substructure piers, pier caps, and seismic arrestor pedestals',
      'Precast PSC girder fabrication, tensioning, and crane launching',
      'Elastomeric bearings, expansion joints, and crash-barrier decks',
    ],
    engineeringHighlights: [
      'High-grade M45/M50 marine-durable concrete mix design with temperature monitoring.',
      'Load-tested foundation verification prior to pier erection.',
      'Strict river-bed environmental protection and silt containment.',
    ],
  },
  {
    id: 'proj-03',
    slug: 'corporate-commercial-plaza-complex',
    name: 'Corporate Commercial Plaza & Multi-Level Basement',
    category: 'Commercial & Institutional',
    status: 'Completed',
    featured: true,
    location: '[Metro Business District — Placeholder]',
    client: '[Commercial Realty Group — Placeholder]',
    contractType: 'General Contracting & Structural Shell',
    timeline: '[Timeline Placeholder: 20 Months]',
    scaleMetric: '[Built-up Sq. Ft. — Placeholder]',
    image: '/images/hero-commercial.webp',
    gallery: ['/images/hero-commercial.webp', '/images/expertise-bim.webp', '/images/about-team.webp'],
    shortDescription:
      'Contemporary Grade-A commercial tower featuring deep shored double-basement parking, post-tensioned slabs, and structural glazing readiness.',
    overview:
      'Representative commercial building portfolio template showcasing urban excavation shoring, tower-crane logistics in dense commercial zones, flat-slab structural cores, and fire-rated core infrastructure.',
    scopeOfWork: [
      'Perimeter diaphragm shoring wall & deep excavation dewatering',
      'Double basement raft foundation & crystalline waterproofing',
      'Multi-storey RCC frame with column-free office floor plates',
      'Service risers, elevator shafts & architectural facade preparation',
    ],
    engineeringHighlights: [
      'System formwork deployment accelerating floor-to-floor slab cycle times.',
      'Zero-spill urban logistics and acoustic safety perimeter barriers.',
      'BIM clash verification between structural beams and MEP service corridors.',
    ],
  },
  {
    id: 'proj-04',
    slug: 'automated-industrial-logistics-park',
    name: 'Industrial Manufacturing & Logistics Warehouse Park',
    category: 'Industrial & Logistics',
    status: 'Completed',
    featured: true,
    location: '[Industrial Corridor / MIDC / SEZ — Placeholder]',
    client: '[Industrial Enterprise Client — Placeholder]',
    contractType: 'Turnkey Industrial EPC',
    timeline: '[Timeline Placeholder: 14 Months]',
    scaleMetric: '[Industrial Acreage / Sq. Ft. — Placeholder]',
    image: '/images/service-industrial.webp',
    gallery: ['/images/service-industrial.webp', '/images/project-turnkey.webp', '/images/service-road.webp'],
    shortDescription:
      'Large-span PEB steel manufacturing sheds, high-load laser-screeded floors, dock levelers, and heavy-duty internal concrete roads.',
    overview:
      'Representative industrial EPC portfolio entry detailing turnkey structural civil works, heavy machine pedestals, high-bay racking slabs, storm drainage, and fire-water reservoirs.',
    scopeOfWork: [
      'Subgrade rock stabilization & heavy-duty PQC container yard roads',
      'Anchor bolt precision layout & RCC pedestals for PEB steel columns',
      'Laser-screeded FM2 fiber-reinforced industrial floor slabs',
      'Docking bays, security gatehouse, and underground fire storage tanks',
    ],
    engineeringHighlights: [
      'Strict floor flatness and joint-armoring for high-bay automated forklifts.',
      'Fast-track parallel civil and structural steel erection schedule.',
      'Integrated rainwater harvesting recharge pits across roof catchments.',
    ],
  },
  {
    id: 'proj-05',
    slug: 'greenfield-residential-township-phase',
    name: 'Greenfield Residential Township & Club Infrastructure',
    category: 'Residential Townships',
    status: 'Ongoing',
    featured: false,
    location: '[Urban Growth Corridor — Placeholder]',
    client: '[Residential Developer Consortium — Placeholder]',
    contractType: 'Turnkey Residential Civil & Infra',
    timeline: '[Timeline Placeholder: Ongoing]',
    scaleMetric: '[Towers & Township Acres — Placeholder]',
    image: '/images/service-residential.webp',
    gallery: ['/images/service-residential.webp', '/images/project-turnkey.webp', '/images/hero-engineer.webp'],
    shortDescription:
      'Multi-tower residential community with podium landscaping, underground utilities, clubhouse civil works, and internal avenue roads.',
    overview:
      'Representative residential township portfolio entry highlighting synchronized building construction alongside complete township trunk utilities, STP civil works, and recreational podium decks.',
    scopeOfWork: [
      'Multi-tower RCC superstructure & AAC block infill masonry',
      'Podium slab waterproofing & multi-tier landscape civil beds',
      'Internal interlocking paver avenues, street lighting & water supply',
      'STP civil structures, boundary compound & main entrance plaza',
    ],
    engineeringHighlights: [
      'Aluminum formwork compatibility for crisp, plaster-minimal concrete walls.',
      'Centralized batching yard quality audit on every concrete pour.',
      'Child-safe pedestrian podium separation from vehicular perimeter loops.',
    ],
  },
  {
    id: 'proj-06',
    slug: 'urban-arterial-road-drainage-upgrade',
    name: 'Urban Arterial Road & Stormwater Network Upgrade',
    category: 'Highways & Roads',
    status: 'Completed',
    featured: false,
    location: '[Municipal Zone — Placeholder]',
    client: '[Municipal Corporation — Placeholder]',
    contractType: 'Government Civil Contract',
    timeline: '[Timeline Placeholder: 12 Months]',
    scaleMetric: '[Corridor Km — Placeholder]',
    image: '/images/service-road.webp',
    gallery: ['/images/service-road.webp', '/images/hero-highway.webp', '/images/project-civil.webp'],
    shortDescription:
      'Heavy-duty rigid PQC municipal road widening, underground RCC box drains, utility ducts, and pedestrian-safe junction geometry.',
    overview:
      'Representative municipal infrastructure template focused on flood-resilient urban drainage integration alongside long-life rigid concrete road carriageways and organized underground utility ducts.',
    scopeOfWork: [
      'Utility shifting coordination & underground RCC service ducting',
      'Precast/cast-in-situ box stormwater drainage network',
      'Dry Lean Concrete (DLC) & Pavement Quality Concrete (PQC) laying',
      'Raised pedestrian crosswalks, kerb ramps & solar street lighting plinths',
    ],
    engineeringHighlights: [
      'Night-shift execution windows reducing urban peak-hour congestion.',
      'Dowel-bar alignment precision ensuring load transfer across concrete joints.',
      'Accessibility-compliant pedestrian curb ramps at every intersection.',
    ],
  },
  {
    id: 'proj-07',
    slug: 'institutional-campus-facade-structural-retrofit',
    name: 'Institutional Complex Structural Retrofit & Facade Upgrade',
    category: 'Renovation & Urban Infra',
    status: 'Completed',
    featured: false,
    location: '[Institutional Campus — Placeholder]',
    client: '[Institutional Trust — Placeholder]',
    contractType: 'Building Renovation & Retrofitting',
    timeline: '[Timeline Placeholder: 9 Months]',
    scaleMetric: '[Renovated Area — Placeholder]',
    image: '/images/service-renovation.webp',
    gallery: ['/images/service-renovation.webp', '/images/hero-commercial.webp', '/images/about-team.webp'],
    shortDescription:
      'Seismic column jacketing, waterproofing overhauls, architectural facade cladding, and interior core modernization of an occupied building.',
    overview:
      'Representative building renovation entry demonstrating non-destructive structural diagnostics, phased floor-by-floor strengthening, energy-efficient double-glazed facades, and modern lobby renovation.',
    scopeOfWork: [
      'Ultrasonic pulse velocity & rebound hammer NDT structural audit',
      'Micro-concrete jacketing & epoxy structural crack injection',
      'New aluminum composite/glazing elevation & sun-breaker louvers',
      'Terrace insulation, waterproofing & fire-exit staircase upgrades',
    ],
    engineeringHighlights: [
      'Phased containment partitions allowing adjacent wings to stay operational.',
      'Low-noise diamond core cutting and dust-controlled material hoists.',
      'Verified post-retrofit load restoration exceeding baseline standards.',
    ],
  },
  {
    id: 'proj-08',
    slug: 'integrated-utility-campus-civil-package',
    name: 'Integrated Utility Campus & Trunk Infrastructure Works',
    category: 'Renovation & Urban Infra',
    status: 'Ongoing',
    featured: false,
    location: '[Regional Utility Zone — Placeholder]',
    client: '[Infrastructure Development Agency — Placeholder]',
    contractType: 'Infrastructure Development EPC',
    timeline: '[Timeline Placeholder: Ongoing]',
    scaleMetric: '[Site Acreage — Placeholder]',
    image: '/images/project-turnkey.webp',
    gallery: ['/images/project-turnkey.webp', '/images/project-civil.webp', '/images/expertise-bim.webp'],
    shortDescription:
      'Site grading, underground water reservoirs, electrical substation civil buildings, perimeter security walls, and access roads.',
    overview:
      'Representative turnkey civil infrastructure template bundling earthworks, deep retaining structures, water-tight utility chambers, and substation buildings under a unified project control schedule.',
    scopeOfWork: [
      'Mass earthwork cut-and-fill balance & perimeter retaining walls',
      '33kV/11kV substation civil building & transformer oil-soak pits',
      'Underground RCC water reservoirs & pump house civil shell',
      'Heavy vehicle access roads, perimeter fencing & watchtowers',
    ],
    engineeringHighlights: [
      'Water-tight concrete mix with hydrophilic water-stops across construction joints.',
      'Integrated BIM underground utility coordination avoiding pipe clashes.',
      'Dedicated safety officer monitoring deep trenching and crane lifts.',
    ],
  },
];
