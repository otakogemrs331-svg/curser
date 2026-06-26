"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product, Category } from "@/types";
import { OUTDOOR_THEMES } from "@/types";
import { IconFilter } from "@/components/icons";
import ProductCard from "./ProductCard";

interface ProductCatalogProps {
  products: Product[];
  categories: Category[];
}

export default function ProductCatalog({ products, categories }: ProductCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const genreFilter = searchParams.get("genre") ?? "";
  const authorFilter = searchParams.get("author") ?? "";
  const themeFilter = searchParams.get("theme") ?? "";
  const categoryFilter = searchParams.get("category") ?? "";

  const authors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.author) set.add(p.author);
    });
    return Array.from(set).sort();
  }, [products]);

  const genres = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.genre) set.add(p.genre);
    });
    return Array.from(set).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (genreFilter && product.genre !== genreFilter) return false;
      if (authorFilter && product.author !== authorFilter) return false;
      if (themeFilter && !product.theme_tags?.includes(themeFilter)) return false;
      if (categoryFilter) {
        const cat = categories.find((c) => c.slug === categoryFilter);
        if (cat && product.category_id !== cat.id) return false;
      }
      return true;
    });
  }, [products, categories, genreFilter, authorFilter, themeFilter, categoryFilter]);

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`, { scroll: false });
  }

  function clearFilters() {
    router.push("/products", { scroll: false });
  }

  const hasActiveFilters = genreFilter || authorFilter || themeFilter || categoryFilter;

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="mb-12 text-center">
        <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
          Curated Collection
        </p>
        <h1 className="heading-display mt-4 text-4xl md:text-5xl">
          The Library
        </h1>
        <p className="text-body mx-auto mt-4 max-w-lg">
          Explore our hand-selected luxury literature and outdoor reading accessories.
        </p>
      </div>

      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="card-luxury sticky top-28">
            <div className="mb-6 flex items-center gap-2">
              <IconFilter className="h-4 w-4 text-gold" />
              <h2 className="font-serif text-sm uppercase tracking-widest text-gold">
                Filters
              </h2>
            </div>

            <div className="space-y-6">
              <div>
                <label htmlFor="theme-filter" className="label-luxury">
                  Outdoor Theme
                </label>
                <select
                  id="theme-filter"
                  value={themeFilter}
                  onChange={(e) => updateFilter("theme", e.target.value)}
                  className="input-luxury"
                >
                  <option value="">All Themes</option>
                  {OUTDOOR_THEMES.map((theme) => (
                    <option key={theme} value={theme}>
                      {theme}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="genre-filter" className="label-luxury">
                  Genre
                </label>
                <select
                  id="genre-filter"
                  value={genreFilter}
                  onChange={(e) => updateFilter("genre", e.target.value)}
                  className="input-luxury"
                >
                  <option value="">All Genres</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="author-filter" className="label-luxury">
                  Author
                </label>
                <select
                  id="author-filter"
                  value={authorFilter}
                  onChange={(e) => updateFilter("author", e.target.value)}
                  className="input-luxury"
                >
                  <option value="">All Authors</option>
                  {authors.map((author) => (
                    <option key={author} value={author}>
                      {author}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="category-filter" className="label-luxury">
                  Category
                </label>
                <select
                  id="category-filter"
                  value={categoryFilter}
                  onChange={(e) => updateFilter("category", e.target.value)}
                  className="input-luxury"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-secondary w-full text-xs"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <p className="mb-6 text-sm text-cream/60">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
            {hasActiveFilters && " matching your filters"}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="card-luxury py-16 text-center">
              <p className="font-serif text-lg text-cream/60">
                No products match your current filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="btn-secondary mt-6"
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
