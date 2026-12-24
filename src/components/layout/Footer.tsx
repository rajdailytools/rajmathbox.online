import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import { RajMathBoxLogo } from '../common/ToolIcon';
import { PARENT_NETWORK_URL } from '../../data/networkCatalog';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-[#E4E8F5] bg-gradient-to-b from-white to-[#F5F0FF]/60 dark:border-[#272E59] dark:from-[#0D1024] dark:to-[#121630]">
      <div className="mx-auto max-w-6xl px-4 py-12 pb-28 sm:px-6 md:pb-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <Link to="/" aria-label="RajMathBox Home">
              <RajMathBoxLogo size="md" />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
              Free, accurate, and mobile-friendly online mathematics calculators and educational guides across 15 categories.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[#172554] dark:text-slate-300">
              <p className="font-bold text-[#6D28D9] dark:text-purple-300">
                Part of RajToolBox Network
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F97316]" />
                <span>Founder: Raj Singh Sengar (B.Sc. Physics)</span>
              </p>
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline dark:text-blue-300"
              >
                <span>www.rajtoolbox.com</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              Platform
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li><Link to="/" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Home</Link></li>
              <li><Link to="/tools" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Tools</Link></li>
              <li><Link to="/categories" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Categories</Link></li>
              <li><Link to="/guides" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Guides</Link></li>
            </ul>
          </div>

          {/* Founder */}
          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-300">
              Founder
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li><Link to="/about" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">About</Link></li>
              <li><Link to="/about-founder" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">About Founder</Link></li>
            </ul>
          </div>

          {/* Our Network */}
          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#059669] dark:text-emerald-300">
              Our Network
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href={PARENT_NETWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white"
                >
                  RajToolBox Network
                </a>
              </li>
              <li>
                <Link
                  to="/about#rajtoolbox-network"
                  className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white"
                >
                  Explore All Websites
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#EC4899] dark:text-pink-300">
                Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link to="/contact" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:rajdailytools@gmail.com"
                    className="inline-flex items-center gap-1.5 break-all text-xs font-medium text-[#5B6B8C] underline decoration-[#E4E8F5] underline-offset-4 hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-purple-300"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#EC4899]" />
                    <span>rajdailytools@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-300">
                Legal
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link to="/privacy-policy" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Terms &amp; Conditions</Link></li>
                <li><Link to="/disclaimer" className="text-[#5B6B8C] hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-white">Disclaimer</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E4E8F5] pt-6 text-xs text-[#5B6B8C] sm:flex-row dark:border-slate-800 dark:text-slate-500">
          <p>© 2026 RajMathBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <a
            href={PARENT_NETWORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#6D28D9] hover:underline dark:text-purple-300"
          >
            Parent Network: https://www.rajtoolbox.com/
          </a>
        </div>
      </div>
    </footer>
  );
};
