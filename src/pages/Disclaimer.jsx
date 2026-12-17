import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { profileConfig } from '../config/profile';

export function Disclaimer() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <h1 className="font-editorial text-4xl sm:text-5xl text-[var(--text-primary)]">
          Financial &amp; Educational Disclaimer
        </h1>

        <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          <p>{profileConfig.disclaimer}</p>
          <p>
            {profileConfig.fullName} is an independent market participant and trader. Nothing on
            this website constitutes SEBI-registered investment advice, portfolio management, or a
            solicitation to buy or sell any financial instrument.
          </p>
          <p>
            References to {profileConfig.platform.name} reflect personal platform usage only and
            do not imply partnership, endorsement, or live broker integration. Any charts marked as
            &ldquo;Illustrative Demo Data&rdquo; are sample visualizations for interface
            demonstration only.
          </p>
        </div>
      </div>
    </main>
  );
}
