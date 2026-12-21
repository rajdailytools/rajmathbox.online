import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { MATH_TOOLS } from '../../data/toolsCatalog';
import { MATH_CATEGORIES } from '../../data/categoriesCatalog';
import { COUNTRIES_CATALOG } from '../../data/countriesCatalog';
import { CategorySlug } from '../../types/math';
import { ToolIcon } from './ToolIcon';

export type SortOption = 'popular' | 'alpha-asc' | 'alpha-desc' | 'recent';

interface AdvancedSearchBarProps {
  query?: string;
  onQueryChange?: (q: string) => void;
  selectedCategory?: CategorySlug | 'all';
  onCategoryChange?: (c: CategorySlug | 'all') => void;
  sortBy?: SortOption;
  onSortChange?: (s: SortOption) => void;
  mode?: 'inline-results' | 'controlled';
  placeholder?: string;
  resultCount?: number;
  className?: string;
}

const SUGGESTED_SEARCHES = [
  'Percentage',
  'Fraction',
  'Scientific',
  'Quadratic',
  'Compound Interest',
  'Area & Perimeter',
  'HCF / LCM',
  'India INR',
];

export const AdvancedSearchBar: React.FC<AdvancedSearchBarProps> = ({
  query: externalQuery,
  onQueryChange,
  selectedCategory: externalCategory,
  onCategoryChange,
  sortBy: externalSort,
  onSortChange,
  mode = 'inline-results',
  placeholder = 'Search math tools, calculators or categories...',
  resultCount,
  className = '',
}) => {
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [internalQuery, setInternalQuery] = useState('');
  const [internalCategory, setInternalCategory] = useState<CategorySlug | 'all'>('all');
  const [internalSort, setInternalSort] = useState<SortOption>('popular');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [focused, setFocused] = useState(false);

  const query = externalQuery !== undefined ? externalQuery : internalQuery;
  const setQuery = (val: string) => {
    setInternalQuery(val);
    onQueryChange?.(val);
  };

  const selectedCategory = externalCategory !== undefined ? externalCategory : internalCategory;
  const setCategory = (val: CategorySlug | 'all') => {
    setInternalCategory(val);
    onCategoryChange?.(val);
  };

  const sortBy = externalSort !== undefined ? externalSort : internalSort;
  const setSortBy = (val: SortOption) => {
    setInternalSort(val);
    onSortChange?.(val);
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const q = query.trim().toLowerCase();

  const matchingTools = useMemo(() => {
    const filtered = MATH_TOOLS.filter((tool) => {
      if (selectedCategory !== 'all' && !tool.categorySlugs.includes(selectedCategory)) {
        return false;
      }
      if (!q) return true;
      const categoryNames = tool.categorySlugs
        .map((s) => MATH_CATEGORIES.find((c) => c.slug === s)?.name ?? '')
        .join(' ');
      const haystack = `${tool.name} ${tool.shortName} ${tool.description} ${tool.categoryLabel} ${categoryNames} ${tool.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...filtered];
    if (sortBy === 'alpha-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'alpha-desc') sorted.sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === 'popular') sorted.sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    if (sortBy === 'recent') sorted.sort((a, b) => Number(Boolean(b.recentlyAdded)) - Number(Boolean(a.recentlyAdded)));
    return sorted;
  }, [q, selectedCategory, sortBy]);

  const matchingCategories = useMemo(() => {
    if (!q) return [];
    return MATH_CATEGORIES.filter((cat) =>
      `${cat.name} ${cat.shortName} ${cat.description} ${cat.keywords.join(' ')}`.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [q]);

  const matchingCountries = useMemo(() => {
    if (!q) return [];
    return COUNTRIES_CATALOG.filter((c) =>
      `${c.name} ${c.shortName} ${c.currencyCode} ${c.measurementSystem} ${c.keywords.join(' ')}`.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [q]);

  const hasActiveFilter = selectedCategory !== 'all' || sortBy !== 'popular' || q.length > 0;
  const showDropdown =
    mode === 'inline-results' && (focused || q.length > 0);

  const clearAll = () => {
    setQuery('');
    setCategory('all');
    setSortBy('popular');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (matchingTools.length === 1 && mode === 'inline-results') {
      setFocused(false);
      navigate(`/tools/${matchingTools[0].slug}`);
    } else if (mode === 'inline-results' && q) {
      navigate(`/tools?q=${encodeURIComponent(q)}`);
      setFocused(false);
    }
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="flex items-center gap-2.5 sm:gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6D28D9] dark:text-purple-400" />
          <input
            type="search"
            value={query}
            onFocus={() => setFocused(true)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="h-12 w-full rounded-full border border-[#E4E8F5] bg-white pl-12 pr-11 text-sm text-[#172554] shadow-[0_6px_20px_-8px_rgba(109,40,217,0.18)] outline-none transition-all placeholder:text-[#7C8AA8] focus:border-[#6D28D9] focus:ring-4 focus:ring-[#6D28D9]/12 sm:h-[52px] sm:text-[15px] dark:border-[#2A3261] dark:bg-[#161A36] dark:text-white dark:placeholder:text-slate-400 dark:focus:border-purple-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#64748B] hover:bg-[#F5F0FF] hover:text-[#6D28D9] dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          aria-expanded={filtersOpen}
          aria-label="Toggle advanced filters"
          className={`rmb-btn-purple flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-all sm:h-[52px] sm:w-[58px] ${
            filtersOpen || selectedCategory !== 'all' || sortBy !== 'popular'
              ? 'ring-2 ring-[#F97316] ring-offset-2 dark:ring-offset-[#0D1024]'
              : ''
          }`}
        >
          <SlidersHorizontal className="h-5 w-5" />
        </button>
      </form>

      {/* Active filter summary line (controlled mode or inline) */}
      {(resultCount !== undefined || (mode === 'inline-results' && (selectedCategory !== 'all' || sortBy !== 'popular'))) && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-[#5B6B8C] dark:text-slate-400">
          <span>
            {resultCount !== undefined
              ? `${resultCount} ${resultCount === 1 ? 'tool' : 'tools'} found`
              : `${matchingTools.length} matching ${matchingTools.length === 1 ? 'tool' : 'tools'}`}
            {selectedCategory !== 'all' &&
              ` in ${MATH_CATEGORIES.find((c) => c.slug === selectedCategory)?.shortName ?? selectedCategory}`}
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={clearAll}
              className="font-semibold text-[#6D28D9] hover:text-[#F97316] dark:text-purple-300"
            >
              Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Advanced Filter Drawer */}
      {filtersOpen && (
        <div className="mt-3 rounded-2xl border border-[#E4E8F5] bg-white p-4 shadow-[0_14px_34px_-12px_rgba(109,40,217,0.22)] sm:p-5 dark:border-[#2A3261] dark:bg-[#161A36]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E8F5] pb-3 dark:border-slate-800">
            <p className="font-display text-sm font-bold text-[#172554] dark:text-white">
              Filter &amp; Sort Math Tools
            </p>
            <div className="flex items-center gap-3">
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-semibold text-[#EC4899] hover:underline"
                >
                  Clear All
                </button>
              )}
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="text-xs font-semibold text-[#5B6B8C] hover:text-[#172554] dark:text-slate-400"
              >
                Close
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5B6B8C] dark:text-slate-400">
                Category (15 Total)
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setCategory(e.target.value as CategorySlug | 'all')}
                className="rmb-input w-full px-3.5 py-2.5 text-sm font-medium"
              >
                <option value="all">All 15 Categories ({MATH_TOOLS.length} Tools)</option>
                {MATH_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name} ({cat.toolSlugs.length})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5B6B8C] dark:text-slate-400">
                Sort Order
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rmb-input w-full px-3.5 py-2.5 text-sm font-medium"
              >
                <option value="popular">Popular First</option>
                <option value="alpha-asc">Alphabetical (A – Z)</option>
                <option value="alpha-desc">Alphabetical (Z – A)</option>
                <option value="recent">Recently Added First</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Instant Autocomplete Results Dropdown (Homepage mode) */}
      {showDropdown && (
        <div className="absolute left-0 right-0 top-[58px] z-40 max-h-[68vh] overflow-y-auto rounded-2xl border border-[#E4E8F5] bg-white p-3 shadow-[0_20px_50px_-14px_rgba(23,37,84,0.28)] sm:p-4 dark:border-[#2A3261] dark:bg-[#161A36]">
          {!q ? (
            <div>
              <p className="mb-2.5 px-1 text-xs font-semibold text-[#5B6B8C] dark:text-slate-400">
                Suggested searches
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-[#E4E8F5] bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-semibold text-[#6D28D9] transition-colors hover:bg-[#6D28D9] hover:text-white dark:border-slate-700 dark:bg-purple-950/50 dark:text-purple-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : matchingTools.length === 0 && matchingCategories.length === 0 && matchingCountries.length === 0 ? (
            <div className="py-6 text-center">
              <p className="font-display text-sm font-bold text-[#172554] dark:text-white">
                No results found for “{query}”
              </p>
              <p className="mt-1 text-xs text-[#5B6B8C] dark:text-slate-400">
                Try keywords like Percentage, Fraction, Algebra, Quadratic, Geometry, or India.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-3 rounded-full bg-[#F5F0FF] px-4 py-1.5 text-xs font-semibold text-[#6D28D9] hover:bg-[#EDE9FE]"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {matchingTools.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-[#6D28D9] dark:text-purple-300">
                      Math Tools ({matchingTools.length})
                    </span>
                    <Link
                      to={`/tools?q=${encodeURIComponent(query)}`}
                      onClick={() => setFocused(false)}
                      className="text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      View all →
                    </Link>
                  </div>
                  <div className="space-y-1">
                    {matchingTools.slice(0, 6).map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/tools/${tool.slug}`}
                        onClick={() => setFocused(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F0FF] dark:hover:bg-slate-800/70"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            style={{ background: tool.orbGradient }}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                          >
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-bold text-[#172554] dark:text-white">
                              {tool.name}
                            </p>
                            <p className="truncate text-xs text-[#5B6B8C] dark:text-slate-400">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#F97316]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchingCategories.length > 0 && (
                <div>
                  <p className="mb-1.5 px-1 text-xs font-semibold text-[#2563EB] dark:text-blue-300">
                    Categories ({matchingCategories.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchingCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/categories/${cat.slug}`}
                        onClick={() => setFocused(false)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E8F5] bg-[#F8FAFF] px-3 py-1.5 text-xs font-semibold text-[#172554] hover:border-[#6D28D9] hover:text-[#6D28D9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <span>{cat.name}</span>
                        <span className="text-[#5B6B8C]">({cat.toolSlugs.length})</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchingCountries.length > 0 && (
                <div>
                  <p className="mb-1.5 px-1 text-xs font-semibold text-[#EA580C] dark:text-orange-300">
                    Countries ({matchingCountries.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchingCountries.map((country) => (
                      <Link
                        key={country.slug}
                        to={`/country/${country.slug}/`}
                        onClick={() => setFocused(false)}
                        className="rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5] dark:border-orange-800/60 dark:bg-orange-950/40 dark:text-orange-200"
                      >
                        {country.name} ({country.currencyCode})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
