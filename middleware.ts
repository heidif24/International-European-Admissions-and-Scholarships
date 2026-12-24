import { NextRequest,NextResponse } from "next/server";
export function middleware(request:NextRequest){if(!request.cookies.get("__session")?.value){const url=new URL("/sign-in",request.url);url.searchParams.set("next",request.nextUrl.pathname);return NextResponse.redirect(url);}return NextResponse.next();}
export const config={matcher:["/admin/:path*","/portal/:path*"]};
