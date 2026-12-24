import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { getSessionClaims } from "@/lib/auth/session";
export const runtime="nodejs";
async function admin(){const claims=await getSessionClaims();return claims?.role==="admin"?claims:null;}
export async function GET(){if(!await admin())return NextResponse.json({error:"Unauthorised."},{status:401});try{const snap=await adminDb().collection("content").orderBy("createdAt","desc").limit(100).get();return NextResponse.json({posts:snap.docs.map(d=>({id:d.id,...d.data()}))});}catch{return NextResponse.json({error:"Content database unavailable."},{status:503});}}
const schema=z.object({id:z.string().min(1).max(128),status:z.enum(["approved","draft"])});
export async function PATCH(req:NextRequest){const claims=await admin();if(!claims)return NextResponse.json({error:"Unauthorised."},{status:401});const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Invalid update."},{status:400});try{const ref=adminDb().collection("content").doc(parsed.data.id);await ref.update({status:parsed.data.status,reviewedAt:new Date().toISOString(),reviewedBy:claims.uid});await adminDb().collection("auditLogs").add({actor:claims.uid,action:"content.status.changed",entityId:ref.id,status:parsed.data.status,createdAt:new Date().toISOString()});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Could not update this post."},{status:500});}}
