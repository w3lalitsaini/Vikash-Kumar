import { Globe2 } from 'lucide-react';
import { marketsConfig } from '../../config/markets';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

function Sparkline({ data }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 120;
  const height = 36;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-28 h-9 overflow-visible" aria-hidden="true">
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function Markets() {
  const enabledMarkets = marketsConfig.items.filter((m) => m.enabled);

  return (
    <section id="markets" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Market Focus Areas"
          title="One Mindset. Multiple Markets."
          description={marketsConfig.sectionNote}
          rightSlot={
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono-tabular text-[var(--text-secondary)]">
              <Globe2 className="w-4 h-4 text-[var(--accent)]" />
              <span>{enabledMarkets.length} Active Focus Areas</span>
            </div>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {enabledMarkets.map((market, idx) => (
            <Reveal key={market.id} delay={idx * 0.05}>
              <article className="h-full flex flex-col justify-between p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div>
                      <span className="text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-[var(--accent)]">
                        {market.code}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-[var(--text-primary)]">
                        {market.name}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[11px] font-mono-tabular px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {market.status}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {market.description}
                  </p>

                  <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-5">
                    <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                      Analysis Approach
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {market.approach}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)]">
                      {market.metricsLabel}
                    </p>
                    <p className="text-xs font-medium text-[var(--text-primary)] mt-0.5 tabular-nums">
                      {market.metricsValue}
                    </p>
                  </div>
                  <Sparkline data={market.sparkline} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
