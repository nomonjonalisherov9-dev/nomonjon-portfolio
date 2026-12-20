'use client';

import { Locale } from '@/lib/types';

interface Props {
  active: Locale;
  onChange: (lang: Locale) => void;
}

const LANGS: { code: Locale; label: string }[] = [
  { code: 'uz', label: "O'zbek (UZ)" },
  { code: 'ru', label: 'Русский (RU)' },
  { code: 'en', label: 'English (EN)' },
];

export function LangTabs({ active, onChange }: Props) {
  return (
    <div
      className="inline-flex rounded-full border p-1"
      style={{
        backgroundColor: 'var(--bg-card-elevated)',
        borderColor: 'var(--border-button)',
      }}
    >
      {LANGS.map((item) => {
        const isActive = active === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChange(item.code)}
            className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all"
            style={
              isActive
                ? {
                    backgroundColor: 'var(--accent)',
                    color: '#FFFFFF',
                    boxShadow: 'var(--accent-glow)',
                  }
                : { color: 'var(--text-secondary)' }
            }
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
