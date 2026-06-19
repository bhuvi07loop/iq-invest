'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch, clearTokens, endpoints, setTokens } from '@/lib/api';

type SignupPayload = {
  username: string;
  email: string;
  password: string;
  full_name?: string;
};

type AuthContextValue = {
  user: any;
  profile: any;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  logout: () => void;
  refreshMe: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function refreshMe() {
    try {
      const data = await apiFetch<any>(endpoints.me);
      setUser(data.user);
      setProfile(data.profile);
    } catch {
      clearTokens();
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(username: string, password: string) {
    const data = await apiFetch<any>(endpoints.login, {
      method: 'POST',
      auth: false,
      body: JSON.stringify({ username, password }),
    });

    setTokens(data.access, data.refresh);
    setUser(data.user);
    setProfile(data.profile);
  }

  async function signup(payload: SignupPayload) {
    clearTokens();

    const data = await apiFetch<any>(endpoints.register, {
      method: 'POST',
      auth: false,
      body: JSON.stringify(payload),
    });

    setTokens(data.access, data.refresh);
    setUser(data.user);
    setProfile(data.profile);
  }

  function logout() {
    if (window.confirm("Are you sure you want to logout from IQ's Invest?")) {
      clearTokens();
      setUser(null);
      setProfile(null);

      // after logout go to first screener/dashboard page
      window.location.replace('/');
    }
  }

  useEffect(() => {
    refreshMe();
  }, []);

  const value = useMemo(
    () => ({ user, profile, loading, login, signup, logout, refreshMe }),
    [user, profile, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return ctx;
}