import { NextResponse } from "next/server";
import { getSessionClaims } from "@/lib/auth/session";
import { topUpContentQueue } from "@/lib/content/queue";
export const runtime="nodejs";
export async function POST(){const claims=await getSessionClaims();if(claims?.role!=="admin")return NextResponse.json({error:"Unauthorised."},{status:401});try{const result=await topUpContentQueue(claims.uid,"admin");if(result.locked)return NextResponse.json({message:"The content queue is already being updated. Refresh in a moment."},{status:409});return NextResponse.json({message:result.created?result.created+" evergreen drafts added. The queue now contains "+result.queued+" upcoming posts.":"Your next seven days are already covered. No duplicate drafts were created.",...result});}catch{return NextResponse.json({error:"Draft generation failed. Check Firebase configuration and database access."},{status:503});}}
