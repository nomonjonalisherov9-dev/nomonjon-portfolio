'use client';

import { useCallback, useEffect, useState } from 'react';
import { Archive, Check, Trash2 } from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { apiFetch } from '@/lib/api';
import { ContactMessage } from '@/lib/types';

export default function AdminMessagesPage() {
  const { user } = useAdminAuth();
  const [filter, setFilter] = useState<'ALL' | 'NEW' | 'READ' | 'ARCHIVED'>('ALL');
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const load = useCallback(async () => {
    const query = filter === 'ALL' ? '' : `?status=${filter}`;
    setMessages(await apiFetch<ContactMessage[]>(`/messages${query}`));
  }, [filter]);

  useEffect(() => {
    void load();
  }, [load]);

  const setStatus = async (id: string, status: 'NEW' | 'READ' | 'ARCHIVED') => {
    await apiFetch(`/messages/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm("Xabarni o'chirmoqchimisiz?")) return;
    await apiFetch(`/messages/${id}`, { method: 'DELETE' });
    await load();
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Xabarlar</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Bog&apos;lanish formasidan kelgan barcha murojaatlar
          </p>
        </div>

        <div className="flex gap-2">
          {(['ALL', 'NEW', 'READ', 'ARCHIVED'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              style={
                filter === st
                  ? {
                      backgroundColor: 'var(--accent)',
                      borderColor: 'var(--accent)',
                      color: '#FFFFFF',
                    }
                  : {
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-button)',
                      color: 'var(--text-secondary)',
                    }
              }
            >
              {st === 'ALL' ? 'Barchasi' : st}
            </button>
          ))}
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="stitch-card p-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
          Ushbu filtr bo&apos;yicha xabarlar topilmadi.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => (
            <div key={m.id} className="stitch-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-heading font-bold">{m.name}</h3>
                    <span className="text-xs" style={{ color: 'var(--accent-link)' }}>
                      {m.email}
                    </span>
                    {m.phone && (
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        • {m.phone}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {new Date(m.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {m.status !== 'READ' && (
                    <button
                      type="button"
                      onClick={() => void setStatus(m.id, 'READ')}
                      className="btn-secondary-pill inline-flex items-center gap-1 px-3 py-1.5 text-xs"
                    >
                      <Check className="h-3.5 w-3.5" />
                      O&apos;qildi
                    </button>
                  )}
                  {m.status !== 'ARCHIVED' && (
                    <button
                      type="button"
                      onClick={() => void setStatus(m.id, 'ARCHIVED')}
                      className="btn-secondary-pill inline-flex items-center gap-1 px-3 py-1.5 text-xs"
                    >
                      <Archive className="h-3.5 w-3.5" />
                      Arxiv
                    </button>
                  )}
                  {user?.role === 'ADMIN' && (
                    <button
                      type="button"
                      onClick={() => void remove(m.id)}
                      className="rounded-full border p-2"
                      style={{ borderColor: 'var(--border-button)', color: 'var(--danger-text)' }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <p
                className="mt-4 whitespace-pre-wrap text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {m.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
