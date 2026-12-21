import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  Calculator,
  Compass,
  Globe2,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  Moon,
  Scale,
  Search,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { RajMathBoxLogo } from '../common/ToolIcon';
import { MATH_TOOLS } from '../../data/toolsCatalog';
import { MATH_CATEGORIES } from '../../data/categoriesCatalog';
import { COUNTRIES_CATALOG } from '../../data/countriesCatalog';

const SHORTCUT_NAV = [
  { label: 'Math Tools', to: '/tools', icon: LayoutGrid, color: 'text-[#6D28D9] dark:text-purple-300', bg: 'bg-[#F5F0FF] dark:bg-purple-950/60' },
  { label: 'Calculators', to: '/categories/basic-math-calculators', icon: Calculator, color: 'text-[#2563EB] dark:text-blue-300', bg: 'bg-[#EFF6FF] dark:bg-blue-950/60' },
  { label: 'Algebra', to: '/categories/algebra-tools', icon: Sigma, color: 'text-[#7C3AED] dark:text-violet-300', bg: 'bg-[#F5F3FF] dark:bg-violet-950/60' },
  { label: 'Geometry', to: '/categories/geometry-tools', icon: Compass, color: 'text-[#059669] dark:text-emerald-300', bg: 'bg-[#ECFDF5] dark:bg-emerald-950/60' },
  { label: 'Statistics', to: '/categories/statistics-tools', icon: BarChart3, color: 'text-[#EC4899] dark:text-pink-300', bg: 'bg-[#FDF2F8] dark:bg-pink-950/60' },
  { label: 'Unit Converter', to: '/categories/unit-converters', icon: Scale, color: 'text-[#F97316] dark:text-orange-300', bg: 'bg-[#FFF7ED] dark:bg-orange-950/60' },
  { label: 'More Tools', to: '/categories', icon: Globe2, color: 'text-[#0891B2] dark:text-cyan-300', bg: 'bg-[#ECFEFF] dark:bg-cyan-950/60' },
];

export const Header: React.FC = () => {
  const { theme, toggleTheme, bookmarks, setSearchOpen } = useAppContext();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E4E8F5]/90 bg-white/95 backdrop-blur-md dark:border-[#272E59] dark:bg-[#0D1024]/92">
        {/* Main Header Bar */}
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:gap-4 sm:px-6">
          {/* Left: Purple glossy circular hamburger button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="rmb-btn-purple flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-transform active:scale-95 sm:h-11 sm:w-11"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Center: Single RajMathBox Brand Mark */}
          <Link
            to="/"
            aria-label="RajMathBox Home"
            className="flex min-w-0 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9]"
          >
            <RajMathBoxLogo size="sm" showSubtitle={true} />
          </Link>

          {/* Right: Search, Saved/Favourite, Theme Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search math tools"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#172554] transition-colors hover:bg-[#F5F0FF] hover:text-[#6D28D9] sm:h-10 sm:w-10 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved tools (${bookmarks.length})`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#172554] transition-colors hover:bg-[#FDF2F8] hover:text-[#EC4899] sm:h-10 sm:w-10 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Heart className={`h-[19px] w-[19px] ${bookmarks.length > 0 ? 'fill-[#EC4899] text-[#EC4899]' : ''}`} />
              {bookmarks.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F97316] px-1 text-[10px] font-bold text-white">
                  {bookmarks.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FED7AA]/80 bg-[#FFF7ED] text-[#F97316] shadow-sm transition-colors hover:bg-[#FFEDD5] sm:h-10 sm:w-10 dark:border-indigo-700/60 dark:bg-indigo-950/60 dark:text-amber-300"
            >
              {theme === 'dark' ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        {/* Shortcut Navigation Strip */}
        <nav
          aria-label="Quick category shortcuts"
          className="border-t border-[#E4E8F5]/70 bg-gradient-to-r from-[#F8FAFF] via-[#F5F0FF]/70 to-[#F8FAFF] dark:border-[#222952] dark:from-[#0D1024] dark:via-[#141833] dark:to-[#0D1024]"
        >
          <div className="no-scrollbar mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-3 py-2 sm:justify-center sm:px-6">
            {SHORTCUT_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.to === '/tools'
                  ? location.pathname === '/tools'
                  : location.pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-all sm:px-3.5 ${
                    active
                      ? 'border-[#6D28D9] bg-[#6D28D9] text-white shadow-sm'
                      : 'border-[#E4E8F5] bg-white text-[#172554] hover:border-[#6D28D9]/40 hover:text-[#6D28D9] dark:border-[#2A3261] dark:bg-[#161A36] dark:text-slate-200'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full ${
                      active ? 'bg-white/20 text-white' : `${item.bg} ${item.color}`
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#172554]/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-[290px] max-w-[85vw] flex-col overflow-y-auto border-r border-[#E4E8F5] bg-white p-5 shadow-2xl dark:border-[#272E59] dark:bg-[#121630]">
            <div className="flex items-center justify-between border-b border-[#E4E8F5] pb-4 dark:border-slate-800">
              <RajMathBoxLogo size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F0FF] text-[#6D28D9] hover:bg-[#EDE9FE] dark:bg-slate-800 dark:text-purple-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-1">
              {[
                { to: '/', label: 'Home', icon: Home },
                { to: '/tools', label: `All Math Tools (${MATH_TOOLS.length})`, icon: Calculator },
                { to: '/categories', label: `Categories (${MATH_CATEGORIES.length})`, icon: LayoutGrid },
                { to: '/countries', label: `Countries (${COUNTRIES_CATALOG.length})`, icon: Globe2 },
                { to: '/saved', label: `Saved Tools (${bookmarks.length})`, icon: Bookmark },
              ].map((link) => {
                const Icon = link.icon;
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white'
                        : 'text-[#172554] hover:bg-[#F5F0FF] hover:text-[#6D28D9] dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 border-t border-[#E4E8F5] pt-4 dark:border-slate-800">
              <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-[#5B6B8C] dark:text-slate-400">
                Top Categories
              </p>
              <div className="space-y-1">
                {MATH_CATEGORIES.slice(0, 6).map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/categories/${cat.slug}`}
                    className="block rounded-lg px-3 py-1.5 text-sm font-medium text-[#172554] hover:bg-[#F5F0FF] hover:text-[#6D28D9] dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link
                  to="/categories"
                  className="block rounded-lg px-3 py-1.5 text-xs font-bold text-[#F97316] hover:underline"
                >
                  View all 15 categories →
                </Link>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E4E8F5] pt-4 dark:border-slate-800">
              <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-[#5B6B8C] dark:text-slate-400">
                Company &amp; Legal
              </p>
              <div className="space-y-1 text-sm">
                <Link to="/about" className="block rounded-lg px-3 py-1.5 text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400">About Us</Link>
                <Link to="/contact" className="block rounded-lg px-3 py-1.5 text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400">Contact Us</Link>
                <Link to="/privacy-policy" className="block rounded-lg px-3 py-1.5 text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400">Privacy Policy</Link>
                <Link to="/terms-and-conditions" className="block rounded-lg px-3 py-1.5 text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400">Terms and Conditions</Link>
                <Link to="/disclaimer" className="block rounded-lg px-3 py-1.5 text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400">Disclaimer</Link>
              </div>
            </div>

            <div className="mt-auto pt-6 text-xs text-[#5B6B8C] dark:text-slate-500">
              <p className="font-semibold text-[#172554] dark:text-slate-300">RajMathBox</p>
              <p>Part of RajToolBox Network</p>
              <p>Owner &amp; Founder: Raj Singh Sengar</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
