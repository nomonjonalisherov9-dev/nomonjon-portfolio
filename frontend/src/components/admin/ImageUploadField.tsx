'use client';

import { useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface Props {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
}

export function ImageUploadField({ label, value, onChange, folder = 'general' }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await apiFetch<{ url: string }>(`/upload?folder=${folder}`, {
        method: 'POST',
        body: formData,
      });
      onChange(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rasm yuklashda xatolik');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold">{label}</label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {value && (
          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
            <img src={value} alt={label} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white"
              title="O'chirish"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="/images/hero.png yoki https://..."
              className="w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:border-[var(--accent)]"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                borderColor: 'var(--border-button)',
              }}
            />
            <label
              className="btn-secondary-pill inline-flex shrink-0 cursor-pointer items-center gap-1.5 px-4 py-2 text-xs font-semibold"
            >
              <ImagePlus className="h-4 w-4" />
              {uploading ? 'Yuklanmoqda...' : 'Yuklash'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) => void handleFile(e.target.files?.[0])}
              />
            </label>
          </div>
          {error && (
            <p className="text-xs" style={{ color: 'var(--danger-text)' }}>
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
