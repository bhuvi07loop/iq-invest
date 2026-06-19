'use client';

import { useEffect, useState } from 'react';
import { Bell, Mail, Moon, Phone, Save, Shield, Sun, UserRound } from 'lucide-react';
import { Protected } from '@/components/Protected';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Disclaimer } from '@/components/Disclaimer';
import { apiFetch, endpoints } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useThemeMode } from '@/context/ThemeContext';

type ThemeChoice = 'light' | 'dark' | 'system';

export default function SettingsPage() {
  const { profile, refreshMe } = useAuth();
  const { setThemeMode } = useThemeMode();
  const [form, setForm] = useState({
    theme: 'dark' as ThemeChoice,
    email_notifications: true,
    price_alerts: true,
    default_currency: 'INR',
    risk_type: 'MODERATE',
    phone: '',
    bio: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!profile) return;
    const nextTheme = (profile.theme || 'dark').toLowerCase() as ThemeChoice;
    setForm({
      theme: nextTheme,
      email_notifications: !!profile.email_notifications,
      price_alerts: !!profile.price_alerts,
      default_currency: profile.default_currency || 'INR',
      risk_type: profile.risk_type || 'MODERATE',
      phone: profile.phone || '',
      bio: profile.bio || '',
    });
    setThemeMode(nextTheme);
  }, [profile, setThemeMode]);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setMessage('');
    const next = { ...form, [key]: value };
    setForm(next);
    if (key === 'theme') setThemeMode(value as ThemeChoice);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    await apiFetch(endpoints.me, { method: 'PATCH', body: JSON.stringify(form) });
    await refreshMe();
    setMessage('Settings saved.');
  }

  return (
    <Protected>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-bold text-yellow-700 dark:text-yellow-300">Settings</p>
          <h1 className="text-3xl font-black tracking-tight">Customize IQ&apos;s Invest</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Theme, alerts, profile preference and default currency are now in one clean panel.</p>
        </div>

        <Card>
          <form onSubmit={submit} className="space-y-7">
            {message && <div className="rounded-2xl bg-yellow-50 p-3 text-sm font-bold text-yellow-800 dark:bg-yellow-400/10 dark:text-yellow-300">{message}</div>}

            <section>
              <h2 className="text-lg font-black">Theme</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                {[
                  { key: 'light' as ThemeChoice, label: 'Light', icon: Sun },
                  { key: 'dark' as ThemeChoice, label: 'Dark', icon: Moon },
                  { key: 'system' as ThemeChoice, label: 'System', icon: Sun },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = form.theme === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => update('theme', item.key)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left font-black transition ${active ? 'border-yellow-400 bg-yellow-400 text-zinc-950 shadow-lg shadow-yellow-400/20' : 'border-yellow-100 bg-white text-zinc-700 hover:border-yellow-400 hover:bg-yellow-50 dark:border-zinc-800 dark:bg-black dark:text-zinc-300 dark:hover:border-yellow-400 dark:hover:bg-[#070707]'}`}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-black">Notifications</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <label className="flex items-center gap-3 rounded-2xl border border-yellow-100 bg-white p-4 font-bold dark:border-zinc-800 dark:bg-black">
                  <input type="checkbox" checked={form.email_notifications} onChange={(e) => update('email_notifications', e.target.checked)} />
                  <Mail size={18} className="text-yellow-600 dark:text-yellow-300" /> Email notifications
                </label>
                <label className="flex items-center gap-3 rounded-2xl border border-yellow-100 bg-white p-4 font-bold dark:border-zinc-800 dark:bg-black">
                  <input type="checkbox" checked={form.price_alerts} onChange={(e) => update('price_alerts', e.target.checked)} />
                  <Bell size={18} className="text-yellow-600 dark:text-yellow-300" /> Price alert notifications
                </label>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-black">More settings</h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-bold">
                  Default currency
                  <input value={form.default_currency} onChange={(e) => update('default_currency', e.target.value.toUpperCase())} className="input-ui" placeholder="INR" />
                </label>
                <label className="space-y-2 text-sm font-bold">
                  Risk type
                  <select value={form.risk_type} onChange={(e) => update('risk_type', e.target.value)} className="select-ui">
                    <option value="LOW">Low</option>
                    <option value="MODERATE">Moderate</option>
                    <option value="HIGH">High</option>
                  </select>
                </label>
                <label className="space-y-2 text-sm font-bold">
                  Phone number
                  <div className="relative">
                    <Phone size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input value={form.phone} onChange={(e) => update('phone', e.target.value)} className="input-ui pl-11" placeholder="Optional" />
                  </div>
                </label>
                <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-4 dark:border-zinc-800 dark:bg-black">
                  <div className="flex items-center gap-3">
                    <Shield size={18} className="text-yellow-700 dark:text-yellow-300" />
                    <p className="font-black">Safety mode</p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Financial-advice disclaimer stays enabled on reports and profile pages.</p>
                </div>
                <label className="space-y-2 text-sm font-bold md:col-span-2">
                  Bio / notes
                  <div className="relative">
                    <UserRound size={17} className="pointer-events-none absolute left-4 top-4 text-zinc-400" />
                    <textarea value={form.bio} onChange={(e) => update('bio', e.target.value)} className="textarea-ui pl-11" placeholder="Example: Beginner investor, long-term SIP focus" />
                  </div>
                </label>
              </div>
            </section>

            <Button><Save size={18} /> Save Settings</Button>
          </form>
        </Card>

        <Disclaimer />
      </div>
    </Protected>
  );
}
