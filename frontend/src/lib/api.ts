import {
  FALLBACK_EXPERIENCES,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SETTINGS,
  FALLBACK_TECHNOLOGIES,
} from './fallback-data';
import { Experience, Project, ServiceItem, SiteSetting, Technology } from './types';

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

async function safeGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export async function fetchPublicPortfolioData() {
  const [settings, technologies, experiences, projects, services] =
    await Promise.all([
      safeGet<SiteSetting>('/settings', FALLBACK_SETTINGS),
      safeGet<Technology[]>('/technologies', FALLBACK_TECHNOLOGIES),
      safeGet<Experience[]>('/experiences', FALLBACK_EXPERIENCES),
      safeGet<Project[]>('/projects', FALLBACK_PROJECTS),
      safeGet<ServiceItem[]>('/services', FALLBACK_SERVICES),
    ]);

  return { settings, technologies, experiences, projects, services };
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`${API_BASE}/projects/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: 30 },
    });
    if (res.ok) {
      return (await res.json()) as Project;
    }
  } catch {
    // Fallback to local seed project if backend is offline
  }

  const idx = FALLBACK_PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;
  const project = FALLBACK_PROJECTS[idx];
  return {
    ...project,
    prevProject:
      idx > 0
        ? { slug: FALLBACK_PROJECTS[idx - 1].slug, title: FALLBACK_PROJECTS[idx - 1].title }
        : null,
    nextProject:
      idx < FALLBACK_PROJECTS.length - 1
        ? { slug: FALLBACK_PROJECTS[idx + 1].slug, title: FALLBACK_PROJECTS[idx + 1].title }
        : null,
  };
}

/** Client-side API helper with credentials (HttpOnly cookies) & auto-refresh */
export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  retry = true,
): Promise<T> {
  const isFormData = options.body instanceof FormData;
  const headers: Record<string, string> = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers as Record<string, string>),
  };

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new Error(
      "Backend server (4000-port) ishga tushmagan. backend/.env ga Supabase DB parolini qo'yib backend'ni yoqing.",
    );
  }

  if (res.status === 401 && retry && !path.startsWith('/auth/')) {
    const refreshRes = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
    });
    if (refreshRes.ok) {
      return apiFetch<T>(path, options, false);
    }
  }

  if (!res.ok) {
    let message = `Xatolik (${res.status})`;
    try {
      const err = await res.json();
      if (Array.isArray(err.message)) message = err.message.join(', ');
      else if (err.message) message = err.message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
