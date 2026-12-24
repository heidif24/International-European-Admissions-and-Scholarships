
import { NextRequest,NextResponse } from "next/server";
export function proxy(request:NextRequest){if(!request.cookies.get("__session")?.value){const url=new URL("/sign-in",request.url);url.searchParams.set("next",request.nextUrl.pathname);return NextResponse.redirect(url);}return NextResponse.ne...[truncated]