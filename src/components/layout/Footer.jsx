import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profileConfig } from '../../config/profile';
import { getEnabledSocials } from '../../config/social';
import { SocialIcon } from '../common/SocialIcon';

const QUICK_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'markets', label: 'Markets' },
  { id: 'performance', label: 'Performance' },
  { id: 'insights', label: 'Insights' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const socials = getEnabledSocials();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                VK
              </span>
              <span className="font-semibold tracking-[0.14em] text-sm text-[var(--text-primary)]">
                {profileConfig.brandName}.
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
              {profileConfig.heroIntro}
            </p>
            <p className="text-xs font-mono-tabular text-[var(--text-secondary)]">
              {profileConfig.designation} · {profileConfig.platform.name} User
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono-tabular uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5">
              {socials.map((item) => {
                const isExternal = item.url.startsWith('http');
                return (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <SocialIcon id={item.id} className="w-4 h-4 text-[var(--accent)]" />
                      <span>{item.label}</span>
                      <span className="text-xs opacity-65 font-mono-tabular">
                        ({item.handle})
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-8 space-y-5">
          <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4">
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              <span className="font-semibold text-[var(--text-primary)]">
                Risk &amp; Educational Disclaimer:{' '}
              </span>
              {profileConfig.disclaimer}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
            <p>
              &copy; {new Date().getFullYear()} {profileConfig.fullName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link to="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/disclaimer" className="hover:text-[var(--text-primary)] transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
