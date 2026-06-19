'use client';
import { useEffect, useState } from 'react';
import { DashboardCharts } from '@/components/Charts';
import { Card } from '@/components/Card';
import { Protected } from '@/components/Protected';
import { apiFetch, endpoints } from '@/lib/api';
import { PortfolioSummary } from '@/lib/types';
export default function AnalyticsPage(){const[summary,setSummary]=useState<PortfolioSummary|null>(null);useEffect(()=>{apiFetch<PortfolioSummary>(endpoints.summary).then(setSummary)},[]);return <Protected><div className="space-y-6"><div><p className="text-sm font-bold text-emerald-500">Analytics</p><h1 className="text-3xl font-black">Portfolio Intelligence</h1></div>{summary&&<DashboardCharts summary={summary}/>}<div className="grid gap-6 md:grid-cols-2"><Card><p className="text-sm text-slate-500">Risk Score</p><p className="mt-2 text-5xl font-black">{summary?.risk_score ?? 0}/100</p><p className="mt-3 text-sm text-slate-500">Educational heuristic based on concentration and equity exposure.</p></Card><Card><p className="text-sm text-slate-500">Diversification Score</p><p className="mt-2 text-5xl font-black">{summary?.diversification_score ?? 0}/100</p><p className="mt-3 text-sm text-slate-500">Higher score means more asset and sector variety.</p></Card></div></div></Protected>}
