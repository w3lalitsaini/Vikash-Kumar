import { marketsConfig } from '../../config/markets';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

function Sparkline({ data }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 110;
  const height = 32;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-24 h-8 overflow-visible" aria-hidden="true">
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.75"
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
    <section id="markets" className="py-18 sm:py-26 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Market Focus Areas"
          title="One Mindset. Multiple Markets."
          description={marketsConfig.sectionNote}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {enabledMarkets.map((market, idx) => (
            <Reveal key={market.id} delay={idx * 0.04}>
              <article className="h-full flex flex-col justify-between p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[11px] font-mono-tabular uppercase tracking-[0.16em] text-[var(--accent)]">
                      {market.code}
                    </span>
                    <Sparkline data={market.sparkline} />
                  </div>

                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2.5">
                    {market.name}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    {market.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
                  <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                    <span className="text-[var(--text-secondary)]">Approach: </span>
                    {market.approach}
                  </p>
                  <p className="text-[11px] font-mono-tabular text-[var(--text-secondary)] tabular-nums">
                    {market.metricsLabel}: {market.metricsValue}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
