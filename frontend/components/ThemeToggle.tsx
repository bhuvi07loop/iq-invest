'use client';

import { Moon, Sun } from 'lucide-react';
import { useThemeMode } from '@/context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeMode();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid h-11 w-11 place-items-center rounded-2xl border border-yellow-200 bg-white text-zinc-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-100 dark:border-zinc-700 dark:bg-black dark:text-yellow-300 dark:hover:bg-zinc-900"
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
