'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { DashboardCharts } from '@/components/Charts';
import { Disclaimer } from '@/components/Disclaimer';
import { InvestmentTable } from '@/components/InvestmentTable';
import { Protected } from '@/components/Protected';
import { Reveal } from '@/components/Reveal';
import { StatCard } from '@/components/StatCard';
import { apiFetch, endpoints } from '@/lib/api';
import { PortfolioSummary } from '@/lib/types';
import { pct } from '@/lib/format';

export default function DashboardPage() {
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch<PortfolioSummary>(endpoints.summary).then(setSummary).catch((err) => setError(err.message));
  }, []);

  return (
    <Protected>
      <div className="space-y-8">
        <Reveal className="is-visible">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-bold text-yellow-700 dark:text-yellow-300">Professional Dashboard</p>
              <h1 className="text-3xl font-bold tracking-tight">Investment Overview</h1>
              <p className="mt-2 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">Your dashboard sections now reveal smoothly as you scroll.</p>
            </div>
            <Link href="/investments/add" className="btn-primary text-sm">
              <Plus size={18} /> Add Investment
            </Link>
          </div>
        </Reveal>

        {error && <div className="rounded-2xl bg-red-50 p-4 text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</div>}

        {!summary ? (
          <div className="text-zinc-500">Loading dashboard...</div>
        ) : (
          <>
            <Reveal>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total Invested" value={summary.total_invested} />
                <StatCard label="Current Value" value={summary.current_value} />
                <StatCard label="Total Profit/Loss" value={summary.profit_loss} tone={summary.profit_loss >= 0 ? 'profit' : 'loss'} trend={pct(summary.profit_loss_percentage)} />
                <StatCard label="Today Gain/Loss" value={summary.today_gain_loss} tone={summary.today_gain_loss >= 0 ? 'profit' : 'loss'} trend="Manual/live API dependent" />
              </div>
            </Reveal>

            <Reveal>
              <DashboardCharts summary={summary} />
            </Reveal>

            <Reveal>
              <div>
                <h2 className="mb-4 text-xl font-bold">All Investments</h2>
                <InvestmentTable rows={summary.stock_wise_profit_loss_table} />
              </div>
            </Reveal>

            <Reveal>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="premium-card p-6">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Risk Score</p>
                  <p className="mt-2 text-4xl font-bold">{summary.risk_score}/100</p>
                </div>
                <div className="premium-card p-6">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Diversification</p>
                  <p className="mt-2 text-4xl font-bold">{summary.diversification_score}/100</p>
                </div>
                <Disclaimer compact />
              </div>
            </Reveal>
          </>
        )}
      </div>
    </Protected>
  );
}
