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
  imageAlt: string;
  actionLabel: string;
  steps: JourneyStep[];
}

export const HOTEL_INFO = {
  name: 'Elite Hotel',
  tagline: 'Refined Slate Architecture & Serene Stays',
  checkIn: '14:00',
  checkOut: '12:00',
  receptionHours: '24-Hour Front Desk',
  exteriorImage: '/assets/aistudio/IMG-20261219-WA2016_6df28fc8.jpg',
  interiorImage: '/assets/aistudio/IMG-20261219-WA1979_7042980d.jpg',
};

export const HOTEL_SPACES: HotelSuite[] = [
  {
    id: 'executive-suite',
    code: 'Suite 01',
    name: 'Executive Checkered Suite',
    category: 'Signature Accommodation',
    image: HOTEL_INFO.interiorImage,
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Bed · Crisp White Linen',
    maxGuests: 2,
    tagline:
      'Black paneled headboard with gold inlay, checkered marble flooring, and private en-suite bath.',
    description:
      'Framed in bright alabaster walls and bold black-and-white checkered marble tiles, the Executive Checkered Suite centers on a wide king bed with a black paneled headboard trimmed in fine gold lines, mirrored double wardrobe storage, and a blue stained-glass en-suite doorway.',
    highlights: [
      'Black paneled headboard with brushed gold inlay trim',
      'Crisp white bedding with geometric accent pillow',
      'Black-and-white checkered marble tile flooring',
      'Full-height mirrored double wardrobe & en-suite bath',
    ],
    finishes: [
      { label: 'Obsidian Panel', hex: '#14171A' },
      { label: 'Gold Inlay', hex: '#C9A45C' },
      { label: 'Crisp Alabaster', hex: '#F4F6F7' },
      { label: 'Stained Cobalt', hex: '#164B8A' },
    ],
    bookable: true,
  },
  {
    id: 'emerald-presidential',
    code: 'Suite 02',
    name: 'Elite Emerald Suite',
    category: 'Presidential Sanctuary',
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Velvet',
    maxGuests: 2,
    tagline: 'Deep emerald tufted headboard, walnut slats, and warm recessed cove lighting.',
    description:
      'Anchored by a towering deep-emerald tufted velvet headboard and sculptural asymmetrical mirror, the Elite Emerald Suite pairs warm recessed ceiling illumination with a curved lounge chair and stone coffee table.',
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
      { label: 'Brushed Brass', hex: '#C9A45C' },
    ],
    bookable: true,
  },
  {
    id: 'walnut-executive',
    code: 'Suite 03',
    name: 'Elite Walnut King',
    category: 'Architectural King',
    image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Upholstered',
    maxGuests: 2,
    tagline: 'Fluted charcoal-and-timber walls with sculptural twin bedside sconces.',
    description:
      'Designed around rich vertical walnut grain and matte charcoal fluting, this Elite Hotel room delivers serene evening comfort with warm twin sconces, marbled porcelain flooring, and flush bedside lighting controls.',
    highlights: [
      'Fluted walnut and matte charcoal headboard wall',
      'Marbled porcelain floors & open timber wardrobe',
      'Dual bedside control switches & direct desk intercom',
      'Crisp hotel linens with warm amber runner',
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
    id: 'saddle-signature',
    code: 'Suite 04',
    name: 'Elite Signature Queen',
    category: 'Boutique Queen',
    image: '/assets/aistudio/unnamed__23__87d93cd5.webp',
    aspectClass: 'aspect-[4/3]',
    bedType: 'Queen Leather',
    maxGuests: 2,
    tagline: 'Tufted saddle-leather upholstery, botanical art, and glossy wardrobe cabinetry.',
    description:
      'Bathed in soft warm-toned wood flooring and brass pendant light, the Elite Signature Queen pairs a tufted saddle-leather bed and matching bench with an upholstered lounge chair and marble side table.',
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
    id: 'timber-studio',
    code: 'Suite 05',
    name: 'Elite Timber Studio',
    category: 'Business & Stay',
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Crisp Linen',
    maxGuests: 2,
    tagline: 'Floating console workstation, smart television, and vertical oak slatting.',
    description:
      'Tailored for productive business visits and restful nights at Elite Hotel, the Timber Studio pairs an illuminated circular vanity mirror and full-length floating console desk with blackout drapery and smart entertainment.',
    highlights: [
      'Floating workstation console & ergonomic chair',
      'Wall-mounted smart TV & high-speed connectivity',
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
    id: 'slate-residence',
    code: 'Grounds',
    name: 'The Slate Residence & Courtyard',
    category: 'Architecture & Grounds',
    image: HOTEL_INFO.exteriorImage,
    aspectClass: 'aspect-[4/3]',
    bedType: 'Private Paved Compound',
    maxGuests: 4,
    tagline:
      'Two-storey charcoal-grey facade, stone-clad entrance portico, and manicured checkered lawn.',
    description:
      'Elite Hotel welcomes guests beneath a dark stone-clad portico with crisp white decorative gates. Tall vertical daylight windows, horizontal striped facade detailing, manicured green turf framed by black-and-white curbing, and an interlocking paved courtyard complete the arrival.',
    highlights: [
      'Charcoal-grey & white two-storey architectural facade',
      'Dark stone-clad portico with white decorative gates',
      'Interlocking paved courtyard for convenient parking',
      'Manicured front lawn with checkered stone curbing',
    ],
    finishes: [
      { label: 'Architectural Slate', hex: '#4B5154' },
      { label: 'Stone Portico', hex: '#343635' },
      { label: 'Crisp White Trim', hex: '#F2F4F5' },
      { label: 'Courtyard Lawn', hex: '#4B7B2B' },
    ],
    bookable: false,
  },
];

export interface PreviewSlide {
  id: string;
  suiteId: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  durationMs: number;
  panFrom: string;
  panTo: string;
}

export const ELITE_PREVIEW_SLIDES: PreviewSlide[] = [
  {
    id: 'preview-exterior',
    suiteId: 'slate-residence',
    kicker: 'Welcome to Elite Hotel',
    title: 'The Slate Residence & Courtyard',
    subtitle: 'Stone-clad grand portico, checkered lawn border, and private paved grounds.',
    image: HOTEL_INFO.exteriorImage,
    durationMs: 3600,
    panFrom: 'scale(1.04) translate3d(-1.2%, 0%, 0)',
    panTo: 'scale(1.11) translate3d(1.2%, -0.8%, 0)',
  },
  {
    id: 'preview-checkered',
    suiteId: 'executive-suite',
    kicker: 'Suite 01 · Signature Accommodation',
    title: 'Executive Checkered Suite',
    subtitle: 'Black gold-inlaid headboard, crisp white king linen, and checkered marble floors.',
    image: HOTEL_INFO.interiorImage,
    durationMs: 3600,
    panFrom: 'scale(1.04) translate3d(1.2%, 0.4%, 0)',
    panTo: 'scale(1.11) translate3d(-1%, -0.8%, 0)',
  },
  {
    id: 'preview-emerald',
    suiteId: 'emerald-presidential',
    kicker: 'Suite 02 · Presidential Sanctuary',
    title: 'Elite Emerald Suite',
    subtitle: 'Floor-to-ceiling emerald velvet tufting and warm recessed ceiling cove glow.',
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
    durationMs: 3400,
    panFrom: 'scale(1.05) translate3d(0%, 1%, 0)',
    panTo: 'scale(1.12) translate3d(0%, -1%, 0)',
  },
  {
    id: 'preview-walnut',
    suiteId: 'walnut-executive',
    kicker: 'Suite 03 · Architectural King',
    title: 'Elite Walnut King',
    subtitle: 'Fluted charcoal and walnut walls framed by warm twin bedside sconces.',
    image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
    durationMs: 3400,
    panFrom: 'scale(1.04) translate3d(-1%, 0.5%, 0)',
    panTo: 'scale(1.11) translate3d(1%, -0.6%, 0)',
  },
  {
    id: 'preview-timber',
    suiteId: 'timber-studio',
    kicker: 'Suite 05 · Business & Stay',
    title: 'Elite Timber Studio',
    subtitle: 'Floating console workstation, backlit vanity mirror, and crisp king rest.',
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
    durationMs: 3400,
    panFrom: 'scale(1.05) translate3d(0.8%, -0.5%, 0)',
    panTo: 'scale(1.12) translate3d(-0.8%, 0.8%, 0)',
  },
];

export const JOURNEY_ROOM_STORY: HotelJourneyChapter = {
  id: 'journey-suite',
  suiteId: 'executive-suite',
  kicker: 'Chapter I · Inside the Suite',
  headline: 'Crisp monochrome calm accented with warm brass detail.',
  directionNote:
    'Scroll through every detail of the Executive Checkered Suite, or click any stage to highlight it.',
  image: HOTEL_INFO.interiorImage,
  imageAlt:
    'Elite Hotel bedroom featuring a black gold-trimmed headboard, crisp white king bed, checkered marble tile floor, mirrored wardrobe, and blue stained-glass door',
  actionLabel: 'Reserve This Room',
  steps: [
    {
      stepNumber: 1,
      title: 'Black and brass headboard focal wall.',
      detail:
        'Set against bright white walls, the tall paneled black headboard features delicate horizontal and vertical gold inlay lines framing integrated bedside switch controls right within reach.',
      metricLabel: 'Signature Feature',
      metricValue: 'Gold-Inlaid Headboard',
    },
    {
      stepNumber: 2,
      title: 'Fresh white king bedding & rest.',
      detail:
        'Pressed white linens, twin full pillows, a patterned diamond cushion, neatly rolled bath towel, and television remote prepare the room for unhurried rest from the moment you arrive.',
      metricLabel: 'Bed Format',
      metricValue: 'King · Up to 2 Guests',
    },
    {
      stepNumber: 3,
      title: 'Checkered marble floor & mirrored closet.',
      detail:
        'High-contrast black-and-white checkered marble floor tiles lead directly to a soft-toned double wardrobe fitted with a tall dressing mirror for luggage, attire, and effortless preparation.',
      metricLabel: 'Interior Finish',
      metricValue: 'Checkered Marble Tile',
    },
    {
      stepNumber: 4,
      title: 'Stained-glass en-suite privacy.',
      detail:
        'A distinctive deep-blue patterned glass door separates the sleeping quarters from your private en-suite bathroom, keeping the main room airy, composed, and quietly lit.',
      metricLabel: 'Bathroom',
      metricValue: 'Private En-Suite',
    },
  ],
};

export const JOURNEY_EXTERIOR_STORY: HotelJourneyChapter = {
  id: 'journey-residence',
  suiteId: 'executive-suite',
  kicker: 'Chapter II · The Residence',
  headline: 'Distinctive slate architecture from courtyard gate to upper windows.',
  directionNote:
    'Continue downward to explore the property exterior, or reverse upward back into the suites.',
  image: HOTEL_INFO.exteriorImage,
  imageAlt:
    'Elite Hotel modern two-storey charcoal-grey and white exterior building with stone portico, manicured lawn, and paved courtyard',
  actionLabel: 'Book a Stay',
  steps: [
    {
      stepNumber: 1,
      title: 'Stone-clad portico & gated arrival.',
      detail:
        'Guests arrive through an expansive interlocking stone courtyard into a bold grey stone-clad entrance portico bordered by crisp white decorative metalwork gates.',
      metricLabel: 'Arrival',
      metricValue: 'Paved Courtyard Entry',
    },
    {
      stepNumber: 2,
      title: 'Two-storey slate & white geometry.',
      detail:
        'Deep charcoal-grey walls, sharp white window frames, and a signature horizontally striped side elevation give Elite Hotel a poised, unmistakable architectural presence.',
      metricLabel: 'Facade',
      metricValue: 'Slate & Crisp White',
    },
    {
      stepNumber: 3,
      title: 'Tall vertical daylight windows.',
      detail:
        'Slender full-height stairwell windows and split-unit exterior climate installations across both storeys bring balanced natural daylight and reliable cooling indoors.',
      metricLabel: 'Comfort',
      metricValue: 'Air-Conditioned Rooms',
    },
    {
      stepNumber: 4,
      title: 'Manicured checkered lawn border.',
      detail:
        'A trim stretch of green lawn framed by alternating black-and-white stone curbing echoes the interior marble checkerboard, tying exterior and suite together as one cohesive identity.',
      metricLabel: 'Grounds',
      metricValue: 'Quiet Private Compound',
    },
  ],
};
