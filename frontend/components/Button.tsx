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
        'rounded-2xl px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'primary' && 'bg-yellow-400 text-zinc-950 shadow-xl shadow-yellow-400/20 hover:bg-yellow-300',
        variant === 'secondary' && 'border border-yellow-200 bg-white text-zinc-950 hover:bg-yellow-50 dark:border-zinc-700 dark:bg-black dark:text-white dark:hover:bg-zinc-900',
        variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700',
        className
      )}
      {...props}
    />
  );
}
