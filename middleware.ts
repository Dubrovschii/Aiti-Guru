import { type NextRequest, NextResponse } from "next/server";
import { STORAGE_KEYS } from "@/shared/config";

const PUBLIC_ROUTES = ["/login"];
const DEFAULT_AUTHENTICATED_ROUTE = "/products";

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  const tokenCookie = request.cookies.get(STORAGE_KEYS.TOKEN)?.value;

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  if (!tokenCookie && !isPublicRoute) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (tokenCookie && isPublicRoute) {
    return NextResponse.redirect(new URL(DEFAULT_AUTHENTICATED_ROUTE, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
