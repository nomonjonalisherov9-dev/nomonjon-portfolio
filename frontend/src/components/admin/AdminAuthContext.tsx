'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { AdminUser } from '@/lib/types';

interface AdminAuthContextValue {
  user: AdminUser | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue>({
  user: null,
  loading: true,
  refreshUser: async () => {},
  logout: async () => {},
});

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === '/admin/login';

  const refreshUser = useCallback(async () => {
    try {
      const res = await apiFetch<{ user: AdminUser }>('/auth/me');
      setUser(res.user);
    } catch {
      setUser(null);
      if (!isLoginPage) {
        router.replace('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  }, [isLoginPage, router]);

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }
    void refreshUser();
  }, [isLoginPage, refreshUser]);

  const logout = async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setUser(null);
    router.replace('/admin/login');
  };

  return (
    <AdminAuthContext.Provider value={{ user, loading, refreshUser, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
