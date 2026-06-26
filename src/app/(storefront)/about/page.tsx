export const metadata = {
  title: "Our Story",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">About</p>
      <h1 className="heading-display mt-4 text-4xl">The Antigravity Story</h1>
      <div className="text-body mt-8 space-y-6">
        <p>
          Born at the intersection of literary excellence and wilderness reverence,
          Antigravity curates a collection unlike any other. We believe that the
          finest reading experiences happen not in isolation, but in communion with
          nature.
        </p>
        <p>
          Every volume in our collection is selected with the discerning outdoor
          bibliophile in mind — from artisan-bound classics to waterproof field
          editions designed to accompany you on the trail.
        </p>
        <p>
          Our name reflects a simple truth: great literature has the power to lift
          us above the ordinary, to transport us to places both real and imagined,
          even when we are miles from the nearest bookshelf.
        </p>
      </div>
    </div>
  );
}
