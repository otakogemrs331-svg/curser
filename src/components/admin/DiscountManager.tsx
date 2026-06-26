"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DiscountCode } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { IconTrash, IconEdit } from "@/components/icons";

interface DiscountManagerProps {
  discounts: DiscountCode[];
}

export default function DiscountManager({ discounts }: DiscountManagerProps) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<DiscountCode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    code: "",
    description: "",
    discount_type: "percentage" as "percentage" | "fixed",
    discount_value: "",
    min_order_amount: "0",
    max_uses: "",
    is_active: true,
    expires_at: "",
  });

  function resetForm() {
    setForm({
      code: "",
      description: "",
      discount_type: "percentage",
      discount_value: "",
      min_order_amount: "0",
      max_uses: "",
      is_active: true,
      expires_at: "",
    });
    setEditing(null);
    setShowForm(false);
  }

  function startEdit(discount: DiscountCode) {
    setEditing(discount);
    setForm({
      code: discount.code,
      description: discount.description ?? "",
      discount_type: discount.discount_type,
      discount_value: discount.discount_value.toString(),
      min_order_amount: discount.min_order_amount.toString(),
      max_uses: discount.max_uses?.toString() ?? "",
      is_active: discount.is_active,
      expires_at: discount.expires_at
        ? new Date(discount.expires_at).toISOString().slice(0, 16)
        : "",
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      code: form.code.toUpperCase(),
      description: form.description || null,
      discount_type: form.discount_type,
      discount_value: parseFloat(form.discount_value),
      min_order_amount: parseFloat(form.min_order_amount),
      max_uses: form.max_uses ? parseInt(form.max_uses, 10) : null,
      is_active: form.is_active,
      expires_at: form.expires_at ? new Date(form.expires_at).toISOString() : null,
    };

    const result = editing
      ? await fetch(`/api/admin/discounts/${editing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/admin/discounts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (result.ok) {
      resetForm();
      router.refresh();
    } else {
      setError("Failed to save discount code.");
    }
    setLoading(false);
  }

  async function handleDelete(id: string, code: string) {
    if (!confirm(`Delete discount code "${code}"?`)) return;
    const res = await fetch(`/api/admin/discounts/${id}`, { method: "DELETE" });
    if (res.ok) router.refresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg text-gold">Promotional Codes</h2>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="btn-primary px-4 py-2 text-xs"
        >
          Create Code
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card-luxury mt-6 space-y-4">
          <h3 className="font-serif text-cream">
            {editing ? "Edit Discount" : "New Discount Code"}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="code" className="label-luxury">Code</label>
              <input
                id="code"
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                className="input-luxury font-mono"
                required
              />
            </div>
            <div>
              <label htmlFor="discount_type" className="label-luxury">Type</label>
              <select
                id="discount_type"
                value={form.discount_type}
                onChange={(e) =>
                  setForm({ ...form, discount_type: e.target.value as "percentage" | "fixed" })
                }
                className="input-luxury"
              >
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            <div>
              <label htmlFor="discount_value" className="label-luxury">
                Value {form.discount_type === "percentage" ? "(%)" : "($)"}
              </label>
              <input
                id="discount_value"
                type="number"
                step="0.01"
                min="0"
                value={form.discount_value}
                onChange={(e) => setForm({ ...form, discount_value: e.target.value })}
                className="input-luxury"
                required
              />
            </div>
            <div>
              <label htmlFor="min_order_amount" className="label-luxury">Min Order ($)</label>
              <input
                id="min_order_amount"
                type="number"
                step="0.01"
                min="0"
                value={form.min_order_amount}
                onChange={(e) => setForm({ ...form, min_order_amount: e.target.value })}
                className="input-luxury"
              />
            </div>
            <div>
              <label htmlFor="max_uses" className="label-luxury">Max Uses (optional)</label>
              <input
                id="max_uses"
                type="number"
                min="1"
                value={form.max_uses}
                onChange={(e) => setForm({ ...form, max_uses: e.target.value })}
                className="input-luxury"
              />
            </div>
            <div>
              <label htmlFor="expires_at" className="label-luxury">Expires At (optional)</label>
              <input
                id="expires_at"
                type="datetime-local"
                value={form.expires_at}
                onChange={(e) => setForm({ ...form, expires_at: e.target.value })}
                className="input-luxury"
              />
            </div>
          </div>
          <div>
            <label htmlFor="description" className="label-luxury">Description</label>
            <input
              id="description"
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-luxury"
            />
          </div>
          <div className="flex items-center gap-3">
            <input
              id="discount_active"
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
              className="h-4 w-4 rounded border-cream/20"
            />
            <label htmlFor="discount_active" className="text-sm text-cream">Active</label>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex gap-3">
            <button type="submit" disabled={loading} className="btn-primary text-xs disabled:opacity-40">
              {loading ? "Saving..." : editing ? "Update" : "Create"}
            </button>
            <button type="button" onClick={resetForm} className="btn-secondary text-xs">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 space-y-3">
        {discounts.length === 0 ? (
          <div className="card-luxury py-8 text-center text-cream/60">
            No discount codes yet.
          </div>
        ) : (
          discounts.map((discount) => (
            <div key={discount.id} className="card-luxury flex items-center justify-between py-4">
              <div>
                <p className="font-mono text-lg text-gold">{discount.code}</p>
                <p className="text-sm text-cream/60">{discount.description}</p>
                <p className="mt-1 text-xs text-cream/40">
                  {discount.discount_type === "percentage"
                    ? `${discount.discount_value}% off`
                    : `${formatCurrency(discount.discount_value)} off`}
                  {" · "}Min {formatCurrency(discount.min_order_amount)}
                  {" · "}Used {discount.current_uses}
                  {discount.max_uses ? `/${discount.max_uses}` : ""}
                  {discount.expires_at && ` · Expires ${formatDate(discount.expires_at)}`}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-sm border px-2 py-0.5 text-xs uppercase ${
                    discount.is_active
                      ? "border-green-500/30 text-green-400"
                      : "border-cream/20 text-cream/40"
                  }`}
                >
                  {discount.is_active ? "Active" : "Inactive"}
                </span>
                <button
                  type="button"
                  onClick={() => startEdit(discount)}
                  className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-gold hover:text-gold"
                  aria-label={`Edit ${discount.code}`}
                >
                  <IconEdit className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(discount.id, discount.code)}
                  className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-red-400 hover:text-red-400"
                  aria-label={`Delete ${discount.code}`}
                >
                  <IconTrash className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
