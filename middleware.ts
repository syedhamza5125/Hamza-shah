import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// pages a logged in user should not land on
const AUTH_ROUTES = ["/login"];

// pages open to everyone
const PUBLIC_ROUTES = ["/login"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get("access_token")?.value;

  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  // not logged in and trying to open a protected page-> send to /login
  if (!accessToken && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // already logged in but hitting /login -> push to dashboard
  if (accessToken && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // run on every route except api, next internals, public assets and favicon
    "/((?!api|_next/static|_next/image|assets|favicon.ico).*)",
  ],
};