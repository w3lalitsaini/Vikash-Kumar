import { ArrowUpRight } from 'lucide-react';
import { getEnabledSocials } from '../../config/social';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { SocialIcon } from '../common/SocialIcon';

export function SocialLinks() {
  const socials = getEnabledSocials();

  return (
    <section
      id="social"
      className="py-20 sm:py-24 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Channels"
          title="Stay Connected."
          description="Direct channels for market discussions, professional inquiries, and staying updated."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {socials.map((item, idx) => {
            const isExternal = item.url.startsWith('http');

            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <a
                  href={item.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent-muted)] transition-colors">
                        <SocialIcon id={item.id} className="w-5 h-5" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>

                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-xs font-mono-tabular text-[var(--accent)]">
                      {item.handle}
                    </p>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    Open {item.label}
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
