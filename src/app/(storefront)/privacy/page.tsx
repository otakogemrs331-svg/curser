export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <h1 className="heading-section">Privacy Policy</h1>
      <div className="text-body mt-8 space-y-6">
        <p>
          Antigravity respects your privacy. We collect only the information
          necessary to process your orders and improve your shopping experience.
        </p>
        <p>
          Payment information entered during checkout is simulated and is never
          stored or transmitted to third-party payment processors in this demo
          environment.
        </p>
        <p>
          For questions about our privacy practices, contact{" "}
          <a href="mailto:hello@antigravity.com" className="link-luxury">
            hello@antigravity.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
