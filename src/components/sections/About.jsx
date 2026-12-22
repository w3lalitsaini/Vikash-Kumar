import { profileConfig } from '../../config/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function About() {
  return (
    <section id="about" className="py-18 sm:py-26 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About & Philosophy"
          title={profileConfig.about.title}
          description={profileConfig.about.lead}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative Column */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="space-y-5 text-base text-[var(--text-secondary)] leading-relaxed">
              {profileConfig.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[var(--border-subtle)]">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--accent)]">
                  Core Styles
                </p>
                <p className="mt-1.5 text-base font-medium text-[var(--text-primary)]">
                  Intraday &amp; Swing Trading
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Structured around market structure, clean price action, and predefined risk.
                </p>
              </div>
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--accent)]">
                  Market Tenure
                </p>
                <p className="mt-1.5 text-base font-medium text-[var(--text-primary)] tabular-nums">
                  {profileConfig.experience.range}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Focused on continuous learning, trade journaling, and disciplined execution.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Principles Column */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 sm:p-8">
              <p className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[var(--text-secondary)] pb-4 mb-5 border-b border-[var(--border-subtle)]">
                Guiding Principles
              </p>

              <ul className="divide-y divide-[var(--border-subtle)]">
                {profileConfig.about.principles.map((principle, idx) => (
                  <li key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4">
                    <span className="text-xs font-mono-tabular text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                      {principle}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] italic">
                &ldquo;{profileConfig.altTagline}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
