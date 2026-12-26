export type PageView = 'home' | 'shop' | 'checkout' | 'contact';

export type CategorySlug =
  | 'all'
  | 'women'
  | 'men'
  | 'kids'
  | 'winter'
  | 'party'
  | 'under-499'
  | 'under-999';

export type SocialPlatform = 'all' | 'youtube' | 'instagram' | 'facebook';

export type PolicyKey = 'shipping' | 'exchange' | 'privacy';

export interface Product {
  id: string;
  name: string;
  shortName: string;
  price: number;
  mrp: number;
  badge: string;
  categories: CategorySlug[];
  sizes: string[];
  image: string;
  description: string;
  fabric: string;
  featured: boolean;
}

export interface CategoryItem {
  id: CategorySlug;
  label: string;
  priceFrom: string;
  image: string;
  hot?: boolean;
}

export interface SocialPost {
  id: string;
  platform: Exclude<SocialPlatform, 'all'>;
  platformLabel: string;
  badgeText: string;
  title: string;
  offer: string;
  offerTone: 'red' | 'green' | 'amber';
  image: string;
  alt: string;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  size: string;
  image: string;
  qty: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  city: string;
  paymentMethod: 'cod' | 'upi' | 'whatsapp';
  items: CartItem[];
  total: number;
}
