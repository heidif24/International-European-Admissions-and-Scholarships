import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  const session = request.cookies.get("__session")?.value;
  if (!session) {
    const url = new URL("/sign-in", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/portal/:path*"] };
