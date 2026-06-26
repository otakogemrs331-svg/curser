export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: "customer" | "admin";
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  category_id: string | null;
  theme_tags: string[];
  images: string[];
  author: string | null;
  genre: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  categories?: Category | null;
}

export interface Order {
  id: string;
  user_id: string | null;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  shipping_address: ShippingAddress;
  discount_code: string | null;
  tracking_number: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  created_at: string;
  products?: Product | null;
}

export interface InventoryLog {
  id: string;
  product_id: string;
  change_amount: number;
  reason: string;
  previous_stock: number;
  new_stock: number;
  created_at: string;
  products?: Product | null;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  author_name: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DiscountCode {
  id: string;
  code: string;
  description: string | null;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_uses: number | null;
  current_uses: number;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData extends ShippingAddress {
  paymentMethod: "card" | "paypal";
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cardName: string;
}

export const OUTDOOR_THEMES = [
  "Trail Reading",
  "Survival",
  "Deep Woods",
] as const;

export type OutdoorTheme = (typeof OUTDOOR_THEMES)[number];

export const TAX_RATES: Record<string, number> = {
  CA: 0.0725,
  NY: 0.08,
  TX: 0.0625,
  FL: 0.06,
  WA: 0.065,
  DEFAULT: 0.07,
};

export const SHIPPING_RATES: Record<string, number> = {
  standard: 12.99,
  express: 24.99,
  overnight: 49.99,
};

export type ShippingMethod = keyof typeof SHIPPING_RATES;
