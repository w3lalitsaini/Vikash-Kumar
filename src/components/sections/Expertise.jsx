import {
  Brain,
  CandlestickChart,
  Layers,
  LineChart,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { expertiseConfig } from '../../config/expertise';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

const ICON_MAP = {
  Zap,
  TrendingUp,
  LineChart,
  CandlestickChart,
  Layers,
  ShieldCheck,
  Brain,
  SlidersHorizontal,
};

export function Expertise() {
  const items = expertiseConfig.filter((item) => item.enabled);
  const primary = items.slice(0, 2);
  const secondary = items.slice(2);

  return (
    <section
      id="expertise"
      className="py-18 sm:py-26 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Analytical Framework"
          title="Understanding the Markets."
          description="Core disciplines that shape pre-market preparation, execution, and post-session review."
        />

        {/* Primary Specializations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {primary.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || LineChart;
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="h-full p-6 sm:p-7 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[var(--accent-muted)] flex items-center justify-center text-[var(--accent)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--accent)]">
                        {item.tag}
                      </p>
                      <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Supporting Disciplines */}
        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] divide-y sm:divide-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {secondary.map((item) => {
              const Icon = ICON_MAP[item.icon] || LineChart;
              return (
                <article
                  key={item.id}
                  className="p-6 border-[var(--border-subtle)] sm:border-b sm:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0"
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
