import type {
  CartItem,
  CartSummary,
  EstateSale,
  FulfillmentMethod,
  SaleStatus,
  StoreCategory,
  StoreItem,
  StoreSort,
  Testimonial,
} from './types';

export const FREE_DELIVERY_THRESHOLD = 450;
export const SPRINGFIELD_DELIVERY_FEE = 45;
export const MISSOURI_TAX_RATE = 0.081;

export const INITIAL_ESTATE_SALES: EstateSale[] = [
  {
    id: 'sale-rountree-historic',
    title: 'Rountree Historic Craftsman Estate',
    neighborhood: 'Rountree District',
    city: 'Springfield, MO',
    dateRange: 'May 15 – May 17',
    hours: '9:00 AM – 4:00 PM Daily',
    status: 'upcoming',
    statusLabel: 'Upcoming Weekend Sale',
    itemCount: 340,
    rsvpCount: 48,
    imageUrl: '/assets/photos/lux_penthouse_salon.jpg',
    imageAlt: 'Sunlit primary estate suite with custom silk draperies, mirrored chests, and sculptural lounge',
    summary:
      'A three-generation Rountree residence showcasing bespoke silk draperies, mirrored furnishings, crystal lighting, and curated decor.',
    highlights: [
      'Custom silk-draped primary suite & mirrored nightstands',
      'Sèvres and Limoges porcelain tableware sets',
      'Sculptural lounge seating & cut-glass chandeliers',
      'Hand-loomed textiles, heirloom quilts & vintage linens',
    ],
    addressNote: 'Exact Springfield street address released 24 hours before opening to pass holders.',
  },
  {
    id: 'sale-highland-manor',
    title: 'Highland Springs Manor Collection',
    neighborhood: 'Highland Springs',
    city: 'Springfield, MO',
    dateRange: 'May 29 – May 31',
    hours: '8:30 AM – 3:30 PM Daily',
    status: 'preview',
    statusLabel: 'Private Preview Open',
    itemCount: 415,
    rsvpCount: 64,
    imageUrl: '/assets/photos/lux_sunroom_veranda.jpg',
    imageAlt: 'Bright luxury estate veranda salon with tailored cream linen sofas and French patio doors',
    summary:
      'Sun-filled Highland Springs residence filled with tailored linen upholstery, crystal fixtures, sterling tea services, and bespoke wood tables.',
    highlights: [
      'Tailored white linen veranda seating & mahogany accent tables',
      '12-arm solid brass Dutch Baroque chandelier and sconces',
      'Whiting Manufacturing sterling tea service & crystal',
      'Hand-knotted wool rugs & formal dining suite',
    ],
    addressNote: 'Gate code and private preview entry confirmation emailed upon registration.',
  },
  {
    id: 'sale-southern-hills',
    title: 'Southern Hills Study & Parlor Sale',
    neighborhood: 'Southern Hills',
    city: 'Springfield, MO',
    dateRange: 'June 12 – June 14',
    hours: '9:00 AM – 4:00 PM Daily',
    status: 'upcoming',
    statusLabel: 'Upcoming Weekend Sale',
    itemCount: 280,
    rsvpCount: 31,
    imageUrl: '/assets/photos/lux_walnut_living.jpg',
    imageAlt: 'Warm walnut-paneled living salon with tailored sectional seating and recessed lighting',
    summary:
      'An architect-designed Southern Hills home showcasing custom walnut built-ins, tailored lounge seating, brass lamps, and fine ceramics.',
    highlights: [
      'Custom walnut media console & tailored lounge seating',
      'Hand-painted Limoges porcelain & stoneware lamps',
      'Brass architectural sconces & vintage reading lamps',
      'First-edition regional history volumes & fine linens',
    ],
    addressNote: 'Street parking details and early entry numbers sent the Thursday prior.',
  },
  {
    id: 'sale-phelps-grove',
    title: 'Phelps Grove Residence & Heritage Archive',
    neighborhood: 'Phelps Grove',
    city: 'Springfield, MO',
    dateRange: 'April 18 – April 20',
    hours: 'Completed · 96% Sold',
    status: 'past',
    statusLabel: 'Past Estate Archive',
    itemCount: 295,
    rsvpCount: 112,
    imageUrl: '/assets/photos/lux_estate_kitchen.jpg',
    imageAlt: 'Upscale estate kitchen and entertaining room with travertine stone floor and cream cabinetry',
    summary:
      'A three-day relocation showcase achieving 96% placement across entertaining wares, antique furniture, and decorative arts.',
    highlights: [
      'Carved walnut settee & French dining chairs',
      'Copper & cast-iron culinary collection & crystal stemware',
      'Travertine & granite breakfast bar stools',
      'Full home staging, valuation & realtor-ready turnover',
    ],
    addressNote: 'Archive record for prospective estate clients evaluating our staging standard.',
  },
];

export const STORE_ITEMS: StoreItem[] = [
  // Curated Staged Residence Showcase Suites (4 crisp luxury architectural interiors — zero museum rooms or blank ceilings)
  {
    id: 'showcase-twilight-salon',
    name: 'Open-Beam Veranda & Lantern Parlor Suite',
    category: 'Furniture',
    era: 'Highland Springs · Staged Living & Patio Salon',
    price: 3450,
    dimensions: 'Tailored Slipcover Sofas · Cane Armchairs · Lanterns',
    condition: 'Custom cream slipcovers & solid mahogany frames',
    provenance: 'Highland Springs Private Residence, Springfield MO',
    description:
      'Inviting open-beam living salon uniting bespoke cream linen sofas, woven-cane dark mahogany armchairs, and architectural candle lanterns.',
    imageUrl: '/assets/photos/lux_twilight_salon.jpg',
    imageAlt: 'Warm architectural estate salon at dusk with beamed ceiling, white linen sofas, and mahogany lounge table',
    inStock: 1,
    featured: true,
    gallerySpotlight: true,
  },
  {
    id: 'showcase-sage-dining',
    name: 'Sage Panel Formal Dining Room & Crystal Suite',
    category: 'Lighting & Brass',
    era: 'Rountree District · Historic Manor Dining Room',
    price: 3250,
    dimensions: '10-Seat Oval Mahogany Table · 6-Arm Crystal Fixture',
    condition: 'French-polished dining table; wired crystal prisms intact',
    provenance: 'Rountree Historic District, Springfield MO',
    description:
      'Classic sage-walled dining suite anchored by a breakfront china cabinet, inlaid oval mahogany table, and tiered crystal chandelier.',
    imageUrl: '/assets/photos/showcase_dining_crystal.jpg',
    imageAlt: 'Formal sage paneled dining room with mahogany china cabinet, oval dining table, and crystal chandelier',
    inStock: 1,
    featured: true,
    gallerySpotlight: true,
  },
  {
    id: 'showcase-linen-dining',
    name: 'Tailored Linen & Ebonized Candlelight Dining Suite',
    category: 'Furniture',
    era: 'Southern Hills · Sunlit Architectural Dining Room',
    price: 2680,
    dimensions: '88" Solid Hardwood Table · 6 Linen Slipcover Chairs',
    condition: 'Freshly laundered Belgium flax linen; pristine dark oak finish',
    provenance: 'Southern Hills Residence, Springfield MO',
    description:
      'Bright paneled dining sanctuary styled with floor-length linen host chairs, turned ebonized pillar candlesticks, and terracotta urns.',
    imageUrl: '/assets/photos/lux_linen_dining.jpg',
    imageAlt: 'Bright luxury dining vignette with white linen chairs, dark hardwood table, and black turned candlesticks',
    inStock: 1,
    featured: true,
    gallerySpotlight: true,
  },
  {
    id: 'showcase-champagne-suite',
    name: 'Champagne Silk & Mirrored Chest Primary Suite',
    category: 'Mirrors & Wall Decor',
    era: 'Highland Springs · Designer Primary Sanctuary',
    price: 2940,
    dimensions: 'Tall Paneled Headboard · Paired Mirrored Nightstands',
    condition: 'Clean beveled silver mirrors; silk damask draperies available',
    provenance: 'Highland Springs Manor Estate, Springfield MO',
    description:
      'Luminous primary suite curated with champagne silk floor-to-ceiling drapery, bevel-mirrored chests, chrome X-benches, and crystal lamps.',
    imageUrl: '/assets/photos/lux_champagne_suite.jpg',
    imageAlt: 'Champagne silk draped primary bedroom suite with mirrored nightstands, polished chrome benches, and lamps',
    inStock: 1,
    featured: true,
    gallerySpotlight: true,
  },

  // Online Store Inventory (15 unique decorative arts, furnishings & interior photographs)
  {
    id: 'item-mantel-mirror-set',
    name: 'Carved Bronze Arch Mantel Mirror & Tulip Vessels',
    category: 'Mirrors & Wall Decor',
    era: 'French Revival · Burnished Bronze & Hand-Blown Glass',
    price: 1450,
    dimensions: '42" Diameter Arch Frame · 14" Paired Botanical Vases',
    condition: 'Original beveled silvered glass, warm aged gilt patina',
    provenance: 'Highland Springs Manor Collection',
    description:
      'Circular bronze-framed overmantel mirror flanked by seasonal cut blooms and antique ceramic vessels curated for an entryway or hearth.',
    imageUrl: '/assets/photos/showcase_flickr_mantel.jpg',
    imageAlt: 'Round bronze mantel mirror surrounded by lush botanical floral arrangements on wooden mantel',
    inStock: 1,
    featured: true,
  },
  {
    id: 'item-croome-commode',
    name: 'Marquetry Ormolu-Mounted Serpentine Commode',
    category: 'Furniture',
    era: 'Georgian Revival · Satinwood & Gilt Bronze',
    price: 2850,
    dimensions: '52" W × 24" D × 34" H',
    condition: 'Fine hand-rubbed inlay & original chased brass pulls',
    provenance: 'Highland Springs Manor Collection',
    description:
      'Serpentine sideboard inlaid with botanical floral ribbons, bowed satinwood doors, and sculptural gilt-bronze mounts.',
    imageUrl: '/assets/photos/prod_croome_commode.jpg',
    imageAlt: 'Antique inlaid satinwood commode cabinet with floral marquetry and gilt bronze mounts',
    inStock: 1,
    featured: true,
  },
  {
    id: 'item-limoges-butterfly',
    name: 'Limoges Hand-Painted Floral Dish & Bronze Lily Lamp',
    category: 'Porcelain & Silver',
    era: 'French c. 1910 · Signed Limoges Porcelain & Gilt Brass',
    price: 680,
    dimensions: '11" Porcelain Dish · 16" Art Nouveau Lily Lamp',
    condition: 'Crisp gold gilding; working corded rotary switch',
    provenance: 'Rountree Historic Residence',
    description:
      'Hand-painted French Limoges peony and butterfly tray paired beside a gilt botanical lily table lamp and French floral urn.',
    imageUrl: '/assets/photos/showcase_limoges_flowers.jpg',
    imageAlt: 'Hand-painted Limoges butterfly floral porcelain platter beside gilt lily lamp and botanical urn',
    inStock: 1,
    featured: true,
  },
  {
    id: 'item-fluted-garden-urn',
    name: 'Fluted Cast-Stone Pedestal Garden & Conservatory Urn',
    category: 'Botanical & Decor',
    era: 'Classic English Estate · Weathered Limestone Aggregate',
    price: 790,
    dimensions: '26" Diameter × 34" H',
    condition: 'Authentic outdoor moss patina; hairline-free base',
    provenance: 'Phelps Grove Conservatory Estate',
    description:
      'Monumental gadrooned campana urn resting on a square classical plinth — suited to covered porches, sunrooms, or formal gardens.',
    imageUrl: '/assets/photos/showcase_flickr_centerpiece.jpg',
    imageAlt: 'Classic fluted stone garden urn on square plinth with mossy patina',
    inStock: 1,
    featured: true,
  },
  {
    id: 'item-timber-lounge-suite',
    name: 'Hand-Joined Timber Hearth Lounge & Kilim Rug',
    category: 'Furniture',
    era: 'Arts & Crafts Heritage · White Oak & Wool',
    price: 1950,
    dimensions: '9 × 12 ft Woven Wool Rug · Paired Solid Oak Seating',
    condition: 'Tight mortise-and-tenon joinery; steam-cleaned rug',
    provenance: 'Ozark Ridge Vacation Estate',
    description:
      'Grounded Arts & Crafts living room grouping featuring heavy pegged timber armchairs, leather poufs, and hand-loomed geometric rug.',
    imageUrl: '/assets/photos/showcase_cabin_timber.jpg',
    imageAlt: 'Warm timber living room with handcrafted oak lounge seating, natural daylight, and woven kilim rug',
    inStock: 1,
    featured: true,
  },
  {
    id: 'item-sevres-teacup',
    name: 'Sèvres Turquoise & Gilt Floral Teacup',
    category: 'Porcelain & Silver',
    era: 'French · Mid-19th Century Style',
    price: 285,
    dimensions: '3.25" H × 5.5" Saucer Diameter',
    condition: 'Excellent — crisp gilding with minimal base wear',
    provenance: 'Highland Springs Private Collection, Springfield MO',
    description:
      'Luminous turquoise-celadon ground framed by hand-burnished 24k gold foliage and delicate garden floral reserves.',
    imageUrl: '/assets/photos/prod_teacup.jpg',
    imageAlt: 'Turquoise and gold floral porcelain teacup and saucer on neutral surface',
    inStock: 2,
    featured: true,
  },
  {
    id: 'item-brass-chandelier',
    name: 'Twelve-Arm Dutch Baroque Brass Chandelier',
    category: 'Lighting & Brass',
    era: 'Early 20th Century · Solid Cast Brass',
    price: 1240,
    dimensions: '32" Diameter × 34" Drop',
    condition: 'Professionally rewired, warm aged patina preserved',
    provenance: 'Rountree Historic Residence',
    description:
      'Substantial double-tier cast brass chandelier featuring graceful scrolling candle arms and turned baluster stem.',
    imageUrl: '/assets/photos/prod_chandelier.jpg',
    imageAlt: 'Illuminated twelve-arm antique solid brass chandelier against dark timber ceiling',
    inStock: 1,
    featured: true,
  },
  {
    id: 'item-carved-armoire',
    name: 'Architectural Carved Oak Linen Armoire',
    category: 'Furniture',
    era: 'Late 19th Century · Continental Oak',
    price: 2150,
    dimensions: '54" W × 23" D × 79" H',
    condition: 'Structurally sound; original iron strap hinges & key',
    provenance: 'Oak Grove Manor Estate',
    description:
      'Monumental solid oak press cupboard showcasing carved Romanesque arch panels, dentil cornice, and bun feet.',
    imageUrl: '/assets/photos/prod_cabinet.jpg',
    imageAlt: 'Tall antique carved oak wooden armoire with iron hardware on plank floor',
    inStock: 1,
    featured: false,
  },
  {
    id: 'item-whiting-kettle',
    name: 'Whiting Mfg. Co. Repoussé Sterling Kettle',
    category: 'Porcelain & Silver',
    era: 'c. 1895 · American Sterling Silver',
    price: 890,
    dimensions: '8.75" H × 7.5" W',
    condition: 'Museum-grade silver finish, crisp hallmark',
    provenance: 'Southern Hills Estate Collection',
    description:
      'Intricately chased botanical repoussé sterling silver tea kettle with hinged overhead handle and fluted body.',
    imageUrl: '/assets/photos/prod_silver_teapot.jpg',
    imageAlt: 'Engraved antique sterling silver kettle with overhead handle',
    inStock: 1,
    featured: false,
  },
  {
    id: 'item-peony-jar',
    name: 'Hand-Painted Peony Porcelain Baluster Jar',
    category: 'Botanical & Decor',
    era: 'Early 20th Century · Famille Verte Palette',
    price: 420,
    dimensions: '11.5" H × 9.25" Diameter',
    condition: 'Clean rim and glaze; no hairline cracks',
    provenance: 'Phelps Grove Sunroom Estate',
    description:
      'Generously proportioned porcelain ginger jar enameled with peony blossoms, sage-green leaves, and iron-red borders.',
    imageUrl: '/assets/photos/prod_vase.jpg',
    imageAlt: 'Cream porcelain baluster vase painted with botanical flowers and sage leaves',
    inStock: 1,
    featured: false,
  },
  {
    id: 'item-velvet-settee',
    name: 'Chip-Carved Walnut & Velvet Two-Seat Settee',
    category: 'Furniture',
    era: 'c. 1910 · Revival Craftsmanship',
    price: 960,
    dimensions: '49" W × 22" D × 38" H',
    condition: 'Custom crimson velvet cushion freshly tailored',
    provenance: 'Rountree Historic Residence',
    description:
      'Geometric rosette chip-carved walnut hall bench with fluted paddle arms and plush tailored crimson velvet cushion.',
    imageUrl: '/assets/photos/prod_settee.jpg',
    imageAlt: 'Carved dark walnut antique settee with tailored crimson velvet seat cushion',
    inStock: 1,
    featured: false,
  },
  {
    id: 'item-crystal-chandelier',
    name: 'Brushed Brass & Cut-Crystal Tiered Chandelier',
    category: 'Lighting & Brass',
    era: 'Mid-Century · Hollywood Regency',
    price: 1120,
    dimensions: '24" Diameter × 26" H',
    condition: 'All prisms intact and hand-cleaned',
    provenance: 'Highland Springs Manor',
    description:
      'Architectural ribbon-brass crown suspending three graduated tiers of heavy faceted crystal prisms.',
    imageUrl: '/assets/photos/prod_crystal_chandelier.jpg',
    imageAlt: 'Brushed brass and tiered crystal drop chandelier glowing softly',
    inStock: 1,
    featured: false,
  },
  {
    id: 'item-cane-armchair',
    name: 'Hand-Carved Hardwood & Woven Cane Armchair',
    category: 'Furniture',
    era: 'Early 20th Century · Heritage Dining / Accent',
    price: 640,
    dimensions: '25" W × 23" D × 48" H',
    condition: 'Tight original cane back and carved crest rail',
    provenance: 'Southern Hills Study Sale',
    description:
      'Tall-back ceremonial armchair crafted with turned spiral posts, hand-caned medallion backrest, and acanthus stretchers.',
    imageUrl: '/assets/photos/prod_chair_carved.jpg',
    imageAlt: 'High-back carved dark wood armchair with woven cane backrest',
    inStock: 2,
    featured: false,
  },
];

export const CONCIERGE_PILLARS = [
  {
    id: 'shop-finds',
    icon: 'key',
    title: 'Shop Unique Finds',
    subtitle: 'Verified Estate Provenance',
  },
  {
    id: 'downsize-confidence',
    icon: 'clock',
    title: 'Downsize with Confidence',
    subtitle: 'Calm Transition Pacing',
  },
  {
    id: 'organized-ease',
    icon: 'suitcase',
    title: 'Get Organized with Ease',
    subtitle: 'Room-by-Room Stewardship',
  },
  {
    id: 'live-well',
    icon: 'wreath',
    title: 'Live Well with Purpose',
    subtitle: 'Faith-Grounded Home Care',
  },
] as const;

export const CONCIERGE_SERVICE_OPTIONS = [
  'Full-Service Estate Sale Management',
  'Downsizing & Senior Move Coordination',
  'Whole-Home Decluttering & Organization',
  'Heirloom Cataloging & Valuation Research',
  'Donation Placement & Broom-Clean Turnover',
  'Online Consignment of Select Treasures',
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-vance',
    quote:
      'Cessi treated our parents’ forty-two-year Rountree home with genuine reverence — within three weeks it was staged, 95% placed, and closing-ready.',
    beforeOutcome: '95% placed · 21 days',
    author: 'Margaret & Thomas Vance',
    location: 'Rountree District, Springfield MO',
    serviceType: 'Full Estate Sale',
  },
  {
    id: 'test-brooks',
    quote:
      'Downsizing our 4,200 sq ft Highland Springs home felt overwhelming until Cessi organized every heirloom, move box, and detail with grace.',
    beforeOutcome: '4,200 sq ft transition',
    author: 'Dr. Eleanor Brooks',
    location: 'Highland Springs, Springfield MO',
    serviceType: 'Personal Concierge',
  },
  {
    id: 'test-whitaker',
    quote:
      'Every gilded mirror, Sèvres teacup, and brass fixture arrived carefully wrapped with honest Springfield provenance.',
    beforeOutcome: '6 acquisitions',
    author: 'Clara Whitaker',
    location: 'Ozark & Springfield, MO',
    serviceType: 'Online Collector',
  },
];

export function filterEstateSales(sales: EstateSale[], status: 'all' | SaleStatus): EstateSale[] {
  if (status === 'all') {
    return sales;
  }
  return sales.filter((sale) => sale.status === status);
}

export function filterStoreItems(
  items: StoreItem[],
  category: StoreCategory,
  searchQuery: string,
  sortBy: StoreSort
): StoreItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.era.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return sorted;
}

export function calculateCartSummary(
  cartItems: CartItem[],
  fulfillment: FulfillmentMethod
): CartSummary {
  const itemCount = cartItems.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
  const subtotal = cartItems.reduce(
    (sum, entry) => sum + entry.item.price * Math.max(0, entry.quantity),
    0
  );

  const deliveryFee =
    itemCount === 0 || fulfillment === 'pickup' || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : SPRINGFIELD_DELIVERY_FEE;

  const tax = Math.round(subtotal * MISSOURI_TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + deliveryFee + tax) * 100) / 100;

  return {
    itemCount,
    subtotal,
    deliveryFee,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    tax,
    total,
  };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateConsultationInput(input: {
  fullName: string;
  email: string;
  selectedServices: string[];
}): string | null {
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    return 'Please enter your full name so we know how to address you.';
  }
  if (!validateEmail(input.email)) {
    return 'Please provide a valid email address for your consultation summary.';
  }
  if (input.selectedServices.length === 0) {
    return 'Please choose at least one service area so we can tailor our conversation.';
  }
  return null;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
