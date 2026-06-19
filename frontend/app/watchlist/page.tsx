'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Protected } from '@/components/Protected';
import { apiFetch, endpoints } from '@/lib/api';
import { currency } from '@/lib/format';

export default function WatchlistPage() {
  const [items,setItems]=useState<any[]>([]); const [portfolios,setPortfolios]=useState<any[]>([]);
  const [form,setForm]=useState<any>({portfolio:'',name:'',symbol:'',target_price:0,current_price:0,alert_enabled:true,notes:''});
  async function load(){const [watch,pf]=await Promise.all([apiFetch<any[]>(endpoints.watchlist),apiFetch<any[]>(endpoints.portfolios)]);setItems(watch);setPortfolios(pf);if(pf[0])setForm((f:any)=>({...f,portfolio:pf[0].id}))}
  useEffect(()=>{load()},[]);
  async function submit(e:React.FormEvent){e.preventDefault();await apiFetch(endpoints.watchlist,{method:'POST',body:JSON.stringify(form)});setForm({...form,name:'',symbol:'',target_price:0,current_price:0,notes:''});load()}
  return <Protected><div className="space-y-6"><div><p className="text-sm font-bold text-emerald-500">Watchlist</p><h1 className="text-3xl font-black">Target price alerts</h1></div><Card><form onSubmit={submit} className="grid gap-4 md:grid-cols-5"><select className="rounded-2xl border p-3 dark:bg-slate-900" value={form.portfolio} onChange={e=>setForm({...form,portfolio:Number(e.target.value)})}>{portfolios.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select><input className="rounded-2xl border p-3 dark:bg-slate-900" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input className="rounded-2xl border p-3 dark:bg-slate-900" placeholder="Symbol" value={form.symbol} onChange={e=>setForm({...form,symbol:e.target.value})}/><input className="rounded-2xl border p-3 dark:bg-slate-900" placeholder="Target" type="number" value={form.target_price} onChange={e=>setForm({...form,target_price:Number(e.target.value)})}/><Button>Add</Button></form></Card><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map(item=><Card key={item.id}><div className="flex justify-between"><div><h3 className="font-black">{item.symbol}</h3><p className="text-sm text-slate-500">{item.name}</p></div><span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-500">Alert {item.alert_enabled?'On':'Off'}</span></div><p className="mt-4 text-sm">Target: <b>{currency(item.target_price)}</b></p><p className="text-sm">Current: <b>{currency(item.current_price)}</b></p></Card>)}</div></div></Protected>
}
