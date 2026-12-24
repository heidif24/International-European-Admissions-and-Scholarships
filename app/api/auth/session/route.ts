import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { establishSession,clearSession } from "@/lib/auth/session";
export const runtime="nodejs";
const schema=z.object({idToken:z.string().min(100).max(10000)});
export async function POST(request:NextRequest){try{const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Invalid sign-in token."},{status:400});const result=await establishSession(parsed.data.idToken);return NextResponse.json(result,{status:result.refreshToken?202:200});}catch{return NextResponse.json({error:"Unable to establish a secure session."},{status:401});}}
export async function DELETE(){await clearSession();return NextResponse.json({ok:true});}
