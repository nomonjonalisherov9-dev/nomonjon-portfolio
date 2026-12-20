export type Locale = 'uz' | 'ru' | 'en';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface SiteSetting {
  id: string;
  brandName: string;
  logoBadge: string;
  logoUrl: string | null;
  heroImageUrl: string | null;
  isAvailable: boolean;
  availabilityText: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroDescription: LocalizedText;
  aboutTitle: LocalizedText;
  aboutText: LocalizedText;
  footerText: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  email: string | null;
  phone: string | null;
  telegramUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  telegramBotToken?: string | null;
  telegramChatId?: string | null;
}

export interface Technology {
  id: string;
  name: string;
  iconUrl: string | null;
  category: string | null;
  order: number;
  isActive: boolean;
}

export interface Experience {
  id: string;
  company: string;
  companyLogoUrl: string | null;
  role: LocalizedText;
  description: LocalizedText;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  techStack: string[];
  order: number;
  isActive: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  coverImageUrl: string | null;
  galleryUrls: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  techStack: string[];
  order: number;
  isFeatured: boolean;
  isPublished: boolean;
  prevProject?: { slug: string; title: LocalizedText } | null;
  nextProject?: { slug: string; title: LocalizedText } | null;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  iconName: string | null;
  order: number;
  isActive: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: 'NEW' | 'READ' | 'ARCHIVED';
  ipAddress: string | null;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR';
  isActive?: boolean;
  mustChangePassword: boolean;
  createdAt?: string;
}

export interface DashboardData {
  stats: {
    projectsCount: number;
    servicesCount: number;
    technologiesCount: number;
    experiencesCount: number;
    unreadMessagesCount: number;
    totalMessagesCount: number;
  };
  recentMessages: ContactMessage[];
}

export function tLoc(text: LocalizedText | null | undefined, locale: Locale): string {
  if (!text) return '';
  return text[locale] || text.uz || text.en || text.ru || '';
}
