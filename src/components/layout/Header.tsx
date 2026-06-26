"use client";

import Link from "next/link";
import { useState } from "react";
import { IconMenu, IconClose, IconCart, IconLeaf } from "@/components/icons";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/products", label: "Collection" },
  { href: "/blog", label: "Journal" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-forest/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 luxury-transition hover:opacity-90"
          aria-label="Antigravity Home"
        >
          <IconLeaf className="h-7 w-7 text-gold luxury-transition group-hover:scale-110" />
          <span className="font-serif text-xl tracking-[0.2em] text-cream uppercase">
            Antigravity
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-luxury font-serif text-sm uppercase tracking-widest"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-sm border border-cream/10 p-2.5 text-cream luxury-transition hover:border-gold hover:text-gold"
            aria-label={`Shopping cart with ${itemCount} items`}
          >
            <IconCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-xs font-medium text-forest">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="rounded-sm border border-cream/10 p-2.5 text-cream luxury-transition hover:border-gold hover:text-gold md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-cream/10 bg-forest-light/95 px-6 py-6 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-luxury py-2 font-serif text-sm uppercase tracking-widest"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
