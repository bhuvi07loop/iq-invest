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
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-yellow-100 bg-white/88 p-6 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/90 lg:block">
        <Logo />
        <nav className="mt-10 space-y-2">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition',
                  active
                    ? 'bg-yellow-400 text-zinc-950 shadow-lg shadow-yellow-400/20'
                    : 'text-zinc-600 hover:bg-yellow-50 dark:text-zinc-300 dark:hover:bg-zinc-900'
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-6 right-6 flex items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 dark:bg-red-950/35 dark:text-red-300">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <main className="pb-24 lg:ml-72 lg:pb-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-yellow-100 bg-white/80 px-5 py-4 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/82 lg:px-8">
          <div className="lg:hidden"><Logo /></div>
          <div className="hidden lg:block">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Welcome back</p>
            <h1 className="text-xl font-bold">{profile?.full_name || 'Investor'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/notifications" className="rounded-2xl border border-yellow-100 bg-white p-3 transition hover:bg-yellow-50 dark:border-zinc-800 dark:bg-black dark:hover:bg-zinc-900">
              <Bell size={18} />
            </Link>
            <button onClick={logout} className="hidden rounded-2xl border border-yellow-100 bg-white px-4 py-3 text-sm font-bold transition hover:bg-yellow-50 dark:border-zinc-800 dark:bg-black dark:hover:bg-zinc-900 lg:block">
              Logout
            </button>
          </div>
        </header>
        <div className="p-5 lg:p-8">{children}</div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-yellow-100 bg-white/92 px-2 py-2 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/92 lg:hidden">
        {links.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={clsx('flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-bold', active ? 'text-yellow-600 dark:text-yellow-300' : 'text-zinc-500')}>
              <Icon size={19} />
              {item.label.split(' ')[0]}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
