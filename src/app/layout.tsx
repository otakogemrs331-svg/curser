import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Antigravity | Luxury Literature & Outdoor Boutique",
    template: "%s | Antigravity",
  },
  description:
    "Curated luxury literature and elite reading accessories for the discerning outdoor bibliophile. Premium books, wilderness guides, and artisan reading accessories.",
  keywords: ["luxury books", "outdoor reading", "premium literature", "trail reading"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-forest font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
