import { profileConfig } from '../../config/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Platform() {
  return (
    <section className="py-16 sm:py-22 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Execution Environment"
          title="My Trading Environment."
          description={profileConfig.platform.statement}
        />

        <Reveal>
          <div className="rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h3 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)]">
                {profileConfig.platform.name}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Used for market access, watchlist organization, and intraday/swing order
                execution—paired with independent chart study and post-session review.
              </p>
            </div>

            <div className="lg:max-w-sm border-l-2 border-[var(--accent)] pl-4">
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {profileConfig.platform.disclaimer}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
