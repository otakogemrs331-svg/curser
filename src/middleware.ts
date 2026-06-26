import { NextResponse, type NextRequest } from "next/server";

const ADMIN_SESSION_COOKIE = "antigravity-admin-session";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "antigravity-admin-2024";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") {
      return NextResponse.next();
    }

    const session = request.cookies.get(ADMIN_SESSION_COOKIE);
    if (!session || session.value !== ADMIN_PASSWORD) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
