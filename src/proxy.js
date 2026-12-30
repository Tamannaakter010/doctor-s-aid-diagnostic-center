// src/proxy.js
import { NextResponse } from "next/server";
import { COOKIE_NAME, verifyToken } from "@/lib/session";

export async function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const session = await verifyToken(request.cookies.get(COOKIE_NAME)?.value);

  if (!session) {
    const url = new URL("/login", request.url);
    url.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/admin") && session.role !== "admin") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/patient/:path*"] };