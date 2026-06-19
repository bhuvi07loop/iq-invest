import Link from 'next/link';
import { Activity, ArrowRight, BarChart3, BellRing, ExternalLink, FileSpreadsheet, Lock, PieChart, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { Disclaimer } from '@/components/Disclaimer';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Reveal } from '@/components/Reveal';

const features = [
  { icon: BarChart3, title: 'Portfolio Dashboard', text: 'Track total invested, current value, profit/loss and growth.' },
  { icon: PieChart, title: 'Asset Allocation', text: 'Visualize stocks, mutual funds, gold, SIPs, FD, RD and cash.' },
  { icon: BellRing, title: 'Price Alerts', text: 'Create watchlist targets and get alert-style notifications.' },
  { icon: FileSpreadsheet, title: 'Reports Export', text: 'Download portfolio reports as PDF, Excel or CSV.' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link className="rounded-2xl px-4 py-2 text-sm font-bold transition hover:bg-yellow-100 dark:hover:bg-zinc-900" href="/login">Login</Link>
          <Link className="btn-primary text-sm" href="/signup">Get Started</Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-sm font-bold text-yellow-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-yellow-300">
            <Sparkles size={16} /> Premium portfolio tracker
          </div>
          <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
            Track Your Investments <span className="gradient-text">Smarter</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            Manage stocks, mutual funds, gold, SIPs, FD, RD, and portfolio growth in one simple dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup" className="btn-primary">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="/dashboard" className="btn-secondary">
              View Demo
            </Link>
          </div>
        </div>

        <a
          href="https://www.screener.in/company/NIFTY/"
          target="_blank"
          rel="noopener noreferrer"
          className="group animate-float block rounded-[2rem] border border-yellow-200 bg-white p-5 shadow-2xl shadow-yellow-500/10 transition hover:-translate-y-2 hover:border-yellow-400 hover:shadow-yellow-500/20 dark:border-zinc-800 dark:bg-black dark:shadow-black/40 dark:hover:border-yellow-400"
          aria-label="Open NIFTY 50 on Screener"
        >
          <div className="rounded-[1.5rem] border border-yellow-100 bg-gradient-to-br from-yellow-50 via-white to-white p-6 text-zinc-950 dark:border-zinc-800 dark:from-zinc-950 dark:via-black dark:to-black dark:text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-black px-3 py-1 text-xs font-bold text-yellow-300 dark:bg-yellow-300 dark:text-black">
                  <Activity size={14} /> Screener Preview
                </div>
                <h2 className="mt-5 text-4xl font-bold tracking-tight">NIFTY 50</h2>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Live market view and index fundamentals</p>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-400 text-black transition group-hover:rotate-12">
                <ExternalLink size={20} />
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-yellow-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">Index snapshot</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700 dark:bg-green-500/10 dark:text-green-300">
                  <TrendingUp size={14} /> Live
                </span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  ['Index', 'NIFTY'],
                  ['Stocks', '50'],
                  ['Source', 'Screener'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-yellow-50 p-4 dark:bg-zinc-900">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{label}</p>
                    <p className="mt-1 font-bold">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {['Reliance', 'HDFC Bank', 'ICICI Bank', 'Infosys'].map((stock) => (
                <div key={stock} className="rounded-2xl border border-yellow-100 bg-yellow-50 px-4 py-3 text-sm font-semibold dark:border-zinc-800 dark:bg-zinc-950">
                  {stock}
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm font-semibold text-yellow-700 dark:text-yellow-300">
              Click to open Screener NIFTY 50 page →
            </p>
          </div>
        </a>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title}>
                <div className="premium-card h-full p-6 transition hover:-translate-y-1">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-yellow-100 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300"><Icon /></div>
                  <h3 className="font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{feature.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-12 lg:grid-cols-3">
        <Reveal><div className="premium-card p-8"><ShieldCheck className="text-yellow-600 dark:text-yellow-300" /><h3 className="mt-4 text-xl font-bold">Why choose this website?</h3><p className="mt-3 text-zinc-600 dark:text-zinc-400">Beginner-friendly tracking, professional analytics, clean reports and simple navigation for students and retail investors.</p></div></Reveal>
        <Reveal><div className="premium-card p-8"><Lock className="text-zinc-900 dark:text-yellow-300" /><h3 className="mt-4 text-xl font-bold">Security</h3><p className="mt-3 text-zinc-600 dark:text-zinc-400">Uses Django authentication, JWT protection, owner-only APIs, environment variables and production CORS controls.</p></div></Reveal>
        <Reveal><Disclaimer /></Reveal>
      </section>
<footer className="border-t border-[var(--border)] py-10 text-center">
  <p className="text-sm text-[var(--muted)]">
    Designed by{" "}
    <a
      href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-yellow-600 transition hover:text-yellow-500 dark:text-yellow-400"
    >
      Bhuvi 07
    </a>
  </p>

  <a
    href="https://www.linkedin.com/in/bhuvanesh07uchiha/"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-3 inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-100 px-5 py-2 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-yellow-300 dark:border-yellow-500 dark:bg-black dark:text-yellow-400 dark:hover:bg-zinc-900"
  >
    <span className="grid h-6 w-6 place-items-center rounded-md bg-[#0A66C2] text-xs font-black text-white">
      in
    </span>
    Connect on LinkedIn
  </a>
</footer>
    </main>
  );
}
