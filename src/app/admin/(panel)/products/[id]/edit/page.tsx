import { notFound } from "next/navigation";
import { fetchAllProducts, fetchCategories } from "@/lib/data";
import ProductForm from "@/components/admin/ProductForm";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditProductPageProps) {
  const { id } = await params;
  const products = await fetchAllProducts();
  const product = products.find((p) => p.id === id);
  return { title: product ? `Edit ${product.title}` : "Edit Product" };
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [products, categories] = await Promise.all([
    fetchAllProducts(),
    fetchCategories(),
  ]);

  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <div>
      <h1 className="heading-section">Edit Product</h1>
      <p className="text-body mt-2 text-sm">Update {product.title}</p>
      <div className="mt-8">
        <ProductForm product={product} categories={categories} />
      </div>
    </div>
  );
}
