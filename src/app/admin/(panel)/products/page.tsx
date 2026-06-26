import Link from "next/link";
import { fetchAllProducts } from "@/lib/data";
import ProductTable from "@/components/admin/ProductTable";

export const metadata = {
  title: "Manage Products",
};

export default async function AdminProductsPage() {
  const products = await fetchAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="heading-section">Products</h1>
          <p className="text-body mt-2 text-sm">
            Manage your luxury catalog — {products.length} total products.
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          Add Product
        </Link>
      </div>
      <div className="mt-8">
        <ProductTable products={products} />
      </div>
    </div>
  );
}
