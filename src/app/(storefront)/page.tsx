import Link from "next/link";
import { IconBook, IconCompass, IconChevronRight } from "@/components/icons";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark via-forest to-forest-light opacity-80" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-32 lg:px-8 lg:py-44">
          <div className="max-w-2xl">
            <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
              Luxury Literature &amp; Wilderness
            </p>
            <h1 className="heading-display mt-6">
              Where Stories Meet the Trail
            </h1>
            <p className="text-body mt-8 max-w-lg text-lg">
              Discover curated literary treasures and artisan reading accessories
              crafted for those who find solace in both pages and pine forests.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary">
                Explore Collection
                <IconChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/blog" className="btn-secondary">
                Read Our Journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
            Curated Themes
          </p>
          <h2 className="heading-section mt-4">Outdoor Reading Collections</h2>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Trail Reading",
              description:
                "Portable literary companions for the wandering reader. Lightweight editions bound for adventure.",
              href: "/products?theme=Trail+Reading",
              icon: IconBook,
            },
            {
              title: "Survival",
              description:
                "Essential knowledge for wilderness resilience. Field-tested guides and survival narratives.",
              href: "/products?theme=Survival",
              icon: IconCompass,
            },
            {
              title: "Deep Woods",
              description:
                "Immersive nature writing that transports you beneath ancient canopies and starlit skies.",
              href: "/products?theme=Deep+Woods",
              icon: IconBook,
            },
          ].map((theme) => (
            <Link
              key={theme.title}
              href={theme.href}
              className="card-luxury group flex flex-col items-start"
            >
              <theme.icon className="h-8 w-8 text-gold luxury-transition group-hover:scale-110" />
              <h3 className="mt-6 font-serif text-xl text-cream">{theme.title}</h3>
              <p className="text-body mt-3 flex-1 text-sm">{theme.description}</p>
              <span className="mt-6 flex items-center gap-2 font-serif text-xs uppercase tracking-widest text-gold luxury-transition group-hover:gap-3">
                Discover
                <IconChevronRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-cream/10 bg-forest-light/30">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
                The Antigravity Experience
              </p>
              <h2 className="heading-section mt-4">
                Crafted for the Discerning Bibliophile
              </h2>
              <p className="text-body mt-6">
                Every volume in our collection is selected with meticulous care.
                From artisan leather bindings to waterproof field editions, we
                believe that how you read matters as much as what you read.
              </p>
              <Link href="/about" className="btn-secondary mt-8 inline-flex">
                Our Story
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-cream/10">
              <div
                className="absolute inset-0 bg-cover bg-center luxury-transition hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80')",
                }}
                role="img"
                aria-label="Luxury book collection displayed in a forest setting"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center lg:px-8">
        <h2 className="heading-section">Begin Your Literary Journey</h2>
        <p className="text-body mx-auto mt-4 max-w-md">
          Join our community of outdoor readers and receive exclusive access to
          limited editions and trail reading guides.
        </p>
        <Link href="/products" className="btn-primary mt-8 inline-flex">
          Shop the Collection
        </Link>
      </section>
    </>
  );
}
