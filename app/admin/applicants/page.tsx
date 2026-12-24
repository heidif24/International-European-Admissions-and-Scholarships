import { adminDb } from "@/lib/firebase/admin";
import { requireRole } from "@/lib/auth/session";
import Link from "next/link";
import LeadManager from "@/components/LeadManager";
export const dynamic="force-dynamic";
export default async function Applicants(){await requireRole("admin");let leads:any[]=[];let error="";try{const snap=await adminDb().collection("leads").orderBy("createdAt","desc").limit(100).get();leads=snap.docs.map(d=>({id:d.id,...d.data()}));}catch{error="Firebase is not configured or the enquiry collection is not yet available.";}return <div className="admin-content"><div className="admin-topline"><Link href="/admin">← Dashboard</Link><span>LEAD MANAGEMENT</span></div><div className="admin-heading"><div><div className="eyebrow"><span/> ENQUIRIES &amp; APPLICANTS</div><h1>Your enquiry inbox.</h1><p>Review website enquiries and follow up with prospective applicants.</p></div></div>{error&&<div className="admin-warning">{error}</div>}<LeadManager initialLeads={leads}/></div>}
