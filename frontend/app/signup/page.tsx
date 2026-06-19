'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/context/AuthContext';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', full_name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.username.trim() || !form.password.trim()) {
      setError('Username and password are required.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await signup({
        ...form,
        email: form.email || `${form.username}@iqs.local`,
      });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between pb-8">
        <Logo />
        <ThemeToggle />
      </div>
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[34px] border border-yellow-100 bg-white shadow-2xl dark:border-zinc-800 dark:bg-black md:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-yellow-300 via-yellow-100 to-white p-12 text-zinc-950 md:flex md:flex-col md:justify-center">
          <p className="mb-4 inline-flex w-fit rounded-full border border-yellow-500 bg-white px-4 py-2 text-sm font-bold text-yellow-800">New investor setup</p>
          <h2 className="text-4xl font-bold leading-tight">Start building your investment journey.</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-700">Track stocks, SIPs, gold, FD, RD, profit/loss, reports and portfolio growth in one premium dashboard.</p>
          <div className="mt-8 space-y-3 text-sm font-bold text-zinc-800">
            <p className="flex items-center gap-2"><CheckCircle2 size={18} /> Pick a username — log in on any device</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={18} /> All your data syncs automatically</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={18} /> Free to use — no payment required</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12">
          <Logo />
          <h1 className="mt-8 text-3xl font-bold">Create account</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Pick a username and password — that's it. You can log in on any phone or device with the same credentials.
          </p>
          {error && <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">{error}</p>}
          <div className="mt-6 space-y-4">
            <input className="input-ui" placeholder="Full name (optional)" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            <input
              className="input-ui"
              placeholder="Username"
              autoCapitalize="none"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <input className="input-ui" placeholder="Email (optional)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input className="input-ui" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <Button className="w-full" disabled={loading}>
              {loading ? 'Creating account…' : 'Create Account'} <ArrowRight size={17} />
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Already have an account? <Link className="font-bold text-yellow-700 dark:text-yellow-300" href="/login">Login</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
