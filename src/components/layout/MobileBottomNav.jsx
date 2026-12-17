import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, BookOpen, Globe2, Home, MessageSquare } from 'lucide-react';

const MOBILE_TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'markets', label: 'Markets', icon: Globe2 },
  { id: 'performance', label: 'Stats', icon: BarChart3 },
  { id: 'insights', label: 'Insights', icon: BookOpen },
  { id: 'contact', label: 'Connect', icon: MessageSquare },
];

export function MobileBottomNav() {
  const [activeId, setActiveId] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') return;
    const elements = MOBILE_TABS.map((t) => document.getElementById(t.id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleTap = (id) => {
    setActiveId(id);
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
    <nav
      aria-label="Mobile app navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--nav-bg)] backdrop-blur-lg border-t border-[var(--border-subtle)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-16">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === '/' && activeId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTap(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors cursor-pointer ${
                isActive ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 w-7 h-0.5 rounded-full bg-[var(--accent)]" />
              )}
              <Icon className="w-[18px] h-[18px]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
