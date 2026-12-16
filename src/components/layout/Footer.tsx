import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { TOOL_CATEGORIES, MATH_TOOLS } from '../../data/toolsCatalog';
import { RajMathBoxLogo } from '../common/ToolIcon';

export const Footer: React.FC = () => {
  const popularTools = MATH_TOOLS.filter((t) => t.featured);

  return (
    <footer className="border-t border-[#DFE5F2] bg-white pt-14 pb-10 dark:border-slate-800 dark:bg-[#0B1020]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Identity Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center">
              <RajMathBoxLogo size="md" />
            </Link>

            <p className="mt-4 text-base font-medium text-[#18213B] dark:text-slate-200">
              "Calculate. Understand. Master Mathematics."
            </p>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
              Free online mathematics calculators and tools for percentages, fractions, algebra, equations, geometry, number systems, ratios, averages, interest and mathematical calculations. All math operations run locally in your browser.
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400" />
                <a
                  href="mailto:rajtoolboxofficial@gmail.com"
                  className="font-medium text-[#18213B] underline decoration-[#DFE5F2] underline-offset-4 hover:text-[#2563EB] dark:text-slate-200 dark:decoration-slate-700 dark:hover:text-blue-400"
                >
                  rajtoolboxofficial@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#64708A] dark:text-slate-400">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5B82E]" />
                <span>Founder: Raj Singh Sengar · RajToolBox Network</span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/tools?category=${cat.id}`}
                    className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline dark:text-blue-400"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
              Popular Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline dark:text-blue-400"
                >
                  <span>All 18 Tools</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
              Guides &amp; Trust
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/articles"
                  className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                >
                  Math Articles (30)
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#64708A] transition-colors hover:text-[#312E81] dark:text-slate-400 dark:hover:text-white"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#DFE5F2] pt-6 text-xs text-[#64708A] sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} RajMathBox (rajmathbox.online). All rights reserved.</p>
          <p>
            Part of the <span className="font-semibold text-[#18213B] dark:text-slate-200">RajToolBox Network</span> · Founded by Raj Singh Sengar
          </p>
        </div>
      </div>
    </footer>
  );
};
