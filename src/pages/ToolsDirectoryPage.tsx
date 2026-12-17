import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { MATH_TOOLS, TOOL_CATEGORIES } from '../data/toolsCatalog';
import { ToolCategoryId } from '../types/math';
import { useAppContext } from '../context/AppContext';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolCard } from '../components/common/ToolCard';
import { ToolIcon } from '../components/common/ToolIcon';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const ToolsDirectoryPage: React.FC<{ initialTab?: 'tools' | 'categories' }> = ({
  initialTab = 'tools',
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks } = useAppContext();

  const paramCat = (searchParams.get('category') as ToolCategoryId | 'all' | 'saved') || 'all';
  const paramQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(paramQ);

  const selectedCategory = paramCat;

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATH_TOOLS.filter((tool) => {
      const catMatch =
        selectedCategory === 'all'
          ? true
          : selectedCategory === 'saved'
            ? bookmarks.includes(tool.slug)
            : tool.category === selectedCategory;
      const qMatch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [selectedCategory, query, bookmarks]);

  const setCat = (cat: string) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <SeoHead
        title={
          initialTab === 'categories'
            ? 'Math Tool Categories – Browse All Calculators | RajMathBox'
            : 'All 18 Free Mathematics Calculators & Tools | RajMathBox'
        }
        description="Browse all 18 online mathematics calculators at RajMathBox: percentages, fractions, scientific calculator, algebra, linear & quadratic equations, LCM, HCF, geometry, and interest."
        path={initialTab === 'categories' ? '/categories' : '/tools'}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: initialTab === 'categories' ? 'Categories' : 'Math Tools' },
        ]}
      />

      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#18213B] sm:text-4xl dark:text-white">
            {initialTab === 'categories' ? 'Mathematics Categories & Tools' : 'All Mathematics Calculators'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#64708A] sm:text-base dark:text-slate-400">
            Explore all 18 client-side calculators with instant results, formulas, and step-by-step explanations.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64708A]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter calculators..."
            aria-label="Filter calculators"
            className="rmb-input w-full py-2.5 pr-4 pl-10 text-sm"
          />
        </div>
      </div>

      {initialTab === 'categories' && (
        <div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_CATEGORIES.map((cat) => {
            const toolsInCat = MATH_TOOLS.filter((t) => t.category === cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCat(cat.id)}
                className={`rmb-card group flex flex-col justify-between p-5 text-left transition-all hover:-translate-y-0.5 ${
                  selectedCategory === cat.id ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${cat.accentClass}`}>
                      <ToolIcon name={cat.iconName} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold text-[#64708A] dark:text-slate-400">
                      {toolsInCat.length} Tools
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-[#18213B] dark:text-white">
                    {cat.name}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#64708A] dark:text-slate-400">{cat.description}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#DFE5F2] pt-3 text-xs font-semibold text-[#312E81] dark:border-slate-800 dark:text-indigo-300">
                  <span>Show {toolsInCat.length} Tools Below</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className="mb-7 flex flex-wrap gap-2 rounded-xl border border-[#DFE5F2] bg-white p-1.5 dark:border-slate-800 dark:bg-[#131A2F]">
        <button
          type="button"
          onClick={() => setCat('all')}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
              : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
          }`}
        >
          All Tools ({MATH_TOOLS.length})
        </button>
        {TOOL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCat(cat.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedCategory === cat.id
                ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
            }`}
          >
            {cat.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCat('saved')}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            selectedCategory === 'saved'
              ? 'bg-[#F5B82E] text-[#18213B]'
              : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400'
          }`}
        >
          Saved ({bookmarks.length})
        </button>
      </div>

      {filteredTools.length === 0 ? (
        <div className="rmb-card p-10 text-center">
          <p className="font-display text-lg font-bold text-[#18213B] dark:text-white">
            No matching calculators found
          </p>
          <p className="mt-1 text-sm text-[#64708A] dark:text-slate-400">
            Try clearing your filter or browsing all 18 math tools.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCat('all');
            }}
            className="mt-4 rounded-xl bg-[#312E81] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2563EB]"
          >
            Reset Filters
          </button>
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

      <div className="mt-10 rounded-2xl border border-[#DFE5F2] bg-white p-6 sm:flex sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#131A2F]">
        <div>
          <h2 className="font-display text-lg font-bold text-[#18213B] dark:text-white">
            Want to learn the formulas behind these tools?
          </h2>
          <p className="mt-1 text-sm text-[#64708A] dark:text-slate-400">
            Read our 30 step-by-step mathematics articles covering arithmetic, algebra, geometry, and exam prep.
          </p>
        </div>
        <Link
          to="/articles"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB] sm:mt-0 whitespace-nowrap"
        >
          <span>Read Math Articles</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};
