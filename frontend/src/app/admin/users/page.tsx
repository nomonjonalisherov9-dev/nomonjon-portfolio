'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { apiFetch } from '@/lib/api';
import { AdminUser } from '@/lib/types';

export default function AdminUsersPage() {
  const { user: currentUser } = useAdminAuth();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'EDITOR'>('EDITOR');
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setUsers(await apiFetch<AdminUser[]>('/users'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Xatolik');
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'ADMIN') {
      void load();
    }
  }, [currentUser]);

  if (currentUser?.role !== 'ADMIN') {
    return (
      <div className="stitch-card p-6 text-sm" style={{ color: 'var(--danger-text)' }}>
        Ushbu bo&apos;lim faqat ADMIN roli uchun ochiq.
      </div>
    );
  }

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role }),
      });
      setShowForm(false);
      setName('');
      setEmail('');
      setPassword('');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xatolik');
    }
  };

  const toggleActive = async (u: AdminUser) => {
    await apiFetch(`/users/${u.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive: !u.isActive }),
    });
    await load();
  };

  const remove = async (id: string) => {
    if (!confirm("Foydalanuvchini o'chirmoqchimisiz?")) return;
    await apiFetch(`/users/${id}`, { method: 'DELETE' });
    await load();
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-card-elevated)',
    borderColor: 'var(--border-button)',
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Foydalanuvchilar</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            ADMIN va EDITOR akkauntlarini boshqarish
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          Yangi foydalanuvchi
        </button>
      </div>

      {error && (
        <p className="text-sm" style={{ color: 'var(--danger-text)' }}>
          {error}
        </p>
      )}

      {showForm && (
        <form onSubmit={handleCreate} className="stitch-card space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold">Yangi foydalanuvchi qo&apos;shish</h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Ism *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Parol *</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Rol</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'ADMIN' | 'EDITOR')}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={inputStyle}
              >
                <option value="EDITOR">EDITOR (Kontent boshqaruvi)</option>
                <option value="ADMIN">ADMIN (To&apos;liq huquq)</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary-pill px-6 py-2.5 text-xs font-semibold">
            Yaratish
          </button>
        </form>
      )}

      <div className="space-y-3">
        {users.map((u) => (
          <div
            key={u.id}
            className="stitch-card flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm">{u.name}</p>
                <span
                  className="font-mono-code rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: 'var(--accent-tint)',
                    color: 'var(--accent-link)',
                  }}
                >
                  {u.role}
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {u.email}
              </p>
            </div>

            {u.id !== currentUser.id && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void toggleActive(u)}
                  className="btn-secondary-pill px-3 py-1.5 text-xs font-semibold"
                >
                  {u.isActive ? 'Bloklash' : 'Faollashtirish'}
                </button>
                <button
                  type="button"
                  onClick={() => void remove(u.id)}
                  className="rounded-full border p-2"
                  style={{ borderColor: 'var(--border-button)', color: 'var(--danger-text)' }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
