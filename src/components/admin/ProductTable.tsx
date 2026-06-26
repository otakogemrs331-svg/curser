"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { IconEdit, IconTrash } from "@/components/icons";

interface ProductTableProps {
  products: Product[];
}

export default function ProductTable({ products }: ProductTableProps) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This action cannot be undone.`)) return;
    setDeletingId(id);
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    const success = res.ok;
    if (success) {
      router.refresh();
    }
    setDeletingId(null);
  }

  if (products.length === 0) {
    return (
      <div className="card-luxury py-12 text-center text-cream/60">
        No products found. Create your first product to get started.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-cream/10">
            <th className="pb-4 font-serif text-xs uppercase tracking-widest text-gold">Title</th>
            <th className="pb-4 font-serif text-xs uppercase tracking-widest text-gold">Price</th>
            <th className="pb-4 font-serif text-xs uppercase tracking-widest text-gold">Stock</th>
            <th className="pb-4 font-serif text-xs uppercase tracking-widest text-gold">Status</th>
            <th className="pb-4 font-serif text-xs uppercase tracking-widest text-gold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-cream/5 luxury-transition hover:bg-forest-light/30">
              <td className="py-4">
                <p className="font-serif text-cream">{product.title}</p>
                {product.author && (
                  <p className="text-xs text-cream/60">{product.author}</p>
                )}
              </td>
              <td className="py-4 text-cream">{formatCurrency(product.price)}</td>
              <td className="py-4">
                <span className={product.stock <= 5 ? "text-gold" : "text-cream"}>
                  {product.stock}
                </span>
              </td>
              <td className="py-4">
                <span
                  className={`rounded-sm border px-2 py-0.5 text-xs uppercase ${
                    product.is_active
                      ? "border-green-500/30 text-green-400"
                      : "border-cream/20 text-cream/40"
                  }`}
                >
                  {product.is_active ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="py-4">
                <div className="flex gap-2">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-gold hover:text-gold"
                    aria-label={`Edit ${product.title}`}
                  >
                    <IconEdit className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(product.id, product.title)}
                    disabled={deletingId === product.id}
                    className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-red-400 hover:text-red-400 disabled:opacity-40"
                    aria-label={`Delete ${product.title}`}
                  >
                    <IconTrash className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
