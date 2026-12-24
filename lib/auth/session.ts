import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth } from "@/lib/firebase/admin";
const COOKIE="__session";
const MAX_AGE=5*24*60*60*1000;
export async function getSessionClaims(){const value=(await cookies()).get(COOKIE)?.value;if(!value)return null;try{return await adminAuth().verifySessionCookie(value,true);}catch{return null;}}
export async function requireRole(role:"admin"|"applicant"){const claims=await getSessionClaims();if(!claims)redirect("/sign-in");if(claims.role!==role&&!(role==="applicant"&&claims.role==="admin"))redirect("/unauthorised");return claims;}
export async function establishSession(idToken:string){const decoded=await adminAuth().verifyIdToken(idToken,true);if(!decoded.email_verified)throw new Error("Email verification is required.");const email=decoded.email?.toLowerCase();const allowed=(process.env.ADMIN_EMAILS||"").split(",").map(v=>v.trim().toLowerCase()).filter(Boolean);const isAdmin=Boolean(email&&allowed.includes(email));if(isAdmin&&!(decoded.firebase as any)?.sign_in_second_factor)throw new Error("Administrator sign-in requires multi-factor authentication.");const role=isAdmin?"admin":"applicant";if(decoded.role!==role){await adminAuth().setCustomUserClaims(decoded.uid,{role});return {refreshToken:true as const};}const session=await adminAuth().createSessionCookie(idToken,{expiresIn:MAX_AGE});(await cookies()).set(COOKIE,session,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:MAX_AGE/1000});return {refreshToken:false as const,role};}
export async function clearSession(){(await cookies()).set(COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:0});}
