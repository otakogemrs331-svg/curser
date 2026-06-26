export const metadata = {
  title: "Returns",
};

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <h1 className="heading-section">Returns &amp; Exchanges</h1>
      <div className="text-body mt-8 space-y-6">
        <p>
          We stand behind the quality of every item in our collection. If you are
          not completely satisfied, you may return unused items within 30 days of
          delivery for a full refund.
        </p>
        <p>
          To initiate a return, contact us at{" "}
          <a href="mailto:hello@antigravity.com" className="link-luxury">
            hello@antigravity.com
          </a>{" "}
          with your order number.
        </p>
      </div>
    </div>
  );
}
