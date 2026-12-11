import { NextResponse, type NextRequest } from "next/server";

/** Fast cookie-presence gate for admin pages. Real session validation runs server-side in every page and action. */
export function proxy(req: NextRequest) {
  if (req.nextUrl.pathname === "/admin/login") return NextResponse.next();
  if (!req.cookies.get("pp_admin")?.value) return NextResponse.redirect(new URL("/admin/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
