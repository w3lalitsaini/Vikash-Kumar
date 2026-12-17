import { Monitor, Shield, Terminal } from 'lucide-react';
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
          <div className="rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                <Terminal className="w-4 h-4 text-[var(--accent)]" />
                <span className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-primary)]">
                  Primary Broker Platform
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)]">
                {profileConfig.platform.name}
              </h3>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {profileConfig.platform.statement} The workflow emphasizes clean chart layouts,
                disciplined order placement, and maintaining a calm, distraction-free execution
                environment.
              </p>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--accent)] pl-3.5">
                {profileConfig.platform.disclaimer}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-start gap-3.5">
                <Monitor className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Charting &amp; Order Execution
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                    Used for market access, watchlist tracking, and intraday/swing order management.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-start gap-3.5">
                <Shield className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Independent Workflow
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                    All market analysis, risk sizing, and journaling are performed independently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
