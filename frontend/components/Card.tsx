import clsx from 'clsx';

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx('premium-card p-6', className)}>{children}</div>;
}
