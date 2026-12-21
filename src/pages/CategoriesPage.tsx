import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { MATH_CATEGORIES } from '../data/categoriesCatalog';
import { MATH_TOOLS } from '../data/toolsCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CircularOrb } from '../components/common/CircularOrb';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const CategoriesPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MATH_CATEGORIES;
    return MATH_CATEGORIES.filter((cat) =>
      `${cat.name} ${cat.shortName} ${cat.description} ${cat.keywords.join(' ')}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title="All 15 Math Tool Categories | RajMathBox"
        description="Browse all 15 mathematics tool categories on RajMathBox including Basic Math, Algebra, Geometry, Trigonometry, Calculus, Statistics, Probability, Fractions, Percentages, and Financial Math."
        path="/categories"
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />

      <div className="mb-8 rounded-3xl bg-gradient-to-br from-[#F5F0FF] via-[#EFF6FF] to-[#FFF7ED] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#1E1636]">
        <h1 className="font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
          Math Tool Categories
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
          Explore all {MATH_CATEGORIES.length} organized categories linking directly to our {MATH_TOOLS.length} free online mathematics calculators.
        </p>

        {/* Internal category search */}
        <div className="relative mt-5 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6D28D9]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories (e.g., Algebra, Geometry, Finance)..."
            aria-label="Filter categories"
            className="h-12 w-full rounded-full border border-[#E4E8F5] bg-white pl-12 pr-10 text-sm text-[#172554] shadow-sm outline-none focus:border-[#6D28D9] focus:ring-4 focus:ring-[#6D28D9]/12 dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear category search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5B6B8C] hover:bg-[#F5F0FF] hover:text-[#6D28D9]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="rmb-card p-10 text-center">
          <p className="font-display text-base font-bold text-[#172554] dark:text-white">
            No categories matched “{query}”
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 rounded-full bg-[#F5F0FF] px-5 py-2 text-xs font-bold text-[#6D28D9] hover:bg-[#EDE9FE]"
          >
            Show all 15 categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filteredCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="group flex flex-col items-center rounded-3xl border border-[#E4E8F5] bg-white p-5 text-center shadow-[0_6px_20px_-10px_rgba(109,40,217,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#6D28D9]/45 hover:shadow-[0_14px_30px_-12px_rgba(109,40,217,0.24)] dark:border-[#2A3261] dark:bg-[#161A36]"
            >
              <CircularOrb
                gradient={cat.orbGradient}
                shadow={cat.orbShadow}
                iconName={cat.iconName}
                symbol={cat.symbol}
                size="lg"
              />
              <h2 className="mt-4 font-display text-sm font-extrabold leading-snug text-[#172554] group-hover:text-[#6D28D9] sm:text-[15px] dark:text-white dark:group-hover:text-purple-300">
                {cat.name}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5B6B8C] dark:text-slate-400">
                {cat.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] group-hover:text-[#F97316] dark:text-purple-300">
                <span>
                  {cat.toolSlugs.length} {cat.toolSlugs.length === 1 ? 'Tool' : 'Tools'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      )}

      <ResponsiveBannerSlot
        desktopPlacement="468x60_1"
        mobilePlacement="320x50_1"
        className="mt-10"
      />
    </div>
  );
};
