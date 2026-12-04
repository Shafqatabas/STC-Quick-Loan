import { useEffect, useState, type FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);
const ADMIN_EMAIL = 'khralali05@gmail.com';
type FormState = { fullName:string; mobile:string; iqama:string; requiredAmount:string; monthlyIncome:string; consent:boolean };
type Application = { id:string; fullName:string; mobile:string; iqama:string; requiredAmount:number; monthlyIncome:number; submittedAt:string; status:string; product:string };
const blank:FormState = {fullName:'',mobile:'',iqama:'',requiredAmount:'',monthlyIncome:'',consent:false};

export default function App() {
 const [form,setForm]=useState<FormState>(blank),[busy,setBusy]=useState(false),[sent,setSent]=useState(false),[message,setMessage]=useState('');
 const [errors,setErrors]=useState<Record<string,string>>({}),[adminMode,setAdminMode]=useState(false),[user,setUser]=useState<{email?:string}|null>(null);
 const [authReady,setAuthReady]=useState(false),[apps,setApps]=useState<Application[]>([]),[adminBusy,setAdminBusy]=useState(false),[adminError,setAdminError]=useState('');
 useEffect(()=>{supabase.auth.getSession().then(({data})=>{setUser(data.session?.user?{email:data.session.user.email}:null);setAuthReady(true);});
 const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>{setUser(s?.user?{email:s.user.email}:null);setAuthReady(true);});
 return ()=>subscription.unsubscribe();},[]);
 const update=(k:keyof FormState,v:string|boolean)=>{setForm(s=>({...s,[k]:v}));setErrors(e=>({...e,[k]:''}));setMessage('');};
 const load=async()=>{setAdminBusy(true);setAdminError('');try{const {data,error}=await supabase.functions.invoke('admin-applications',{body:{action:'list'}});if(error)throw error;setApps(data.applications||[]);}catch{setAdminError('Access denied or applications could not be loaded. Sign in with the authorized admin email.');}finally{setAdminBusy(false);}};
 useEffect(()=>{if(adminMode&&user?.email?.toLowerCase()===ADMIN_EMAIL)void load();},[adminMode,user?.email]);
 const updateStatus=async(id:string,status:string)=>{const {error}=await supabase.functions.invoke('admin-applications',{body:{action:'update_status',id,status}});if(error){setAdminError('Status could not be updated. Please refresh.');return;}setApps(a=>a.map(x=>x.id===id?{...x,status}:x));};
 const submit=async(e:FormEvent)=>{e.preventDefault();const v:Record<string,string>={};
 if(form.fullName.trim().length<2)v.fullName='Enter your full name.';
 if(!/^\+?[0-9\s()-]{8,18}$/.test(form.mobile.trim()))v.mobile='Enter a valid mobile number.';
 if(!/^\d{10}$/.test(form.iqama))v.iqama='Iqama number must contain 10 digits.';
 if(!/^\d{1,8}(\.\d{1,2})?$/.test(form.requiredAmount)||Number(form.requiredAmount)<=0)v.requiredAmount='Enter the loan amount in SAR.';
 if(!/^\d{1,8}(\.\d{1,2})?$/.test(form.monthlyIncome)||Number(form.monthlyIncome)<=0)v.monthlyIncome='Enter your monthly income in SAR.';
 if(!form.consent)v.consent='Consent is required.';setErrors(v);if(Object.keys(v).length)return;
 setBusy(true);setMessage('');try{const {data,error}=await supabase.functions.invoke('submit-loan',{body:{fullName:form.fullName.trim(),mobile:form.mobile.trim(),iqama:form.iqama,requiredAmount:Number(form.requiredAmount),monthlyIncome:Number(form.monthlyIncome),consent:true}});
 if(error||!data?.submitted)throw error||Error('Submission failed');setSent(true);if(!data.telegramDelivered)setMessage('Application saved securely. Telegram notification is pending.');
 }catch{setMessage('Submission failed. Please check your details and try again.');}finally{setBusy(false);}};
 const signIn=async()=>{setAdminError('');const email=window.prompt('Enter the authorized administrator email:');if(!email)return;if(email.trim().toLowerCase()!==ADMIN_EMAIL){setAdminError('Only the authorized administrator email can sign in.');return;}
 const {error}=await supabase.auth.signInWithOtp({email:email.trim(),options:{emailRedirectTo:window.location.href}});setAdminError(error?'Sign-in could not start. Please try again.':'A secure sign-in link has been sent to the administrator email.');};
 if(adminMode)return <main className="page"><section className="panel"><div className="top"><span className="brand">STC</span><button className="link" onClick={()=>setAdminMode(false)}>Back to application</button></div><h1>Admin Dashboard</h1><p className="muted">Loan applications · Authorized access only</p>
 {!authReady?<p>Checking secure session…</p>:!user?<div className="login"><p>Sign in with the authorized administrator email.</p><button className="primary" onClick={signIn}>Continue with secure sign-in</button></div>:user.email?.toLowerCase()!==ADMIN_EMAIL?<p className="errorBox">This account is not authorized.</p>:<>
 <div className="toolbar"><b>{apps.length} loaded applications</b><button className="link" onClick={()=>void load()}>Refresh</button><button className="link" onClick={async()=>{await supabase.auth.signOut();setApps([]);}}>Sign out</button></div>
 {adminBusy&&<p>Loading applications…</p>}{adminError&&<p className="errorBox">{adminError}</p>}{!adminBusy&&!apps.length&&!adminError&&<p>No applications have been received yet.</p>}
 <div className="list">{apps.map(a=><article className="application" key={a.id}><div className="appHead"><b>{a.fullName}</b><select value={a.status} onChange={e=>void updateStatus(a.id,e.target.value)}><option value="pending">Pending</option><option value="under_review">Under review</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></div><div className="details"><div><small>Mobile</small><b>{a.mobile}</b></div><div><small>Iqama</small><b>{a.iqama}</b></div><div><small>Required amount</small><b>SAR {a.requiredAmount.toLocaleString('en-US')}</b></div><div><small>Monthly income</small><b>SAR {a.monthlyIncome.toLocaleString('en-US')}</b></div></div><small className="muted">{new Date(a.submittedAt).toLocaleString()}</small></article>)}</div>
 <p className="privacy">Iqama is decrypted only for this authenticated administrator view. Do not share applicant identity details.</p></>}
 </section></main>;
 if(sent)return <main className="page"><section className="panel success"><div className="check">✓</div><h1>Application submitted</h1><p>Your application has been securely saved for the STC team.</p>{message&&<p className="info">{message}</p>}<button className="primary" onClick={()=>{setForm(blank);setSent(false);setErrors({});setMessage('');}}>Submit another application</button></section></main>;
 return <main className="page"><section className="panel"><div className="top"><span className="brand">STC</span><button className="link" onClick={()=>{setAdminMode(true);setAdminError('');}}>Admin</button></div><h1>Quick Loan Application</h1><p className="muted rate">Indicative interest rate: 2% yearly. Final eligibility and terms are subject to review and approval.</p>
 <form onSubmit={submit} noValidate><label>Product<input value="Personal Loan" readOnly/></label>
 <label>Full name <em>*</em><input value={form.fullName} onChange={e=>update('fullName',e.target.value)} placeholder="Enter your full name" autoComplete="name" maxLength={80}/>{errors.fullName&&<small className="fieldError">{errors.fullName}</small>}</label>
 <label>Mobile number <em>*</em><input value={form.mobile} onChange={e=>update('mobile',e.target.value)} placeholder="+966 5X XXX XXXX" inputMode="tel" maxLength={18}/>{errors.mobile&&<small className="fieldError">{errors.mobile}</small>}</label>
 <label>Iqama number <em>*</em><input value={form.iqama} onChange={e=>update('iqama',e.target.value.replace(/\D/g,'').slice(0,10))} placeholder="Enter 10-digit Iqama number" inputMode="numeric" maxLength={10}/>{errors.iqama&&<small className="fieldError">{errors.iqama}</small>}</label>
 <label>Required amount (SAR) <em>*</em><input type="number" min="1" max="1000000" value={form.requiredAmount} onChange={e=>update('requiredAmount',e.target.value)} placeholder="e.g. 65000"/>{errors.requiredAmount&&<small className="fieldError">{errors.requiredAmount}</small>}</label>
 <label>Monthly income (SAR) <em>*</em><input type="number" min="1" max="1000000" value={form.monthlyIncome} onChange={e=>update('monthlyIncome',e.target.value)} placeholder="e.g. 5500"/>{errors.monthlyIncome&&<small className="fieldError">{errors.monthlyIncome}</small>}</label>
 <label className="consent"><input type="checkbox" checked={form.consent} onChange={e=>update('consent',e.target.checked)}/><span>I consent to secure storage of my application details, including my Iqama number, for review by authorized STC administrators. My name, mobile, requested amount and monthly income may also be sent to STC’s private Telegram channel. My Iqama is never sent to Telegram.</span></label>
 {errors.consent&&<small className="fieldError">{errors.consent}</small>}{message&&<p className="errorBox">{message}</p>}<button className="primary" disabled={busy}>{busy?'Submitting…':'Submit application'}</button></form>
 <p className="privacy">Application details are stored securely. Iqama is encrypted in the database and visible only to the authorized administrator.</p></section></main>;
}