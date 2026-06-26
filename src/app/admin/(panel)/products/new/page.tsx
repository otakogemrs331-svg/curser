import { fetchCategories } from "@/lib/data";
import ProductForm from "@/components/admin/ProductForm";

export const metadata = {
  title: "New Product",
};

export default async function NewProductPage() {
  const categories = await fetchCategories();

  return (
    <div>
      <h1 className="heading-section">Add Product</h1>
      <p className="text-body mt-2 text-sm">Create a new luxury catalog item.</p>
      <div className="mt-8">
        <ProductForm categories={categories} />
      </div>
    </div>
  );
}
