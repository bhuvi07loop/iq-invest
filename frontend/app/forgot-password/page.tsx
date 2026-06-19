'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { apiFetch, endpoints } from '@/lib/api';

export default function ForgotPasswordPage(){
  const [email,setEmail]=useState('');
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  async function submit(e:React.FormEvent){e.preventDefault(); setMessage(''); setError(''); try{const res:any=await apiFetch(endpoints.passwordReset,{method:'POST',body:JSON.stringify({email})}); setMessage(res.detail || 'Password reset email sent if the account exists.');}catch(err:any){setError(err.message || 'Unable to request reset');}}
  return <main className="grid min-h-screen place-items-center bg-slate-50 px-6 dark:bg-slate-950"><form onSubmit={submit} className="glass-card w-full max-w-md rounded-[2rem] p-8 shadow-premium"><Logo/><div className="mt-8 flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300"><Mail size={26}/></div><h1 className="mt-5 text-3xl font-black">Forgot password</h1><p className="mt-2 text-sm text-slate-500">Enter your registered email. In development, Django prints the reset email in the terminal if SMTP is not configured.</p>{message&&<p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">{message}</p>}{error&&<p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">{error}</p>}<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" className="mt-6 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"/><Button className="mt-4 w-full">Send reset link</Button><p className="mt-6 text-center text-sm text-slate-500"><Link className="font-bold text-emerald-600" href="/login">Back to login</Link></p></form></main>;
}
