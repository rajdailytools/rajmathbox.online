import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Bookmark, Calculator } from 'lucide-react';
import { MATH_TOOLS, getToolBySlug } from '../data/toolsCatalog';
import { MATH_CATEGORIES } from '../data/categoriesCatalog';
import { MATH_ARTICLES, getGuideGroup } from '../data/articlesCatalog';
import { useAppContext } from '../context/AppContext';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CircularOrb } from '../components/common/CircularOrb';
import { CalculatorRenderer } from '../components/calculators/CalculatorRenderer';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { ToolCard } from '../components/common/ToolCard';
import { NotFoundPage } from './TrustPages';
import { DesktopSidebarAdSlot, ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const ToolDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const tool = slug ? getToolBySlug(slug) : undefined;
  const { isBookmarked, toggleBookmark } = useAppContext();

  if (!tool) {
    return <NotFoundPage />;
  }

  const saved = isBookmarked(tool.slug);
  const relatedTools = tool.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const primaryCategory = MATH_CATEGORIES.find((c) => c.slug === tool.categorySlugs[0]);
  const relatedGuides = MATH_ARTICLES.filter((g) => g.relatedToolSlugs.includes(tool.slug)).slice(0, 3);
  const defaultCurrency = searchParams.get('currency') || undefined;
  const defaultUnit = searchParams.get('unit') || undefined;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={`/tools/${tool.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.name,
          url: `https://www.rajmathbox.online/tools/${tool.slug}`,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          description: tool.seoDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Math Tools', to: '/tools' },
          ...(primaryCategory
            ? [{ label: primaryCategory.shortName, to: `/categories/${primaryCategory.slug}` }]
            : []),
          { label: tool.name },
        ]}
      />

      {/* Tool Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <CircularOrb
            gradient={tool.orbGradient}
            shadow={tool.orbShadow}
            iconName={tool.iconName}
            size="md"
          />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              {primaryCategory?.name ?? tool.categoryLabel}
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#172554] sm:text-3xl dark:text-white">
              {tool.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
              {tool.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(tool.slug)}
          className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
            saved
              ? 'border-[#F97316] bg-[#FFF7ED] text-[#EA580C] dark:bg-orange-950/40 dark:text-orange-300'
              : 'border-[#E4E8F5] bg-white text-[#172554] hover:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#161A36] dark:text-slate-200'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#F97316] text-[#F97316]' : ''}`} />
          <span>{saved ? 'Saved' : 'Save Tool'}</span>
        </button>
      </div>

      {/* Main Content + Optional Wide Desktop Sidebar */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:items-start xl:gap-8">
        <div className="min-w-0">
          {/* Main Calculator Card (Protected - No Ads Inside) */}
          <section className="rmb-card p-5 sm:p-7">
            <CalculatorRenderer
              slug={tool.slug}
              defaultCurrency={defaultCurrency}
              defaultUnit={defaultUnit}
            />
          </section>

          {/* Formula Reference & Worked Example */}
          <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rmb-card p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
                <Calculator className="h-4 w-4 text-[#2563EB]" />
                <span>Core Formula Reference</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-extrabold text-[#172554] dark:text-white">
                How {tool.shortName} Works
              </h2>
              <p className="mt-3 rounded-2xl border border-[#E4E8F5] bg-[#F5F0FF]/60 p-3.5 font-mono text-xs leading-relaxed font-medium text-[#172554] sm:text-sm dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-slate-200">
                {tool.formulaSummary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
                All computations run locally inside your browser with strict input validation, zero-division protection, and consistent rounding precision.
              </p>
            </div>

            <div className="rmb-card p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-300">
                <BookOpen className="h-4 w-4 text-[#F97316]" />
                <span>Worked Example</span>
              </div>
              <h2 className="mt-2 font-display text-lg font-extrabold text-[#172554] dark:text-white">
                {tool.example.title}
              </h2>
              <p className="mt-2 text-sm font-bold text-[#6D28D9] dark:text-purple-300">
                Problem: {tool.example.problem}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-300">
                {tool.example.solution}
              </p>
            </div>
          </section>

          <ResponsiveBannerSlot
            desktopPlacement="300x250_1"
            mobilePlacement="320x50_1"
            className="mt-10"
          />

          {/* FAQs */}
          <section className="mt-10">
            <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={tool.faqs} />
          </section>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <section className="mt-12">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                  Related Math Tools
                </h2>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#6D28D9] hover:text-[#F97316] dark:text-purple-300"
                >
                  <span>All {MATH_TOOLS.length} Tools</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {relatedTools.map((rt) => (
                  <ToolCard key={rt.slug} tool={rt} />
                ))}
              </div>
            </section>
          )}

          {/* Related Guides */}
          {relatedGuides.length > 0 && (
            <section className="mt-12">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                  Related Math Guides
                </h2>
                <Link
                  to="/guides"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#6D28D9] hover:text-[#F97316] dark:text-purple-300"
                >
                  <span>All {MATH_ARTICLES.length} Guides</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    to={`/guides/${guide.slug}`}
                    className="rmb-card group flex flex-col justify-between p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#6D28D9]/40"
                  >
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
                        {getGuideGroup(guide)}
                      </span>
                      <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#172554] group-hover:text-[#6D28D9] dark:text-white dark:group-hover:text-purple-300">
                        {guide.title}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] group-hover:text-[#F97316] dark:text-blue-300">
                      <span>Read Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside aria-label="Sidebar Advertisement" className="hidden xl:block">
          <DesktopSidebarAdSlot placementId="160x600_1" />
        </aside>
      </div>
    </div>
  );
};
