import { NextRequest,NextResponse } from "next/server";
import { topUpContentQueue } from "@/lib/content/queue";
export const runtime="nodejs";
export async function GET(req:NextRequest){const secret=process.env.CRON_SECRET;if(!secret||req.headers.get("authorization")!=="Bearer "+secret)return NextResponse.json({error:"Unauthorised."},{status:401});try{const result=await topUpContentQueue("system-cron","cron");return NextResponse.json({ok:true,...result});}catch{return NextResponse.json({error:"Content queue top-up failed."},{status:503});}}
