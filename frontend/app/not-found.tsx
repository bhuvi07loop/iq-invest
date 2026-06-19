import Link from 'next/link';
import { Logo } from '@/components/Logo';

export default function NotFound(){
  return <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6 dark:bg-slate-950"><div className="max-w-lg text-center"><div className="mb-8 flex justify-center"><Logo /></div><p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-500">404 Error</p><h1 className="mt-4 text-5xl font-black tracking-tight">Page not found</h1><p className="mt-4 text-slate-500 dark:text-slate-400">The page you are looking for does not exist or may have been moved.</p><Link href="/dashboard" className="mt-8 inline-flex rounded-2xl bg-slate-950 px-6 py-3 text-sm font-black text-white dark:bg-white dark:text-slate-950">Go to Dashboard</Link></div></main>;
}
