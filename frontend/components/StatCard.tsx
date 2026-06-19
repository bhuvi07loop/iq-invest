import clsx from 'clsx';
import { currency, signedCurrency } from '@/lib/format';

export function StatCard({ label, value, trend, tone = 'neutral' }: { label: string; value: number; trend?: string | number; tone?: 'profit' | 'loss' | 'neutral' }) {
  return (
    <div className="premium-card p-5 transition hover:-translate-y-1 hover:shadow-xl">
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{label}</p>
      <p className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
        {tone === 'profit' || tone === 'loss' ? signedCurrency(value) : currency(value)}
      </p>
      {trend !== undefined && (
        <p className={clsx('mt-2 text-xs font-bold', tone === 'profit' && 'text-green-600 dark:text-green-400', tone === 'loss' && 'text-red-600 dark:text-red-400', tone === 'neutral' && 'text-zinc-500 dark:text-zinc-400')}>
          {trend}
        </p>
      )}
    </div>
  );
}
