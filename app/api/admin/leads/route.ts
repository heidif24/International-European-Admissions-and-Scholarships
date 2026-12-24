import { NextRequest,NextResponse } from "next/server";
import { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";
import { getSessionClaims } from "@/lib/auth/session";
export const runtime="nodejs";
async function admin(){const c=await getSessionClaims();return c?.role==="admin"?c:null;}
export async function GET(){if(!await admin())return NextResponse.json({error:"Unauthorised."},{status:401});try{const snap=await adminDb().collection("leads").orderBy("createdAt","desc").limit(100).get();return NextResponse.json({leads:snap.docs.map(d=>({id:d.id,...d.data()}))});}catch{return NextResponse.json({error:"Could not load enquiries."},{status:503});}}
const schema=z.object({id:z.string().min(1),status:z.enum(["new","contacted","qualified","converted","closed"]),internalNote:z.string().max(1000).optional()});
export async function PATCH(req:NextRequest){const actor=await admin();if(!actor)return NextResponse.json({error:"Unauthorised."},{status:401});const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Invalid lead update."},{status:400});try{await adminDb().collection("leads").doc(parsed.data.id).update({status:parsed.data.status,internalNote:parsed.data.internalNote||"",updatedAt:new Date().toISOString(),updatedBy:actor.uid});await adminDb().collection("auditLogs").add({actor:actor.uid,action:"lead.updated",entityId:parsed.data.id,status:parsed.data.status,createdAt:new Date().toISOString()});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Could not update enquiry."},{status:503});}}
