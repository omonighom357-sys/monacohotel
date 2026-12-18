export interface MaterialSwatch {
  label: string;
  hex: string;
}

export interface HotelSuite {
  id: string;
  code: string;
  name: string;
  category: string;
  image: string;
  aspectClass: string;
  nightlyRate: number;
  sizeSqm: number;
  bedType: string;
  maxGuests: number;
  tagline: string;
  description: string;
  highlights: string[];
  finishes: MaterialSwatch[];
  bookable: boolean;
}

export interface JourneyStep {
  stepNumber: number;
  title: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
}

export interface HotelJourneyChapter {
  id: string;
  suiteId: string;
  kicker: string;
  headline: string;
  directionNote: string;
  image: string;
  steps: JourneyStep[];
}

export const HOTEL_LOGO_SRC = '/assets/aistudio/IMG-20261218-WA4504_2b026221.jpg';

export const HOTEL_INFO = {
  name: 'Monaco Luxe Hotel',
  shortLocation: 'Ekete Inland, Ovwian · Delta State',
  streetAddress: '5 Eseoghene Street, Behind License Office',
  locality: 'Ekete Inland, Ovwian 330103, Delta State',
  corridor: 'Warri / Udu Metropolitan Corridor',
  checkIn: '14:00 WAT',
  checkOut: '12:00 WAT',
  receptionHours: '24-Hour Front Desk & Security',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=5+Eseoghene+street+Ekete+Inland+Ovwian+330103+Delta',
};

export const HOTEL_SPACES: HotelSuite[] = [
  {
    id: 'emerald-presidential',
    code: 'Suite 01',
    name: 'Emerald Presidential Suite',
    category: 'Signature Sanctuary',
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 85000,
    sizeSqm: 48,
    bedType: 'King Velvet',
    maxGuests: 2,
    tagline: 'Floor-to-ceiling emerald tufting, walnut flutes, and warm cove glow.',
    description:
      'Anchored by a towering deep-emerald tufted velvet headboard and sculptural asymmetrical mirror, the Emerald Presidential Suite pairs warm recessed ceiling illumination with a curved burnt-sienna lounge chair and stone coffee table.',
    highlights: [
      'Floor-to-ceiling emerald tufted headboard',
      'Curved velvet lounge & marble coffee table',
      'Warm recessed LED tray ceiling lighting',
      'Acoustic walnut slat feature wall',
    ],
    finishes: [
      { label: 'Emerald Velvet', hex: '#1E3A2F' },
      { label: 'Burnt Sienna', hex: '#8A4128' },
      { label: 'Warm Walnut', hex: '#7A5230' },
      { label: 'Brushed Brass', hex: '#C69C53' },
    ],
    bookable: true,
  },
  {
    id: 'walnut-executive',
    code: 'Suite 02',
    name: 'Walnut Executive King',
    category: 'Architectural King',
    image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 68000,
    sizeSqm: 38,
    bedType: 'King Upholstered',
    maxGuests: 2,
    tagline: 'Fluted charcoal-and-timber walls with sculptural twin wall sconces.',
    description:
      'Designed around rich vertical walnut grain and matte charcoal fluting, this executive room delivers dramatic evening serenity with warm twin sconces, marbled porcelain flooring, and bespoke bedside master lighting controls.',
    highlights: [
      'Fluted walnut and matte charcoal headboard wall',
      'Marbled porcelain floors & open timber wardrobe',
      'Dual bedside control switches & direct desk phone',
      'Crisp 400-thread hotel linens with amber runner',
    ],
    finishes: [
      { label: 'Fluted Charcoal', hex: '#2B2E33' },
      { label: 'Smoked Walnut', hex: '#634128' },
      { label: 'Amber Runner', hex: '#B88446' },
      { label: 'Vein Marble', hex: '#D8D4CC' },
    ],
    bookable: true,
  },
  {
    id: 'caramel-signature',
    code: 'Suite 03',
    name: 'Caramel Signature Room',
    category: 'Boutique Queen',
    image: '/assets/aistudio/unnamed__23__87d93cd5.webp',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 56000,
    sizeSqm: 34,
    bedType: 'Queen Leather',
    maxGuests: 2,
    tagline: 'Warm caramel leather upholstery, botanical art, and glossy wardrobe cabinetry.',
    description:
      'Bathed in soft warm-toned wood flooring and brass pendant light, the Caramel Signature Room features a tufted saddle-leather bed and matching ottoman bench alongside an upholstered lounge corner and marble side table.',
    highlights: [
      'Tufted saddle-leather headboard & bench',
      'High-gloss taupe built-in wardrobe',
      'Dedicated armchair & marble-top side table',
      'Split inverter climate control & pendant lamp',
    ],
    finishes: [
      { label: 'Saddle Leather', hex: '#7A4E33' },
      { label: 'Taupe Lacquer', hex: '#A59E92' },
      { label: 'Warm Oak Floor', hex: '#8F6239' },
      { label: 'Carrara Top', hex: '#EAE7E1' },
    ],
    bookable: true,
  },
  {
    id: 'timber-deluxe',
    code: 'Suite 04',
    name: 'Timber Studio Deluxe',
    category: 'Business & Stay',
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
    aspectClass: 'aspect-[3/4]',
    nightlyRate: 52000,
    sizeSqm: 32,
    bedType: 'King Crisp Linen',
    maxGuests: 2,
    tagline: 'Floating console workstation, smart TV, and vertical oak slatting.',
    description:
      'Tailored for extended Warri business visits and restful nights alike, the Timber Studio Deluxe pairs an illuminated circular vanity mirror and full-length floating console desk with blackout drapery and smart entertainment.',
    highlights: [
      'Floating workstation console & ergonomic chair',
      'Wall-mounted smart TV & high-speed fiber Wi-Fi',
      'Vertical oak slat accent with backlit mirror',
      'Full blackout curtains & whisper-quiet AC',
    ],
    finishes: [
      { label: 'Golden Oak Slat', hex: '#A46F38' },
      { label: 'Crisp Linen', hex: '#F3F2EE' },
      { label: 'Stone Drapery', hex: '#8D8E90' },
      { label: 'Matte Obsidian', hex: '#1B1D1E' },
    ],
    bookable: true,
  },
  {
    id: 'ekete-courtyard',
    code: 'Pavilion',
    name: 'The Ekete Courtyard & Facade',
    category: 'Architecture & Grounds',
    image: '/assets/aistudio/images__38__1126c478.jpeg',
    aspectClass: 'aspect-square',
    nightlyRate: 52000,
    sizeSqm: 1200,
    bedType: 'Gated Compound',
    maxGuests: 4,
    tagline: 'Cream-and-obsidian architecture with private balconies and paved courtyard.',
    description:
      'Set quietly behind the License Office on Eseoghene Street in Ekete Inland, Monaco Luxe Hotel welcomes guests into a secure, paved stone courtyard framed by crisp cream masonry, dark recessed balconies, and 24-hour power.',
    highlights: [
      'Paved gated courtyard with on-site parking',
      'Recessed private upper-floor balconies',
      '24-hour uninterrupted power & uniformed security',
      'Minutes from Udu Road & Warri business hubs',
    ],
    finishes: [
      { label: 'Cream Stucco', hex: '#E3D9C6' },
      { label: 'Obsidian Trim', hex: '#15181C' },
      { label: 'Paved Stone', hex: '#A59B8C' },
      { label: 'Terracotta Base', hex: '#5D4438' },
    ],
    bookable: false,
  },
];

export const JOURNEY_TOP_DOWN: HotelJourneyChapter = {
  id: 'journey-emerald',
  suiteId: 'emerald-presidential',
  kicker: 'Chapter I · Arrival to Rest',
  headline: 'Crafted from the courtyard gate to the final pillow.',
  directionNote: 'Scroll forward to follow the guest arrival, or click any stage to inspect.',
  image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
  steps: [
    {
      stepNumber: 1,
      title: 'Arrive into gated Ekete quiet.',
      detail:
        'Turn onto Eseoghene Street behind the License Office into our paved private courtyard. Uniformed security, discreet check-in, and step-free luggage assistance greet every arrival.',
      metricLabel: 'Location',
      metricValue: '5 Eseoghene St, Ovwian',
    },
    {
      stepNumber: 2,
      title: 'Step inside timber and velvet.',
      detail:
        'Your keycard unlocks fluted walnut paneling, floor-to-ceiling emerald velvet upholstery, and pre-chilled split climate control tuned for immediate calm.',
      metricLabel: 'Suite Area',
      metricValue: '48 m² Sanctuary',
    },
    {
      stepNumber: 3,
      title: 'Unwind in warm cove light.',
      detail:
        'Settle into the burnt-sienna lounge chair beside the marble coffee table while diffused ceiling LED coves and sculptural glass pendants soften the evening.',
      metricLabel: 'Lighting',
      metricValue: 'Warm 2700K Cove',
    },
    {
      stepNumber: 4,
      title: 'Rest beneath crisp white cotton.',
      detail:
        'Blackout curtains seal out the night over 400-thread-count hotel linens, uninterrupted 24-hour power, and fresh morning breakfast delivered on request.',
      metricLabel: 'Power & Quiet',
      metricValue: '24/7 Uninterrupted',
    },
  ],
};

export const JOURNEY_BOTTOM_UP: HotelJourneyChapter = {
  id: 'journey-walnut',
  suiteId: 'walnut-executive',
  kicker: 'Chapter II · Evening to Morning',
  headline: 'Equally effortless in reverse — from dawn checkout to late return.',
  directionNote: 'Continue downward or reverse upward; every room transition stays mirrored.',
  image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
  steps: [
    {
      stepNumber: 1,
      title: 'Dim the sconces from bedside.',
      detail:
        'Reach across to the flush matte-black master switch panel beside your king pillow to bathe the fluted walnut wall in gentle amber glow.',
      metricLabel: 'Controls',
      metricValue: 'Bedside Master Panel',
    },
    {
      stepNumber: 2,
      title: 'Prepare with effortless clarity.',
      detail:
        'Open-shelf dark walnut wardrobes and full-height marbled porcelain tiles keep luggage, tailored attire, and daily essentials organized at a glance.',
      metricLabel: 'Storage',
      metricValue: 'Bespoke Walnut Closet',
    },
    {
      stepNumber: 3,
      title: 'Connect across Warri and beyond.',
      detail:
        'Direct room-to-concierge telephone access and high-speed fiber Wi-Fi keep executive calls, private dining orders, and airport transfers instant.',
      metricLabel: 'Connectivity',
      metricValue: 'Fiber Wi-Fi & Intercom',
    },
    {
      stepNumber: 4,
      title: 'Step onto the sunlit courtyard.',
      detail:
        'Take coffee on your private recessed balcony or walk straight out to the paved stone courtyard for seamless departures across Delta State.',
      metricLabel: 'Checkout',
      metricValue: '12:00 WAT Standard',
    },
  ],
};

export interface HotelPackage {
  id: string;
  suiteId: string;
  title: string;
  subtitle: string;
  nights: number;
  guests: number;
  includeBreakfast: boolean;
  includeTransfer: boolean;
  packagePrice: number;
  image: string;
}

export interface ExperiencePillar {
  id: string;
  suiteId: string;
  title: string;
  caption: string;
  image: string;
}

export const HOTEL_PACKAGES: HotelPackage[] = [
  {
    id: 'weekend-sanctuary',
    suiteId: 'emerald-presidential',
    title: 'Weekend Sanctuary',
    subtitle: '2 nights in Emerald Presidential · Breakfast for two included',
    nights: 2,
    guests: 2,
    includeBreakfast: true,
    includeTransfer: false,
    packagePrice: 194000,
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
  },
  {
    id: 'warri-business',
    suiteId: 'timber-deluxe',
    title: 'Executive Warri Stay',
    subtitle: '2 nights in Timber Studio Deluxe · Warri pickup & fiber workspace',
    nights: 2,
    guests: 1,
    includeBreakfast: true,
    includeTransfer: true,
    packagePrice: 146000,
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
  },
  {
    id: 'couples-retreat',
    suiteId: 'walnut-executive',
    title: 'Walnut Evening Retreat',
    subtitle: '2 nights in Walnut Executive King · Complimentary courtyard parking',
    nights: 2,
    guests: 2,
    includeBreakfast: false,
    includeTransfer: false,
    packagePrice: 136000,
    image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
  },
];

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'pillar-suites',
    suiteId: 'emerald-presidential',
    title: 'Signature Suites',
    caption: 'Tufted Velvet & Warm Cove',
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
  },
  {
    id: 'pillar-work',
    suiteId: 'timber-deluxe',
    title: 'Executive Workstations',
    caption: 'Floating Console & Fiber Wi-Fi',
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
  },
  {
    id: 'pillar-lounge',
    suiteId: 'caramel-signature',
    title: 'Private Lounge Corners',
    caption: 'Saddle Leather & Marble',
    image: '/assets/aistudio/unnamed__23__87d93cd5.webp',
  },
  {
    id: 'pillar-courtyard',
    suiteId: 'ekete-courtyard',
    title: 'Gated Ekete Courtyard',
    caption: '24/7 Power & Parking',
    image: '/assets/aistudio/images__38__1126c478.jpeg',
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}
