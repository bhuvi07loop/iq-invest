'use client';

import { useEffect, useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { Protected } from '@/components/Protected';
import { Card } from '@/components/Card';
import { apiFetch, endpoints } from '@/lib/api';

export default function NotificationsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState('');

  async function load() {
    try {
      const data: any = await apiFetch(endpoints.notifications);
      setItems(Array.isArray(data) ? data : data.results || []);
    } catch (err: any) {
      setError(err.message || 'Unable to load notifications');
    }
  }

  useEffect(() => { load(); }, []);

  async function markRead(id: number) {
    await apiFetch(`/notifications/${id}/mark_read/`, { method: 'POST' });
    load();
  }

  return (
    <Protected>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-bold text-yellow-700 dark:text-yellow-300">Notifications</p>
          <h1 className="text-3xl font-bold tracking-tight">Alerts and updates</h1>
        </div>
        {error && <div className="rounded-2xl bg-red-50 p-4 text-red-600 dark:bg-red-950/30 dark:text-red-300">{error}</div>}
        <div className="space-y-4">
          {items.length === 0 ? (
            <Card><div className="flex items-center gap-3 text-zinc-500"><Bell size={20} /> No notifications yet. Price alerts and reports will appear here.</div></Card>
          ) : (
            items.map((n) => (
              <Card key={n.id} className={n.is_read ? 'opacity-70' : ''}>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-yellow-700 dark:text-yellow-300">{n.kind}</p>
                    <h2 className="mt-1 text-lg font-bold">{n.title}</h2>
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{n.message}</p>
                  </div>
                  {!n.is_read && <button onClick={() => markRead(n.id)} className="inline-flex items-center gap-2 rounded-2xl border border-yellow-100 px-4 py-2 text-sm font-bold dark:border-zinc-800"><CheckCircle2 size={16} /> Mark read</button>}
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </Protected>
  );
}
