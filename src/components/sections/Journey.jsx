import { Compass } from 'lucide-react';
import { journeyConfig } from '../../config/journey';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Journey() {
  return (
    <section id="journey" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Progression"
          title="The Journey So Far."
          description={journeyConfig.note}
          rightSlot={
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono-tabular text-[var(--text-primary)]">
              <Compass className="w-4 h-4 text-[var(--accent)]" />
              <span>{journeyConfig.experienceSummary}</span>
            </div>
          }
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[var(--border-subtle)] space-y-6">
          {journeyConfig.milestones.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05} className="relative">
              {/* Timeline Node */}
              <span
                className="absolute -left-[31px] sm:-left-[47px] top-6 w-3 h-3 rounded-full bg-[var(--bg-primary)] border-2 border-[var(--accent)]"
                aria-hidden="true"
              />

              <div className="p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[var(--accent)]">
                    Stage {item.step} · {item.period}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
