import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { MATH_TOOLS, TOOL_CATEGORIES } from '../data/toolsCatalog';
import { MATH_ARTICLES } from '../data/articlesCatalog';
import { ToolCategoryId } from '../types/math';
import { useAppContext } from '../context/AppContext';
import { SeoHead } from '../components/common/SeoHead';
import { ToolCard } from '../components/common/ToolCard';
import { ToolIcon } from '../components/common/ToolIcon';
import { AdsterraNativeBanner, ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { bookmarks } = useAppContext();
  const [heroQuery, setHeroQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ToolCategoryId | 'all'>('all');

  const featuredTools = useMemo(
    () => MATH_TOOLS.filter((t) => t.featured),
    []
  );

  const bookmarkedTools = useMemo(
    () => MATH_TOOLS.filter((t) => bookmarks.includes(t.slug)),
    [bookmarks]
  );

  const filteredTools = useMemo(() => {
    if (activeCategory === 'all') return MATH_TOOLS;
    return MATH_TOOLS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const quickSuggestions = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return MATH_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [heroQuery]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSuggestions.length > 0) {
      navigate(`/tools/${quickSuggestions[0].slug}`);
    } else if (heroQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(heroQuery.trim())}`);
    } else {
      navigate('/tools');
    }
  };

  const featuredGuides = [
    {
      article: MATH_ARTICLES.find((a) => a.slug === 'important-algebra-formulas')!,
      image: '/src/assets/images/math_algebra_visual_1797431822983.jpg',
      alt: '3D mathematical illustration of parabolic curves and coordinate axes in gold and royal indigo',
    },
    {
      article: MATH_ARTICLES.find((a) => a.slug === 'volume-formulas-for-3d-shapes')!,
      image: '/src/assets/images/math_geometry_visual_1797431825496.jpg',
      alt: 'Architectural studio rendering of geometric sphere, dodecahedron, cylinder, and cone solids',
    },
    {
      article: MATH_ARTICLES.find((a) => a.slug === 'mathematics-preparation-tips-for-competitive-exams')!,
      image: '/src/assets/images/math_learning_visual_1797431828069.jpg',
      alt: 'Precision brass compass, indigo prism, and coordinate grid sheets on a clean study desk',
    },
  ];

  return (
    <div>
      <SeoHead
        title="RajMathBox – Mathematics Calculators & Learning Tools"
        description="Free online mathematics calculators and tools for percentages, fractions, algebra, equations, geometry, number systems, ratios, averages, interest and mathematical calculations."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'RajMathBox',
          url: 'https://rajmathbox.online/',
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          description:
            'Free online mathematics calculators and tools for percentages, fractions, algebra, equations, geometry, number systems, ratios, averages, interest and mathematical calculations.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        }}
      />

      {/* HERO SECTION — Exact RajToolBox Layout & Proportions */}
      <section className="border-b border-[#DFE5F2] bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 dark:border-slate-800 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left / Centered Hero Copy + Search + CTAs + Trust Row */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:text-blue-400">
                CLIENT-SIDE MATHEMATICS UTILITIES
              </p>

              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#18213B] text-balance sm:text-5xl sm:leading-[1.12] dark:text-white">
                Mathematics Calculators{' '}
                <span className="bg-gradient-to-r from-[#312E81] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent dark:from-indigo-400 dark:via-blue-400 dark:to-amber-300">
                  &amp; Tools
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#64708A] sm:text-lg lg:mx-0 dark:text-slate-300">
                Solve mathematical problems, calculate percentages, simplify fractions, solve equations and explore geometry with free online mathematics tools.
              </p>

              {/* Search Bar matching RajToolBox Hero Search */}
              <div className="relative mx-auto mt-7 max-w-xl lg:mx-0">
                <form
                  onSubmit={handleHeroSearch}
                  className="flex items-center rounded-2xl border border-[#DFE5F2] bg-white p-1.5 shadow-sm transition-shadow focus-within:border-[#2563EB] focus-within:shadow-md dark:border-slate-700 dark:bg-[#131A2F]"
                >
                  <Search className="ml-3 h-5 w-5 shrink-0 text-[#2563EB]" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search 18+ free math tools..."
                    aria-label="Search free math tools"
                    className="w-full bg-transparent px-3 py-2 text-sm text-[#18213B] placeholder-[#64708A] focus:outline-none sm:text-base dark:text-white dark:placeholder-slate-400"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Search
                  </button>
                </form>

                {quickSuggestions.length > 0 && (
                  <div className="absolute right-0 left-0 z-20 mt-2 overflow-hidden rounded-2xl border border-[#DFE5F2] bg-white shadow-xl dark:border-slate-700 dark:bg-[#131A2F]">
                    {quickSuggestions.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/tools/${tool.slug}`}
                        className="flex items-center justify-between px-4 py-3 text-left text-sm transition-colors hover:bg-[#F5F7FF] dark:hover:bg-slate-800/70"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#312E81]/10 text-[#312E81] dark:bg-indigo-500/20 dark:text-indigo-300">
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block font-semibold text-[#18213B] dark:text-white">
                              {tool.name}
                            </span>
                            <span className="block text-xs text-[#64708A] dark:text-slate-400">
                              {tool.categoryLabel}
                            </span>
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Primary & Secondary CTA Buttons */}
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  to="/tools"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#312E81] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2563EB] sm:w-auto whitespace-nowrap"
                >
                  <span>Explore Math Tools</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/tools/scientific-calculator"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-6 py-3 text-sm font-semibold text-[#18213B] transition-colors hover:border-[#2563EB] hover:bg-[#F5F7FF] sm:w-auto whitespace-nowrap dark:border-slate-700 dark:bg-[#131A2F] dark:text-slate-100 dark:hover:border-blue-500"
                >
                  <span>Open Scientific Calculator</span>
                </Link>
              </div>

              {/* Hairline Divider + 4-Item Feature Strip */}
              <div className="mt-8 border-t border-[#DFE5F2] pt-6 dark:border-slate-800">
                <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-left sm:grid-cols-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#18213B] sm:text-sm dark:text-slate-200">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span className="whitespace-nowrap">100% In-Browser</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#18213B] sm:text-sm dark:text-slate-200">
                    <Zap className="h-4 w-4 shrink-0 text-[#F5B82E]" />
                    <span className="whitespace-nowrap">Zero Waiting Time</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#18213B] sm:text-sm dark:text-slate-200">
                    <Smartphone className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-violet-400" />
                    <span className="whitespace-nowrap">Mobile Optimized</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#18213B] sm:text-sm dark:text-slate-200">
                    <Layers className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-blue-400" />
                    <span className="whitespace-nowrap">5 Categories</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Math Composition Image (Preserved 16:9 Ratio & Responsive Cropping) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#DFE5F2] bg-gradient-to-br from-[#312E81] via-[#1E295E] to-[#0B1020] shadow-lg dark:border-slate-800">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/src/assets/images/hero_math_composition_1797431823093.jpg"
                    alt="Mathematical composition featuring geometric polyhedra, golden ratio spiral, Cartesian coordinate graph, and algebraic formulas in royal indigo and gold"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/10 bg-[#312E81] px-4 py-3 text-xs text-indigo-100 dark:bg-[#131A2F]">
                  <span className="font-medium">Calculate. Understand. Master Mathematics.</span>
                  <span className="font-mono font-semibold text-[#F5B82E]">18 Tools · 30 Guides</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAVED BOOKMARKS (Visible when user bookmarks tools) */}
      {bookmarkedTools.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B82E]">
                Quick Access
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#18213B] dark:text-white">
                Your Bookmarked Calculators ({bookmarkedTools.length})
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bookmarkedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* POPULAR / FEATURED MATH TOOLS */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Featured Calculators
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#18213B] sm:text-3xl dark:text-white">
              Popular Math Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#312E81] hover:text-[#2563EB] dark:text-indigo-300 dark:hover:text-blue-400"
          >
            <span>View All 18 Tools</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <ResponsiveBannerSlot
          desktopPlacement="468x60_1"
          mobilePlacement="320x50_1"
          className="mt-10"
        />
      </section>

      {/* BROWSE BY CATEGORY — Exact RajToolBox Category Cards */}
      <section className="border-y border-[#DFE5F2] bg-white py-12 sm:py-16 dark:border-slate-800 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Organized by Subject
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#18213B] sm:text-3xl dark:text-white">
                Math Tool Categories
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#312E81] hover:text-[#2563EB] dark:text-indigo-300 dark:hover:text-blue-400"
            >
              <span>Explore Categories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            {TOOL_CATEGORIES.map((cat) => {
              const count = MATH_TOOLS.filter((t) => t.category === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/tools?category=${cat.id}`}
                  className="rmb-card group flex flex-col justify-between p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 sm:p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${cat.accentClass}`}
                      >
                        <ToolIcon name={cat.iconName} className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold text-[#64708A] tabular-nums dark:text-slate-400">
                        {count} Tools
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-[#18213B] group-hover:text-[#312E81] sm:text-lg dark:text-white dark:group-hover:text-indigo-300">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64708A] sm:text-sm dark:text-slate-400">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#DFE5F2] pt-3 text-xs font-semibold text-[#312E81] sm:text-sm dark:border-slate-800 dark:text-indigo-300">
                    <span>Browse {count} Tools</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALL 18 MATHEMATICS TOOLS FILTERABLE GRID */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Complete Toolkit
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#18213B] sm:text-3xl dark:text-white">
              All 18 Mathematics Calculators
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl bg-white p-1.5 border border-[#DFE5F2] dark:bg-[#131A2F] dark:border-slate-800">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                  : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              All (18)
            </button>
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-[#312E81] text-white dark:bg-[#2563EB]'
                    : 'text-[#64708A] hover:text-[#18213B] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* MATHEMATICS LEARNING GUIDES & ARTICLES SHOWCASE */}
      <section className="border-y border-[#DFE5F2] bg-white py-12 sm:py-16 dark:border-slate-800 dark:bg-[#0B1020]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Learn &amp; Understand
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#18213B] sm:text-3xl dark:text-white">
                Mathematics Guides &amp; Formula Tutorials
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#312E81] hover:text-[#2563EB] dark:text-indigo-300 dark:hover:text-blue-400"
            >
              <span>Browse All 30 Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredGuides.map(({ article, image, alt }) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="rmb-card group overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#312E81]/10">
                  <img
                    src={image}
                    alt={alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#64708A] dark:text-slate-400">
                    <span className="font-semibold text-[#2563EB] dark:text-blue-400">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#18213B] group-hover:text-[#312E81] dark:text-white dark:group-hover:text-indigo-300">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#64708A] dark:text-slate-400">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#312E81] dark:text-indigo-300">
                    <BookOpen className="h-4 w-4" />
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED NATIVE BANNER SECTION BELOW GUIDES */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <AdsterraNativeBanner />
      </section>

      {/* WHY RAJMATHBOX — Exact RajToolBox 3-Card Trust Section */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rmb-card p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-[#18213B] dark:text-white">
              Privacy First: Client-Side Processing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
              Your equations, financial figures, and calculations never leave your device. Everything computes locally inside your browser memory.
            </p>
          </div>

          <div className="rmb-card p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5B82E]/20 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-[#18213B] dark:text-white">
              Zero Delays &amp; Instant Results
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
              No fake progress bars or server queues. Exact fraction arithmetic, algebra simplification, and geometry calculations complete at native speed.
            </p>
          </div>

          <div className="rmb-card p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#312E81]/10 text-[#312E81] dark:bg-indigo-500/15 dark:text-indigo-300">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-[#18213B] dark:text-white">
              100% Free Forever
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
              No subscriptions, no account requirements, and no paywalled step-by-step explanations. Dependable math tools whenever you need them.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
