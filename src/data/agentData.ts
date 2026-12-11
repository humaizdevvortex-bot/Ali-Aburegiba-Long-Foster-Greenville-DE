export interface PartnerSpecialist {
  id: string;
  serviceArea: 'Mortgage' | 'Insurance' | 'Inspections';
  company: string;
  contactName: string;
  role: string;
  nmlsrId?: string;
  cellPhone?: string;
  officePhone?: string;
  directPhone?: string;
  focusNote: string;
}

export interface MarketLocation {
  id: string;
  name: string;
  state: 'DE' | 'MD' | 'PA';
  stateLabel: string;
  corridor: string;
  character: string;
  housingProfile: string;
  distanceFromGreenville: string;
  avgTaxRatePercent: number;
  mapX: number;
  mapY: number;
  isHeadquarters?: boolean;
}

export interface AdvisoryPillar {
  number: string;
  title: string;
  intent: 'Buying' | 'Selling' | 'Renting';
  summary: string;
  deliverables: string[];
}

export const AGENT_PROFILE = {
  fullName: 'Ali Aburegiba',
  title: 'Real Estate Salesperson',
  brokerage: 'Long & Foster Greenville, DE - Realty',
  teamAffiliation: 'Associated with Team Wilson · Long & Foster Directory',
  officeName: 'Greenville Center Office',
  addressLine1: '3801 Kennett Pike, Suite D200',
  addressLine2: 'Greenville, DE 19807',
  fullAddress: '3801 Kennett Pike, Suite D200, Greenville, DE 19807',
  cellPhone: '302-305-3030',
  cellHref: 'tel:+13023053030',
  officePhone: '302-351-5000',
  officeHref: 'tel:+13023515000',
  email: 'ali.a@lnf.com',
  emailHref: 'mailto:ali.a@lnf.com',
  instagramUrl: 'https://www.instagram.com/aliaburegiba/',
  instagramHandle: '@aliaburegiba',
  portraitPath: '/src/assets/images/ali_aburegiba_portrait_hd_1797029381177.jpg',
  licensedStates: ['Delaware (DE)', 'Maryland (MD)', 'Pennsylvania (PA)'],
  bioParagraph1:
    'As your real estate agent, I hope you’ll think of me as your trusted advisor, your practiced negotiator, your skilled house-hunter and your neighborhood expert. Whether you’re buying, selling, renting or just looking, I’ll diligently work for you every step of the way. My goal is to deliver a joyful, seamless experience at every phase of the home buying or selling journey. From start to finish, and beyond.',
  bioParagraph2:
    'Working with me, you’ll also gain the backing of the Long & Foster family — a family of real estate professionals across the Mid-Atlantic. Plus, only Long & Foster offers the All-Inclusive Real Estate Experience, providing a team of specialists in mortgage, inspection, insurance, settlement, and moving, who are there to guide you every step of the way.',
  bioParagraph3:
    'No more juggling between different service providers or navigating complex paperwork alone — we’re one team in lockstep with your every move, and one real estate company that can do it all.',
};

export const LICENSE_VERIFICATION_PORTALS = [
  {
    state: 'Delaware (DE)',
    agency: 'Delaware DELPROS License Lookup',
    url: 'https://delpros.delaware.gov/OH_VerifyLicense',
  },
  {
    state: 'Maryland (MD)',
    agency: 'Maryland Real Estate Commission',
    url: 'https://www.dllr.state.md.us/pq/',
  },
  {
    state: 'Pennsylvania (PA)',
    agency: 'Pennsylvania PALS Portal',
    url: 'https://www.pals.pa.gov/#!/page/search',
  },
];

export const PARTNER_SPECIALISTS: PartnerSpecialist[] = [
  {
    id: 'mark-makowski',
    serviceArea: 'Mortgage',
    company: 'Prosperity Home Mortgage, LLC',
    contactName: 'Mark Makowski',
    role: 'Mortgage Consultant',
    nmlsrId: '1074376',
    cellPhone: '610-930-6525',
    officePhone: '302-351-5000',
    focusNote: 'Pre-approval structuring, rate-lock guidance, and tri-state purchase financing.',
  },
  {
    id: 'alaynia-woodard',
    serviceArea: 'Insurance',
    company: 'HomeServices Insurance, Inc.',
    contactName: 'Alaynia Woodard',
    role: 'Insurance Manager',
    directPhone: '302-539-9040',
    focusNote: 'Homeowners, umbrella, and tailored property coverage coordinated before settlement.',
  },
  {
    id: 'wade-norrell',
    serviceArea: 'Insurance',
    company: 'HomeServices Insurance, Inc.',
    contactName: 'Wade Norrell',
    role: 'Insurance Manager',
    directPhone: '410-377-2270',
    focusNote: 'Multi-carrier policy comparison across Delaware, Maryland, and Pennsylvania homes.',
  },
  {
    id: 'uriah-dunn',
    serviceArea: 'Inspections',
    company: 'Insight Home Inspections, LLC',
    contactName: 'Uriah Dunn',
    role: 'Team Leader',
    cellPhone: '833-737-7739',
    officePhone: '215-654-5900',
    focusNote: 'Comprehensive structural, roof, mechanical, and environmental inspection scheduling.',
  },
  {
    id: 'gerry-macdonald',
    serviceArea: 'Inspections',
    company: 'Insight Home Inspections, LLC',
    contactName: 'Gerry MacDonald',
    role: 'Senior Inspector',
    cellPhone: '833-737-7739',
    officePhone: '856-857-2200',
    focusNote: 'Detailed walkthrough reporting to support informed repair and credit negotiations.',
  },
];

export const MARKET_LOCATIONS: MarketLocation[] = [
  {
    id: 'greenville',
    name: 'Greenville',
    state: 'DE',
    stateLabel: 'Delaware',
    corridor: 'Route 52 · Kennett Pike Corridor',
    character: 'Flagship office home at Greenville Center. Known for wooded estates, Winterthur proximity, and quiet country roads.',
    housingProfile: 'Georgian colonials, custom stone estates, and luxury townhomes',
    distanceFromGreenville: 'Office HQ · 3801 Kennett Pike',
    avgTaxRatePercent: 0.58,
    mapX: 255,
    mapY: 162,
    isHeadquarters: true,
  },
  {
    id: 'wilmington',
    name: 'Wilmington',
    state: 'DE',
    stateLabel: 'Delaware',
    corridor: 'Brandywine Park & Riverfront',
    character: 'Historic rowhomes in Trolley Square and Highlands paired with modern Riverfront residences and corporate access.',
    housingProfile: 'Brick townhouses, Highlands residences, and waterfront condos',
    distanceFromGreenville: '10 min southeast',
    avgTaxRatePercent: 0.62,
    mapX: 280,
    mapY: 186,
  },
  {
    id: 'hockessin',
    name: 'Hockessin',
    state: 'DE',
    stateLabel: 'Delaware',
    corridor: 'Lancaster Pike · Route 41',
    character: 'Rolling Piedmont hills along the Pennsylvania border with established neighborhoods and serene open space.',
    housingProfile: 'Single-family colonials, acre-lot properties, and newer enclaves',
    distanceFromGreenville: '12 min west',
    avgTaxRatePercent: 0.56,
    mapX: 205,
    mapY: 168,
  },
  {
    id: 'newark',
    name: 'Newark',
    state: 'DE',
    stateLabel: 'Delaware',
    corridor: 'I-95 · University Corridor',
    character: 'Vibrant university town offering strong rental demand, walkable Main Street dining, and trail access at White Clay Creek.',
    housingProfile: 'Starter homes, townhomes, and investment properties',
    distanceFromGreenville: '22 min southwest',
    avgTaxRatePercent: 0.59,
    mapX: 192,
    mapY: 222,
  },
  {
    id: 'bear',
    name: 'Bear',
    state: 'DE',
    stateLabel: 'Delaware',
    corridor: 'Route 40 · Lums Pond Area',
    character: 'Spacious suburban communities with quick north-south commuter links toward Wilmington, Newark, and Middletown.',
    housingProfile: 'Modern single-family subdivisions and townhome communities',
    distanceFromGreenville: '25 min south',
    avgTaxRatePercent: 0.55,
    mapX: 226,
    mapY: 254,
  },
  {
    id: 'dover',
    name: 'Dover',
    state: 'DE',
    stateLabel: 'Delaware',
    corridor: 'Route 1 · Central Delaware',
    character: 'Delaware’s historic capital combining Victorian architecture near The Green with spacious Kent County developments.',
    housingProfile: 'Historic single-family homes and newer Kent County builds',
    distanceFromGreenville: '55 min south',
    avgTaxRatePercent: 0.48,
    mapX: 262,
    mapY: 325,
  },
  {
    id: 'elkton',
    name: 'Elkton',
    state: 'MD',
    stateLabel: 'Maryland',
    corridor: 'Cecil County · Upper Chesapeake',
    character: 'Cross-border value right along the Maryland-Delaware line, convenient to I-95 and Fair Hill Natural Resources Area.',
    housingProfile: 'Detached single-family homes, acreage, and Chesapeake-area retreats',
    distanceFromGreenville: '30 min southwest',
    avgTaxRatePercent: 1.05,
    mapX: 145,
    mapY: 252,
  },
  {
    id: 'kennett-square',
    name: 'Kennett Square',
    state: 'PA',
    stateLabel: 'Pennsylvania',
    corridor: 'Route 1 · Chester County',
    character: 'Walkable historic borough steps from Longwood Gardens, artisan markets, and Brandywine Valley countryside.',
    housingProfile: 'Historic stone farmhouses, borough twins, and country estates',
    distanceFromGreenville: '14 min north',
    avgTaxRatePercent: 1.48,
    mapX: 215,
    mapY: 112,
  },
  {
    id: 'west-chester',
    name: 'West Chester',
    state: 'PA',
    stateLabel: 'Pennsylvania',
    corridor: 'Route 202 · Chester County Seat',
    character: 'Bustling Chester County hub celebrated for brick streetscapes, restaurants, and sought-after surrounding townships.',
    housingProfile: 'Victorian borough residences and suburban Chester County estates',
    distanceFromGreenville: '24 min north',
    avgTaxRatePercent: 1.45,
    mapX: 268,
    mapY: 88,
  },
  {
    id: 'media',
    name: 'Media',
    state: 'PA',
    stateLabel: 'Pennsylvania',
    corridor: 'Delaware County · State Street',
    character: '“Everybody’s Hometown” featuring trolley access to Center City, Ridley Creek State Park, and charming neighborhoods.',
    housingProfile: 'Craftsman homes, colonials, and walkable borough twins',
    distanceFromGreenville: '28 min northeast',
    avgTaxRatePercent: 1.62,
    mapX: 332,
    mapY: 110,
  },
  {
    id: 'philadelphia',
    name: 'Philadelphia',
    state: 'PA',
    stateLabel: 'Pennsylvania',
    corridor: 'Center City & Greater Metro',
    character: 'Urban neighborhoods from Rittenhouse and Chestnut Hill to South Philly and University City, connected by regional rail.',
    housingProfile: 'Historic brownstones, condominiums, and renovated rowhomes',
    distanceFromGreenville: '40 min northeast',
    avgTaxRatePercent: 1.39,
    mapX: 382,
    mapY: 82,
  },
];

export const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    number: '01',
    title: 'Skilled House-Hunting & Buyer Advocacy',
    intent: 'Buying',
    summary:
      'Targeted neighborhood scouting across 16 Delaware locations, Elkton MD, and 15 Southeastern Pennsylvania communities, backed by disciplined pricing analysis and confident negotiation.',
    deliverables: [
      'Street-level neighborhood and commute alignment',
      'Comparable sales valuation before drafting offers',
      'Coordinated mortgage pre-approval with Prosperity Home Mortgage',
    ],
  },
  {
    number: '02',
    title: 'Practiced Negotiation & Seller Representation',
    intent: 'Selling',
    summary:
      'End-to-end listing strategy designed to position your property clearly for qualified buyers across the tri-state market and protect your timeline from listing to settlement.',
    deliverables: [
      'Property preparation and market positioning roadmap',
      'Long & Foster Mid-Atlantic network distribution',
      'Structured inspection, appraisal, and settlement coordination',
    ],
  },
  {
    number: '03',
    title: 'Residential Leasing & Tri-State Relocation',
    intent: 'Renting',
    summary:
      'Whether relocating into the Brandywine Valley or evaluating a flexible lease before buying, receive responsive tour scheduling, application readiness, and clear lease guidance.',
    deliverables: [
      'Curated rental matches in DE, MD, and PA corridors',
      'Seamless lease-to-purchase transition planning',
      'Local neighborhood orientation and moving support',
    ],
  },
];

export const OFFICE_COVERAGE_SUMMARY = [
  { state: 'DE', count: '16 Locations', highlights: 'Greenville, Wilmington, Hockessin, Newark, Bear, Dover' },
  { state: 'PA', count: '15 Locations', highlights: 'Kennett Square, West Chester, Media, Philadelphia' },
  { state: 'MD', count: 'Cecil County', highlights: 'Elkton & surrounding cross-border communities' },
];
