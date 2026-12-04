import { createClient } from "npm:@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const out=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json"}});
const key=()=>{const h=Deno.env.get("IQAMA_ENCRYPTION_KEY")??"";if(!/^[0-9a-fA-F]{64}$/.test(h))throw Error("Encryption key invalid");return Uint8Array.from(h.match(/.{2}/g)!,x=>parseInt(x,16));};
const un64=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function decrypt(r:any){const k=await crypto.subtle.importKey("raw",key(),"AES-GCM",false,["decrypt"]),c=un64(r.iqama_ciphertext),t=un64(r.iqama_auth_tag),combined=new Uint8Array(c.length+t.length);combined.set(c);combined.set(t,c.length);return new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:un64(r.iqama_iv)},k,combined));}
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});if(req.method!=="POST")return out({error:"Method not allowed"},405);
 try{const auth=req.headers.get("Authorization")??"",token=auth.replace(/^Bearer\s+/i,"");if(!token||token===auth)return out({error:"Authentication required"},401);
 const url=Deno.env.get("SUPABASE_URL")!,s=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")??"{}"),sk=s.default??Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),p=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")??"{}"),pk=p.default??Deno.env.get("SUPABASE_ANON_KEY");if(!url||!sk||!pk)throw Error("Supabase keys unavailable");
 const authClient=createClient(url,pk,{auth:{persistSession:false,autoRefreshToken:false}}),{data:u,error:ue}=await authClient.auth.getUser(token);if(ue||u.user?.email?.toLowerCase()!=="khralali05@gmail.com")return out({error:"Not authorized"},403);
 const db=createClient(url,sk,{auth:{persistSession:false,autoRefreshToken:false}}),body=await req.json().catch(()=>({}));
 if(body.action==="update_status"){if(typeof body.id!=="string"||!["pending","under_review","approved","rejected"].includes(body.status))return out({error:"Invalid status update"},400);const {error}=await db.from("stc_loan_applications").update({status:body.status}).eq("id",body.id);if(error)throw error;return out({ok:true});}
 const {data,error}=await db.from("stc_loan_applications").select("id,product,full_name,mobile,iqama_ciphertext,iqama_iv,iqama_auth_tag,requested_amount_sar,monthly_income_sar,status,created_at").order("created_at",{ascending:false}).limit(100);if(error)throw error;
 const applications=await Promise.all((data??[]).map(async r=>({id:r.id,product:r.product,fullName:r.full_name,mobile:r.mobile,iqama:await decrypt(r),requiredAmount:Number(r.requested_amount_sar),monthlyIncome:Number(r.monthly_income_sar),status:r.status,submittedAt:r.created_at})));return out({applications});
 }catch(e){console.error(e instanceof Error?e.message:"unknown");return out({error:"Admin request could not be completed"},500);}
});