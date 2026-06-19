import { DISCLAIMER } from '@/lib/constants';
export function Disclaimer({ compact=false }: { compact?: boolean }) {
  return <div className={`rounded-2xl border border-amber-300/40 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100 ${compact ? 'py-3' : ''}`}><strong>Disclaimer:</strong> {DISCLAIMER}</div>;
}
