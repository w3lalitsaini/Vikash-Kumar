import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { profileConfig } from '../../config/profile';
import { Button } from '../common/Button';

export function Hero() {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <p className="text-[11px] font-mono-tabular uppercase tracking-[0.22em] text-[var(--accent)]">
              {profileConfig.eyebrow}
            </p>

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
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 pb-3 border-y border-[var(--border-subtle)]">
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                  {profileConfig.specializations.join(' & ')}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Experience
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)] tabular-nums">
                  {profileConfig.experience.range}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Platform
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

          {/* Right Editorial Portrait */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-elevated)]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={profileConfig.images.portrait}
                  alt={profileConfig.images.portraitAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="px-5 py-4 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-[var(--text-primary)]">
                    {profileConfig.fullName}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {profileConfig.designation}
                  </p>
                </div>
                <span className="text-[11px] font-mono-tabular text-[var(--accent)]">
                  IN · MARKETS
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
