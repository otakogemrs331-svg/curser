export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg px-6 py-16 lg:px-8">
      <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">Contact</p>
      <h1 className="heading-section mt-4">Get in Touch</h1>
      <p className="text-body mt-4">
        We welcome inquiries about our collection, custom orders, and literary
        partnerships.
      </p>
      <form className="mt-10 space-y-6">
        <div>
          <label htmlFor="contact-name" className="label-luxury">Name</label>
          <input id="contact-name" type="text" className="input-luxury" required />
        </div>
        <div>
          <label htmlFor="contact-email" className="label-luxury">Email</label>
          <input id="contact-email" type="email" className="input-luxury" required />
        </div>
        <div>
          <label htmlFor="contact-message" className="label-luxury">Message</label>
          <textarea id="contact-message" rows={5} className="input-luxury resize-y" required />
        </div>
        <button type="submit" className="btn-primary w-full">
          Send Message
        </button>
      </form>
      <p className="mt-8 text-center text-sm text-cream/60">
        Or email us directly at{" "}
        <a href="mailto:hello@antigravity.com" className="link-luxury">
          hello@antigravity.com
        </a>
      </p>
    </div>
  );
}
