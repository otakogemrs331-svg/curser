export const metadata = {
  title: "Shipping",
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <h1 className="heading-section">Shipping Information</h1>
      <div className="text-body mt-8 space-y-6">
        <p>
          All Antigravity orders are carefully packaged in premium protective
          materials to ensure your literary treasures arrive in pristine condition.
        </p>
        <div className="card-luxury space-y-4">
          <div>
            <h2 className="font-serif text-gold">Standard Shipping</h2>
            <p className="mt-2 text-sm">5–7 business days · $12.99</p>
          </div>
          <div>
            <h2 className="font-serif text-gold">Express Shipping</h2>
            <p className="mt-2 text-sm">2–3 business days · $24.99</p>
          </div>
          <div>
            <h2 className="font-serif text-gold">Overnight Shipping</h2>
            <p className="mt-2 text-sm">Next business day · $49.99</p>
          </div>
        </div>
      </div>
    </div>
  );
}
