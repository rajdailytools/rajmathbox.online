import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  GraduationCap,
  Scale,
  ShieldCheck,
  Sigma,
  Smartphone,
  Star,
  Zap,
} from 'lucide-react';
import { MATH_TOOLS } from '../data/toolsCatalog';
import { MATH_CATEGORIES } from '../data/categoriesCatalog';
import { MATH_ARTICLES, getGuideGroup } from '../data/articlesCatalog';
import { SeoHead } from '../components/common/SeoHead';
import {
  AbacusBannerIllustration,
  GeometryBannerIllustration,
  MathHeroVisual,
} from '../components/common/MathHeroVisual';
import { AdvancedSearchBar } from '../components/common/AdvancedSearchBar';
import { CircularCarousel } from '../components/common/CircularCarousel';
import { CircularOrb } from '../components/common/CircularOrb';
import { ToolCard } from '../components/common/ToolCard';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { ExploreNetworkSection } from '../components/common/ExploreNetworkSection';
import { AdsterraNativeBanner, ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

const QUICK_SHORTCUTS = [
  {
    label: 'Basic Calculators',
    to: '/categories/basic-math-calculators',
    icon: Calculator,
    bg: 'from-[#DBEAFE] to-[#BFDBFE] border-[#93C5FD]/60 text-[#1D4ED8] dark:from-blue-950/70 dark:to-blue-900/50 dark:border-blue-700/60 dark:text-blue-200',
    iconBg: 'bg-[#2563EB]',
  },
  {
    label: 'Algebra Calculators',
    to: '/categories/algebra-tools',
    icon: Sigma,
    bg: 'from-[#EDE9FE] to-[#DDD6FE] border-[#C4B5FD]/60 text-[#6D28D9] dark:from-purple-950/70 dark:to-purple-900/50 dark:border-purple-700/60 dark:text-purple-200',
    iconBg: 'bg-[#7C3AED]',
  },
  {
    label: 'Geometry Calculators',
    to: '/categories/geometry-tools',
    icon: Compass,
    bg: 'from-[#DCFCE7] to-[#BBF7D0] border-[#86EFAC]/60 text-[#047857] dark:from-emerald-950/70 dark:to-emerald-900/50 dark:border-emerald-700/60 dark:text-emerald-200',
    iconBg: 'bg-[#10B981]',
  },
  {
    label: 'Trigonometry Tools',
    to: '/categories/trigonometry-tools',
    icon: Compass,
    bg: 'from-[#CFFAFE] to-[#A5F3FC] border-[#67E8F9]/60 text-[#0E7490] dark:from-cyan-950/70 dark:to-cyan-900/50 dark:border-cyan-700/60 dark:text-cyan-200',
    iconBg: 'bg-[#06B6D4]',
  },
  {
    label: 'Statistics Calculators',
    to: '/categories/statistics-tools',
    icon: BarChart3,
    bg: 'from-[#FCE7F3] to-[#FBCFE8] border-[#F9A8D4]/60 text-[#BE185D] dark:from-pink-950/70 dark:to-pink-900/50 dark:border-pink-700/60 dark:text-pink-200',
    iconBg: 'bg-[#EC4899]',
  },
  {
    label: 'Unit Converters',
    to: '/categories/unit-converters',
    icon: Scale,
    bg: 'from-[#FFEDD5] to-[#FED7AA] border-[#FDBA74]/60 text-[#C2410C] dark:from-orange-950/70 dark:to-orange-900/50 dark:border-orange-700/60 dark:text-orange-200',
    iconBg: 'bg-[#F97316]',
  },
];

const HOME_FAQS = [
  {
    question: 'Are all calculators on RajMathBox completely free to use?',
    answer:
      'Yes. All 18 mathematics calculators across 15 categories and all 48 educational mathematics guides are 100% free with no account signup or paywall required.',
  },
  {
    question: 'How accurate are the mathematical results?',
    answer:
      'Every calculator runs directly in your browser using deterministic math logic—including arbitrary-precision BigInt arithmetic for exact fractions, Euclidean GCD/LCM, verified quadratic discriminant analysis, and strict zero-division checks.',
  },
  {
    question: 'Does RajMathBox store my calculation inputs?',
    answer:
      'No. Calculations are computed locally in your browser. Only your light/dark theme preference and saved bookmarked tools are stored locally in your device storage.',
  },
  {
    question: 'Can I switch currencies and measurement units inside calculators?',
    answer:
      'Yes. Universal mathematical formulas are identical everywhere. Relevant calculators include built-in selectors for currency symbols (INR, USD, GBP, EUR, AED, JPY, and more) and metric or imperial measurement units.',
  },
  {
    question: 'Can I use RajMathBox on my phone or tablet?',
    answer:
      'Yes. RajMathBox is fully responsive from 360px phones through wide desktops, with a fixed mobile bottom navigation bar and touch-friendly controls.',
  },
];

export const HomePage: React.FC = () => {
  const featuredTools = MATH_TOOLS.filter((t) => t.featured);
  const popularTools = MATH_TOOLS.filter((t) => t.popular);
  const recentTools = MATH_TOOLS.filter((t) => t.recentlyAdded);
  const featuredGuides = MATH_ARTICLES.slice(0, 6);

  return (
    <div className="min-w-0">
      <SeoHead
        title="RajMathBox – All-in-One Free Online Math Tools & Calculators"
        description="Solve, calculate and explore mathematics problems with free online calculators, tools, and 48 learning guides across 15 categories."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'RajMathBox',
          url: 'https://www.rajmathbox.online/',
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          description:
            'Free online mathematics calculators, tools, and 48 learning guides across 15 categories.',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F5F0FF] via-[#EFF6FF] to-[#FFF7ED] pb-8 pt-6 sm:pb-12 sm:pt-10 dark:from-[#121632] dark:via-[#141A3B] dark:to-[#1E1636]">
        {/* Decorative floating math glyphs */}
        <span aria-hidden="true" className="rmb-float pointer-events-none absolute left-6 top-10 hidden text-3xl font-extrabold text-[#6D28D9]/15 lg:block">∑</span>
        <span aria-hidden="true" className="rmb-float-delay pointer-events-none absolute bottom-10 left-1/3 hidden text-4xl font-extrabold text-[#2563EB]/12 lg:block">π</span>
        <span aria-hidden="true" className="rmb-float-slow pointer-events-none absolute right-8 top-8 hidden text-3xl font-extrabold text-[#F97316]/18 lg:block">√</span>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6">
          {/* Left Copy */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] px-4 py-1 text-xs font-extrabold tracking-wider text-white shadow-[0_6px_14px_-4px_rgba(109,40,217,0.5)]">
              ALL-IN-ONE
            </span>

            <h1 className="mt-3 font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-tight text-balance sm:text-[3.35rem] lg:text-[3.65rem]">
              <span className="block text-[#4C1D95] dark:text-purple-200">Math Tools</span>
              <span className="block bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Platform
              </span>
            </h1>

            <p className="mx-auto mt-3.5 max-w-lg text-[15px] leading-relaxed font-medium text-[#172554]/85 sm:text-base lg:mx-0 dark:text-slate-300">
              Solve, calculate and explore mathematics problems with free online calculators and tools.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                to="/tools"
                className="rmb-btn-orange inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold text-white transition-all sm:text-base"
              >
                <span>Explore Math Tools</span>
                <ArrowRight className="h-4 w-4 stroke-[2.6]" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 rounded-full border border-[#6D28D9]/25 bg-white/90 px-6 py-3.5 text-sm font-bold text-[#6D28D9] shadow-sm transition-colors hover:border-[#6D28D9] hover:bg-[#F5F0FF] dark:border-purple-500/40 dark:bg-[#161A36] dark:text-purple-200"
              >
                <span>Browse 15 Categories</span>
              </Link>
            </div>
          </div>

          {/* Right 3D Math Visual */}
          <div className="lg:col-span-6">
            <MathHeroVisual />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-7 sm:space-y-12 sm:px-6 sm:py-9">
        {/* 2. QUICK CATEGORY SHORTCUTS */}
        <section aria-label="Quick math category shortcuts">
          <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-1">
            {QUICK_SHORTCUTS.map((sc) => {
              const Icon = sc.icon;
              return (
                <Link
                  key={sc.label}
                  to={sc.to}
                  className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border bg-gradient-to-b px-4 py-2.5 text-sm font-extrabold shadow-sm transition-transform duration-150 hover:-translate-y-0.5 ${sc.bg}`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-white shadow-sm ${sc.iconBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{sc.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. ADVANCED SEARCH & FILTER SYSTEM */}
        <section aria-label="Search math tools">
          <AdvancedSearchBar mode="inline-results" />
        </section>

        {/* 4. POPULAR MATH TOOL CATEGORIES (15-Category Circular 3D Carousel) */}
        <section>
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              <Star className="h-6 w-6 fill-[#F59E0B] text-[#F59E0B]" />
              <span>Popular Math Tool Categories</span>
            </h2>
            <Link
              to="/categories"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E4E8F5] bg-white px-3.5 py-1.5 text-xs font-bold text-[#6D28D9] shadow-sm transition-colors hover:border-[#6D28D9]/40 hover:bg-[#F5F0FF] sm:text-sm dark:border-[#2A3261] dark:bg-[#161A36] dark:text-purple-300"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <CircularCarousel
            items={MATH_CATEGORIES}
            keyExtractor={(cat) => cat.slug}
            ariaLabel="Math tool categories"
            autoScrollIntervalMs={3200}
            renderItem={(cat, isCenter) => (
              <Link
                to={`/categories/${cat.slug}`}
                className="group flex w-[124px] flex-col items-center text-center sm:w-[144px]"
              >
                <CircularOrb
                  gradient={cat.orbGradient}
                  shadow={cat.orbShadow}
                  iconName={cat.iconName}
                  symbol={cat.symbol}
                  size="lg"
                  active={isCenter}
                />
                <span className="mt-3 font-display text-xs font-extrabold leading-tight text-[#172554] group-hover:text-[#6D28D9] sm:text-[13.5px] dark:text-white dark:group-hover:text-purple-300">
                  {cat.name}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-[#5B6B8C] dark:text-slate-400">
                  {cat.toolSlugs.length} {cat.toolSlugs.length === 1 ? 'Tool' : 'Tools'}
                </span>
              </Link>
            )}
          />
        </section>

        {/* Safe Ad Slot outside interactive calculator widgets */}
        <ResponsiveBannerSlot desktopPlacement="468x60_1" mobilePlacement="320x50_1" />

        {/* 5. MATHEMATICS GUIDES & FORMULAS */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              <BookOpen className="h-6 w-6 text-[#2563EB]" />
              <span>Mathematics Guides &amp; Formulas</span>
            </h2>
            <Link
              to="/guides"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E4E8F5] bg-white px-3.5 py-1.5 text-xs font-bold text-[#6D28D9] shadow-sm transition-colors hover:border-[#6D28D9]/40 hover:bg-[#F5F0FF] sm:text-sm dark:border-[#2A3261] dark:bg-[#161A36] dark:text-purple-300"
            >
              <span>All {MATH_ARTICLES.length} Guides</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="rmb-card group flex flex-col justify-between p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#6D28D9]/40 hover:shadow-[0_10px_22px_-10px_rgba(109,40,217,0.28)]"
              >
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
                    {getGuideGroup(guide)}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#172554] group-hover:text-[#6D28D9] dark:text-white dark:group-hover:text-purple-300">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5B6B8C] sm:text-sm dark:text-slate-400">
                    {guide.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] group-hover:text-[#F97316] dark:text-blue-300">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. DUAL PROMOTIONAL BANNERS */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Purple Banner */}
          <div className="relative flex flex-col items-center justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#4C1D95] p-6 text-white shadow-[0_16px_34px_-12px_rgba(109,40,217,0.52)] sm:flex-row sm:p-7">
            <AbacusBannerIllustration />
            <div className="text-center sm:text-left">
              <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
                Solve &amp; Learn Math with Powerful Tools
              </h2>
              <p className="mt-2 text-sm text-purple-100">
                Use step-by-step calculators to practice, verify answers, and build confidence.
              </p>
              <Link
                to="/categories/educational-math-tools"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#6D28D9] shadow-md transition-transform hover:scale-[1.03] sm:text-sm"
              >
                <span>Start Calculating</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Orange Banner */}
          <div className="relative flex flex-col items-center justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#FBBF24] via-[#F97316] to-[#EA580C] p-6 text-white shadow-[0_16px_34px_-12px_rgba(249,115,22,0.5)] sm:flex-row sm:p-7">
            <GeometryBannerIllustration />
            <div className="text-center sm:text-left">
              <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">
                Analyze, Convert &amp; Calculate with Ease
              </h2>
              <p className="mt-2 text-sm text-orange-50">
                Explore algebra, geometry, percentages, and financial calculators in seconds.
              </p>
              <Link
                to="/tools"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#EA580C] shadow-md transition-transform hover:scale-[1.03] sm:text-sm"
              >
                <span>Explore Tools</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. FEATURE HIGHLIGHTS STRIP */}
        <section
          aria-label="Platform highlights"
          className="rmb-card grid grid-cols-2 divide-y divide-[#E4E8F5] overflow-hidden p-1 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0 dark:divide-slate-800"
        >
          {[
            { icon: Zap, label: 'Free Math Tools', sub: `${MATH_TOOLS.length} working calculators`, color: 'text-[#F59E0B]' },
            { icon: ShieldCheck, label: 'Accurate Calculations', sub: 'Step-by-step formulas', color: 'text-[#10B981]' },
            { icon: GraduationCap, label: 'Easy to Use', sub: 'Students & professionals', color: 'text-[#2563EB]' },
            { icon: Smartphone, label: 'Mobile Friendly', sub: 'Fast on any screen', color: 'text-[#6D28D9]' },
            { icon: BookOpen, label: `${MATH_ARTICLES.length} Math Guides`, sub: 'Formulas & examples', color: 'text-[#EC4899]' },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.label} className="flex items-center gap-3 px-4 py-3.5">
                <Icon className={`h-7 w-7 shrink-0 ${feat.color}`} />
                <div className="min-w-0">
                  <p className="font-display text-xs font-extrabold leading-tight text-[#172554] sm:text-[13px] dark:text-white">
                    {feat.label}
                  </p>
                  <p className="text-[11px] text-[#5B6B8C] dark:text-slate-400">{feat.sub}</p>
                </div>
              </div>
            );
          })}
        </section>

        {/* 8. FEATURED MATH TOOLS (Pill Cards with Yellow Arrow Button) */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              <Star className="h-6 w-6 fill-[#F59E0B] text-[#F59E0B]" />
              <span>Featured Math Tools</span>
            </h2>
            <Link
              to="/tools"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E4E8F5] bg-white px-3.5 py-1.5 text-xs font-bold text-[#6D28D9] shadow-sm hover:border-[#6D28D9]/40 sm:text-sm dark:border-[#2A3261] dark:bg-[#161A36] dark:text-purple-300"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} variant="pill" />
            ))}
          </div>
        </section>

        {/* 9. POPULAR CALCULATORS (Circular 3D Icons) */}
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              Popular Calculators
            </h2>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#6D28D9] hover:text-[#F97316] dark:text-purple-300"
            >
              <span>All {MATH_TOOLS.length} Tools</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {popularTools.slice(0, 8).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} variant="circular" />
            ))}
          </div>
        </section>

        {/* Safe Native Ad Placement between non-calculator sections */}
        <AdsterraNativeBanner />

        {/* 10. RECENTLY ADDED TOOLS */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              Recently Added Tools
            </h2>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#2563EB] hover:text-[#6D28D9] dark:text-blue-300"
            >
              <span>Explore All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 11. WHY USE RAJMATHBOX? */}
        <section className="rounded-3xl bg-gradient-to-br from-[#F5F0FF] via-white to-[#EFF6FF] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#161A36]">
          <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
            Why Use RajMathBox?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
            Built as a fast, privacy-focused mathematics platform inside the RajToolBox Network—so students, teachers, and professionals can calculate accurately without clutter.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Exact Step-by-Step Math', body: 'View the formula used, intermediate working steps, and clear interpretation with every calculation.' },
              { title: 'Instant Browser Execution', body: 'Zero waiting for server round-trips. Your inputs stay private on your device and results update immediately.' },
              { title: 'Global Units & Currencies', body: 'Switch smoothly between metric and imperial lengths, time periods, and major world currencies.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E4E8F5] bg-white p-5 dark:border-[#2A3261] dark:bg-[#0D1024]/70">
                <CheckCircle2 className="h-6 w-6 text-[#10B981]" />
                <h3 className="mt-3 font-display text-base font-extrabold text-[#172554] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 12. FREQUENTLY ASKED QUESTIONS */}
        <section>
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </section>

        {/* 13. EXPLORE THE RAJTOOLBOX NETWORK */}
        <ExploreNetworkSection className="mt-2" />
      </div>
    </div>
  );
};
