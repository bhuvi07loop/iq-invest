import clsx from 'clsx';
import React from 'react';

export function Button({
  className,
  variant = 'primary',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'primary' && 'bg-yellow-400 text-zinc-950 shadow-xl shadow-yellow-400/20 hover:bg-yellow-300',
        variant === 'secondary' && 'border border-yellow-200 bg-white text-zinc-950 hover:border-yellow-400 hover:bg-yellow-50 dark:border-zinc-800 dark:bg-black dark:text-white dark:hover:border-yellow-400 dark:hover:bg-[#070707]',
        variant === 'danger' && 'border border-red-500/60 bg-red-600 text-white shadow-lg shadow-red-600/15 hover:border-red-400 hover:bg-red-700 hover:shadow-red-500/35 dark:bg-red-950/45 dark:text-red-200 dark:hover:bg-red-950/70',
        className
      )}
      {...props}
    />
  );
}
