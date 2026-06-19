'use client';

import type { FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowRight, CheckCircle2, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/context/AuthContext';

function getLoginErrorMessage(err: unknown) {
  if (err instanceof Error) {
    try {
      const parsed = JSON.parse(err.message);

      if (parsed.non_field_errors) {
        return parsed.non_field_errors[0] || 'Invalid username or password';
      }

      if (parsed.detail) return parsed.detail;
      if (parsed.username) return parsed.username[0];
      if (parsed.password) return parsed.password[0];

      return 'Invalid username or password';
    } catch {
      return err.message || 'Login failed';
    }
  }

  return 'Login failed';
}

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await login(username.trim(), password);
      router.push('/dashboard');
    } catch (err) {
      setError(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between pb-8">
        <Logo />

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-yellow-300 bg-yellow-400 px-4 py-3 text-sm font-bold text-black shadow-lg shadow-yellow-400/20 transition hover:-translate-y-0.5 hover:bg-yellow-300"
          >
            <LayoutDashboard size={17} />
            Dashboard
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[34px] border border-yellow-200 bg-white shadow-2xl md:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-yellow-300 via-yellow-100 to-white p-12 text-zinc-950 md:flex md:flex-col md:justify-center">
          <p className="mb-4 inline-flex w-fit rounded-full border border-yellow-500 bg-white px-4 py-2 text-sm font-bold text-yellow-800">
            Welcome back
          </p>

          <h2 className="text-4xl font-bold leading-tight text-zinc-950">
            Continue your portfolio tracking.
          </h2>

          <p className="mt-5 text-lg leading-8 text-zinc-700">
            Open your dashboard, add investments, view analytics, export reports and track your goals.
          </p>

          <div className="mt-8 space-y-3 text-sm font-bold text-zinc-900">
            <p className="flex items-center gap-2">
              <CheckCircle2 size={18} /> Your data syncs across all devices
            </p>

            <p className="flex items-center gap-2">
              <CheckCircle2 size={18} /> Personal portfolio data only
            </p>

            <p className="flex items-center gap-2">
              <CheckCircle2 size={18} /> Free to use — no payment needed
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 text-zinc-950 md:p-12"
        >
          <Logo />

          <h1 className="mt-8 text-3xl font-bold text-zinc-950">
            Login
          </h1>

          <p className="mt-2 text-sm text-zinc-600">
            Enter your username and password to continue.
          </p>

          {error && (
            <p className="mt-4 rounded-2xl border border-red-500/30 bg-red-50 p-3 text-sm font-semibold text-red-600">
              {error}
            </p>
          )}

          <div className="mt-6 space-y-4">
            <input
              className="w-full rounded-2xl border border-yellow-200 bg-white px-5 py-4 text-zinc-950 outline-none transition placeholder:text-zinc-500 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-300/20"
              placeholder="Username"
              type="text"
              autoCapitalize="none"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              className="w-full rounded-2xl border border-yellow-200 bg-white px-5 py-4 text-zinc-950 outline-none transition placeholder:text-zinc-500 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-300/20"
              placeholder="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Link
              href="/forgot-password"
              className="block text-right text-sm font-bold text-yellow-700"
            >
              Forgot password?
            </Link>

            <Button className="w-full" disabled={loading}>
              {loading ? 'Logging in…' : 'Login'}
              <ArrowRight size={17} />
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-zinc-600">
            New here?{' '}
            <Link
              className="font-bold text-yellow-700"
              href="/"
            >
              Get Started
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}