import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow the login page and public assets without auth
  if (
    pathname.startsWith("/Login") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  const auth = request.cookies.get("auth")?.value;

  if (!auth) {
    const loginUrl = new URL("/Login", request.url);
    // Optionally keep where the user wanted to go
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};



