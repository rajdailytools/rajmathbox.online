import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { RajMathBoxLogo } from '../common/ToolIcon';

export const Header: React.FC = () => {
  const { theme, toggleTheme, setSearchOpen } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/tools', label: 'Math Tools' },
    { to: '/categories', label: 'Categories' },
    { to: '/articles', label: 'Articles' },
    { to: '/about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFE5F2] bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1020]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
        >
          <RajMathBoxLogo size="sm" />
        </Link>

        {/* Zone 2: Primary Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#312E81] underline decoration-[#F5B82E] decoration-2 underline-offset-8 dark:text-indigo-300'
                    : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-300 dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Search, Theme & Mobile Menu Controls (Exact RajToolBox Control Styling) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search math tools and articles"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFE5F2] bg-white text-[#312E81] transition-colors hover:border-[#2563EB] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-[#131A2F] dark:text-indigo-300 dark:hover:border-blue-500"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFE5F2] bg-white text-[#312E81] transition-colors hover:border-[#2563EB] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-[#131A2F] dark:text-[#F5B82E] dark:hover:border-blue-500"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFE5F2] bg-white text-[#18213B] transition-colors hover:border-[#2563EB] md:hidden dark:border-slate-700 dark:bg-[#131A2F] dark:text-slate-100"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DFE5F2] bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0B1020]">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/tools', label: 'All 18 Math Tools' },
              { to: '/categories', label: 'Categories' },
              { to: '/articles', label: '30 Math Articles' },
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact Us' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#312E81]/10 text-[#312E81] dark:bg-indigo-500/20 dark:text-indigo-300'
                      : 'text-[#18213B] hover:bg-[#F5F7FF] dark:text-slate-200 dark:hover:bg-slate-800/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
