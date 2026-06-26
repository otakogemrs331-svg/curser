import Link from "next/link";
import { IconLeaf, IconInstagram, IconTwitter, IconMail } from "@/components/icons";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?theme=Trail+Reading", label: "Trail Reading" },
    { href: "/products?theme=Survival", label: "Survival" },
    { href: "/products?theme=Deep+Woods", label: "Deep Woods" },
  ],
  company: [
    { href: "/about", label: "Our Story" },
    { href: "/blog", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ],
  support: [
    { href: "/shipping", label: "Shipping" },
    { href: "/returns", label: "Returns" },
    { href: "/privacy", label: "Privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-forest-dark">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="group flex items-center gap-3 luxury-transition">
              <IconLeaf className="h-6 w-6 text-gold luxury-transition group-hover:scale-110" />
              <span className="font-serif text-lg tracking-[0.15em] text-cream uppercase">
                Antigravity
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
              Curated luxury literature and elite reading accessories for the
              discerning outdoor bibliophile.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-gold hover:text-gold"
                aria-label="Instagram"
              >
                <IconInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-gold hover:text-gold"
                aria-label="Twitter"
              >
                <IconTwitter className="h-4 w-4" />
              </a>
              <a
                href="mailto:hello@antigravity.com"
                className="rounded-sm border border-cream/10 p-2 text-cream/60 luxury-transition hover:border-gold hover:text-gold"
                aria-label="Email"
              >
                <IconMail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xs uppercase tracking-widest text-gold">
              Shop
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-luxury text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xs uppercase tracking-widest text-gold">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-luxury text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xs uppercase tracking-widest text-gold">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-luxury text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 md:flex-row">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} Antigravity. All rights reserved.
          </p>
          <p className="font-serif text-xs tracking-widest text-cream/40 uppercase">
            Literature Meets Wilderness
          </p>
        </div>
      </div>
    </footer>
  );
}
