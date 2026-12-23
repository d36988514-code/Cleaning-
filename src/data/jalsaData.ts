export type PropertySize = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | '5 BHK';
export type PropertyType = 'Unfurnished' | 'Furnished';

export const BRAND_LOGO_URL =
  '/assets/aistudio/90648503-32AC-4187-8DE5-DBD2C92A89C4_0586be1b.png';

export const HERO_VIDEO_URL =
  '/assets/aistudio/authenticated_video_a2016c33a5800c01babf413d3162cb2c57b46dd9e26fc5184cc233a3f128cb32_c59bd027.mp4';

export const WHATSAPP_NUMBER_DISPLAY = '+91 93264 54963';
export const WHATSAPP_NUMBER_RAW = '919326454963';

export const MEDIA = {
  bungalowCleaning: '/assets/services/bungalow-cleaning.jpg',
  flatDeepCleaning: '/assets/services/flat-deep-cleaning.jpg',
  restaurantCleaning: '/assets/services/restaurant-cleaning.jpg',
  commercialCleaning: '/assets/services/commercial-cleaning.jpg',
} as const;

export const EXACT_PRICING: Record<PropertySize, Record<PropertyType, number>> = {
  '1 BHK': {
    Furnished: 3999,
    Unfurnished: 3699,
  },
  '2 BHK': {
    Furnished: 4599,
    Unfurnished: 4199,
  },
  '3 BHK': {
    Furnished: 5599,
    Unfurnished: 4999,
  },
  '4 BHK': {
    Furnished: 6899,
    Unfurnished: 6199,
  },
  '5 BHK': {
    Furnished: 7999,
    Unfurnished: 6699,
  },
};

export interface AddOnItem {
  id: string;
  categoryId: 'kitchen-cabinets-appliances' | 'living-bedroom-cupboards';
  categoryTitle: string;
  name: string;
  price: number;
  pricePrefix?: string;
}

export interface AddOnCategory {
  id: 'kitchen-cabinets-appliances' | 'living-bedroom-cupboards';
  title: string;
  items: AddOnItem[];
}

export const ADDON_CATEGORIES: AddOnCategory[] = [
  {
    id: 'kitchen-cabinets-appliances',
    title: 'Kitchen cabinets & appliances',
    items: [
      {
        id: 'kitchen-cabinet-exterior-stove',
        categoryId: 'kitchen-cabinets-appliances',
        categoryTitle: 'Kitchen cabinets & appliances',
        name: 'Cabinet exterior & stove',
        price: 0,
      },
      {
        id: 'kitchen-cabinet-interior-utensils',
        categoryId: 'kitchen-cabinets-appliances',
        categoryTitle: 'Kitchen cabinets & appliances',
        name: 'Cabinet interior with utensil arrangement',
        price: 499,
      },
      {
        id: 'kitchen-chimney',
        categoryId: 'kitchen-cabinets-appliances',
        categoryTitle: 'Kitchen cabinets & appliances',
        name: 'Chimney cleaning',
        price: 399,
      },
      {
        id: 'kitchen-fridge',
        categoryId: 'kitchen-cabinets-appliances',
        categoryTitle: 'Kitchen cabinets & appliances',
        name: 'Fridge cleaning',
        price: 449,
      },
      {
        id: 'kitchen-microwave',
        categoryId: 'kitchen-cabinets-appliances',
        categoryTitle: 'Kitchen cabinets & appliances',
        name: 'Microwave cleaning',
        price: 199,
      },
    ],
  },
  {
    id: 'living-bedroom-cupboards',
    title: 'Living & bedroom cupboards',
    items: [
      {
        id: 'cupboards-interior',
        categoryId: 'living-bedroom-cupboards',
        categoryTitle: 'Living & bedroom cupboards',
        name: 'Interior cleaning',
        price: 299,
        pricePrefix: '+',
      },
      {
        id: 'cupboards-exterior',
        categoryId: 'living-bedroom-cupboards',
        categoryTitle: 'Living & bedroom cupboards',
        name: 'Exterior cleaning',
        price: 0,
        pricePrefix: '+',
      },
    ],
  },
];

export const ALL_ADDONS: AddOnItem[] = ADDON_CATEGORIES.flatMap(
  (category) => category.items
);

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildBookingMessage(params: {
  property: PropertySize;
  propertyType: PropertyType;
  selectedAddOns?: AddOnItem[];
  location?: string;
  preferredDate?: string;
}): string {
  const basePrice = EXACT_PRICING[params.property][params.propertyType];
  const addOns = params.selectedAddOns ?? [];
  const addOnsTotal = addOns.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = basePrice + addOnsTotal;
  const loc = params.location?.trim() ? params.location.trim() : '';
  const date = params.preferredDate?.trim() ? params.preferredDate.trim() : '';

  const lines = [
    'Hello Jalsa Home Cleaning, I would like to book a cleaning service.',
    '',
    `Apartment Type: ${params.propertyType}`,
    `BHK Size: ${params.property}`,
    `Base Cleaning Price: ${formatINR(basePrice)}`,
  ];

  if (addOns.length > 0) {
    lines.push('Selected Add-ons:');
    addOns.forEach((item) => {
      lines.push(`- ${item.categoryTitle} — ${item.name}: ${formatINR(item.price)}`);
    });
  } else {
    lines.push('Selected Add-ons: None');
  }

  lines.push(`Final Total Amount: ${formatINR(finalTotal)}`);
  lines.push(`Full Address:${loc ? ` ${loc}` : ''}`);
  lines.push(`Preferred Date:${date ? ` ${date}` : ''}`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  objectPosition: string;
  enquiryMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bungalow-cleaning',
    index: '01',
    title: 'Bungalow Cleaning',
    shortDesc:
      'Thorough multi-floor cleaning for independent bungalows and villas, covering spacious halls, bedrooms, staircases, balconies, and exteriors.',
    highlights: [
      'Full floor scrubbing & marble care',
      'Staircases, railings & high ceilings',
      'Balconies, glass panels & living spaces',
    ],
    image: MEDIA.bungalowCleaning,
    imageAlt: 'Spacious spotless modern Indian bungalow living hall with polished marble floor',
    objectPosition: 'object-center',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Bungalow Cleaning services. Please share availability.',
  },
  {
    id: 'flat-deep-cleaning',
    index: '02',
    title: 'Flat Deep Cleaning',
    shortDesc:
      'Complete top-to-bottom deep cleaning for 1 BHK to 5 BHK apartments targeting hidden dust, window tracks, floors, and hard-to-reach corners.',
    highlights: [
      'Room-by-room floor & corner deep clean',
      'Window tracks, grills & glass wiping',
      'Fans, switchboards & fixture detailing',
    ],
    image: MEDIA.flatDeepCleaning,
    imageAlt: 'Two uniformed cleaning professionals vacuuming and mopping a modern flat living room',
    objectPosition: 'object-[center_62%]',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Flat Deep Cleaning services. Please share availability.',
  },
  {
    id: 'restaurant-cleaning',
    index: '03',
    title: 'Restaurant Cleaning',
    shortDesc:
      'Dependable hygiene and sanitization for dining areas, tables, seating, service counters, floors, and glass storefronts.',
    highlights: [
      'Dining table & seating sanitization',
      'Floor mopping & high-traffic degreasing',
      'Front glass doors & wash area upkeep',
    ],
    image: MEDIA.restaurantCleaning,
    imageAlt: 'Two restaurant staff members cleaning and wiping dining tables with microfiber cloths',
    objectPosition: 'object-center',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Restaurant Cleaning services. Please share availability.',
  },
  {
    id: 'commercial-cleaning',
    index: '04',
    title: 'Commercial Cleaning',
    shortDesc:
      'Scheduled and one-time deep cleaning for offices, showrooms, retail outlets, and commercial building facades and glass.',
    highlights: [
      'Glass facade & partition cleaning',
      'Workstation, lobby & corridor care',
      'Flexible off-hours commercial scheduling',
    ],
    image: MEDIA.commercialCleaning,
    imageAlt: 'Professional cleaners in blue uniforms cleaning exterior glass windows of a commercial building',
    objectPosition: 'object-[center_34%]',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Commercial Cleaning services. Please share availability.',
  },
];

export interface ComparisonScene {
  id: 'bungalow' | 'flat' | 'restaurant';
  label: string;
  title: string;
  description: string;
  image: string;
  objectPosition: string;
  filterClass: string;
  overlayStyle: 'bungalow' | 'flat' | 'restaurant';
  alt: string;
}

export const COMPARISON_SCENES: ComparisonScene[] = [
  {
    id: 'bungalow',
    label: 'Bungalow',
    title: 'Bungalow Hall & Marble Floor Renewal',
    description: 'From dull dusty surfaces to a crisp, mirror-clean modern Indian bungalow living hall.',
    image: MEDIA.bungalowCleaning,
    objectPosition: 'object-center',
    filterClass: 'before-filter-bungalow',
    overlayStyle: 'bungalow',
    alt: 'Before and after bungalow hall cleaning comparison',
  },
  {
    id: 'flat',
    label: 'Flat Deep Clean',
    title: 'Apartment Floor & Surface Deep Clean',
    description: 'Removing settled dust and dull surface film to leave every room bright and refreshed.',
    image: MEDIA.flatDeepCleaning,
    objectPosition: 'object-[center_62%]',
    filterClass: 'before-filter-flat',
    overlayStyle: 'flat',
    alt: 'Before and after flat deep cleaning comparison',
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    title: 'Dining Room & Table Sanitization',
    description: 'Keeping restaurant dining tables, chairs, and floors spotless and welcoming for guests.',
    image: MEDIA.restaurantCleaning,
    objectPosition: 'object-center',
    filterClass: 'before-filter-restaurant',
    overlayStyle: 'restaurant',
    alt: 'Before and after restaurant cleaning comparison',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  objectPosition: string;
  alt: string;
  spanClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-bungalow',
    title: 'Spacious Indian Bungalow Living Hall',
    category: 'Bungalow Cleaning',
    image: MEDIA.bungalowCleaning,
    objectPosition: 'object-center',
    alt: 'Spotless modern Indian bungalow living hall with polished marble floor',
  },
  {
    id: 'g-flat',
    title: 'Flat Deep Cleaning Team in Action',
    category: 'Flat Deep Cleaning',
    image: MEDIA.flatDeepCleaning,
    objectPosition: 'object-[center_62%]',
    alt: 'Two uniformed cleaners vacuuming and mopping a modern flat living room',
  },
  {
    id: 'g-restaurant',
    title: 'Restaurant Dining Area Care',
    category: 'Restaurant Cleaning',
    image: MEDIA.restaurantCleaning,
    objectPosition: 'object-center',
    alt: 'Two staff members wiping down restaurant dining tables with microfiber cloths',
  },
  {
    id: 'g-commercial',
    title: 'Commercial Building Glass Care',
    category: 'Commercial Cleaning',
    image: MEDIA.commercialCleaning,
    objectPosition: 'object-[center_34%]',
    alt: 'Professional cleaners washing exterior glass windows of a commercial office building',
  },
];

export interface WhyItem {
  id: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyItem[] = [
  {
    id: 'professional',
    title: 'Professional Cleaning',
    description: 'Trained, courteous crew following a thorough room-by-room checklist with proper tools and supplies.',
  },
  {
    id: 'affordable',
    title: 'Affordable Pricing',
    description: 'Straightforward flat rates for 1 BHK to 5 BHK homes with zero hidden charges or surprises.',
  },
  {
    id: 'reliable',
    title: 'Reliable Service',
    description: 'Punctual arrivals, careful handling of home interiors, and consistent quality you can count on every visit.',
  },
  {
    id: 'easy-booking',
    title: 'Easy Booking',
    description: 'Estimate your price in seconds and send your booking directly on WhatsApp without lengthy forms.',
  },
  {
    id: 'attention',
    title: 'Attention to Detail',
    description: 'From switchboards and window tracks to taps and glass partitions, every small corner gets proper care.',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  property: string;
  rating: number;
  comment: string;
  isPlaceholder: boolean;
}

export const PLACEHOLDER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Placeholder Customer 1',
    property: '2 BHK · Furnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with a real client review highlighting punctual arrival and spotless living hall floors.',
    isPlaceholder: true,
  },
  {
    id: 'rev-2',
    name: 'Placeholder Customer 2',
    property: '3 BHK · Unfurnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with a real flat deep cleaning review sharing how fresh the apartment looked after the visit.',
    isPlaceholder: true,
  },
  {
    id: 'rev-3',
    name: 'Placeholder Customer 3',
    property: '1 BHK · Furnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with a real client quote about thorough cleaning, transparent pricing, and quick WhatsApp booking.',
    isPlaceholder: true,
  },
  {
    id: 'rev-4',
    name: 'Placeholder Customer 4',
    property: '2 BHK · Unfurnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with verified homeowner feedback describing the team’s attention to window tracks, fans, and corners.',
    isPlaceholder: true,
  },
  {
    id: 'rev-5',
    name: 'Placeholder Customer 5',
    property: '3 BHK · Furnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with actual customer experience mentioning bungalow cleaning results and courteous staff.',
    isPlaceholder: true,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  showPriceTable?: boolean;
  showContact?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-book',
    question: 'How can I book a cleaning?',
    answer:
      'Select your apartment type (Furnished or Unfurnished), choose your home size (1 BHK to 5 BHK), add any optional add-ons, and enter your full address and preferred cleaning date in the Price Calculator above. Click "Book Now" to send your complete booking directly on WhatsApp.',
  },
  {
    id: 'faq-price',
    question: 'What is the cleaning price?',
    answer:
      'Our cleaning packages use transparent flat pricing based on apartment type and BHK size, with optional add-ons clearly listed:',
    showPriceTable: true,
  },
  {
    id: 'faq-furnished',
    question: 'Do you provide furnished home cleaning?',
    answer:
      'Yes. We provide complete furnished home cleaning for 1 BHK (₹3,999), 2 BHK (₹4,599), 3 BHK (₹5,599), 4 BHK (₹6,899), and 5 BHK (₹7,999) homes, taking careful attention around furniture, shelves, wardrobes, and household fixtures.',
  },
  {
    id: 'faq-unfurnished',
    question: 'Do you provide unfurnished home cleaning?',
    answer:
      'Yes. We provide unfurnished home cleaning for 1 BHK (₹3,699), 2 BHK (₹4,199), 3 BHK (₹4,999), 4 BHK (₹6,199), and 5 BHK (₹6,699) apartments.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact Jalsa Cleaning?',
    answer:
      'You can reach Jalsa Home Cleaning directly via WhatsApp or phone at +91 93264 54963 for bookings, service enquiries, and scheduling assistance.',
    showContact: true,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;
