'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { LOCALES, UI_DICT } from '@/lib/i18n';
import { Locale, SiteSetting } from '@/lib/types';
import { useTheme } from '@/components/ThemeProvider';

interface Props {
  locale: Locale;
  settings: SiteSetting;
  hasExperiences?: boolean;
}

export function Header({ locale, settings, hasExperiences = true }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const dict = UI_DICT[locale];

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const href = (hash: string) => (isHome ? hash : `/${locale}${hash}`);

  const switchLocaleHref = (target: Locale) => {
    const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), '');
    return `/${target}${rest}`;
  };

  const navItems = [
    { label: dict.nav.home, href: href('#home') },
    { label: dict.nav.tech, href: href('#technologies') },
    ...(hasExperiences ? [{ label: dict.nav.experience, href: href('#experience') }] : []),
    { label: dict.nav.projects, href: href('#projects') },
    { label: dict.nav.services, href: href('#services') },
    { label: dict.nav.contact, href: href('#contact') },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--header-bg)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo (Stitch 1-to-1: vivid blue rounded-square NO + brandName) */}
        <Link href={`/${locale}`} className="flex items-center gap-3 group">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-[10px] font-heading text-sm font-extrabold text-white"
            style={{
              backgroundColor: 'var(--accent)',
              boxShadow: 'var(--accent-glow)',
            }}
          >
            {settings.logoBadge || 'NO'}
          </span>
          <span className="font-heading text-lg font-bold tracking-tight">
            {settings.brandName || "No'monjon"}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link-hover text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls: Language Pill Switcher + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-3">
          {/* Glowing Pill Language Switcher */}
          <div
            className="flex items-center rounded-full border p-1"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-button)',
            }}
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  href={switchLocaleHref(loc)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
                    active ? 'transition-all' : 'lang-pill-inactive'
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--accent)',
                          color: '#FFFFFF',
                          boxShadow: 'var(--accent-glow)',
                        }
                      : undefined
                  }
                >
                  {loc}
                </Link>
              );
            })}
          </div>

          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="theme-toggle-btn flex h-10 w-10 items-center justify-center rounded-full"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border lg:hidden"
            style={{
              backgroundColor: 'var(--bg-secondary-btn)',
              borderColor: 'var(--border-button)',
            }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
