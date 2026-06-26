"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product, Category } from "@/types";
import { OUTDOOR_THEMES } from "@/types";
import { slugify } from "@/lib/utils";

interface ProductFormProps {
  product?: Product;
  categories: Category[];
}

export default function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const isEditing = Boolean(product);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: product?.title ?? "",
    slug: product?.slug ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    stock: product?.stock?.toString() ?? "0",
    category_id: product?.category_id ?? "",
    author: product?.author ?? "",
    genre: product?.genre ?? "",
    theme_tags: product?.theme_tags?.join(", ") ?? "",
    images: product?.images?.join("\n") ?? "",
    is_active: product?.is_active ?? true,
  });

  function updateField(field: string, value: string | boolean) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "title" && !isEditing) {
        next.slug = slugify(value as string);
      }
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      title: form.title,
      slug: form.slug || slugify(form.title),
      description: form.description || null,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
      category_id: form.category_id || null,
      author: form.author || null,
      genre: form.genre || null,
      theme_tags: form.theme_tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      images: form.images
        .split("\n")
        .map((u) => u.trim())
        .filter(Boolean),
      is_active: form.is_active,
    };

    const result = isEditing && product
      ? await fetch(`/api/admin/products/${product.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (result.ok) {
      router.push("/admin/products");
      router.refresh();
    } else {
      setError("Failed to save product. Check your Supabase connection.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label htmlFor="title" className="label-luxury">Title</label>
          <input
            id="title"
            type="text"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="input-luxury"
            required
          />
        </div>
        <div>
          <label htmlFor="slug" className="label-luxury">Slug</label>
          <input
            id="slug"
            type="text"
            value={form.slug}
            onChange={(e) => updateField("slug", e.target.value)}
            className="input-luxury"
            required
          />
        </div>
        <div>
          <label htmlFor="price" className="label-luxury">Price ($)</label>
          <input
            id="price"
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="input-luxury"
            required
          />
        </div>
        <div>
          <label htmlFor="stock" className="label-luxury">Stock</label>
          <input
            id="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => updateField("stock", e.target.value)}
            className="input-luxury"
            required
          />
        </div>
        <div>
          <label htmlFor="author" className="label-luxury">Author</label>
          <input
            id="author"
            type="text"
            value={form.author}
            onChange={(e) => updateField("author", e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label htmlFor="genre" className="label-luxury">Genre</label>
          <input
            id="genre"
            type="text"
            value={form.genre}
            onChange={(e) => updateField("genre", e.target.value)}
            className="input-luxury"
          />
        </div>
        <div>
          <label htmlFor="category_id" className="label-luxury">Category</label>
          <select
            id="category_id"
            value={form.category_id}
            onChange={(e) => updateField("category_id", e.target.value)}
            className="input-luxury"
          >
            <option value="">None</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="theme_tags" className="label-luxury">
            Theme Tags (comma-separated)
          </label>
          <input
            id="theme_tags"
            type="text"
            value={form.theme_tags}
            onChange={(e) => updateField("theme_tags", e.target.value)}
            className="input-luxury"
            placeholder={OUTDOOR_THEMES.join(", ")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="label-luxury">
          Description (Rich Metadata Editor)
        </label>
        <textarea
          id="description"
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          className="input-luxury min-h-[200px] resize-y font-serif leading-relaxed"
          rows={10}
          placeholder="Enter a detailed product description with literary prose..."
        />
        <p className="mt-2 text-xs text-cream/40">
          {form.description.length} characters — supports multi-paragraph descriptions
        </p>
      </div>

      <div>
        <label htmlFor="images" className="label-luxury">
          Image URLs (one per line)
        </label>
        <textarea
          id="images"
          value={form.images}
          onChange={(e) => updateField("images", e.target.value)}
          className="input-luxury min-h-[100px] resize-y font-mono text-sm"
          rows={4}
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          id="is_active"
          type="checkbox"
          checked={form.is_active}
          onChange={(e) => updateField("is_active", e.target.checked)}
          className="h-4 w-4 rounded border-cream/20 bg-forest-dark text-gold focus:ring-gold"
        />
        <label htmlFor="is_active" className="text-sm text-cream">
          Active (visible on storefront)
        </label>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-4">
        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-40">
          {loading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
