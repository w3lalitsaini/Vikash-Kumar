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

  return (
    <section
      id="expertise"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Analytical Framework"
          title="Understanding the Markets."
          description="Core disciplines and study areas that shape pre-market preparation, execution, and post-session review."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || LineChart;
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-all duration-200">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent-muted)] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono-tabular uppercase tracking-wider px-2.5 py-1 rounded-md bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono-tabular text-[var(--text-secondary)]">
                    <span>0{idx + 1}</span>
                    <span className="group-hover:text-[var(--accent)] transition-colors">
                      {item.verified ? 'Core Focus' : 'Configurable'}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
