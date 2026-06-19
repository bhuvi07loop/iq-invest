'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Bell, Home, LogOut, PieChart, PlusCircle, Settings, UserRound, WalletCards } from 'lucide-react';
import clsx from 'clsx';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { useAuth } from '@/context/AuthContext';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/investments/add', label: 'Add Investment', icon: PlusCircle },
  { href: '/portfolio', label: 'Portfolio', icon: WalletCards },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/reports', label: 'Reports', icon: PieChart },
  { href: '/profile', label: 'Profile', icon: UserRound },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { logout, profile } = useAuth();
  const isMarketing = ['/', '/login', '/signup', '/forgot-password', '/reset-password'].includes(pathname);
  if (isMarketing) return <>{children}</>;

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-40 border-b border-yellow-100 bg-white/92 backdrop-blur-xl dark:border-zinc-900 dark:bg-black/92">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <Logo />
            <div className="hidden border-l border-yellow-100 pl-4 dark:border-zinc-900 lg:block">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Welcome back</p>
              <h1 className="truncate text-lg font-bold">{profile?.full_name || 'Investor'}</h1>
            </div>
          </div>

          <nav className="hidden flex-1 items-center justify-center gap-2 lg:flex">
            {links.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={clsx(
                    'inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-sm font-bold transition',
                    active
                      ? 'border-yellow-400 bg-yellow-400 text-zinc-950 shadow-lg shadow-yellow-400/20'
                      : 'border-transparent text-zinc-600 hover:border-yellow-300 hover:bg-yellow-50 dark:text-zinc-300 dark:hover:border-yellow-400 dark:hover:bg-[#070707]'
                  )}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link href="/notifications" className="grid h-11 w-11 place-items-center rounded-2xl border border-yellow-100 bg-white transition hover:border-yellow-400 hover:bg-yellow-50 dark:border-zinc-800 dark:bg-black dark:hover:border-yellow-400 dark:hover:bg-[#070707]">
              <Bell size={18} />
            </Link>
            <button onClick={logout} className="hidden items-center gap-2 rounded-2xl border border-red-500/50 bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/10 transition hover:border-red-400 hover:bg-red-700 hover:shadow-red-500/35 dark:bg-red-950/45 dark:text-red-200 dark:hover:bg-red-950/70 lg:inline-flex">
              <LogOut size={17} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-24 pt-5 lg:px-6 lg:pb-10">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-yellow-100 bg-white/94 px-2 py-2 backdrop-blur-xl dark:border-zinc-900 dark:bg-black/94 lg:hidden">
        {links.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={clsx('flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-bold', active ? 'bg-yellow-400 text-zinc-950' : 'text-zinc-500 dark:text-zinc-300')}>
              <Icon size={19} />
              {item.label.split(' ')[0]}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
