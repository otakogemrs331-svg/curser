"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatCurrency, getProductImage } from "@/lib/utils";
import { IconPlus, IconMinus, IconTrash } from "@/components/icons";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="heading-section">Your Cart</h1>
        <p className="text-body mt-4">Your cart is empty. Begin your literary journey.</p>
        <Link href="/products" className="btn-primary mt-8 inline-flex">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="heading-section">Your Cart</h1>
        <button
          type="button"
          onClick={clearCart}
          className="link-luxury text-sm uppercase tracking-widest"
        >
          Clear Cart
        </button>
      </div>

      <div className="mt-10 space-y-6">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="card-luxury flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-sm">
              <Image
                src={getProductImage(item.product)}
                alt={item.product.title}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <Link
                href={`/products/${item.product.slug}`}
                className="font-serif text-lg text-cream luxury-transition hover:text-gold"
              >
                {item.product.title}
              </Link>
              {item.product.author && (
                <p className="mt-1 text-sm text-cream/60">{item.product.author}</p>
              )}
              <p className="mt-2 font-serif text-gold">
                {formatCurrency(item.product.price)}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-sm border border-cream/20">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="p-2 text-cream luxury-transition hover:text-gold"
                  aria-label="Decrease quantity"
                >
                  <IconMinus className="h-3 w-3" />
                </button>
                <span className="w-8 text-center text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="p-2 text-cream luxury-transition hover:text-gold"
                  aria-label="Increase quantity"
                >
                  <IconPlus className="h-3 w-3" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeItem(item.product.id)}
                className="p-2 text-cream/60 luxury-transition hover:text-red-400"
                aria-label="Remove item"
              >
                <IconTrash className="h-4 w-4" />
              </button>
            </div>
            <p className="font-serif text-lg text-cream sm:w-24 sm:text-right">
              {formatCurrency(item.product.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-cream/10 pt-8">
        <div className="flex items-center justify-between">
          <span className="font-serif text-lg uppercase tracking-widest text-cream">
            Subtotal
          </span>
          <span className="font-serif text-2xl text-gold">
            {formatCurrency(subtotal)}
          </span>
        </div>
        <p className="mt-2 text-sm text-cream/60">
          Shipping and taxes calculated at checkout.
        </p>
        <Link href="/checkout" className="btn-primary mt-8 block w-full text-center sm:w-auto sm:inline-flex">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
