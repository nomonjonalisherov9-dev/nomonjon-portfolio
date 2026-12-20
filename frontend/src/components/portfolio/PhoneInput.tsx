'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

interface Country {
  code: string;
  name: string;
  dial: string;
  flag: string;
  maxDigits: number;
  groups: number[];
  placeholder: string;
}

const COUNTRIES: Country[] = [
  { code: 'UZ', name: "O'zbekiston", dial: '+998', flag: '🇺🇿', maxDigits: 9, groups: [2, 3, 2, 2], placeholder: '88 143 45 67' },
  { code: 'RU', name: 'Rossiya', dial: '+7', flag: '🇷🇺', maxDigits: 10, groups: [3, 3, 2, 2], placeholder: '912 345 67 89' },
  { code: 'KZ', name: "Qozog'iston", dial: '+7', flag: '🇰🇿', maxDigits: 10, groups: [3, 3, 2, 2], placeholder: '701 234 56 78' },
  { code: 'KG', name: "Qirg'iziston", dial: '+996', flag: '🇰🇬', maxDigits: 9, groups: [3, 3, 3], placeholder: '555 123 456' },
  { code: 'TJ', name: 'Tojikiston', dial: '+992', flag: '🇹🇯', maxDigits: 9, groups: [2, 3, 2, 2], placeholder: '90 123 45 67' },
  { code: 'TM', name: 'Turkmaniston', dial: '+993', flag: '🇹🇲', maxDigits: 8, groups: [2, 2, 2, 2], placeholder: '65 12 34 56' },
  { code: 'TR', name: 'Turkiya', dial: '+90', flag: '🇹🇷', maxDigits: 10, groups: [3, 3, 2, 2], placeholder: '532 123 45 67' },
  { code: 'AE', name: 'BAA (UAE)', dial: '+971', flag: '🇦🇪', maxDigits: 9, groups: [2, 3, 4], placeholder: '50 123 4567' },
  { code: 'US', name: 'AQSH (USA)', dial: '+1', flag: '🇺🇸', maxDigits: 10, groups: [3, 3, 4], placeholder: '202 555 0143' },
  { code: 'GB', name: 'Buyuk Britaniya', dial: '+44', flag: '🇬🇧', maxDigits: 10, groups: [4, 3, 3], placeholder: '7400 123 456' },
  { code: 'DE', name: 'Germaniya', dial: '+49', flag: '🇩🇪', maxDigits: 11, groups: [3, 4, 4], placeholder: '151 2345 6789' },
  { code: 'KR', name: 'Janubiy Koreya', dial: '+82', flag: '🇰🇷', maxDigits: 10, groups: [2, 4, 4], placeholder: '10 1234 5678' },
  { code: 'PL', name: 'Polsha', dial: '+48', flag: '🇵🇱', maxDigits: 9, groups: [3, 3, 3], placeholder: '512 345 678' },
  { code: 'UA', name: 'Ukraina', dial: '+380', flag: '🇺🇦', maxDigits: 9, groups: [2, 3, 2, 2], placeholder: '50 123 45 67' },
  { code: 'AZ', name: 'Ozarbayjon', dial: '+994', flag: '🇦🇿', maxDigits: 9, groups: [2, 3, 2, 2], placeholder: '50 123 45 67' },
  { code: 'GE', name: 'Gruziya', dial: '+995', flag: '🇬🇪', maxDigits: 9, groups: [3, 2, 2, 2], placeholder: '555 12 34 56' },
];

function formatDigits(digits: string, groups: number[]): string {
  const parts: string[] = [];
  let offset = 0;
  for (const g of groups) {
    if (offset >= digits.length) break;
    parts.push(digits.slice(offset, offset + g));
    offset += g;
  }
  if (offset < digits.length) {
    parts.push(digits.slice(offset));
  }
  return parts.join(' ');
}

interface Props {
  value: string;
  onChange: (fullPhone: string) => void;
  required?: boolean;
}

export function PhoneInput({ value, onChange, required }: Props) {
  const [country, setCountry] = useState<Country>(COUNTRIES[0]); // Default: UZ (+998)
  const [localDigits, setLocalDigits] = useState('');
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Tashqaridan forma tozalanganda (value === '') inputni ham tozalash
  useEffect(() => {
    if (!value) {
      setLocalDigits('');
    }
  }, [value]);

  // Tashqariga bosilganda dropdownni yopish
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const emitChange = (nextCountry: Country, digits: string) => {
    const trimmed = digits.slice(0, nextCountry.maxDigits);
    setLocalDigits(trimmed);
    const formatted = formatDigits(trimmed, nextCountry.groups);
    onChange(trimmed ? `${nextCountry.dial} ${formatted}` : '');
  };

  const handleInputChange = (raw: string) => {
    // Agar foydalanuvchi +998 / +7 / +90 bilan boshlangan raqam kiritsa — davlatni avtomatik aniqlash
    if (raw.trim().startsWith('+')) {
      const cleaned = '+' + raw.replace(/[^\d]/g, '');
      // Eng uzun koddan boshlab qidirish (+998, +996, +971, +90, +7, +1)
      const sorted = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);
      const matched = sorted.find((c) => cleaned.startsWith(c.dial));
      if (matched) {
        const rest = cleaned.slice(matched.dial.length);
        setCountry(matched);
        emitChange(matched, rest);
        return;
      }
    }

    const digitsOnly = raw.replace(/\D/g, '');
    emitChange(country, digitsOnly);
  };

  const handleSelectCountry = (c: Country) => {
    setCountry(c);
    setOpen(false);
    setSearch('');
    emitChange(c, localDigits);
  };

  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.dial.includes(search) ||
      c.code.toLowerCase().includes(search.toLowerCase()),
  );

  const formattedDisplay = formatDigits(localDigits, country.groups);

  return (
    <div ref={wrapperRef} className="relative">
      <div
        className="flex items-center overflow-hidden rounded-2xl border transition-colors focus-within:border-[var(--accent)]"
        style={{
          backgroundColor: 'var(--bg-card-elevated)',
          borderColor: 'var(--border-button)',
        }}
      >
        {/* Davlat bayrog'i va +kod tanlash tugmasi */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex shrink-0 items-center gap-2 border-r px-3 py-3 text-sm font-semibold transition-colors hover:bg-[var(--accent-tint)]"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          <img
            src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
            alt={country.name}
            className="h-4 w-6 rounded-[3px] object-cover shadow-sm"
          />
          <span className="font-mono-code text-xs">{country.dial}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-70" />
        </button>

        {/* Avtomatik bo'sh joy qo'yadigan raqam maydoni */}
        <input
          type="tel"
          required={required}
          value={formattedDisplay}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={country.placeholder}
          className="w-full bg-transparent px-3.5 py-3 text-sm outline-none"
          style={{ color: 'var(--text-primary)' }}
        />
      </div>

      {/* Davlatlar ro'yxati dropdown */}
      {open && (
        <div
          className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-button)',
          }}
        >
          <div
            className="flex items-center gap-2 border-b px-3 py-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Search className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Davlat yoki kod qidirish..."
              className="w-full bg-transparent text-xs outline-none"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>

          <div className="max-h-52 overflow-y-auto py-1">
            {filteredCountries.map((c) => {
              const active = c.code === country.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelectCountry(c)}
                  className="flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors hover:bg-[var(--accent-tint)]"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--accent-tint)',
                          color: 'var(--accent-link)',
                          fontWeight: 600,
                        }
                      : { color: 'var(--text-primary)' }
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <img
                      src={`https://flagcdn.com/w40/${c.code.toLowerCase()}.png`}
                      alt={c.name}
                      className="h-3.5 w-5 rounded-[2px] object-cover"
                    />
                    <span>{c.name}</span>
                  </span>
                  <span className="font-mono-code opacity-80">{c.dial}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
