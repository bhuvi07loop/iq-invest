'use client';

import { useEffect, useState } from 'react';
import { Save, UserRound } from 'lucide-react';
import { Protected } from '@/components/Protected';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Disclaimer } from '@/components/Disclaimer';
import { apiFetch, endpoints } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
  const { profile, refreshMe } = useAuth();
  const [form, setForm] = useState({ full_name:'', phone:'', bio:'', risk_type:'MEDIUM' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(()=>{ if(profile) setForm({ full_name:profile.full_name || '', phone:profile.phone || '', bio:profile.bio || '', risk_type:profile.risk_type || 'MEDIUM' }); },[profile]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setMessage('');
    try {
      await apiFetch(endpoints.me, { method:'PATCH', body:JSON.stringify(form) });
      await refreshMe();
      setMessage('Profile updated successfully.');
    } catch (err:any) { setError(err.message || 'Unable to update profile'); }
  }

  return <Protected><div className="space-y-6"><div><p className="text-sm font-bold text-emerald-500">Profile</p><h1 className="text-3xl font-black tracking-tight">Investor profile</h1></div><div className="grid gap-6 lg:grid-cols-[1fr_360px]"><Card><form onSubmit={submit} className="space-y-5"><div className="flex items-center gap-4"><div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-100 dark:bg-slate-900"><UserRound size={26}/></div><div><h2 className="text-xl font-black">Personal details</h2><p className="text-sm text-slate-500">Keep your project profile clean and demo-ready.</p></div></div>{message&&<div className="rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300">{message}</div>}{error&&<div className="rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</div>}<label className="block text-sm font-bold">Full name<input value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950"/></label><label className="block text-sm font-bold">Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950"/></label><label className="block text-sm font-bold">Risk type<select value={form.risk_type} onChange={e=>setForm({...form,risk_type:e.target.value})} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950"><option value="LOW">Low</option><option value="MODERATE">Moderate</option><option value="HIGH">High</option></select></label><label className="block text-sm font-bold">Bio<textarea value={form.bio} onChange={e=>setForm({...form,bio:e.target.value})} rows={4} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950"/></label><Button><Save size={18}/> Save Profile</Button></form></Card><div className="space-y-6"><Card><p className="text-sm text-slate-500">Email</p><p className="mt-1 font-black">{profile?.email || '-'}</p><p className="mt-5 text-sm text-slate-500">Username</p><p className="mt-1 font-black">{profile?.username || '-'}</p></Card><Disclaimer compact/></div></div></div></Protected>;
}
