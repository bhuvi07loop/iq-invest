'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';
type ActiveTheme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  activeTheme: ActiveTheme;
  toggleTheme: () => void;
  setThemeMode: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ActiveTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(mode: Theme, systemTheme: ActiveTheme) {
  const active = mode === 'system' ? systemTheme : mode;
  document.documentElement.classList.toggle('dark', active === 'dark');
  return active;
}

export function CustomThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [systemTheme, setSystemTheme] = useState<ActiveTheme>('dark');
  const activeTheme = theme === 'system' ? systemTheme : theme;

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('iqs-theme') as Theme | null;
    const initialSystemTheme = getSystemTheme();
    setSystemTheme(initialSystemTheme);
    if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system') {
      setTheme(savedTheme);
      applyTheme(savedTheme, initialSystemTheme);
    } else {
      applyTheme('dark', initialSystemTheme);
    }

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemTheme(getSystemTheme());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    applyTheme(theme, systemTheme);
    window.localStorage.setItem('iqs-theme', theme);
  }, [theme, systemTheme]);

  const value = useMemo(() => ({
    theme,
    activeTheme,
    toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark'),
    setThemeMode: setTheme,
  }), [theme, activeTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useThemeMode must be used inside CustomThemeProvider');
  return context;
}
