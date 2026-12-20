import { Code2 } from 'lucide-react';
import { UI_DICT } from '@/lib/i18n';
import { Locale, Technology } from '@/lib/types';

interface Props {
  locale: Locale;
  technologies: Technology[];
}

export function TechSliderSection({ locale, technologies }: Props) {
  if (!technologies.length) return null;
  const dict = UI_DICT[locale];
  // Duplicate list for seamless infinite marquee loop
  const loopItems = [...technologies, ...technologies];

  return (
    <section id="technologies" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span
            className="font-mono-code inline-block rounded-full px-3.5 py-1 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-tint)',
              color: 'var(--accent-link)',
            }}
          >
            {dict.sections.techBadge}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.sections.techTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            {dict.sections.techSubtitle}
          </p>
        </div>
      </div>

      {/* Auto-scrolling Infinite Marquee with Fade Edges */}
      <div className="relative overflow-hidden py-2">
        <div
          className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 sm:w-32"
          style={{
            background: 'linear-gradient(90deg, var(--bg-canvas) 0%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 sm:w-32"
          style={{
            background: 'linear-gradient(270deg, var(--bg-canvas) 0%, transparent 100%)',
          }}
        />

        <div className="animate-tech-marquee gap-4 px-4">
          {loopItems.map((tech, index) => (
            <div
              key={`${tech.id}-${index}`}
              className="flex cursor-pointer items-center gap-3 rounded-full border px-5 py-3 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_6px_20px_rgba(47,107,255,0.18)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {tech.iconUrl ? (
                <img
                  src={tech.iconUrl}
                  alt={tech.name}
                  className="h-5 w-5 rounded object-contain"
                />
              ) : (
                <Code2 className="h-4 w-4" style={{ color: 'var(--accent-link)' }} />
              )}
              <span className="whitespace-nowrap text-sm font-semibold">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
