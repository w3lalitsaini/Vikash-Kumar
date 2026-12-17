import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { insightsConfig } from '../config/insights';
import { profileConfig } from '../config/profile';
import { Button } from '../components/common/Button';

export function Article() {
  const { slug } = useParams();
  const article = insightsConfig.articles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <p className="text-xs font-mono-tabular uppercase tracking-widest text-[var(--accent)]">
          Article Not Found
        </p>
        <h1 className="font-editorial text-4xl text-[var(--text-primary)]">
          This note could not be located.
        </h1>
        <Button to="/" variant="secondary">
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Button>
      </main>
    );
  }

  return (
    <main className="py-16 sm:py-24">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="space-y-4 pb-8 border-b border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular">
            <span className="text-[var(--accent)] uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-[var(--text-secondary)]">·</span>
            <span className="px-2.5 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
              {insightsConfig.sampleBadge}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[var(--text-primary)]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono-tabular text-[var(--text-secondary)]">
            <span>By {profileConfig.fullName}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
          </div>
        </div>

        <div className="py-8 space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          <p className="text-[var(--text-primary)] font-medium">{article.excerpt}</p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            <strong className="text-[var(--text-primary)]">Educational Note: </strong>
            {profileConfig.disclaimer}
          </p>
        </div>
      </article>
    </main>
  );
}
