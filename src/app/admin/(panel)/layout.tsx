import Link from "next/link";
import {
  IconDashboard,
  IconBook,
  IconPackage,
} from "@/components/icons";
import AdminLogout from "@/components/admin/AdminLogout";

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: IconDashboard },
  { href: "/admin/products", label: "Products", icon: IconBook },
  { href: "/admin/discounts", label: "Discounts", icon: IconPackage },
  { href: "/admin/orders", label: "Orders", icon: IconPackage },
];

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-forest-dark">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-cream/10 bg-forest lg:block">
          <div className="sticky top-0 p-6">
            <Link href="/admin" className="font-serif text-lg tracking-widest text-gold uppercase">
              Admin CMS
            </Link>
            <nav className="mt-8 space-y-1" aria-label="Admin navigation">
              {adminNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-cream/70 luxury-transition hover:bg-forest-light hover:text-gold"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-8 border-t border-cream/10 pt-6">
              <AdminLogout />
              <Link
                href="/"
                className="mt-4 flex items-center gap-2 text-xs text-cream/40 luxury-transition hover:text-cream"
              >
                View Storefront
              </Link>
            </div>
          </div>
        </aside>
        <main className="flex-1 p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
