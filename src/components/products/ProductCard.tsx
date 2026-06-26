import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatCurrency, getProductImage, isLowStock } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = getProductImage(product);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="card-luxury group block overflow-hidden p-0"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={imageUrl}
          alt={`${product.title} — luxury ${product.genre ?? "literature"} from Antigravity`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover luxury-transition group-hover:scale-105"
        />
        {isLowStock(product) && (
          <span className="absolute right-3 top-3 rounded-sm bg-gold/90 px-2 py-1 text-xs font-medium uppercase tracking-wider text-forest">
            Low Stock
          </span>
        )}
      </div>
      <div className="p-5">
        {product.author && (
          <p className="font-serif text-xs uppercase tracking-widest text-gold">
            {product.author}
          </p>
        )}
        <h3 className="mt-2 font-serif text-lg text-cream luxury-transition group-hover:text-gold">
          {product.title}
        </h3>
        {product.theme_tags && product.theme_tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {product.theme_tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-cream/10 px-2 py-0.5 text-xs text-cream/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <p className="mt-4 font-serif text-lg text-gold">
          {formatCurrency(product.price)}
        </p>
      </div>
    </Link>
  );
}
