export type ServiceCategory = 'all' | 'makeup' | 'hair' | 'skin';

export interface StudioService {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  name: string;
  duration: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface StudioReview {
  id: string;
  author: string;
  badge: string;
  timeAgo: string;
  rating: number;
  topic: 'salon' | 'haircut';
  quote: string;
}

export interface LookbookFrame {
  id: string;
  title: string;
  caption: string;
  category: string;
  serviceId: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'standard' | 'portrait';
}

export const STUDIO_INFO = {
  name: 'Dazzle Beauty Studio',
  hindiName: 'डीज़ल ब्यूटी स्टूडियो',
  category: 'Health and beauty shop',
  rating: '5.0',
  reviewCount: 46,
  addressLine1: 'Jaipuria Sunrise Greens, Shahpur Bamheta',
  addressLine2: 'Ghaziabad, Uttar Pradesh 201002',
  fullAddress: 'Jaipuria Sunrise Greens, Shahpur Bamheta, Ghaziabad, Uttar Pradesh 201002',
  plusCode: 'MF2G+FP Ghaziabad, Uttar Pradesh',
  hoursSummary: 'Open · Closes 8:00 PM',
  hoursDetail: 'Daily, 10:00 AM – 8:00 PM',
  phoneDisplay: '096509 88354',
  phoneHref: 'tel:+919650988354',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dazzle+Beauty+Studio+Jaipuria+Sunrise+Greens+Shahpur+Bamheta+Ghaziabad+201002',
} as const;

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_makeup_atelier_1796459727460.jpg',
  bridal: '/src/assets/images/service_bridal_artistry_1796459728321.jpg',
  hair: '/src/assets/images/service_hair_styling_1796459728262.jpg',
  skin: '/src/assets/images/service_skin_ritual_1796459728800.jpg',
  interior: '/src/assets/images/studio_vanity_interior_1796459729695.jpg',
} as const;

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'bridal-occasion-makeup',
    number: '01',
    category: 'makeup',
    categoryLabel: 'Makeup Artistry',
    name: 'Bridal & Occasion Makeup',
    duration: '90 – 150 min',
    summary:
      'Skin-first HD and soft-glam artistry tailored to your undertone, lighting, and attire—including saree or dupatta pinning and seamless lash styling.',
    highlights: ['Pre-makeup hydration prep', 'Long-wear luminous finish', 'Draping & hair setting'],
    image: STUDIO_IMAGES.hero,
    imageAlt: 'Luminous soft-glam makeup portrait in warm natural daylight at Dazzle Beauty Studio',
  },
  {
    id: 'party-editorial-glam',
    number: '02',
    category: 'makeup',
    categoryLabel: 'Makeup Artistry',
    name: 'Engagement & Party Makeup',
    duration: '60 – 90 min',
    summary:
      'Refined evening, cocktail, and family-celebration looks crafted with weightless blending so your complexion stays fresh from ceremony to dinner.',
    highlights: ['Custom eye & lip palette', 'Featherlight base coverage', 'Touch-up kit guidance'],
    image: STUDIO_IMAGES.bridal,
    imageAlt: 'Curated warm-toned makeup palette and soft natural bristle brushes on travertine',
  },
  {
    id: 'precision-haircut-styling',
    number: '03',
    category: 'hair',
    categoryLabel: 'Hair & Cuts',
    name: 'Precision Haircuts & Blowouts',
    duration: '45 – 60 min',
    summary:
      'Thoughtful consultations and tailored cuts—from soft face-framing layers to voluminous blow-dries—executed with gentle care and clean shaping.',
    highlights: ['Face-shape consultation', 'Wash & nourishing condition', 'Smooth round-brush finish'],
    image: STUDIO_IMAGES.hair,
    imageAlt: 'Glossy dark hair styled in soft natural waves inside a sunlit studio',
  },
  {
    id: 'hair-spa-ritual',
    number: '04',
    category: 'hair',
    categoryLabel: 'Hair & Cuts',
    name: 'Restorative Hair Spa & Occasion Styling',
    duration: '60 – 75 min',
    summary:
      'Deep-conditioning scalp massage, steam hydration, and polished festive braids, buns, or soft waves built to hold comfortably all evening.',
    highlights: ['Relaxing scalp massage', 'Frizz-taming hydration mask', 'Floral & pin styling'],
    image: STUDIO_IMAGES.hair,
    imageAlt: 'Soft layered waves and healthy glossy hair finish',
  },
  {
    id: 'relaxing-skin-treatments',
    number: '05',
    category: 'skin',
    categoryLabel: 'Skin & Rituals',
    name: 'Signature Facials & Glow Rituals',
    duration: '50 – 75 min',
    summary:
      'Unhurried, soothing facial treatments calibrated to your skin sensitivity—combining gentle exfoliation, lymphatic massage, and calming masks.',
    highlights: ['Skin-need assessment', 'Soothing facial massage', 'Brightening botanical mask'],
    image: STUDIO_IMAGES.skin,
    imageAlt: 'Botanical facial oil bottle, stone roller, and warm cotton towels on travertine tray',
  },
  {
    id: 'salon-grooming-care',
    number: '06',
    category: 'skin',
    categoryLabel: 'Salon Essentials',
    name: 'Manicure, Pedicure & Clean Grooming',
    duration: '30 – 60 min',
    summary:
      'Everyday beauty upkeep—brows, waxing, hand and foot spa care—performed in a quiet, hygienic setting where every detail receives patient attention.',
    highlights: ['Hygienic single-use tools', 'Gentle brow shaping', 'Warm soak nail care'],
    image: STUDIO_IMAGES.interior,
    imageAlt: 'Serene boutique beauty studio interior with arched sunlit mirrors',
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'look-interior',
    title: 'The Studio at Jaipuria Sunrise Greens',
    caption: 'Calm, sunlit stations designed for unhurried one-on-one appointments.',
    category: 'Studio Atmosphere',
    serviceId: 'salon-grooming-care',
    image: STUDIO_IMAGES.interior,
    alt: 'Dazzle Beauty Studio interior with arched illuminated mirrors and comfortable seating',
    aspect: 'wide',
  },
  {
    id: 'look-bridal',
    title: 'Luminous Ivory & Bronze Artistry',
    caption: 'Breathable skin prep paired with warm satin lids for daytime or evening ceremonies.',
    category: 'Makeup Artistry',
    serviceId: 'bridal-occasion-makeup',
    image: STUDIO_IMAGES.hero,
    alt: 'Bridal and occasion soft-glam portrait in natural window light',
    aspect: 'portrait',
  },
  {
    id: 'look-hair',
    title: 'Soft Movement & Layered Cuts',
    caption: 'Weightless movement and natural bounce tailored to everyday styling.',
    category: 'Hair & Cuts',
    serviceId: 'precision-haircut-styling',
    image: STUDIO_IMAGES.hair,
    alt: 'Soft layered dark waves styled in the salon',
    aspect: 'standard',
  },
  {
    id: 'look-palette',
    title: 'Curated Vanity & Neutral Pigments',
    caption: 'Sanitized brushes and skin-true palettes selected for Indian complexions.',
    category: 'Makeup Kit',
    serviceId: 'party-editorial-glam',
    image: STUDIO_IMAGES.bridal,
    alt: 'Warm neutral makeup palette and natural bristle brushes on travertine',
    aspect: 'standard',
  },
  {
    id: 'look-skin',
    title: 'Unhurried Skin & Spa Care',
    caption: 'Relaxing treatments focused on comfort, calm atmosphere, and lasting radiance.',
    category: 'Skin Rituals',
    serviceId: 'relaxing-skin-treatments',
    image: STUDIO_IMAGES.skin,
    alt: 'Skincare serum bottle, jade roller, and warm cotton facial towels',
    aspect: 'standard',
  },
];

export const STUDIO_REVIEWS: StudioReview[] = [
  {
    id: 'shivangi-aggarwal',
    author: 'Shivangi Aggarwal',
    badge: 'Local Guide · 44 reviews · 14 photos',
    timeAgo: '2 months ago',
    rating: 5,
    topic: 'salon',
    quote:
      'Awesome place and experience. Had a really good experience at the parlour. The staff was polite and welcoming, and the service was done with proper care. I really liked the overall experience and the way everything was handled. Definitely a place I would be happy to visit again.',
  },
  {
    id: 'malni-srivastav',
    author: 'Malni Srivastav',
    badge: '6 reviews · 2 photos',
    timeAgo: '2 months ago',
    rating: 5,
    topic: 'salon',
    quote:
      'An amazing salon with fantastic services! The staff is super friendly, and the owner makes you feel completely at home. Their treatments are so relaxing, and they really pay attention to customer needs. Highly recommended to everyone.',
  },
  {
    id: 'parul-sharma',
    author: 'parul sharma',
    badge: '9 reviews',
    timeAgo: '3 months ago',
    rating: 5,
    topic: 'haircut',
    quote:
      'Absolutely loved my experience at the salon. The service was excellent, and the staff was extremely professional and polite. Everything was done with great care, and I was really happy with the results.',
  },
];

export const REVIEW_HIGHLIGHTS = [
  {
    label: 'Warm Hospitality',
    quote: '"The staff is super friendly, and the owner makes you feel completely at home."',
  },
  {
    label: 'Trusted Regulars',
    quote: '"I’m a regular customer and always happy with her services."',
  },
  {
    label: 'Calm Atmosphere',
    quote: '"A wonderful place for relaxing and luxurious beauty experience."',
  },
] as const;
