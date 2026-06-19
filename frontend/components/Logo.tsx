import { APP_NAME } from '@/lib/constants';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-yellow-400 font-bold text-zinc-950 shadow-lg shadow-yellow-400/20 dark:bg-yellow-300">
        IQ
      </div>
      <div>
        <p className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">{APP_NAME}</p>
        <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Portfolio Tracking</p>
      </div>
    </div>
  );
}
