import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ShieldCheck } from 'lucide-react';
import { RajMathBoxLogo } from '../common/ToolIcon';
import { MATH_CATEGORIES } from '../../data/categoriesCatalog';
import { COUNTRIES_CATALOG } from '../../data/countriesCatalog';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-[#E4E8F5] bg-gradient-to-b from-white to-[#F5F0FF]/60 dark:border-[#272E59] dark:from-[#0D1024] dark:to-[#121630]">
      <div className="mx-auto max-w-6xl px-4 py-12 pb-28 sm:px-6 md:pb-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" aria-label="RajMathBox Home">
              <RajMathBoxLogo size="md" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
              Free, accurate, and mobile-friendly online mathematics calculators and tools across 15 categories and 10 countries.
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#172554] dark:text-slate-300">
              <p className="font-bold text-[#6D28D9] dark:text-purple-300">
                Part of RajToolBox Network
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F97316]" />
                <span>Owner &amp; Founder: Raj Singh Sengar</span>
              </p>
              <a
                href="mailto:rajtoolboxofficial@gmail.com"
                className="flex items-center gap-2 text-[#5B6B8C] underline decoration-[#E4E8F5] underline-offset-4 hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-purple-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#EC4899]" />
                <span>rajtoolboxofficial@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              Platform
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li><Link to="/" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Home</Link></li>
              <li><Link to="/tools" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">All Tools</Link></li>
              <li><Link to="/categories" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Categories</Link></li>
              <li><Link to="/countries" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Countries</Link></li>
              <li><Link to="/saved" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Saved Tools</Link></li>
            </ul>
          </div>

          {/* Categories & Countries */}
          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-300">
              Top Categories
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {MATH_CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-0.5">
                <Link to="/categories" className="text-xs font-bold text-[#F97316] hover:underline">
                  View all 15 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Trust Links */}
          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-300">
              Information &amp; Legal
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li><Link to="/about" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Terms and Conditions</Link></li>
              <li><Link to="/disclaimer" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E4E8F5] pt-6 text-xs text-[#5B6B8C] sm:flex-row dark:border-slate-800 dark:text-slate-500">
          <p>© {new Date().getFullYear()} RajMathBox · Part of RajToolBox Network. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>{COUNTRIES_CATALOG.length} Countries</span>
            <span aria-hidden="true">·</span>
            <span>{MATH_CATEGORIES.length} Categories</span>
            <span aria-hidden="true">·</span>
            <span>Client-Side Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
