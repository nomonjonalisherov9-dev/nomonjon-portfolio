'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Briefcase, Cpu, FolderKanban, Mail, Wrench } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { DashboardData } from '@/lib/types';

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch<DashboardData>('/settings/dashboard')
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="stitch-card p-6 text-sm" style={{ color: 'var(--danger-text)' }}>
        Xatolik: {error}
      </div>
    );
  }

  const stats = data?.stats;

  const cards = [
    { label: 'Loyihalar', value: stats?.projectsCount ?? '—', icon: FolderKanban, href: '/admin/projects' },
    { label: 'Xizmatlar', value: stats?.servicesCount ?? '—', icon: Wrench, href: '/admin/services' },
    { label: 'Texnologiyalar', value: stats?.technologiesCount ?? '—', icon: Cpu, href: '/admin/technologies' },
    { label: 'Ish joylari', value: stats?.experiencesCount ?? '—', icon: Briefcase, href: '/admin/experiences' },
    { label: 'Yangi xabarlar', value: stats?.unreadMessagesCount ?? '—', icon: Mail, href: '/admin/messages' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Portfolio saytingizning umumiy holati va oxirgi xabarlar
        </p>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="stitch-card stitch-card-hover flex flex-col justify-between p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {c.label}
                </span>
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--accent-tint)',
                    color: 'var(--accent-link)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-4 font-heading text-3xl font-extrabold">{c.value}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Messages */}
      <div className="stitch-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">Oxirgi kelgan xabarlar</h2>
          <Link
            href="/admin/messages"
            className="text-xs font-semibold hover:underline"
            style={{ color: 'var(--accent-link)' }}
          >
            Barchasini ko&apos;rish →
          </Link>
        </div>

        {!data?.recentMessages?.length ? (
          <p className="py-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Hozircha xabarlar yo&apos;q.
          </p>
        ) : (
          <div className="space-y-3">
            {data.recentMessages.map((msg) => (
              <div
                key={msg.id}
                className="flex flex-col justify-between gap-2 rounded-2xl border p-4 sm:flex-row sm:items-center"
                style={{
                  backgroundColor: 'var(--bg-card-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{msg.name}</p>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      ({msg.email})
                    </span>
                  </div>
                  <p
                    className="mt-1 truncate text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {msg.message}
                  </p>
                </div>
                <span
                  className="font-mono-code self-start rounded-full px-2.5 py-1 text-[10px] font-bold sm:self-center"
                  style={
                    msg.status === 'NEW'
                      ? { backgroundColor: 'var(--accent-tint)', color: 'var(--accent-link)' }
                      : { backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }
                  }
                >
                  {msg.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
