'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  KeyRound,
  Lock,
  PieChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
} from 'lucide-react';

import { Disclaimer } from '@/components/Disclaimer';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { useAuth } from '@/context/AuthContext';

const LINKEDIN_URL = 'https://www.linkedin.com/in/bhuvanesh07uchiha';

const features = [
  {
    icon: BarChart3,
    title: 'Portfolio Dashboard',
    text: 'Track total invested, current value, profit/loss and growth.',
  },
  {
    icon: PieChart,
    title: 'Asset Allocation',
    text: 'Visualize stocks, US stocks, options, mutual funds, gold, SIPs, FD, RD and cash.',
  },
  {
    icon: BellRing,
    title: 'Price Alerts',
    text: 'Create watchlist targets and get alert-style notifications.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Reports Export',
    text: 'Download portfolio reports as PDF, Excel or CSV.',
  },
];

const niftyData = [
  { year: '1996', price: 1000 },
  { year: '2000', price: 1500 },
  { year: '2004', price: 1900 },
  { year: '2008', price: 6200 },
  { year: '2009', price: 3000 },
  { year: '2014', price: 8100 },
  { year: '2017', price: 10500 },
  { year: '2020', price: 12000 },
  { year: '2021', price: 18000 },
  { year: '2022', price: 17000 },
  { year: '2023', price: 21700 },
  { year: '2024', price: 24000 },
  { year: '2025', price: 26000 },
  { year: '2026', price: 25500 },
];

function getErrorMessage(err: unknown) {
  if (err instanceof Error) {
    try {
      const parsed = JSON.parse(err.message);

      if (parsed.detail) return parsed.detail;
      if (parsed.non_field_errors) return parsed.non_field_errors[0];
      if (parsed.username) return parsed.username[0];
      if (parsed.password) return parsed.password[0];
      if (parsed.email) return parsed.email[0];

      return 'Something went wrong';
    } catch {
      return err.message || 'Something went wrong';
    }
  }

  return 'Something went wrong';
}

function GetStartedModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { signup } = useAuth();

  const [step, setStep] = useState<'choose' | 'signup'>('choose');
  const [form, setForm] = useState({
    username: '',
    password: '',
    full_name: '',
    email: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    if (!form.username.trim() || !form.password.trim()) {
      setError('Username and password are required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await signup({
        username: form.username.trim(),
        email: form.email.trim() || `${form.username.trim()}@iqs.local`,
        password: form.password,
        full_name: form.full_name.trim(),
      });

      router.push('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-[2rem] border p-8 shadow-2xl"
        style={{
          background: 'var(--card)',
          color: 'var(--foreground)',
          borderColor: 'var(--border-soft)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full text-zinc-400 transition hover:bg-yellow-50 dark:hover:bg-[#080808]"
        >
          ✕
        </button>

        {step === 'choose' && (
          <>
            <Logo />

            <h2 className="mt-6 text-2xl font-bold">Create your account</h2>

            <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
              Choose how you want to get started.
            </p>

            <div className="mt-6 space-y-3">
              <button
                onClick={() => setStep('signup')}
                className="flex w-full items-center gap-3 rounded-2xl border bg-transparent px-5 py-4 text-left font-bold transition hover:border-yellow-400 hover:shadow-[0_0_0_4px_rgba(250,204,21,.16)]"
                style={{
                  color: 'var(--foreground)',
                  borderColor: 'var(--border-soft)',
                }}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-yellow-400 text-black">
                  <User size={18} />
                </span>

                <span>
                  <span className="block text-sm font-bold">
                    Sign up with username
                  </span>

                  <span
                    className="block text-xs font-normal"
                    style={{ color: 'var(--muted)' }}
                  >
                    Pick a username &amp; password
                  </span>
                </span>

                <ArrowRight size={16} className="ml-auto text-zinc-400" />
              </button>
            </div>

            <p className="mt-6 text-center text-sm" style={{ color: 'var(--muted)' }}>
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-bold text-yellow-700 dark:text-yellow-300"
                onClick={onClose}
              >
                Login
              </Link>
            </p>
          </>
        )}

        {step === 'signup' && (
          <>
            <button
              onClick={() => setStep('choose')}
              className="mb-4 text-xs font-bold text-yellow-700 dark:text-yellow-300"
            >
              ← Back
            </button>

            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-400 text-black">
                <KeyRound size={20} />
              </span>

              <div>
                <h2 className="text-xl font-bold">Create account</h2>

                <p className="text-xs" style={{ color: 'var(--muted)' }}>
                  Your data syncs across all devices.
                </p>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-2xl border border-red-500/30 bg-red-50 p-3 text-sm font-semibold text-red-600 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            )}

            <div className="mt-5 space-y-3">
              <input
                className="input-ui"
                placeholder="Full name (optional)"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              />

              <input
                className="input-ui"
                placeholder="Username"
                value={form.username}
                autoCapitalize="none"
                onChange={(e) => setForm({ ...form, username: e.target.value })}
              />

              <input
                className="input-ui"
                placeholder="Email (optional)"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <input
                className="input-ui"
                placeholder="Password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />

              <Button className="w-full" disabled={loading} onClick={handleSignup}>
                {loading ? 'Creating account…' : 'Get Started'}
                <ArrowRight size={17} />
              </Button>
            </div>

            <div className="mt-5 space-y-2">
              <p className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                <CheckCircle2 size={14} className="text-yellow-500" />
                Your username &amp; password are stored securely
              </p>

              <p className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                <CheckCircle2 size={14} className="text-yellow-500" />
                Log in on any device with the same credentials
              </p>

              <p className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
                <CheckCircle2 size={14} className="text-yellow-500" />
                Free to use — no payment required
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function NiftyAllYearsChart() {
  const chart = useMemo(() => {
    const width = 460;
    const height = 210;
    const padding = 22;

    const max = Math.max(...niftyData.map((item) => item.price));
    const min = Math.min(...niftyData.map((item) => item.price));

    const points = niftyData
      .map((item, index) => {
        const x = padding + (index / (niftyData.length - 1)) * (width - padding * 2);
        const y =
          height -
          padding -
          ((item.price - min) / (max - min)) * (height - padding * 2);

        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

    return { width, height, points };
  }, []);

  return (
    <div
      className="mt-6 rounded-[1.5rem] border p-4"
      style={{
        background: 'var(--card)',
        color: 'var(--foreground)',
        borderColor: 'var(--border-soft)',
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-yellow-700 dark:text-yellow-300">
            NIFTY 50
          </p>

          <h3 className="mt-1 text-xl font-black">All-years price graph</h3>
        </div>

        <span
          className="rounded-full border px-3 py-1 text-xs font-bold"
          style={{
            color: 'var(--muted)',
            borderColor: 'var(--border-soft)',
          }}
        >
          1996–2026
        </span>
      </div>

      <svg
        viewBox={`0 0 ${chart.width} ${chart.height}`}
        className="mt-4 h-56 w-full overflow-visible"
        role="img"
        aria-label="NIFTY 50 all-years price graph"
      >
        <defs>
          <linearGradient id="nifty-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3].map((line) => (
          <line
            key={line}
            x1="22"
            x2="438"
            y1={28 + line * 44}
            y2={28 + line * 44}
            stroke="var(--border-soft)"
            strokeDasharray="5 5"
          />
        ))}

        <polyline
          points={`22,188 ${chart.points} 438,188`}
          fill="url(#nifty-fill)"
          stroke="none"
        />

        <polyline
          points={chart.points}
          fill="none"
          stroke="#facc15"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {niftyData.map((item, index) => {
          if (![0, 4, 7, 10, 13].includes(index)) return null;

          const [x, y] = chart.points.split(' ')[index].split(',').map(Number);

          return (
            <circle
              key={item.year}
              cx={x}
              cy={y}
              r="5"
              fill="#facc15"
              stroke="var(--card)"
              strokeWidth="3"
            />
          );
        })}

        <text x="22" y="205" fill="var(--muted)" className="text-[14px]">
          1996
        </text>

        <text x="382" y="205" fill="var(--muted)" className="text-[14px]">
          2026
        </text>
      </svg>

      <div className="grid grid-cols-3 gap-3">
        {[
          ['Index', 'NIFTY 50'],
          ['Range', 'All years'],
          ['Open', 'Screener'],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border p-3"
            style={{
              background: 'var(--card-muted)',
              borderColor: 'var(--border-soft)',
            }}
          >
            <p className="text-[11px] font-semibold" style={{ color: 'var(--muted)' }}>
              {label}
            </p>

            <p className="mt-1 text-sm font-black">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenerPreviewCard() {
  return (
    <div className="hidden lg:block">
      <div
        className="group animate-float rounded-[2rem] border p-5 shadow-2xl transition hover:-translate-y-2 hover:border-yellow-400 hover:shadow-yellow-500/20"
        style={{
          background: 'var(--card)',
          color: 'var(--foreground)',
          borderColor: 'var(--border-soft)',
        }}
      >
        <div
          className="rounded-[1.5rem] border p-6"
          style={{
            background: 'var(--card)',
            color: 'var(--foreground)',
            borderColor: 'var(--border-soft)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold text-yellow-800 dark:text-yellow-300"
                style={{
                  background: 'var(--card-muted)',
                  borderColor: 'var(--border-soft)',
                }}
              >
                <Activity size={14} />
                Screener Preview
              </div>

              <h2 className="mt-5 text-4xl font-bold tracking-tight">
                NIFTY 50
              </h2>

              <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
                All-years index trend with a direct Screener shortcut.
              </p>
            </div>

            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-400 text-black transition group-hover:rotate-12">
              <TrendingUp size={20} />
            </div>
          </div>

          <NiftyAllYearsChart />

          <Link
            href="https://www.screener.in/company/NIFTY/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-yellow-300 bg-yellow-400 px-4 py-3 text-sm font-black text-black transition hover:border-yellow-500 hover:bg-yellow-300"
          >
            Open NIFTY 50 in Screener
            <ExternalLink size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{
        background: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      {showModal && <GetStartedModal onClose={() => setShowModal(false)} />}

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            className="rounded-2xl px-4 py-2 text-sm font-bold transition hover:bg-yellow-50 dark:hover:bg-[#070707]"
            href="/login"
          >
            Login
          </Link>

          <button className="btn-primary text-sm" onClick={() => setShowModal(true)}>
            Get Started
          </button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold text-yellow-800 dark:text-yellow-300"
            style={{
              background: 'var(--card-muted)',
              borderColor: 'var(--border-soft)',
            }}
          >
            <Sparkles size={16} />
            Premium portfolio tracker
          </div>

          <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
            Track Your Investments{' '}
            <span className="gradient-text block">Smarter</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8" style={{ color: 'var(--muted)' }}>
            Manage Indian stocks, US stocks, options, mutual funds, gold, SIPs,
            FD, RD, and portfolio growth in one simple dashboard.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => setShowModal(true)} className="btn-primary">
              Get Started
              <ArrowRight size={18} />
            </button>

            <Link href="/dashboard" className="btn-secondary">
              View Demo
            </Link>
          </div>
        </div>

        <ScreenerPreviewCard />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Reveal key={feature.title}>
                <div className="premium-card h-full p-6 transition hover:-translate-y-1">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-yellow-100 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300">
                    <Icon />
                  </div>

                  <h3 className="font-bold">{feature.title}</h3>

                  <p className="mt-2 text-sm leading-6" style={{ color: 'var(--muted)' }}>
                    {feature.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-12 lg:grid-cols-3">
        <Reveal>
          <div className="premium-card p-8">
            <ShieldCheck className="text-yellow-600 dark:text-yellow-300" />

            <h3 className="mt-4 text-xl font-bold">
              Why choose this website?
            </h3>

            <p className="mt-3" style={{ color: 'var(--muted)' }}>
              Beginner-friendly tracking, professional analytics, clean reports
              and simple navigation for students and retail investors.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="premium-card p-8">
            <Lock className="text-yellow-600 dark:text-yellow-300" />

            <h3 className="mt-4 text-xl font-bold">Security</h3>

            <p className="mt-3" style={{ color: 'var(--muted)' }}>
              Uses Django authentication, JWT protection, owner-only APIs,
              environment variables and production CORS controls.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <Disclaimer />
        </Reveal>
      </section>

      <footer
        className="border-t px-6 py-10 text-center text-sm"
        style={{
          color: 'var(--muted)',
          borderColor: 'var(--border-soft)',
        }}
      >
        <span>Designed by Bhuvi 07</span>

        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-3 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 font-bold transition hover:border-yellow-400 hover:bg-yellow-50 dark:hover:bg-[#070707]"
          style={{
            color: 'var(--foreground)',
            borderColor: 'var(--border-soft)',
          }}
        >
          <span className="grid h-4 w-4 place-items-center rounded-sm bg-yellow-400 text-[10px] font-black text-black">
            in
          </span>
          LinkedIn Profile
        </a>
      </footer>
    </main>
  );
}