export type SaleStatus = 'upcoming' | 'preview' | 'past';

export interface EstateSale {
  id: string;
  title: string;
  neighborhood: string;
  city: string;
  dateRange: string;
  hours: string;
  status: SaleStatus;
  statusLabel: string;
  itemCount: number;
  rsvpCount: number;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  addressNote: string;
}

export type StoreCategory =
  | 'All'
  | 'Furniture'
  | 'Porcelain & Silver'
  | 'Lighting & Brass'
  | 'Mirrors & Wall Decor'
  | 'Botanical & Decor';

export type StoreSort = 'featured' | 'price-asc' | 'price-desc';

export interface StoreItem {
  id: string;
  name: string;
  category: Exclude<StoreCategory, 'All'>;
  era: string;
  price: number;
  dimensions: string;
  condition: string;
  provenance: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  inStock: number;
  featured: boolean;
  gallerySpotlight?: boolean;
}

export interface CartItem {
  item: StoreItem;
  quantity: number;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export interface CartSummary {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  tax: number;
  total: number;
}

export interface SaleRsvpRecord {
  passCode: string;
  saleId: string;
  saleTitle: string;
  fullName: string;
  email: string;
  timeWindow: string;
  createdAt: string;
}

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fulfillment: FulfillmentMethod;
  address: string;
  items: Array<{ id: string; name: string; quantity: number; unitPrice: number }>;
  summary: CartSummary;
  createdAt: string;
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  neighborhood: string;
  timeline: string;
  selectedServices: string[];
  notes: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  beforeOutcome: string;
  author: string;
  location: string;
  serviceType: string;
}
