import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { profileConfig } from '../config/profile';

export function Privacy() {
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
          Privacy Policy
        </h1>

        <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          <p>
            This personal portfolio website for {profileConfig.fullName} is a static, frontend-only
            web application. It does not operate a backend database, user authentication system,
            or automated tracking analytics.
          </p>
          <p>
            <strong className="text-[var(--text-primary)]">Theme Preference:</strong> Your
            selected Dark or Light theme preference is stored locally in your browser via{' '}
            <code className="font-mono-tabular text-xs px-1.5 py-0.5 rounded bg-[var(--bg-surface)]">
              localStorage
            </code>{' '}
            solely to preserve your display preference across reloads.
          </p>
          <p>
            <strong className="text-[var(--text-primary)]">Contact Form:</strong> Entries typed
            into the contact form are validated client-side in your browser and are not stored or
            transmitted to any server. Direct inquiries made via external email or WhatsApp links
            are governed by the respective service providers.
          </p>
        </div>
      </div>
    </main>
  );
}
