import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Info, Search, X } from 'lucide-react';
import { MATH_CATEGORIES, getCategoryBySlug } from '../data/categoriesCatalog';
import { getToolBySlug } from '../data/toolsCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CircularOrb } from '../components/common/CircularOrb';
import { CircularCarousel } from '../components/common/CircularCarousel';
import { ToolCard } from '../components/common/ToolCard';
import { NotFoundPage } from './TrustPages';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const CategoryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const [query, setQuery] = useState('');

  if (!category) {
    return <NotFoundPage />;
  }

  const allCategoryTools = category.toolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCategoryTools;
    return allCategoryTools.filter((t) =>
      `${t.name} ${t.shortName} ${t.description} ${t.keywords.join(' ')}`.toLowerCase().includes(q)
    );
  }, [allCategoryTools, query]);

  const otherCategories = MATH_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/categories/${category.slug}`}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: category.name },
        ]}
      />

      {/* Category Hero Header */}
      <section className={`rounded-3xl bg-gradient-to-br ${category.pastelBg} p-6 sm:p-8 dark:from-[#161A36] dark:to-[#1E1636]`}>
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <CircularOrb
            gradient={category.orbGradient}
            shadow={category.orbShadow}
            iconName={category.iconName}
            symbol={category.symbol}
            size="xl"
          />
          <div className="flex-1">
            <p className={`text-xs font-extrabold uppercase tracking-wider ${category.accentText}`}>
              Category · {allCategoryTools.length} {allCategoryTools.length === 1 ? 'Calculator' : 'Calculators'}
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
              {category.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
              {category.description}
            </p>
            {category.highlightNote && (
              <p className="mt-3 inline-flex items-start gap-2 rounded-2xl bg-white/80 px-3.5 py-2 text-xs leading-relaxed text-[#172554] dark:bg-[#0D1024]/60 dark:text-slate-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>{category.highlightNote}</span>
              </p>
            )}
          </div>
        </div>

        {/* Search within Category */}
        <div className="relative mt-6 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6D28D9]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search inside ${category.shortName}...`}
            aria-label={`Search tools in ${category.name}`}
            className="h-12 w-full rounded-full border border-[#E4E8F5] bg-white pl-12 pr-10 text-sm text-[#172554] shadow-sm outline-none focus:border-[#6D28D9] focus:ring-4 focus:ring-[#6D28D9]/12 dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#5B6B8C] hover:bg-[#F5F0FF] hover:text-[#6D28D9]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* Circular Tool Icons Carousel (for quick horizontal browsing) */}
      {!query && allCategoryTools.length >= 3 && (
        <section className="mt-10">
          <h2 className="mb-2 font-display text-lg font-extrabold text-[#172554] sm:text-xl dark:text-white">
            Quick Access Tools
          </h2>
          <CircularCarousel
            items={allCategoryTools}
            keyExtractor={(t) => t.slug}
            ariaLabel={`${category.name} tools`}
            autoScrollIntervalMs={4200}
            showDots={false}
            renderItem={(tool, isCenter) => (
              <Link
                to={`/tools/${tool.slug}`}
                className="group flex w-[136px] flex-col items-center text-center sm:w-[156px]"
              >
                <CircularOrb
                  gradient={tool.orbGradient}
                  shadow={tool.orbShadow}
                  iconName={tool.iconName}
                  size="lg"
                  active={isCenter}
                />
                <span className="mt-3 font-display text-xs font-extrabold leading-tight text-[#172554] group-hover:text-[#6D28D9] sm:text-sm dark:text-white">
                  {tool.shortName}
                </span>
                <span className="mt-0.5 text-[11px] font-bold text-[#F97316]">Open →</span>
              </Link>
            )}
          />
        </section>
      )}

      {/* Full Grid of Circular 3D Tool Icons */}
      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
            Tools in {category.name} ({filteredTools.length})
          </h2>
          <Link to="/tools" className="text-sm font-bold text-[#6D28D9] hover:text-[#F97316] dark:text-purple-300">
            All 18 Tools →
          </Link>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rmb-card p-10 text-center">
            <p className="font-display text-base font-bold text-[#172554] dark:text-white">
              No tools in this category matched “{query}”
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-full bg-[#F5F0FF] px-5 py-2 text-xs font-bold text-[#6D28D9]"
            >
              Reset search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} variant="circular" />
            ))}
          </div>
        )}
      </section>

      <ResponsiveBannerSlot
        desktopPlacement="300x250_1"
        mobilePlacement="320x50_1"
        className="mt-10"
      />

      {/* Explore Other Categories */}
      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold text-[#172554] dark:text-white">
            Explore Other Categories
          </h2>
          <Link to="/categories" className="inline-flex items-center gap-1 text-sm font-bold text-[#6D28D9] hover:underline">
            <span>All 15</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/categories/${cat.slug}`}
              className="rmb-card group flex flex-col items-center p-4 text-center transition-all hover:-translate-y-0.5 hover:border-[#6D28D9]/40"
            >
              <CircularOrb
                gradient={cat.orbGradient}
                shadow={cat.orbShadow}
                iconName={cat.iconName}
                symbol={cat.symbol}
                size="md"
              />
              <span className="mt-2.5 font-display text-xs font-extrabold leading-tight text-[#172554] group-hover:text-[#6D28D9] dark:text-white">
                {cat.shortName}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
