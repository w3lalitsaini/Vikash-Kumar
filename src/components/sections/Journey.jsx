import { journeyConfig } from '../../config/journey';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Journey() {
  return (
    <section id="journey" className="py-18 sm:py-26 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Progression"
          title="The Journey So Far."
          description={journeyConfig.note}
        />

        <div className="relative pl-6 sm:pl-10 border-l border-[var(--border-subtle)] space-y-6">
          {journeyConfig.milestones.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04} className="relative">
              <span
                className="absolute -left-[31px] sm:-left-[47px] top-6 w-3 h-3 rounded-full bg-[var(--bg-primary)] border-2 border-[var(--accent)]"
                aria-hidden="true"
              />

              <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <span className="text-xs font-mono-tabular text-[var(--accent)]">
                  {item.step}
                </span>
                <h3 className="mt-1 text-lg sm:text-xl font-semibold text-[var(--text-primary)] mb-2">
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
