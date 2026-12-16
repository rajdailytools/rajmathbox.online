import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { MATH_TOOLS } from '../../data/toolsCatalog';
import { MATH_ARTICLES } from '../../data/articlesCatalog';
import { ToolIcon } from '../common/ToolIcon';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen } = useAppContext();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const { matchedTools, matchedArticles } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedTools: MATH_TOOLS.slice(0, 6),
        matchedArticles: MATH_ARTICLES.slice(0, 4),
      };
    }
    return {
      matchedTools: MATH_TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.categoryLabel.toLowerCase().includes(q)
      ).slice(0, 8),
      matchedArticles: MATH_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ).slice(0, 6),
    };
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1020]/60 px-4 pt-16 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajMathBox"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DFE5F2] bg-white shadow-2xl dark:border-slate-700 dark:bg-[#131A2F]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#DFE5F2] px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-[#2563EB]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators (e.g., fraction, quadratic, volume) or articles..."
            className="w-full bg-transparent text-sm text-[#18213B] placeholder-[#64708A] focus:outline-none dark:text-white dark:placeholder-slate-400"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-[#64708A] hover:bg-[#F5F7FF] hover:text-[#18213B] dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-4 space-y-5">
          <div>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              {query.trim() ? `Math Tools (${matchedTools.length})` : 'Popular Math Tools'}
            </p>
            {matchedTools.length === 0 ? (
              <p className="px-2 py-3 text-sm text-[#64708A] dark:text-slate-400">
                No matching calculators found.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {matchedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F7FF] dark:hover:bg-slate-800/70"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#312E81]/10 text-[#312E81] dark:bg-indigo-500/20 dark:text-indigo-300">
                      <ToolIcon name={tool.iconName} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#18213B] dark:text-white">
                        {tool.name}
                      </p>
                      <p className="truncate text-xs text-[#64708A] dark:text-slate-400">
                        {tool.categoryLabel}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#64708A]" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
              {query.trim() ? `Math Articles (${matchedArticles.length})` : 'Featured Guides'}
            </p>
            {matchedArticles.length === 0 ? (
              <p className="px-2 py-3 text-sm text-[#64708A] dark:text-slate-400">
                No matching articles found.
              </p>
            ) : (
              <div className="space-y-1">
                {matchedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/articles/${art.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-[#F5F7FF] dark:hover:bg-slate-800/70"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span className="truncate font-medium text-[#18213B] dark:text-slate-200">
                        {art.title}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-[#64708A] dark:text-slate-400">
                      {art.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
