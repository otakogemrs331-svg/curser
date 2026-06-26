import { NextResponse } from "next/server";

const ADMIN_SESSION_COOKIE = "antigravity-admin-session";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "antigravity-admin-2024";

export async function POST(request: Request) {
  const body = await request.json();
  const { password } = body as { password?: string };

  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, ADMIN_PASSWORD, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  return response;
}
