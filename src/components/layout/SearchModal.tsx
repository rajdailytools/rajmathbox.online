import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Search, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { MATH_TOOLS } from '../../data/toolsCatalog';
import { MATH_CATEGORIES } from '../../data/categoriesCatalog';
import { COUNTRIES_CATALOG } from '../../data/countriesCatalog';
import { ToolIcon } from '../common/ToolIcon';
import { CountryFlag } from '../common/CountryFlag';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen } = useAppContext();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const q = query.trim().toLowerCase();

  const matchedTools = useMemo(() => {
    if (!q) return MATH_TOOLS.slice(0, 6);
    return MATH_TOOLS.filter((t) =>
      `${t.name} ${t.shortName} ${t.categoryLabel} ${t.description} ${t.keywords.join(' ')}`.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedCategories = useMemo(() => {
    if (!q) return MATH_CATEGORIES.slice(0, 5);
    return MATH_CATEGORIES.filter((c) =>
      `${c.name} ${c.shortName} ${c.description} ${c.keywords.join(' ')}`.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedCountries = useMemo(() => {
    if (!q) return [];
    return COUNTRIES_CATALOG.filter((c) =>
      `${c.name} ${c.shortName} ${c.currencyCode} ${c.measurementSystem} ${c.keywords.join(' ')}`.toLowerCase().includes(q)
    );
  }, [q]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#172554]/50 p-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search RajMathBox"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E4E8F5] bg-white shadow-2xl dark:border-[#2A3261] dark:bg-[#161A36]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E4E8F5] px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-[#6D28D9] dark:text-purple-300" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search math tools, calculators, categories or countries..."
            className="w-full bg-transparent text-sm text-[#172554] outline-none placeholder:text-[#7C8AA8] sm:text-base dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="rounded-full p-1 text-[#5B6B8C] hover:bg-[#F5F0FF] hover:text-[#6D28D9]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="rounded-xl p-1.5 text-[#5B6B8C] hover:bg-[#F5F0FF] hover:text-[#172554] dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
          {matchedTools.length === 0 && matchedCategories.length === 0 && matchedCountries.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5B6B8C] dark:text-slate-400">
              No math tools, categories, or countries matched “{query}”.
            </p>
          ) : (
            <div className="space-y-6">
              {matchedTools.length > 0 && (
                <div>
                  <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
                    {q ? `Matching Tools (${matchedTools.length})` : 'Popular Calculators'}
                  </p>
                  <div className="space-y-1.5">
                    {matchedTools.slice(0, 8).map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/tools/${tool.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#F5F0FF] dark:hover:bg-slate-800/70"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            style={{ background: tool.orbGradient }}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                          >
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-bold text-[#172554] dark:text-slate-100">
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

              {matchedCategories.length > 0 && (
                <div>
                  <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-300">
                    {q ? `Matching Categories (${matchedCategories.length})` : 'Categories'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchedCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/categories/${cat.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="rounded-full border border-[#E4E8F5] bg-[#F8FAFF] px-3.5 py-1.5 text-xs font-bold text-[#172554] hover:border-[#6D28D9] hover:text-[#6D28D9] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {cat.name} ({cat.toolSlugs.length})
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchedCountries.length > 0 && (
                <div>
                  <p className="mb-2.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-300">
                    <Globe2 className="h-3.5 w-3.5" />
                    <span>Countries ({matchedCountries.length})</span>
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {matchedCountries.map((country) => (
                      <Link
                        key={country.slug}
                        to={`/country/${country.slug}/`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-2 rounded-xl border border-[#E4E8F5] bg-[#FFF7ED]/70 px-3 py-2 text-xs font-bold text-[#172554] hover:border-[#F97316] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        <CountryFlag slug={country.slug} className="h-4 w-6" />
                        <span>{country.shortName}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
