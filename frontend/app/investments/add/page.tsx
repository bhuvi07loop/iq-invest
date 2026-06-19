'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Protected } from '@/components/Protected';
import { apiFetch, endpoints } from '@/lib/api';
import { Portfolio } from '@/lib/types';

const today = () => new Date().toISOString().slice(0,10);

type FormKind = 'STOCK' | 'MUTUAL_FUND' | 'GOLD' | 'FD' | 'RD' | 'SIP' | 'CASH';

const baseInvestment = { portfolio:'', asset_type:'STOCK', name:'', symbol:'', quantity:0, buy_price:0, current_price:0, invested_amount:0, current_value:0, buy_date:today(), broker_name:'', category:'', sector:'', notes:'' };
const baseGold = { portfolio:'', gold_type:'DIGITAL_GOLD', gram:0, buy_price:0, current_price:0, buy_date:today(), notes:'' };
const baseFd = { portfolio:'', bank_name:'', principal_amount:0, interest_rate:0, duration_months:12, start_date:today(), maturity_amount:0, notes:'' };
const baseRd = { portfolio:'', bank_name:'', monthly_deposit:0, interest_rate:0, duration_months:12, start_date:today(), maturity_amount:0, notes:'' };
const baseSip = { portfolio:'', fund_name:'', monthly_sip_amount:0, expected_return:12, duration_months:60, start_date:today(), total_invested:0, estimated_future_value:0, notes:'' };

export default function AddInvestmentPage() {
  const router = useRouter();
  const [portfolios,setPortfolios]=useState<Portfolio[]>([]);
  const [kind,setKind]=useState<FormKind>('STOCK');
  const [error,setError]=useState('');
  const [saving,setSaving]=useState(false);
  const [investment,setInvestment]=useState<any>(baseInvestment);
  const [gold,setGold]=useState<any>(baseGold);
  const [fd,setFd]=useState<any>(baseFd);
  const [rd,setRd]=useState<any>(baseRd);
  const [sip,setSip]=useState<any>(baseSip);

  useEffect(()=>{apiFetch<Portfolio[]>(endpoints.portfolios).then(data=>{setPortfolios(data); const id=data[0]?.id || ''; setInvestment((f:any)=>({...f,portfolio:id})); setGold((f:any)=>({...f,portfolio:id})); setFd((f:any)=>({...f,portfolio:id})); setRd((f:any)=>({...f,portfolio:id})); setSip((f:any)=>({...f,portfolio:id}));}).catch((err:any)=>setError(err.message));},[]);

  const tabs: {key:FormKind; label:string}[] = [
    {key:'STOCK', label:'Stock'}, {key:'MUTUAL_FUND', label:'Mutual Fund'}, {key:'GOLD', label:'Gold'}, {key:'FD', label:'FD'}, {key:'RD', label:'RD'}, {key:'SIP', label:'SIP'}, {key:'CASH', label:'Cash'},
  ];

  const activeEndpoint = useMemo(()=> kind==='GOLD'?endpoints.gold:kind==='FD'?endpoints.fd:kind==='RD'?endpoints.rd:kind==='SIP'?endpoints.sips:endpoints.investments,[kind]);
  const activePayload = useMemo(()=>{
    if(kind==='GOLD') return gold;
    if(kind==='FD') return fd;
    if(kind==='RD') return rd;
    if(kind==='SIP') return sip;
    if(kind==='CASH') return {...investment, asset_type:'CASH', name:investment.name || 'Cash Balance', current_value:investment.invested_amount};
    return {...investment, asset_type:kind};
  },[kind,investment,gold,fd,rd,sip]);

  async function submit(e:React.FormEvent){e.preventDefault(); setSaving(true); setError(''); try{await apiFetch(activeEndpoint,{method:'POST',body:JSON.stringify(activePayload)}); router.push('/dashboard');}catch(err:any){setError(err.message || 'Unable to save investment');}finally{setSaving(false);}}

  function Field({label, value, onChange, type='text'}:{label:string; value:any; onChange:(value:any)=>void; type?:string}){
    return <label className="space-y-2"><span className="text-sm font-bold">{label}</span><input type={type} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-900" value={value} onChange={e=>onChange(type==='number'?Number(e.target.value):e.target.value)}/></label>;
  }

  function PortfolioSelect({value,onChange}:{value:any; onChange:(value:number)=>void}){
    return <label className="space-y-2"><span className="text-sm font-bold">Portfolio</span><select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={value} onChange={e=>onChange(Number(e.target.value))}>{portfolios.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>;
  }

  return <Protected><div className="mx-auto max-w-5xl space-y-6"><div><p className="text-sm font-bold text-emerald-500">Add Investment</p><h1 className="text-3xl font-black">Create a new holding</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Add stocks, mutual funds, gold, FD, RD, SIP, or cash balance with clean tracking fields.</p></div><Card><div className="mb-6 flex flex-wrap gap-2">{tabs.map(t=><button key={t.key} type="button" onClick={()=>setKind(t.key)} className={`rounded-2xl px-4 py-2 text-sm font-black transition ${kind===t.key?'bg-slate-950 text-white dark:bg-white dark:text-slate-950':'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'}`}>{t.label}</button>)}</div>{error&&<p className="mb-4 rounded-2xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</p>}<form onSubmit={submit} className="grid gap-4 md:grid-cols-2">

    {(kind==='STOCK' || kind==='MUTUAL_FUND' || kind==='CASH') && <><PortfolioSelect value={investment.portfolio} onChange={v=>setInvestment({...investment,portfolio:v})}/><Field label="Investment name" value={investment.name} onChange={v=>setInvestment({...investment,name:v})}/>{kind!=='CASH'&&<Field label="Symbol" value={investment.symbol} onChange={v=>setInvestment({...investment,symbol:v})}/>} {kind==='STOCK'&&<><Field label="Quantity" type="number" value={investment.quantity} onChange={v=>setInvestment({...investment,quantity:v})}/><Field label="Buy price" type="number" value={investment.buy_price} onChange={v=>setInvestment({...investment,buy_price:v})}/><Field label="Current price" type="number" value={investment.current_price} onChange={v=>setInvestment({...investment,current_price:v})}/></>} {kind!=='STOCK'&&<><Field label="Invested amount" type="number" value={investment.invested_amount} onChange={v=>setInvestment({...investment,invested_amount:v})}/><Field label="Current value" type="number" value={investment.current_value} onChange={v=>setInvestment({...investment,current_value:v})}/></>}<Field label="Buy date" type="date" value={investment.buy_date} onChange={v=>setInvestment({...investment,buy_date:v})}/><Field label="Broker name" value={investment.broker_name} onChange={v=>setInvestment({...investment,broker_name:v})}/><Field label="Category" value={investment.category} onChange={v=>setInvestment({...investment,category:v})}/><Field label="Sector" value={investment.sector} onChange={v=>setInvestment({...investment,sector:v})}/><label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={investment.notes} onChange={e=>setInvestment({...investment,notes:e.target.value})}/></label></>}

    {kind==='GOLD' && <><PortfolioSelect value={gold.portfolio} onChange={v=>setGold({...gold,portfolio:v})}/><label className="space-y-2"><span className="text-sm font-bold">Gold Type</span><select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={gold.gold_type} onChange={e=>setGold({...gold,gold_type:e.target.value})}><option value="DIGITAL_GOLD">Digital Gold</option><option value="PHYSICAL_GOLD">Physical Gold</option></select></label><Field label="Gram" type="number" value={gold.gram} onChange={v=>setGold({...gold,gram:v})}/><Field label="Buy price per gram" type="number" value={gold.buy_price} onChange={v=>setGold({...gold,buy_price:v})}/><Field label="Current price per gram" type="number" value={gold.current_price} onChange={v=>setGold({...gold,current_price:v})}/><Field label="Buy date" type="date" value={gold.buy_date} onChange={v=>setGold({...gold,buy_date:v})}/><label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={gold.notes} onChange={e=>setGold({...gold,notes:e.target.value})}/></label></>}

    {kind==='FD' && <><PortfolioSelect value={fd.portfolio} onChange={v=>setFd({...fd,portfolio:v})}/><Field label="Bank name" value={fd.bank_name} onChange={v=>setFd({...fd,bank_name:v})}/><Field label="Principal amount" type="number" value={fd.principal_amount} onChange={v=>setFd({...fd,principal_amount:v})}/><Field label="Interest rate %" type="number" value={fd.interest_rate} onChange={v=>setFd({...fd,interest_rate:v})}/><Field label="Duration months" type="number" value={fd.duration_months} onChange={v=>setFd({...fd,duration_months:v})}/><Field label="Start date" type="date" value={fd.start_date} onChange={v=>setFd({...fd,start_date:v})}/><Field label="Maturity amount override optional" type="number" value={fd.maturity_amount} onChange={v=>setFd({...fd,maturity_amount:v})}/><label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={fd.notes} onChange={e=>setFd({...fd,notes:e.target.value})}/></label></>}

    {kind==='RD' && <><PortfolioSelect value={rd.portfolio} onChange={v=>setRd({...rd,portfolio:v})}/><Field label="Bank name" value={rd.bank_name} onChange={v=>setRd({...rd,bank_name:v})}/><Field label="Monthly deposit" type="number" value={rd.monthly_deposit} onChange={v=>setRd({...rd,monthly_deposit:v})}/><Field label="Interest rate %" type="number" value={rd.interest_rate} onChange={v=>setRd({...rd,interest_rate:v})}/><Field label="Duration months" type="number" value={rd.duration_months} onChange={v=>setRd({...rd,duration_months:v})}/><Field label="Start date" type="date" value={rd.start_date} onChange={v=>setRd({...rd,start_date:v})}/><Field label="Maturity amount override optional" type="number" value={rd.maturity_amount} onChange={v=>setRd({...rd,maturity_amount:v})}/><label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={rd.notes} onChange={e=>setRd({...rd,notes:e.target.value})}/></label></>}

    {kind==='SIP' && <><PortfolioSelect value={sip.portfolio} onChange={v=>setSip({...sip,portfolio:v})}/><Field label="Fund name" value={sip.fund_name} onChange={v=>setSip({...sip,fund_name:v})}/><Field label="Monthly SIP amount" type="number" value={sip.monthly_sip_amount} onChange={v=>setSip({...sip,monthly_sip_amount:v})}/><Field label="Expected return %" type="number" value={sip.expected_return} onChange={v=>setSip({...sip,expected_return:v})}/><Field label="Duration months" type="number" value={sip.duration_months} onChange={v=>setSip({...sip,duration_months:v})}/><Field label="Start date" type="date" value={sip.start_date} onChange={v=>setSip({...sip,start_date:v})}/><Field label="Total invested override optional" type="number" value={sip.total_invested} onChange={v=>setSip({...sip,total_invested:v})}/><Field label="Future value override optional" type="number" value={sip.estimated_future_value} onChange={v=>setSip({...sip,estimated_future_value:v})}/><label className="space-y-2 md:col-span-2"><span className="text-sm font-bold">Notes</span><textarea className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900" value={sip.notes} onChange={e=>setSip({...sip,notes:e.target.value})}/></label></>}

    <Button className="md:col-span-2" disabled={saving}>{saving?'Saving...':'Save Investment'}</Button></form></Card></div></Protected>;
}
