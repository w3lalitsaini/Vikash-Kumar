import { CheckCircle2 } from 'lucide-react';
import { profileConfig } from '../../config/profile';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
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

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--accent)]">
                  Core Styles
                </p>
                <p className="mt-2 text-base font-medium text-[var(--text-primary)]">
                  Intraday &amp; Swing Trading
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Structured around market structure, clean price action, and predefined risk.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--accent)]">
                  Market Tenure
                </p>
                <p className="mt-2 text-base font-medium text-[var(--text-primary)] tabular-nums">
                  {profileConfig.experience.range}
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Focused on continuous learning, trade journaling, and disciplined execution.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Principles Column */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border-subtle)]">
                <span className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  Guiding Principles
                </span>
                <span className="text-xs font-mono-tabular text-[var(--accent)]">04 RULES</span>
              </div>

              <ul className="space-y-4">
                {profileConfig.about.principles.map((principle, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                        {principle}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-[var(--text-secondary)] italic">
                &ldquo;{profileConfig.altTagline}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
