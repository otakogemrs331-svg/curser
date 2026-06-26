"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { validateDiscountCode, createOrder, incrementDiscountUsage, updateProductStock } from "@/lib/data";
import {
  formatCurrency,
  getProductImage,
  calculateTax,
  calculateShipping,
  calculateDiscountAmount,
  generateTrackingNumber,
} from "@/lib/utils";
import type { DiscountCode, ShippingMethod } from "@/types";
import { SHIPPING_RATES } from "@/types";
import { IconCheck, IconArrowLeft } from "@/components/icons";

type CheckoutStep = "shipping" | "payment" | "review";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [isProcessing, setIsProcessing] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<DiscountCode | null>(null);
  const [discountError, setDiscountError] = useState("");
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("standard");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "US",
    paymentMethod: "card" as "card" | "paypal",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardName: "",
  });

  const shipping = calculateShipping(shippingMethod);
  const discountAmount = calculateDiscountAmount(subtotal, appliedDiscount);
  const taxableAmount = subtotal - discountAmount;
  const tax = calculateTax(taxableAmount, form.state);
  const total = taxableAmount + tax + shipping;

  const updateForm = useCallback(
    (field: string, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  async function applyDiscount() {
    setDiscountError("");
    if (!discountCode.trim()) return;

    const discount = await validateDiscountCode(discountCode.trim());
    if (!discount) {
      setDiscountError("Invalid or expired discount code.");
      return;
    }
    if (subtotal < discount.min_order_amount) {
      setDiscountError(`Minimum order of ${formatCurrency(discount.min_order_amount)} required.`);
      return;
    }
    setAppliedDiscount(discount);
  }

  function validateShipping(): boolean {
    return Boolean(
      form.fullName &&
      form.email &&
      form.addressLine1 &&
      form.city &&
      form.state &&
      form.postalCode
    );
  }

  function validatePayment(): boolean {
    if (form.paymentMethod === "paypal") return true;
    return Boolean(
      form.cardNumber.length >= 15 &&
      form.cardExpiry &&
      form.cardCvc.length >= 3 &&
      form.cardName
    );
  }

  async function handlePlaceOrder() {
    setIsProcessing(true);

    const trackingNumber = generateTrackingNumber();

    const order = await createOrder(
      {
        status: "processing",
        subtotal,
        tax,
        shipping,
        discount: discountAmount,
        total,
        shipping_address: {
          fullName: form.fullName,
          email: form.email,
          addressLine1: form.addressLine1,
          addressLine2: form.addressLine2,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: form.country,
        },
        discount_code: appliedDiscount?.code ?? null,
        tracking_number: trackingNumber,
      },
      items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.price,
      }))
    );

    if (order) {
      for (const item of items) {
        const newStock = item.product.stock - item.quantity;
        await updateProductStock(
          item.product.id,
          newStock,
          `Order ${order.id}`
        );
      }

      if (appliedDiscount) {
        await incrementDiscountUsage(appliedDiscount.id);
      }

      clearCart();
      router.push(
        `/checkout/confirmation?orderId=${order.id}&tracking=${trackingNumber}&email=${encodeURIComponent(form.email)}`
      );
    } else {
      setIsProcessing(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="heading-section">Checkout</h1>
        <p className="text-body mt-4">Your cart is empty.</p>
        <Link href="/products" className="btn-primary mt-8 inline-flex">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const steps: { key: CheckoutStep; label: string }[] = [
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
    { key: "review", label: "Review" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
      <Link
        href="/cart"
        className="link-luxury mb-8 inline-flex items-center gap-2 font-serif text-sm uppercase tracking-widest"
      >
        <IconArrowLeft className="h-4 w-4" />
        Back to Cart
      </Link>

      <h1 className="heading-section">Checkout</h1>

      <div className="mt-8 flex gap-4">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border font-serif text-sm ${
                step === s.key
                  ? "border-gold bg-gold/20 text-gold"
                  : steps.findIndex((st) => st.key === step) > i
                    ? "border-gold bg-gold text-forest"
                    : "border-cream/20 text-cream/40"
              }`}
            >
              {steps.findIndex((st) => st.key === step) > i ? (
                <IconCheck className="h-4 w-4" />
              ) : (
                i + 1
              )}
            </span>
            <span
              className={`hidden font-serif text-xs uppercase tracking-widest sm:block ${
                step === s.key ? "text-gold" : "text-cream/40"
              }`}
            >
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <div className="mx-2 hidden h-px w-8 bg-cream/20 sm:block" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {step === "shipping" && (
            <div className="card-luxury space-y-6">
              <h2 className="font-serif text-lg text-gold">Shipping Information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="label-luxury">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateForm("fullName", e.target.value)}
                    className="input-luxury"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="label-luxury">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateForm("email", e.target.value)}
                    className="input-luxury"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine1" className="label-luxury">Address</label>
                  <input
                    id="addressLine1"
                    type="text"
                    value={form.addressLine1}
                    onChange={(e) => updateForm("addressLine1", e.target.value)}
                    className="input-luxury"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine2" className="label-luxury">Apartment, suite, etc.</label>
                  <input
                    id="addressLine2"
                    type="text"
                    value={form.addressLine2}
                    onChange={(e) => updateForm("addressLine2", e.target.value)}
                    className="input-luxury"
                  />
                </div>
                <div>
                  <label htmlFor="city" className="label-luxury">City</label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateForm("city", e.target.value)}
                    className="input-luxury"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="state" className="label-luxury">State</label>
                  <input
                    id="state"
                    type="text"
                    value={form.state}
                    onChange={(e) => updateForm("state", e.target.value)}
                    className="input-luxury"
                    placeholder="CA"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="postalCode" className="label-luxury">Postal Code</label>
                  <input
                    id="postalCode"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => updateForm("postalCode", e.target.value)}
                    className="input-luxury"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="shippingMethod" className="label-luxury">Shipping Method</label>
                  <select
                    id="shippingMethod"
                    value={shippingMethod}
                    onChange={(e) => setShippingMethod(e.target.value as ShippingMethod)}
                    className="input-luxury"
                  >
                    {Object.entries(SHIPPING_RATES).map(([key, rate]) => (
                      <option key={key} value={key}>
                        {key.charAt(0).toUpperCase() + key.slice(1)} — {formatCurrency(rate)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                type="button"
                onClick={() => validateShipping() && setStep("payment")}
                disabled={!validateShipping()}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === "payment" && (
            <div className="card-luxury space-y-6">
              <h2 className="font-serif text-lg text-gold">Payment Details</h2>
              <p className="text-sm text-cream/60">
                This is a checkout simulator. No real payment data is processed or stored.
              </p>
              <div className="flex gap-4">
                {(["card", "paypal"] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => updateForm("paymentMethod", method)}
                    className={`flex-1 rounded-sm border px-4 py-3 font-serif text-sm uppercase tracking-widest luxury-transition ${
                      form.paymentMethod === method
                        ? "border-gold bg-gold/10 text-gold"
                        : "border-cream/20 text-cream/60 hover:border-cream/40"
                    }`}
                  >
                    {method === "card" ? "Credit Card" : "PayPal"}
                  </button>
                ))}
              </div>
              {form.paymentMethod === "card" && (
                <div className="grid gap-4">
                  <div>
                    <label htmlFor="cardName" className="label-luxury">Name on Card</label>
                    <input
                      id="cardName"
                      type="text"
                      value={form.cardName}
                      onChange={(e) => updateForm("cardName", e.target.value)}
                      className="input-luxury"
                      placeholder="Simulated — no real data stored"
                    />
                  </div>
                  <div>
                    <label htmlFor="cardNumber" className="label-luxury">Card Number</label>
                    <input
                      id="cardNumber"
                      type="text"
                      value={form.cardNumber}
                      onChange={(e) => updateForm("cardNumber", e.target.value.replace(/\D/g, "").slice(0, 16))}
                      className="input-luxury"
                      placeholder="4242 4242 4242 4242"
                      maxLength={16}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cardExpiry" className="label-luxury">Expiry</label>
                      <input
                        id="cardExpiry"
                        type="text"
                        value={form.cardExpiry}
                        onChange={(e) => updateForm("cardExpiry", e.target.value)}
                        className="input-luxury"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label htmlFor="cardCvc" className="label-luxury">CVC</label>
                      <input
                        id="cardCvc"
                        type="text"
                        value={form.cardCvc}
                        onChange={(e) => updateForm("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
                        className="input-luxury"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep("shipping")} className="btn-secondary">
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => validatePayment() && setStep("review")}
                  disabled={!validatePayment()}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {step === "review" && (
            <div className="card-luxury space-y-6">
              <h2 className="font-serif text-lg text-gold">Review Your Order</h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-cream/60">Ship to:</span> {form.fullName}</p>
                <p className="text-cream/80">
                  {form.addressLine1}, {form.city}, {form.state} {form.postalCode}
                </p>
                <p><span className="text-cream/60">Email:</span> {form.email}</p>
                <p><span className="text-cream/60">Payment:</span> {form.paymentMethod === "card" ? "Credit Card (Simulated)" : "PayPal (Simulated)"}</p>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep("payment")} className="btn-secondary">
                  Back
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isProcessing ? "Processing..." : "Place Order"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="card-luxury">
            <h2 className="font-serif text-sm uppercase tracking-widest text-gold">
              Order Summary
            </h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={getProductImage(item.product)}
                      alt={item.product.title}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-cream">{item.product.title}</p>
                    <p className="text-xs text-cream/60">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm text-cream">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                  placeholder="Discount code"
                  className="input-luxury flex-1 text-sm"
                />
                <button type="button" onClick={applyDiscount} className="btn-secondary px-4 py-2 text-xs">
                  Apply
                </button>
              </div>
              {discountError && (
                <p className="text-xs text-red-400">{discountError}</p>
              )}
              {appliedDiscount && (
                <p className="text-xs text-gold">
                  {appliedDiscount.code} applied — {appliedDiscount.discount_type === "percentage" ? `${appliedDiscount.discount_value}% off` : `${formatCurrency(appliedDiscount.discount_value)} off`}
                </p>
              )}
            </div>

            <div className="mt-6 space-y-2 border-t border-cream/10 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-cream/60">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-gold">
                  <span>Discount</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-cream/60">Shipping</span>
                <span>{formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cream/60">Tax ({form.state || "—"})</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between border-t border-cream/10 pt-2 font-serif text-lg text-gold">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
