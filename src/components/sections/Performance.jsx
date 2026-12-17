import { AlertCircle } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { performanceConfig } from '../../config/performance';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { MonthlyPerformance } from '../charts/MonthlyPerformance';
import { TradingActivity } from '../charts/TradingActivity';

const OUTCOME_COLORS = {
  positive: 'var(--accent)',
  loss: 'var(--chart-loss)',
  neutral: 'var(--text-secondary)',
};

export function Performance() {
  if (!performanceConfig.enabled) return null;

  return (
    <section id="performance" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Analytics & Journal"
          title="Process Over Promises."
          description="Structured visual framework for tracking execution discipline, session activity, and risk-to-reward adherence."
          rightSlot={
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--accent-muted)] border border-[var(--accent)]/30 text-xs font-mono-tabular text-[var(--accent)]">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{performanceConfig.demoBadge}</span>
            </span>
          }
        />

        {/* Clear Demo Mode Notice */}
        <Reveal>
          <div className="mb-8 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] px-4 py-3.5 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
            <AlertCircle className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5 sm:mt-0" />
            <p>{performanceConfig.demoNotice}</p>
          </div>
        </Reveal>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {performanceConfig.summaryMetrics.map((metric, idx) => (
            <Reveal key={metric.id} delay={idx * 0.04}>
              <div className="p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)]">
                  {metric.label}
                </p>
                <p className="mt-2 text-lg sm:text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{metric.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Reveal className="lg:col-span-7 p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Monthly Process &amp; Consistency Index
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Sample discipline score trend (0–100 scale)
                </p>
              </div>
              <span className="text-[11px] font-mono-tabular px-2.5 py-1 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                {performanceConfig.demoBadge}
              </span>
            </div>
            <MonthlyPerformance data={performanceConfig.monthlyIndexData} />
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-5 p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Session Activity Breakdown
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Illustrative distribution of market review &amp; setup days
                </p>
              </div>
              <span className="text-[11px] font-mono-tabular px-2.5 py-1 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                {performanceConfig.demoBadge}
              </span>
            </div>
            <TradingActivity data={performanceConfig.activityDistribution} />
          </Reveal>

          {/* Win/Loss Distribution (Rule-based sample) */}
          <Reveal delay={0.08} className="lg:col-span-5 p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Sample Outcome Distribution
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Illustrative rule-adherence breakdown
                </p>
              </div>
              <span className="text-[11px] font-mono-tabular px-2.5 py-1 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                Demo
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={performanceConfig.outcomeBreakdown}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={44}
                      outerRadius={68}
                      paddingAngle={3}
                    >
                      {performanceConfig.outcomeBreakdown.map((entry) => (
                        <Cell key={entry.name} fill={OUTCOME_COLORS[entry.type]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val) => [`${val}% (Sample)`, 'Share']}
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        borderColor: 'var(--border-strong)',
                        borderRadius: '0.5rem',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <ul className="space-y-3">
                {performanceConfig.outcomeBreakdown.map((item) => (
                  <li key={item.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <span
                        className="w-2.5 h-2.5 rounded-xs"
                        style={{ backgroundColor: OUTCOME_COLORS[item.type] }}
                      />
                      {item.name}
                    </span>
                    <span className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                      {item.value}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Risk-to-Reward Sample */}
          <Reveal delay={0.1} className="lg:col-span-7 p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Risk-to-Reward Ratio Profile
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Sample planned 1R risk vs target reward multiples
                </p>
              </div>
              <span className="text-[11px] font-mono-tabular px-2.5 py-1 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                {performanceConfig.demoBadge}
              </span>
            </div>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={performanceConfig.riskRewardSeries}
                  margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                >
                  <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="setup"
                    stroke="var(--text-secondary)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--text-secondary)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-strong)',
                      borderRadius: '0.5rem',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="risk" name="Risk (R)" fill="var(--chart-loss)" radius={[4, 4, 0, 0]} maxBarSize={24} />
                  <Bar dataKey="reward" name="Target Reward (R)" fill="var(--accent)" radius={[4, 4, 0, 0]} maxBarSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
