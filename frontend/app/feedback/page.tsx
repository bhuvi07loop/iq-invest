'use client';

import { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { Protected } from '@/components/Protected';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { apiFetch, endpoints } from '@/lib/api';

export default function FeedbackPage(){
  const [rating,setRating]=useState(5);
  const [message,setMessage]=useState('');
  const [status,setStatus]=useState('');
  const [error,setError]=useState('');
  async function submit(e:React.FormEvent){e.preventDefault(); setStatus(''); setError(''); try{await apiFetch(endpoints.feedback,{method:'POST',body:JSON.stringify({rating,message})}); setStatus('Thanks! Your feedback was submitted.'); setMessage(''); setRating(5);}catch(err:any){setError(err.message || 'Unable to submit feedback');}}
  return <Protected><div className="mx-auto max-w-3xl space-y-6"><div><p className="text-sm font-bold text-emerald-500">Feedback</p><h1 className="text-3xl font-black tracking-tight">Help improve IQ&apos;s Invest</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Use this page to collect user feedback in your final-year project demo.</p></div><Card><form onSubmit={submit} className="space-y-5"><div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300"><MessageSquare size={26}/></div>{status&&<div className="rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300">{status}</div>}{error&&<div className="rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</div>}<label className="block text-sm font-bold">Rating<select value={rating} onChange={e=>setRating(Number(e.target.value))} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} Star{n>1?'s':''}</option>)}</select></label><label className="block text-sm font-bold">Message<textarea value={message} onChange={e=>setMessage(e.target.value)} rows={6} required placeholder="Tell us what should be improved..." className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950"/></label><Button><Send size={18}/> Submit Feedback</Button></form></Card></div></Protected>;
}
