import type { Product, Category, Post, Order, OrderItem, DiscountCode, InventoryLog } from "@/types";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

import { TAX_RATES, SHIPPING_RATES } from "@/types";

export function calculateTax(subtotal: number, state: string): number {
  const rate = TAX_RATES[state.toUpperCase()] ?? TAX_RATES.DEFAULT;
  return Math.round(subtotal * rate * 100) / 100;
}

export function calculateShipping(method: string): number {
  return SHIPPING_RATES[method as keyof typeof SHIPPING_RATES] ?? SHIPPING_RATES.standard;
}

export function calculateDiscountAmount(
  subtotal: number,
  discount: DiscountCode | null
): number {
  if (!discount || !discount.is_active) return 0;
  if (subtotal < discount.min_order_amount) return 0;
  if (discount.discount_type === "percentage") {
    return Math.round(subtotal * (discount.discount_value / 100) * 100) / 100;
  }
  return Math.min(discount.discount_value, subtotal);
}

export function generateTrackingNumber(): string {
  const prefix = "AG";
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

export function getProductImage(product: Product, index = 0): string {
  if (product.images && product.images.length > index) {
    return product.images[index];
  }
  return "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80";
}

export function isLowStock(product: Product, threshold = 5): boolean {
  return product.stock <= threshold && product.stock > 0;
}

export function isOutOfStock(product: Product): boolean {
  return product.stock <= 0;
}

export type { Product, Category, Post, Order, OrderItem, DiscountCode, InventoryLog };
