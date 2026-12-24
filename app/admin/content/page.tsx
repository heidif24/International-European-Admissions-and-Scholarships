/* eslint-disable react-hooks/set-state-in-effect -- initial data is fetched on mount and all state updates occur after the request resolves. */
"use client";
import { useEffect,useState } from "react";
import Link from "next/link";
import { Copy,RefreshCw,CheckCircle2,Clock3,ExternalLink,AlertTriangle,Save,Send } from "lucide-react";
type Post={id:string;title:string;platform:string;slot:string;body:string;status:string;sourceNote?:string;destinationPath?:string};
export default function ContentStudio(){const [posts,setPosts]=useState<Post[]>([]);const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [copied,setCopied]=useState("");const [saving,setSaving]=useState("");
async function load(){setLoading(true);try{const r=await fetch("/api/admin/content");const d=await r.json();if(!r.ok)throw new Error(d.error);setPosts(d.posts||[]);}catch(e){setMessage(e instanceof Error?e.message:"Could not load drafts.");}finally{setLoading(false);}}
useEffect(()=>{void load();},[]);
async function generate(){setBusy(true);setMessage("");try{const r=await fetch("/api/admin/content/generate-week",{method:"POST"});const d=await r.json();if(!r.ok)throw new Error(d.error);setMessage(d.message);await load();}catch(e){setMessage(e instanceof Error?e.message:"Draft generation failed.");}finally{setBusy(false);}}
function change(id:string,key:"title"|"body",value:string){setPosts(old=>old.map(p=>p.id===id?{...p,[key]:value}:p));}
async function copy(post:Post){const url=window.location.origin+(post.destinationPath||"/insights");await navigator.clipboard.writeText(post.body+"\n\nRead the full guide: "+url);setCopied(post.id);window.setTimeout(()=>setCopied(""),1600);}
async function update(post:Post,status?:string){setSaving(post.id);setMessage("");try{const r=await fetch("/api/admin/content",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:post.id,title:post.title,body:post.body,status...[truncated]