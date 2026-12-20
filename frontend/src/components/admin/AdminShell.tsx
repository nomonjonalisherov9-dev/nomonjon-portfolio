'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AlertTriangle,
  Briefcase,
  Cpu,
  FolderKanban,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Settings,
  Sun,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { useAdminAuth } from './AdminAuthContext';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading, logout } = useAdminAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div
          className="h-10 w-10 animate-spin rounded-full border-2 border-t-transparent"
          style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/settings', label: 'Sayt va Hero', icon: Settings },
    { href: '/admin/technologies', label: 'Texnologiyalar', icon: Cpu },
    { href: '/admin/experiences', label: 'Ish joylari', icon: Briefcase },
    { href: '/admin/projects', label: 'Loyihalar', icon: FolderKanban },
    { href: '/admin/services', label: 'Xizmatlar', icon: Wrench },
    { href: '/admin/messages', label: 'Xabarlar', icon: Mail },
    ...(user.role === 'ADMIN'
      ? [{ href: '/admin/users', label: 'Foydalanuvchilar', icon: Users }]
      : []),
    { href: '/admin/profile', label: 'Profil va Parol', icon: KeyRound },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        {/* Brand */}
        <div className="mb-6 flex items-center justify-between px-2 pt-1">
          <Link href="/admin" className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-[10px] font-heading text-xs font-extrabold text-white"
              style={{
                backgroundColor: 'var(--accent)',
                boxShadow: 'var(--accent-glow)',
              }}
            >
              NO
            </span>
            <div>
              <p className="font-heading text-sm font-bold leading-tight">Admin Panel</p>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Portfolio CMS
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: '#FFFFFF',
                        boxShadow: 'var(--accent-glow)',
                      }
                    : { color: 'var(--text-secondary)' }
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div
        className="mt-6 border-t pt-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <button
          type="button"
          onClick={() => void logout()}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
          style={{ color: 'var(--danger-text)' }}
        >
          <LogOut className="h-4 w-4" />
          <span>Chiqish</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside
        className="hidden w-64 shrink-0 border-r lg:block"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside
            className="relative z-10 w-64 border-r"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header
          className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-4 backdrop-blur-md sm:px-6"
          style={{
            backgroundColor: 'var(--header-bg)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border lg:hidden"
              style={{ borderColor: 'var(--border-button)' }}
            >
              <Menu className="h-4 w-4" />
            </button>

            {user.mustChangePassword && (
              <Link
                href="/admin/profile"
                className="flex items-center gap-2 truncate rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--amber-bg)',
                  borderColor: 'var(--amber-border)',
                  color: 'var(--amber-text)',
                }}
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  Vaqtinchalik paroldan foydalanyapsiz — Profil bo&apos;limida almashtiring!
                </span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border"
              style={{
                backgroundColor: 'var(--bg-secondary-btn)',
                borderColor: 'var(--border-button)',
              }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <div
              className="hidden items-center gap-2 rounded-full border px-3.5 py-1.5 sm:flex"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span className="text-xs font-semibold">{user.name}</span>
              <span
                className="font-mono-code rounded-full px-2 py-0.5 text-[10px] font-bold"
                style={{
                  backgroundColor: 'var(--accent-tint)',
                  color: 'var(--accent-link)',
                }}
              >
                {user.role}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
