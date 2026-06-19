'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { InvestmentTable } from '@/components/InvestmentTable';
import { Protected } from '@/components/Protected';
import { apiFetch, endpoints } from '@/lib/api';
import { PortfolioSummary } from '@/lib/types';
export default function PortfolioPage(){const[summary,setSummary]=useState<PortfolioSummary|null>(null);useEffect(()=>{apiFetch<PortfolioSummary>(endpoints.summary).then(setSummary)},[]);return <Protected><div className="space-y-6"><div><p className="text-sm font-bold text-emerald-500">Portfolio Details</p><h1 className="text-3xl font-black">All Holdings</h1></div><Card><p className="text-slate-500">Track buy price, current price, quantity, buy date, notes and profit/loss for each investment.</p></Card><InvestmentTable rows={summary?.stock_wise_profit_loss_table || []}/></div></Protected>}
