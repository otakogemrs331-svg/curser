import { Suspense } from "react";
import { fetchProducts, fetchCategories } from "@/lib/data";
import ProductCatalog from "@/components/products/ProductCatalog";

export const metadata = {
  title: "Collection",
  description: "Explore our curated luxury literature and outdoor reading accessories.",
};

function CatalogSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="mb-12 text-center">
        <div className="mx-auto h-4 w-32 animate-pulse rounded bg-cream/10" />
        <div className="mx-auto mt-4 h-10 w-64 animate-pulse rounded bg-cream/10" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-sm bg-cream/5" />
        ))}
      </div>
    </div>
  );
}

async function ProductCatalogLoader() {
  const [products, categories] = await Promise.all([
    fetchProducts(),
    fetchCategories(),
  ]);

  return <ProductCatalog products={products} categories={categories} />;
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <ProductCatalogLoader />
    </Suspense>
  );
}
