'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, KeyRound } from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthContext';
import { apiFetch } from '@/lib/api';

export default function AdminProfilePage() {
  const { user, refreshUser } = useAdminAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    if (newPassword.length < 8) {
      setError("Yangi parol kamida 8 ta belgidan iborat bo'lishi kerak");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Yangi parol va tasdiqlash paroli mos kelmadi');
      return;
    }

    setSaving(true);
    try {
      await apiFetch('/auth/change-password', {
        method: 'PATCH',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setSuccess("Parolingiz muvaffaqiyatli o'zgartirildi!");
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      await refreshUser();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Profil va Parol</h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Hisobingiz ma&apos;lumotlari va xavfsizlik parolini yangilash
        </p>
      </div>

      <div className="stitch-card p-6 space-y-2 text-sm">
        <p>
          <span style={{ color: 'var(--text-muted)' }}>Ism: </span>
          <strong>{user?.name}</strong>
        </p>
        <p>
          <span style={{ color: 'var(--text-muted)' }}>Email: </span>
          <strong>{user?.email}</strong>
        </p>
        <p>
          <span style={{ color: 'var(--text-muted)' }}>Rol: </span>
          <strong style={{ color: 'var(--accent-link)' }}>{user?.role}</strong>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="stitch-card space-y-4 p-6">
        <h2 className="font-heading text-base font-bold">Parolni o&apos;zgartirish</h2>

        <div>
          <label className="mb-1.5 block text-xs font-semibold">Joriy parol</label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-card-elevated)',
              borderColor: 'var(--border-button)',
            }}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold">Yangi parol (kamida 8 belgi)</label>
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-card-elevated)',
              borderColor: 'var(--border-button)',
            }}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold">Yangi parolni tasdiqlang</label>
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={{
              backgroundColor: 'var(--bg-card-elevated)',
              borderColor: 'var(--border-button)',
            }}
          />
        </div>

        {success && (
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--status-open)' }}>
            <CheckCircle2 className="h-4 w-4" />
            {success}
          </div>
        )}
        {error && (
          <p className="text-sm" style={{ color: 'var(--danger-text)' }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="btn-primary-pill inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold disabled:opacity-60"
        >
          <KeyRound className="h-4 w-4" />
          {saving ? 'Saqlanmoqda...' : "Parolni yangilash"}
        </button>
      </form>
    </div>
  );
}
