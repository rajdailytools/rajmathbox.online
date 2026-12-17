import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { MATH_ARTICLES } from '../data/articlesCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const ArticlesDirectoryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(MATH_ARTICLES.map((a) => a.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATH_ARTICLES.filter((a) => {
      const catMatch = selectedCat === 'All' || a.category === selectedCat;
      const qMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [query, selectedCat]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <SeoHead
        title="30 Mathematics Guides, Formulas & Tutorials | RajMathBox"
        description="Read 30 comprehensive mathematics articles covering formulas, algebra, fractions, percentages, prime numbers, mensuration, trigonometry, statistics, and exam prep."
        path="/articles"
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Math Articles' }]} />

      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#18213B] sm:text-4xl dark:text-white">
            Mathematics Learning Guides (30)
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#64708A] sm:text-base dark:text-slate-400">
            Clear mathematical explanations, verified formulas, and solved examples paired with our interactive calculators.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64708A]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 30 math guides..."
            aria-label="Search math articles"
            className="rmb-input w-full py-2.5 pr-4 pl-10 text-sm"
          />
        </div>
      </div>

      {/* Topic Filter Tabs */}
      <div className="mb-7 flex flex-wrap gap-1.5 rounded-xl border border-[#DFE5F2] bg-white p-1.5 dark:border-slate-800 dark:bg-[#131A2F]">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedCat === cat
                ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rmb-card p-10 text-center">
          <p className="font-display text-lg font-bold text-[#18213B] dark:text-white">
            No articles match "{query}"
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCat('All');
            }}
            className="mt-4 rounded-xl bg-[#312E81] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2563EB]"
          >
            Show All 30 Articles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art, index) => (
            <Link
              key={art.slug}
              to={`/articles/${art.slug}`}
              className="rmb-card group flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#64708A] dark:text-slate-400">
                  <span className="font-semibold text-[#2563EB] dark:text-blue-400">
                    {art.category}
                  </span>
                  <span>
                    {String(index + 1).padStart(2, '0')} · {art.readTime}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#18213B] group-hover:text-[#312E81] dark:text-white dark:group-hover:text-indigo-300">
                  {art.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
                  {art.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#DFE5F2] pt-3.5 text-sm font-semibold text-[#312E81] dark:border-slate-800 dark:text-indigo-300">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  <span>Read Guide</span>
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      )}

      <ResponsiveBannerSlot
        desktopPlacement="300x250_1"
        mobilePlacement="320x50_1"
        className="mt-10"
      />
    </div>
  );
};
