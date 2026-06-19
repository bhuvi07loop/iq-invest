'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export function Protected({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(()=>{ if(!loading && !user) router.push('/login'); },[loading,user,router]);
  if (loading) return <div className="p-10 text-center text-slate-500">Loading IQ's Invest...</div>;
  if (!user) return null;
  return <>{children}</>;
}
