'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { apiFetch } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
      });
      setPassword('');
      router.replace('/admin');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Parol noto'g'ri");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="stitch-card w-full max-w-md p-8">
        <div className="mb-8 flex flex-col items-center text-center">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-[12px] text-white"
            style={{
              backgroundColor: 'var(--accent)',
              boxShadow: 'var(--accent-glow)',
            }}
          >
            <KeyRound className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-bold">Admin Panel</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Kirish uchun maxfiy parolni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Parol</label>
            <div className="relative">
              <KeyRound
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--accent-link)' }}
              />
              <input
                type={showPass ? 'text' : 'password'}
                name="admin_secret_key"
                required
                autoFocus
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-2xl border py-3 pl-10 pr-11 text-sm outline-none focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-card-elevated)',
                  borderColor: 'var(--border-button)',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Parolni ko'rsatish"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              className="rounded-2xl border px-4 py-3 text-xs font-medium"
              style={{
                backgroundColor: 'var(--danger-bg)',
                borderColor: 'var(--danger-text)',
                color: 'var(--danger-text)',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary-pill flex w-full items-center justify-center gap-2 py-3.5 text-sm font-semibold disabled:opacity-60"
          >
            <KeyRound className="h-4 w-4" />
            {loading ? 'Tekshirilmoqda...' : 'Kirish'}
          </button>
        </form>
      </div>
    </div>
  );
}
