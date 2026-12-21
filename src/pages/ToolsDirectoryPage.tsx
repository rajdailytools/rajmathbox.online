import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, LayoutGrid, CircleDot } from 'lucide-react';
import { MATH_TOOLS } from '../data/toolsCatalog';
import { MATH_CATEGORIES } from '../data/categoriesCatalog';
import { useAppContext } from '../context/AppContext';
import { CategorySlug } from '../types/math';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { AdvancedSearchBar, SortOption } from '../components/common/AdvancedSearchBar';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

interface ToolsDirectoryPageProps {
  initialMode?: 'all' | 'saved';
}

export const ToolsDirectoryPage: React.FC<ToolsDirectoryPageProps> = ({
  initialMode = 'all',
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks } = useAppContext();

  const initialCat = (searchParams.get('category') as CategorySlug | 'all') || 'all';
  const initialQ = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    MATH_CATEGORIES.some((c) => c.slug === initialCat) ? initialCat : 'all'
  );
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'circular'>('grid');

  const isSavedView = initialMode === 'saved';

  const handleCategoryChange = (cat: CategorySlug | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const base = isSavedView
      ? MATH_TOOLS.filter((t) => bookmarks.includes(t.slug))
      : MATH_TOOLS;

    const q = query.trim().toLowerCase();
    const list = base.filter((t) => {
      if (selectedCategory !== 'all' && !t.categorySlugs.includes(selectedCategory)) {
        return false;
      }
      if (!q) return true;
      const catNames = t.categorySlugs
        .map((s) => MATH_CATEGORIES.find((c) => c.slug === s)?.name ?? '')
        .join(' ');
      return `${t.name} ${t.shortName} ${t.description} ${t.categoryLabel} ${catNames} ${t.keywords.join(' ')}`
        .toLowerCase()
        .includes(q);
    });

    const sorted = [...list];
    if (sortBy === 'alpha-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'alpha-desc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === 'popular') sorted.sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    if (sortBy === 'recent') sorted.sort((a, b) => Number(Boolean(b.recentlyAdded)) - Number(Boolean(a.recentlyAdded)));
    return sorted;
  }, [isSavedView, bookmarks, query, selectedCategory, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={
          isSavedView
            ? 'Saved Math Tools | RajMathBox'
            : 'All 18 Free Online Mathematics Calculators & Tools | RajMathBox'
        }
        description="Search, filter, and launch all 18 free online mathematics calculators across percentages, fractions, algebra, equations, geometry, number theory, and financial math."
        path={isSavedView ? '/saved' : '/tools'}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: isSavedView ? 'Saved Tools' : 'Math Tools' },
        ]}
      />

      <div className="mb-7 rounded-3xl bg-gradient-to-br from-[#F5F0FF] via-[#EFF6FF] to-[#FFF7ED] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#1E1636]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
              {isSavedView ? 'Saved Math Tools' : 'All Math Tools & Calculators'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
              {isSavedView
                ? 'Quick access to the calculators you bookmarked on this device.'
                : `Browse and filter all ${MATH_TOOLS.length} free browser-based calculators across ${MATH_CATEGORIES.length} categories.`}
            </p>
          </div>

          <div className="inline-flex self-start rounded-full border border-[#E4E8F5] bg-white p-1 dark:border-[#2A3261] dark:bg-[#0D1024]">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[#6D28D9] text-white'
                  : 'text-[#5B6B8C] hover:text-[#172554] dark:text-slate-400'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('circular')}
              aria-pressed={viewMode === 'circular'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'circular'
                  ? 'bg-[#6D28D9] text-white'
                  : 'text-[#5B6B8C] hover:text-[#172554] dark:text-slate-400'
              }`}
            >
              <CircleDot className="h-3.5 w-3.5" />
              <span>Icons</span>
            </button>
          </div>
        </div>

        <div className="mt-6">
          <AdvancedSearchBar
            mode="controlled"
            query={query}
            onQueryChange={setQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultCount={filteredTools.length}
          />
        </div>
      </div>

      {/* Category Quick Filter Row */}
      {!isSavedView && (
        <div className="no-scrollbar mb-6 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                : 'border-[#E4E8F5] bg-white text-[#172554] hover:border-[#6D28D9]/40 dark:border-[#2A3261] dark:bg-[#161A36] dark:text-slate-200'
            }`}
          >
            All ({MATH_TOOLS.length})
          </button>
          {MATH_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                selectedCategory === cat.slug
                  ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                  : 'border-[#E4E8F5] bg-white text-[#172554] hover:border-[#6D28D9]/40 dark:border-[#2A3261] dark:bg-[#161A36] dark:text-slate-200'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      )}

      {/* Results */}
      {isSavedView && bookmarks.length === 0 ? (
        <div className="rmb-card p-10 text-center">
          <Bookmark className="mx-auto h-10 w-10 text-[#6D28D9]/50" />
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#172554] dark:text-white">
            No saved tools yet
          </h2>
          <p className="mt-1.5 text-sm text-[#5B6B8C] dark:text-slate-400">
            Tap the bookmark icon on any calculator to keep it handy here.
          </p>
          <Link
            to="/tools"
            className="rmb-btn-orange mt-5 inline-flex items-center rounded-full px-6 py-2.5 text-sm font-extrabold text-white"
          >
            Browse All {MATH_TOOLS.length} Tools
          </Link>
        </div>
      ) : filteredTools.length === 0 ? (
        <div className="rmb-card p-10 text-center">
          <p className="font-display text-base font-bold text-[#172554] dark:text-white">
            No calculators matched your search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('all');
              setSortBy('popular');
            }}
            className="mt-4 rounded-full bg-[#F5F0FF] px-5 py-2 text-xs font-bold text-[#6D28D9] hover:bg-[#EDE9FE]"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'circular' ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} variant="circular" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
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
