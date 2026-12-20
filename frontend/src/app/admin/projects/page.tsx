'use client';

import { FormEvent, useEffect, useState } from 'react';
import { ExternalLink, Github, Pencil, Plus, Trash2, X } from 'lucide-react';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { LangTabs } from '@/components/admin/LangTabs';
import { RichTextEditor } from '@/components/admin/RichTextEditor';
import { SortableList } from '@/components/admin/SortableList';
import { apiFetch } from '@/lib/api';
import { Locale, LocalizedText, Project } from '@/lib/types';

const EMPTY_LOC: LocalizedText = { uz: '', ru: '', en: '' };

export default function AdminProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [lang, setLang] = useState<Locale>('uz');

  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState<LocalizedText>(EMPTY_LOC);
  const [shortDescription, setShortDescription] = useState<LocalizedText>(EMPTY_LOC);
  const [fullDescription, setFullDescription] = useState<LocalizedText>(EMPTY_LOC);
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [techStackText, setTechStackText] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setItems(await apiFetch<Project[]>('/projects/admin'));
  };

  useEffect(() => {
    void load();
  }, []);

  const openNew = () => {
    setEditing(null);
    setSlug('');
    setTitle({ ...EMPTY_LOC });
    setShortDescription({ ...EMPTY_LOC });
    setFullDescription({ ...EMPTY_LOC });
    setCoverImageUrl('');
    setLiveUrl('');
    setGithubUrl('');
    setTechStackText('');
    setIsFeatured(false);
    setIsPublished(true);
    setShowForm(true);
  };

  const openEdit = (item: Project) => {
    setEditing(item);
    setSlug(item.slug);
    setTitle(item.title);
    setShortDescription(item.shortDescription);
    setFullDescription(item.fullDescription);
    setCoverImageUrl(item.coverImageUrl || '');
    setLiveUrl(item.liveUrl || '');
    setGithubUrl(item.githubUrl || '');
    setTechStackText(item.techStack.join(', '));
    setIsFeatured(item.isFeatured);
    setIsPublished(item.isPublished);
    setShowForm(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        slug: slug || undefined,
        title,
        shortDescription,
        fullDescription,
        coverImageUrl: coverImageUrl || null,
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,
        techStack: techStackText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        isFeatured,
        isPublished,
      };
      if (editing) {
        await apiFetch(`/projects/${editing.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/projects', {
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
    if (!confirm("Rostdan ham loyihani o'chirmoqchimisiz?")) return;
    await apiFetch(`/projects/${id}`, { method: 'DELETE' });
    await load();
  };

  const handleReorder = async (next: Project[]) => {
    setItems(next);
    await apiFetch('/projects/reorder', {
      method: 'PATCH',
      body: JSON.stringify({
        items: next.map((item, idx) => ({ id: item.id, order: idx + 1 })),
      }),
    });
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-card-elevated)',
    borderColor: 'var(--border-button)',
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Loyihalar</h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Loyihalar CRUD, TipTap Rich Text Editor va Drag &amp; Drop tartiblash
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="btn-primary-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          Yangi loyiha
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="stitch-card space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-base font-bold">
              {editing ? 'Loyihani tahrirlash' : "Yangi loyiha qo'shish"}
            </h2>
            <div className="flex items-center gap-3">
              <LangTabs active={lang} onChange={setLang} />
              <button type="button" onClick={() => setShowForm(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Sarlavha ({lang.toUpperCase()}) *
              </label>
              <input
                type="text"
                required
                value={title[lang]}
                onChange={(e) => setTitle({ ...title, [lang]: e.target.value })}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Slug (URL nomi)</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="avtomatik yaratiladi"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Qisqa tavsif — kartada ko&apos;rinadi ({lang.toUpperCase()}) *
            </label>
            <textarea
              rows={2}
              required
              value={shortDescription[lang]}
              onChange={(e) =>
                setShortDescription({ ...shortDescription, [lang]: e.target.value })
              }
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Batafsil tavsif — /projects/[slug] sahifasi ({lang.toUpperCase()})
            </label>
            <RichTextEditor
              value={fullDescription[lang]}
              onChange={(html) => setFullDescription({ ...fullDescription, [lang]: html })}
            />
          </div>

          <ImageUploadField
            label="Asosiy rasm (Cover)"
            value={coverImageUrl}
            onChange={setCoverImageUrl}
            folder="projects"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Jonli sayt linki (Live URL)</label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">GitHub linki</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold">
              Texnologiyalar (vergul bilan)
            </label>
            <input
              type="text"
              value={techStackText}
              onChange={(e) => setTechStackText(e.target.value)}
              placeholder="Next.js, NestJS, PostgreSQL"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={inputStyle}
            />
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>Chop etilgan (Published)</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>Tanlangan (Featured)</span>
            </label>
          </div>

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
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {item.coverImageUrl && (
                <img
                  src={item.coverImageUrl}
                  alt={item.title.uz}
                  className="h-12 w-16 shrink-0 rounded-xl object-cover"
                />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-semibold text-sm">{item.title.uz || item.title.en}</p>
                  <span
                    className="font-mono-code rounded-full px-2 py-0.5 text-[10px] font-bold"
                    style={
                      item.isPublished
                        ? { backgroundColor: 'rgba(34,197,94,0.15)', color: 'var(--status-open)' }
                        : { backgroundColor: 'var(--bg-card-elevated)', color: 'var(--text-muted)' }
                    }
                  >
                    {item.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
                  /{item.slug}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border p-2 hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border-button)' }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {item.githubUrl && (
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border p-2 hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border-button)' }}
                >
                  <Github className="h-3.5 w-3.5" />
                </a>
              )}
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
