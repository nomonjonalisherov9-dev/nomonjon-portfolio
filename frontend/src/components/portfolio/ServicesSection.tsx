import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Figma,
  Globe,
  Layers,
  Layout,
  ShoppingBag,
} from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Locale, ServiceItem, tLoc } from '@/lib/types';

interface Props {
  locale: Locale;
  services: ServiceItem[];
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Layout,
  Briefcase,
  ShoppingBag,
  Layers,
  Figma,
  Globe,
  Code2,
};

export function ServicesSection({ locale, services }: Props) {
  if (!services.length) return null;
  const dict = UI_DICT[locale];

  return (
    <section id="services" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span
            className="font-mono-code inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-tint)',
              color: 'var(--accent-link)',
            }}
          >
            {dict.sections.servicesBadge}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.sections.servicesTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {dict.sections.servicesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const IconComp = (service.iconName && ICON_MAP[service.iconName]) || Code2;
            const num = String(index + 1).padStart(2, '0');
            return (
              <div
                key={service.id}
                className="stitch-card stitch-card-hover flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: 'var(--accent-tint)',
                        color: 'var(--accent-link)',
                      }}
                    >
                      <IconComp className="h-5 w-5" />
                    </div>
                    <span
                      className="font-mono-code text-sm font-semibold"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold">
                    {tLoc(service.title, locale)}
                  </h3>
                  <p
                    className="mt-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {tLoc(service.description, locale)}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline"
                    style={{ color: 'var(--accent-link)' }}
                  >
                    {dict.sections.orderNow}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
