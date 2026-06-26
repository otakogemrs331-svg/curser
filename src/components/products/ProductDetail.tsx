"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatCurrency, getProductImage, isOutOfStock, isLowStock } from "@/lib/utils";
import { IconPlus, IconMinus, IconCheck, IconArrowLeft } from "@/components/icons";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const imageUrl = getProductImage(product);
  const outOfStock = isOutOfStock(product);

  function handleAddToCart() {
    if (outOfStock) return;
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <Link
        href="/products"
        className="link-luxury mb-8 inline-flex items-center gap-2 font-serif text-sm uppercase tracking-widest"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Collection
      </Link>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-cream/10">
          <Image
            src={imageUrl}
            alt={`${product.title}${product.author ? ` by ${product.author}` : ""} — premium luxury literature from Antigravity`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col">
          {product.categories && (
            <p className="font-serif text-xs uppercase tracking-widest text-gold">
              {product.categories.name}
            </p>
          )}
          <h1 className="heading-section mt-2 text-3xl md:text-4xl">
            {product.title}
          </h1>
          {product.author && (
            <p className="mt-2 font-serif text-lg text-cream/70">
              by {product.author}
            </p>
          )}

          <p className="mt-6 font-serif text-3xl text-gold">
            {formatCurrency(product.price)}
          </p>

          {product.theme_tags && product.theme_tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {product.theme_tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/products?theme=${encodeURIComponent(tag)}`}
                  className="rounded-sm border border-cream/20 px-3 py-1 text-xs text-cream/70 luxury-transition hover:border-gold hover:text-gold"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}

          {product.description && (
            <div className="text-body mt-8 whitespace-pre-line">
              {product.description}
            </div>
          )}

          <div className="mt-8 flex items-center gap-4 text-sm">
            <span className="text-cream/60">Availability:</span>
            {outOfStock ? (
              <span className="text-red-400">Out of Stock</span>
            ) : isLowStock(product) ? (
              <span className="text-gold">Only {product.stock} remaining</span>
            ) : (
              <span className="text-cream">In Stock</span>
            )}
          </div>

          {!outOfStock && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-sm border border-cream/20">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-cream luxury-transition hover:text-gold"
                  aria-label="Decrease quantity"
                >
                  <IconMinus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-serif text-cream">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-3 text-cream luxury-transition hover:text-gold"
                  aria-label="Increase quantity"
                >
                  <IconPlus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-primary flex-1 sm:flex-none"
              >
                {added ? (
                  <>
                    <IconCheck className="h-4 w-4" />
                    Added to Cart
                  </>
                ) : (
                  "Add to Cart"
                )}
              </button>
            </div>
          )}

          {product.genre && (
            <div className="mt-8 border-t border-cream/10 pt-8">
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-cream/60">Genre</dt>
                  <dd className="mt-1 text-cream">{product.genre}</dd>
                </div>
                {product.author && (
                  <div>
                    <dt className="text-cream/60">Author</dt>
                    <dd className="mt-1 text-cream">{product.author}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
