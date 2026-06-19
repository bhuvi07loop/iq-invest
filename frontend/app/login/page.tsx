'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(username, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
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
          <p className="mb-4 inline-flex w-fit rounded-full bg-black px-4 py-2 text-sm font-bold text-yellow-300">Welcome back</p>
          <h2 className="text-4xl font-bold leading-tight">Continue your portfolio tracking.</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-700">Open your dashboard, add investments, view analytics, export reports and track your goals.</p>
          <div className="mt-8 space-y-3 text-sm font-bold text-zinc-800">
            <p className="flex items-center gap-2"><CheckCircle2 size={18} /> Secure Django login</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={18} /> Personal portfolio data only</p>
            <p className="flex items-center gap-2"><CheckCircle2 size={18} /> Light and black themes</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12">
          <Logo />
          <h1 className="mt-8 text-3xl font-bold">Login</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Continue tracking your portfolio.</p>
          {error && <p className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-300">{error}</p>}
          <div className="mt-6 space-y-4">
            <input className="input-ui" placeholder="Username or email" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input className="input-ui" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Link href="/forgot-password" className="block text-right text-sm font-bold text-yellow-700 dark:text-yellow-300">Forgot password?</Link>
            <Button className="w-full" disabled={loading}>{loading ? 'Logging in...' : 'Login'} <ArrowRight size={17} /></Button>
          </div>
          <div className="my-5 text-center text-xs text-zinc-400">or</div>
          <GoogleLogin onSuccess={async (res) => { if (res.credential) { await googleLogin(res.credential); router.push('/dashboard'); } }} onError={() => setError('Google login failed')} />
          <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">New here? <Link className="font-bold text-yellow-700 dark:text-yellow-300" href="/signup">Create account</Link></p>
        </form>
      </div>
    </main>
  );
}
