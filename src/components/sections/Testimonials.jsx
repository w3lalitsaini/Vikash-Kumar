import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsConfig } from '../../config/testimonials';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Testimonials() {
  const [index, setIndex] = useState(0);

  if (!testimonialsConfig.enabled) return null;

  const items = testimonialsConfig.items;
  const current = items[index];

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Peer Perspectives"
          title="Words & Connections."
          description={testimonialsConfig.placeholderNotice}
        />

        <Reveal>
          <div className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)]">
                {current.label}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial slot"
                  className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial slot"
                  className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="max-w-3xl">
              <Quote className="w-7 h-7 text-[var(--accent)] opacity-60 mb-4" />
              <p className="font-editorial text-2xl sm:text-3xl leading-snug text-[var(--text-primary)]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {current.author}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{current.role}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {items.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Select slot ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        i === index ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-[var(--border-strong)]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
