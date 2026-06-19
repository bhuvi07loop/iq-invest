import clsx from 'clsx';
import { SummaryRow } from '@/lib/types';
import { currency, pct, signedCurrency } from '@/lib/format';

export function InvestmentTable({ rows }: { rows: SummaryRow[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-sm dark:border-zinc-800 dark:bg-black">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-yellow-50 text-xs uppercase text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
            <tr>
              <th className="px-5 py-4">Asset</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Symbol</th>
              <th className="px-5 py-4">Invested</th>
              <th className="px-5 py-4">Current</th>
              <th className="px-5 py-4">P/L</th>
              <th className="px-5 py-4">P/L %</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-yellow-100 dark:divide-zinc-800">
            {rows.map((row) => {
              const profit = row.profit_loss >= 0;
              return (
                <tr key={`${row.type}-${row.id}`} className="hover:bg-yellow-50/60 dark:hover:bg-zinc-950">
                  <td className="px-5 py-4 font-bold">{row.name}</td>
                  <td className="px-5 py-4">{row.type}</td>
                  <td className="px-5 py-4">{row.symbol || '-'}</td>
                  <td className="px-5 py-4">{currency(row.invested)}</td>
                  <td className="px-5 py-4">{currency(row.current_value)}</td>
                  <td className={clsx('px-5 py-4 font-bold', profit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>{signedCurrency(row.profit_loss)}</td>
                  <td className={clsx('px-5 py-4 font-bold', profit ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>{pct(row.profit_loss_percentage)}</td>
                </tr>
              );
            })}
            {!rows.length && <tr><td colSpan={7} className="px-5 py-10 text-center text-zinc-500">No investments yet. Add your first investment.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
