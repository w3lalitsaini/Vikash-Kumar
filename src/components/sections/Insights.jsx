import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Clock, Search, X } from 'lucide-react';
import { insightsConfig } from '../../config/insights';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

export function Insights() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return insightsConfig.articles.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section
      id="insights"
      className="py-20 sm:py-28 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Market Journal"
          title="Thoughts on the Markets."
          description="Notes on risk management, market structure, price action, and behavioral discipline."
          rightSlot={
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono-tabular text-[var(--text-secondary)]">
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{insightsConfig.sampleBadge}</span>
            </span>
          }
        />

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Article categories">
            {insightsConfig.categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes..."
              aria-label="Search market insights"
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="p-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No sample articles match your current filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.04}>
                <article className="group h-full flex flex-col justify-between p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[var(--accent)]">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-mono-tabular px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                        Sample
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[var(--text-primary)] leading-snug mb-2.5 group-hover:text-[var(--accent)] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)] font-mono-tabular">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readingTime}
                      </span>
                      <span>·</span>
                      <span>{article.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                      >
                        Quick Read
                      </button>
                      <Link
                        to={`/insights/${article.slug}`}
                        aria-label={`Open full page for ${article.title}`}
                        className="p-1.5 rounded-md bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Article Quick-Read Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-article-title"
              className="max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="text-xs font-mono-tabular uppercase tracking-wider text-[var(--accent)]">
                    {activeArticle.category} · {insightsConfig.sampleBadge}
                  </span>
                  <h3
                    id="modal-article-title"
                    className="mt-1.5 font-editorial text-2xl sm:text-3xl text-[var(--text-primary)]"
                  >
                    {activeArticle.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono-tabular text-[var(--text-secondary)]">
                    {activeArticle.date} · {activeArticle.readingTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article modal"
                  className="p-2 rounded-lg bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-6 space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <Link
                  to={`/insights/${activeArticle.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  <span>Open standalone article page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2 rounded-lg bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
