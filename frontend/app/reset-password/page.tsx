'use client';

import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { apiFetch, endpoints } from '@/lib/api';

function ResetPasswordForm(){
  const params = useSearchParams();
  const [password,setPassword]=useState('');
  const [message,setMessage]=useState('');
  const [error,setError]=useState('');
  async function submit(e:React.FormEvent){e.preventDefault(); setMessage(''); setError(''); try{const res:any=await apiFetch(endpoints.passwordResetConfirm,{method:'POST',body:JSON.stringify({uid:params.get('uid'),token:params.get('token'),password})}); setMessage(res.detail || 'Password reset successful.');}catch(err:any){setError(err.message || 'Unable to reset password');}}
  return <form onSubmit={submit} className="glass-card w-full max-w-md rounded-[2rem] p-8 shadow-premium"><Logo/><h1 className="mt-8 text-3xl font-black">Reset password</h1><p className="mt-2 text-sm text-slate-500">Create a new password for your IQ&apos;s Invest account.</p>{message&&<p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">{message}</p>}{error&&<p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">{error}</p>}<input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" className="mt-6 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-800 dark:bg-slate-900"/><Button className="mt-4 w-full">Reset Password</Button><p className="mt-6 text-center text-sm text-slate-500"><Link className="font-bold text-emerald-600" href="/login">Back to login</Link></p></form>;
}

export default function ResetPasswordPage(){
  return <main className="grid min-h-screen place-items-center bg-slate-50 px-6 dark:bg-slate-950"><Suspense fallback={<div className="text-slate-500">Loading reset page...</div>}><ResetPasswordForm /></Suspense></main>;
}
