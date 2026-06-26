"use client";

import { useRouter } from "next/navigation";
import { IconLogout } from "@/components/icons";

export default function AdminLogout() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-cream/70 luxury-transition hover:bg-forest-light hover:text-red-400"
    >
      <IconLogout className="h-4 w-4" />
      Sign Out
    </button>
  );
}
