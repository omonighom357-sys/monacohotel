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
  nightlyRate: number;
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

export const ADDON_PRICES = {
  breakfastPerGuestPerNight: 12000,
  warriPickup: 18000,
};

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export const HOTEL_INFO = {
  name: 'Monaco Luxe Hotel',
  tagline: 'Boutique Architectural Suites & Bespoke Hospitality',
  streetAddress: '5 Eseoghene Street, Behind License Office',
  district: 'Ekete Inland, Ovwian',
  state: 'Delta State, Nigeria',
  checkIn: '14:00',
  checkOut: '12:00',
  receptionHours: '24-Hour Front Desk',
  logoImage: '/assets/aistudio/IMG-20261218-WA4504_2b026221.jpg',
  exteriorImage: '/assets/aistudio/images__38__1126c478.jpeg',
  introVideo: '/assets/aistudio/monaco_cinema_master.mp4?v=2',
};

export const HOTEL_SPACES: HotelSuite[] = [
  {
    id: 'emerald-presidential',
    code: 'Suite 01',
    name: 'Emerald Presidential Suite',
    category: 'Presidential Sanctuary',
    image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Velvet',
    maxGuests: 2,
    nightlyRate: 85000,
    tagline:
      'Floor-to-ceiling deep-emerald tufted headboard, walnut slats, and curved burnt-sienna lounge.',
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
    name: 'Walnut Executive Suite',
    category: 'Architectural King',
    image: '/assets/aistudio/unnamed__29__010ec6e2.webp',
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Upholstered',
    maxGuests: 2,
    nightlyRate: 72000,
    tagline:
      'Fluted charcoal-and-walnut panelling with sculptural twin bedside sconces.',
    description:
      'Designed around rich vertical walnut grain and matte charcoal fluting, the Walnut Executive Suite delivers serene evening comfort with warm twin sconces, marbled porcelain flooring, and flush bedside lighting controls.',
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
    id: 'caramel-signature',
    code: 'Suite 03',
    name: 'Caramel Signature Room',
    category: 'Boutique Queen',
    image: '/assets/aistudio/unnamed__23__87d93cd5.webp',
    aspectClass: 'aspect-[4/3]',
    bedType: 'Queen Leather',
    maxGuests: 2,
    nightlyRate: 65000,
    tagline:
      'Tufted saddle-leather upholstery, botanical art, and glossy wardrobe cabinetry.',
    description:
      'Bathed in soft warm-toned wood flooring and brass pendant light, the Caramel Signature Room pairs a tufted saddle-leather bed and matching bench with an upholstered lounge chair and marble side table.',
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
    code: 'Suite 04',
    name: 'Timber Studio Suite',
    category: 'Business & Stay',
    image: '/assets/aistudio/unnamed__12__6cdc0a26.webp',
    aspectClass: 'aspect-[4/3]',
    bedType: 'King Crisp Linen',
    maxGuests: 2,
    nightlyRate: 58000,
    tagline:
      'Floating console workstation, smart television, and vertical oak slatting.',
    description:
      'Tailored for productive business visits and restful nights in Ekete Inland, the Timber Studio Suite pairs an illuminated circular vanity mirror and full-length floating console desk with blackout drapery and smart entertainment.',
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
    id: 'courtyard-exterior',
    code: 'Grounds',
    name: 'Courtyard & Residence',
    category: 'Architecture & Grounds',
    image: HOTEL_INFO.exteriorImage,
    aspectClass: 'aspect-[4/3]',
    bedType: 'Private Paved Compound',
    maxGuests: 4,
    nightlyRate: 0,
    tagline:
      'Three-storey cream and charcoal balcony facade with gated paved courtyard parking.',
    description:
      'Positioned along 5 Eseoghene Street, Behind License Office in Ekete Inland, Ovwian, Monaco Luxe Hotel welcomes guests into a calm, gated interlocking-stone compound framed by bold charcoal balconies and quiet residential privacy.',
    highlights: [
      'Contemporary three-storey cream & charcoal facade',
      'Private gated interlocking-stone parking courtyard',
      'Quiet residential street behind License Office',
      'Dedicated 24-hour reception & security desk',
    ],
    finishes: [
      { label: 'Warm Plaster', hex: '#D6CBB8' },
      { label: 'Architectural Charcoal', hex: '#1F2326' },
      { label: 'Courtyard Paver', hex: '#B9B0A4' },
      { label: 'Deep Canopy', hex: '#263829' },
    ],
    bookable: false,
  },
];

export const JOURNEY_ROOM_STORY: HotelJourneyChapter = {
  id: 'journey-suite',
  suiteId: 'emerald-presidential',
  kicker: 'Chapter I · Signature Interior',
  headline: 'Emerald velvet depth paired with warm architectural light.',
  directionNote:
    'Scroll through every detail of the Emerald Presidential Suite, or click any stage to highlight it.',
  image: '/assets/aistudio/inpaint_text_10_54ed33a5.jpg',
  imageAlt:
    'Monaco Luxe Hotel Emerald Presidential Suite with floor-to-ceiling tufted emerald headboard, walnut panels, burnt-sienna lounge chair, and warm recessed tray ceiling',
  actionLabel: 'Reserve This Suite',
  steps: [
    {
      stepNumber: 1,
      title: 'Floor-to-ceiling emerald tufting.',
      detail:
        'A towering deep-emerald velvet headboard commands the suite, flanked by acoustic vertical walnut slat panels and suspended bedside pendant globes that cast an intimate amber wash.',
      metricLabel: 'Signature Feature',
      metricValue: 'Emerald Velvet Wall',
    },
    {
      stepNumber: 2,
      title: 'Sculptural mirror & cove glow.',
      detail:
        'Layered recessed tray ceiling lighting illuminates an asymmetrical frameless mirror framed in warm fluted timber, balancing bright daylight calm with composed evening warmth.',
      metricLabel: 'Lighting Design',
      metricValue: 'Recessed LED Cove',
    },
    {
      stepNumber: 3,
      title: 'Private lounge corner & marble table.',
      detail:
        'A curved burnt-sienna armchair sits opposite a minimalist stone coffee table over textured monochrome carpeting — ideal for morning coffee or unhurried evening conversations.',
      metricLabel: 'Seating Zone',
      metricValue: 'Lounge & Coffee Table',
    },
    {
      stepNumber: 4,
      title: 'King rest tailored to two guests.',
      detail:
        'Crisp white pressed bedding, twin full pillows, whisper-quiet climate control, and direct front-desk service complete the flagship sanctuary at Monaco Luxe Hotel.',
      metricLabel: 'Nightly Rate',
      metricValue: '₦85,000 / night',
    },
  ],
};

export const JOURNEY_EXTERIOR_STORY: HotelJourneyChapter = {
  id: 'journey-residence',
  suiteId: 'emerald-presidential',
  kicker: 'Chapter II · The Residence',
  headline: 'Bold cream and charcoal geometry behind a quiet private gate.',
  directionNote:
    'Continue downward to reach our Ekete Inland reception desk, or reverse upward through our suites.',
  image: HOTEL_INFO.exteriorImage,
  imageAlt:
    'Monaco Luxe Hotel modern three-storey cream and matte charcoal building exterior with paved interlocking courtyard in Ekete Inland, Ovwian',
  actionLabel: 'Book a Stay',
  steps: [
    {
      stepNumber: 1,
      title: 'Gated interlocking-stone courtyard.',
      detail:
        'Set on 5 Eseoghene Street behind the License Office in Ekete Inland, Ovwian, the compound opens into a wide interlocking paved courtyard designed for effortless, discreet vehicle arrival.',
      metricLabel: 'Arrival',
      metricValue: 'Paved Courtyard Entry',
    },
    {
      stepNumber: 2,
      title: 'Cantilevered charcoal balconies.',
      detail:
        'Deep matte charcoal balcony volumes contrast sharply against warm cream plaster elevations, giving Monaco Luxe Hotel an unmistakable contemporary silhouette.',
      metricLabel: 'Architecture',
      metricValue: 'Cream & Charcoal Facade',
    },
    {
      stepNumber: 3,
      title: 'Calm residential privacy.',
      detail:
        'Tucked away from main-road noise yet minutes from Ovwian and Warri access routes, guests enjoy peaceful rest, secure compound parking, and attentive on-site staff.',
      metricLabel: 'Location',
      metricValue: 'Ekete Inland, Ovwian',
    },
    {
      stepNumber: 4,
      title: '24-hour reception & direct booking.',
      detail:
        'Check in smoothly from 14:00 with dedicated front-desk support day and night, plus optional morning breakfast and Warri pickup arranged straight from your booking slip.',
      metricLabel: 'Front Desk',
      metricValue: '24-Hour Service',
    },
  ],
};
