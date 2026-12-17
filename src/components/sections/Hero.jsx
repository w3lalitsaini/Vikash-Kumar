import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react';
import { profileConfig } from '../../config/profile';
import { Button } from '../common/Button';

const CANDLE_BARS = [
  { x: 14, open: 58, close: 42, high: 34, low: 66, bull: true },
  { x: 34, open: 44, close: 50, high: 38, low: 58, bull: false },
  { x: 54, open: 49, close: 32, high: 26, low: 54, bull: true },
  { x: 74, open: 34, close: 22, high: 16, low: 40, bull: true },
  { x: 94, open: 24, close: 30, high: 18, low: 36, bull: false },
  { x: 114, open: 29, close: 15, high: 10, low: 33, bull: true },
];

export function Hero() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-editorial-grid border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural vertical rule */}
      <div
        className="hidden lg:block absolute inset-y-0 left-1/2 w-px bg-[var(--border-subtle)] opacity-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span className="text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                {profileConfig.eyebrow}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] leading-[0.98] text-[var(--text-primary)] font-normal">
                Markets Move.
                <br />
                <span className="italic text-[var(--accent)]">Discipline</span> Wins.
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl">
                {profileConfig.heroIntro}
              </p>
            </div>

            {/* Key Profile Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 pb-1 border-y border-[var(--border-subtle)]">
              <div className="py-2">
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {profileConfig.specializations.join(' & ')}
                </p>
              </div>
              <div className="py-2">
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Experience
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)] tabular-nums">
                  {profileConfig.experience.range}
                </p>
              </div>
              <div className="py-2 col-span-2 sm:col-span-1">
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Platform Used
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {profileConfig.platform.name}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button size="lg" variant="primary" onClick={() => scrollTo('journey')}>
                <span>Explore My Journey</span>
                <ArrowDownRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => scrollTo('contact')}>
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          {/* Right Editorial Portrait Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Top-left floating market telemetry label */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 -left-4 z-10 px-3.5 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-lg">
                <Activity className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span className="text-[11px] font-mono-tabular text-[var(--text-primary)]">
                  STRUCTURE · PRICE ACTION
                </span>
              </div>

              {/* Portrait Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-elevated)]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={profileConfig.images.portrait}
                    alt={profileConfig.images.portraitAlt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>

                {/* Bottom Editorial Overlay Bar */}
                <div className="p-4 sm:p-5 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-[var(--text-primary)]">
                      {profileConfig.fullName}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {profileConfig.designation}
                    </p>
                  </div>

                  {/* Subtle Candlestick Graphic */}
                  <svg
                    viewBox="0 0 132 72"
                    className="w-24 h-12 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 62 L38 48 L66 36 L98 28 L126 14"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.28"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {CANDLE_BARS.map((bar, idx) => {
                      const top = Math.min(bar.open, bar.close);
                      const height = Math.max(Math.abs(bar.close - bar.open), 4);
                      const color = bar.bull ? 'var(--accent)' : 'var(--text-secondary)';
                      return (
                        <g key={idx}>
                          <line
                            x1={bar.x}
                            y1={bar.high}
                            x2={bar.x}
                            y2={bar.low}
                            stroke={color}
                            strokeWidth="1.5"
                            strokeOpacity="0.7"
                          />
                          <rect
                            x={bar.x - 4}
                            y={top}
                            width="8"
                            height={height}
                            rx="1.5"
                            fill={color}
                            fillOpacity={bar.bull ? 0.9 : 0.45}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Bottom-right risk discipline badge */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-right-3 z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span className="text-[11px] font-mono-tabular text-[var(--text-secondary)]">
                  PROCESS OVER PROMISES
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
