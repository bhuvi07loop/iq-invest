import { APP_NAME } from '@/lib/constants';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-yellow-400 font-bold text-black shadow-lg shadow-yellow-400/20">
        IQ
      </div>

      <div>
        <p
          className="text-base font-bold tracking-tight"
          style={{ color: 'var(--foreground)' }}
        >
          {APP_NAME}
        </p>

        <p
          className="text-[11px] font-medium"
          style={{ color: 'var(--muted)' }}
        >
          Portfolio Tracking
        </p>
      </div>
    </div>
  );
}