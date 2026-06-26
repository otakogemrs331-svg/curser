import { NextResponse } from "next/server";
import { getAdminSupabaseClient } from "@/lib/supabase-admin";

const ADMIN_SESSION_COOKIE = "antigravity-admin-session";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "antigravity-admin-2024";

function isAuthenticated(request: Request): boolean {
  const cookie = request.headers.get("cookie") ?? "";
  return cookie.includes(`${ADMIN_SESSION_COOKIE}=${ADMIN_PASSWORD}`);
}

export async function POST(request: Request) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const client = getAdminSupabaseClient();
  if (!client) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await request.json();
  const { data, error } = await client.from("discount_codes").insert(body).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data);
}
