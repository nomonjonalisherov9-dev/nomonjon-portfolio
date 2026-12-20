'use client';

import { FormEvent, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { SortableList } from '@/components/admin/SortableList';
import { apiFetch } from '@/lib/api';
import { Technology } from '@/lib/types';

export default function AdminTechnologiesPage() {
  const [items, setItems] = useState<Technology[]>([]);
  const [editing, setEditing] = useState<Technology | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [iconUrl, setIconUrl] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const data = await apiFetch<Technology[]>('/technologies/admin');
    setItems(data);
  };

  useEffect(() => {
    void load();
  }, []);

  const openNew = () => {
    setEditing(null);
    setName('');
    setCategory('Frontend');
    setIconUrl('');
    setIsActive(true);
    setShowForm(true);
  };

  const openEdit = (item: Technology) => {
    setEditing(item);
    setName(item.name);
    setCategory(item.category || '');
    setIconUrl(item.iconUrl || '');
    setIsActive(item.isActive);
    setShowForm(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name,
        category: category || null,
        iconUrl: iconUrl || null,
        isActive,
      };
      if (editing) {
        await apiFetch(`/technologies/${editing.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/technologies', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setShowForm(false);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Rostdan ham o'chirmoqchimisiz?")) return;
    await apiFetch(`/technologies/${id}`, { method: 'DELETE' });
    await load();
  };

  const handleReorder = async (next: Technology[]) => {
    setItems(next);
    await apiFetch('/technologies/reorder', {
      method: 'PATCH',
      body: JSON.stringify({
        items: next.map((item, idx) => ({ id: item.id, order: idx + 1 })),
      }),
    });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Texnologiyalar</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Avtomatik sliderda ko&apos;rinadigan texnologiyalar (tartibni sudrab o&apos;zgartiring)
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          Yangi texnologiya
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="stitch-card space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold">
              {editing ? 'Texnologiyani tahrirlash' : "Yangi texnologiya qo'shish"}
            </h2>
            <button type="button" onClick={() => setShowForm(false)}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Nomi *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Next.js"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-card-elevated)',
                  borderColor: 'var(--border-button)',
                }}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Kategoriya</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Frontend / Backend / Database"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--bg-card-elevated)',
                  borderColor: 'var(--border-button)',
                }}
              />
            </div>
          </div>

          <ImageUploadField
            label="Ikonka rasmi (ixtiyoriy)"
            value={iconUrl}
            onChange={setIconUrl}
            folder="technologies"
          />

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            <span>Saytda ko&apos;rsatish</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary-pill px-6 py-2.5 text-xs font-semibold"
          >
            {saving ? 'Saqlanmoqda...' : 'Saqlash'}
          </button>
        </form>
      )}

      <SortableList
        items={items}
        onReorder={handleReorder}
        renderItem={(item) => (
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {item.iconUrl && (
                <img src={item.iconUrl} alt={item.name} className="h-7 w-7 rounded object-contain" />
              )}
              <div>
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {item.category || 'Umumiy'} • {item.isActive ? 'Faol' : 'Yashirin'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="rounded-lg border p-2 hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--border-button)' }}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(item.id)}
                className="rounded-lg border p-2"
                style={{ borderColor: 'var(--border-button)', color: 'var(--danger-text)' }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      />
    </div>
  );
}
