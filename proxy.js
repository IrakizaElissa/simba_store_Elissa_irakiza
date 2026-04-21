import { NextResponse } from "next/server";
import { decodeSession } from "@/lib/session-codec";

const protectedMatchers = {
  "/checkout": ["buyer"],
  "/owner": ["owner"],
  "/admin": ["owner", "admin"],
  "/representative": ["representative"],
  "/buyer": ["buyer"],
};

export function proxy(request) {
  const session = decodeSession(request.cookies.get("simba-session")?.value);
  const { pathname } = request.nextUrl;

  const matchingEntry = Object.entries(protectedMatchers).find(([route]) => pathname.startsWith(route));
  if (!matchingEntry) {
    return NextResponse.next();
  }

  const [route, allowedRoles] = matchingEntry;

  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!allowedRoles.includes(session.role)) {
    const homeUrl = new URL("/", request.url);
    homeUrl.searchParams.set("denied", route);
    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/checkout/:path*", "/owner/:path*", "/admin/:path*", "/representative/:path*", "/buyer/:path*"],
};
