import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import {
  GUIDE_GROUPS,
  GuideGroup,
  MATH_ARTICLES,
  getGuideGroup,
} from '../data/articlesCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const GuidesDirectoryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<GuideGroup>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATH_ARTICLES.filter((art) => {
      const grp = getGuideGroup(art);
      const groupMatch = selectedGroup === 'All' || grp === selectedGroup;
      const qMatch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        grp.toLowerCase().includes(q);
      return groupMatch && qMatch;
    });
  }, [query, selectedGroup]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title="Mathematics Guides – Formulas, Concepts & Worked Examples | RajMathBox"
        description={`Explore ${MATH_ARTICLES.length} original mathematics guides covering fundamentals, algebra, geometry, trigonometry, calculus, statistics, probability, advanced math, and practical math.`}
        path="/guides"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'RajMathBox Mathematics Guides',
          url: 'https://www.rajmathbox.online/guides',
          description: `Educational mathematics guides with verified formulas, solved examples, and links to interactive calculators.`,
        }}
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Guides' }]} />

      {/* Header Banner */}
      <section className="mb-8 rounded-3xl bg-gradient-to-br from-[#F5F0FF] via-[#EFF6FF] to-[#FFF7ED] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#1E1636]">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              <BookOpen className="h-4 w-4 text-[#059669]" />
              <span>Educational Resources · {MATH_ARTICLES.length} Guides</span>
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
              Mathematics Guides
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
              Clear explanations, properly formatted formulas, step-by-step solved examples, and direct links to working calculators for students, teachers, and professionals.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D28D9]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${MATH_ARTICLES.length} math guides...`}
              aria-label="Search math guides"
              className="h-11 w-full rounded-full border border-[#E4E8F5] bg-white pl-10 pr-9 text-sm text-[#172554] shadow-sm outline-none focus:border-[#6D28D9] focus:ring-4 focus:ring-[#6D28D9]/12 dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear guide search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5B6B8C] hover:text-[#6D28D9]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Topic Group Filter Tabs */}
      <div className="no-scrollbar mb-7 flex items-center gap-2 overflow-x-auto pb-1">
        {GUIDE_GROUPS.map((group) => {
          const count =
            group === 'All'
              ? MATH_ARTICLES.length
              : MATH_ARTICLES.filter((a) => getGuideGroup(a) === group).length;
          const active = selectedGroup === group;
          return (
            <button
              key={group}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? 'border-[#6D28D9] bg-[#6D28D9] text-white shadow-sm'
                  : 'border-[#E4E8F5] bg-white text-[#172554] hover:border-[#6D28D9]/45 hover:text-[#6D28D9] dark:border-[#2A3261] dark:bg-[#161A36] dark:text-slate-200'
              }`}
            >
              {group} ({count})
            </button>
          );
        })}
      </div>

      {/* Guides Grid */}
      {filtered.length === 0 ? (
        <div className="rmb-card p-10 text-center">
          <p className="font-display text-lg font-extrabold text-[#172554] dark:text-white">
            No guides match “{query}”
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedGroup('All');
            }}
            className="rmb-btn-purple mt-4 rounded-full px-6 py-2.5 text-sm font-bold text-white"
          >
            Show All {MATH_ARTICLES.length} Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art, index) => {
            const grp = getGuideGroup(art);
            return (
              <Link
                key={art.slug}
                to={`/guides/${art.slug}`}
                className="rmb-card group flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6D28D9]/45 hover:shadow-[0_14px_30px_-12px_rgba(109,40,217,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5B6B8C] dark:text-slate-400">
                    <span className="font-bold text-[#6D28D9] dark:text-purple-300">
                      {grp}
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {String(index + 1).padStart(2, '0')} · {art.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-base font-extrabold leading-snug text-[#172554] group-hover:text-[#6D28D9] sm:text-lg dark:text-white dark:group-hover:text-purple-300">
                    {art.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
                    {art.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E4E8F5] pt-3.5 text-sm font-bold text-[#6D28D9] group-hover:text-[#F97316] dark:border-slate-800 dark:text-purple-300">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    <span>Read Guide</span>
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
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
