'use client';

import { useEffect, useState } from 'react';
import { Moon, Save, Sun } from 'lucide-react';
import { Protected } from '@/components/Protected';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Disclaimer } from '@/components/Disclaimer';
import { apiFetch, endpoints } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function SettingsPage() {
  const { profile, refreshMe } = useAuth();
  const [form, setForm] = useState({ theme:'SYSTEM', email_notifications:true, price_alerts:true, default_currency:'INR' });
  const [message,setMessage]=useState('');

  useEffect(()=>{ if(profile) setForm({ theme:profile.theme || 'SYSTEM', email_notifications:!!profile.email_notifications, price_alerts:!!profile.price_alerts, default_currency:profile.default_currency || 'INR' }); },[profile]);
  useEffect(()=>{ const root=document.documentElement; if(form.theme==='DARK') root.classList.add('dark'); else if(form.theme==='LIGHT') root.classList.remove('dark'); },[form.theme]);

  async function submit(e:React.FormEvent){e.preventDefault(); setMessage(''); await apiFetch(endpoints.me,{method:'PATCH',body:JSON.stringify(form)}); await refreshMe(); setMessage('Settings saved.');}

  return <Protected><div className="space-y-6"><div><p className="text-sm font-bold text-emerald-500">Settings</p><h1 className="text-3xl font-black tracking-tight">Customize IQ&apos;s Invest</h1></div><Card><form onSubmit={submit} className="space-y-6">{message&&<div className="rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300">{message}</div>}<div><h2 className="text-xl font-black">Theme</h2><div className="mt-4 grid gap-3 md:grid-cols-3">{['LIGHT','DARK','SYSTEM'].map(t=><button key={t} type="button" onClick={()=>setForm({...form,theme:t})} className={`rounded-3xl border p-5 text-left font-black transition ${form.theme===t?'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300':'border-slate-200 dark:border-slate-800'}`}>{t==='DARK'?<Moon/>:<Sun/>}<span className="mt-3 block">{t}</span></button>)}</div></div><div className="grid gap-4 md:grid-cols-2"><label className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800"><input type="checkbox" checked={form.email_notifications} onChange={e=>setForm({...form,email_notifications:e.target.checked})} className="mr-3"/>Email notifications</label><label className="rounded-3xl border border-slate-200 p-5 dark:border-slate-800"><input type="checkbox" checked={form.price_alerts} onChange={e=>setForm({...form,price_alerts:e.target.checked})} className="mr-3"/>Price alert notifications</label></div><label className="block text-sm font-bold">Default currency<input value={form.default_currency} onChange={e=>setForm({...form,default_currency:e.target.value.toUpperCase()})} className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950"/></label><Button><Save size={18}/> Save Settings</Button></form></Card><Disclaimer /></div></Protected>;
}
