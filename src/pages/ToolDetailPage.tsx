import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Bookmark, Calculator } from 'lucide-react';
import { MATH_TOOLS, getToolBySlug } from '../data/toolsCatalog';
import { getArticleBySlug } from '../data/articlesCatalog';
import { useAppContext } from '../context/AppContext';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ToolIcon } from '../components/common/ToolIcon';
import { CalculatorRenderer } from '../components/calculators/CalculatorRenderer';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { ToolCard } from '../components/common/ToolCard';
import { NotFoundPage } from './TrustPages';
import { DesktopSidebarAdSlot, ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const ToolDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;
  const { isBookmarked, toggleBookmark } = useAppContext();

  if (!tool) {
    return <NotFoundPage />;
  }

  const saved = isBookmarked(tool.slug);
  const relatedTools = tool.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedArticles = tool.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={`/tools/${tool.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.name,
          url: `https://rajmathbox.online/tools/${tool.slug}`,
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
          { label: tool.categoryLabel, to: `/tools?category=${tool.category}` },
          { label: tool.name },
        ]}
      />

      {/* Tool Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#312E81] text-white shadow-sm dark:bg-[#2563EB]">
            <ToolIcon name={tool.iconName} className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              {tool.categoryLabel}
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-[#18213B] sm:text-3xl dark:text-white">
              {tool.name}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#64708A] sm:text-base dark:text-slate-300">
              {tool.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(tool.slug)}
          className={`inline-flex items-center gap-2 self-start rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            saved
              ? 'border-[#F5B82E] bg-[#F5B82E]/15 text-amber-800 dark:text-amber-300'
              : 'border-[#DFE5F2] bg-white text-[#18213B] hover:border-[#2563EB] dark:border-slate-700 dark:bg-[#131A2F] dark:text-slate-200'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#F5B82E] text-[#F5B82E]' : ''}`} />
          <span>{saved ? 'Bookmarked' : 'Bookmark Tool'}</span>
        </button>
      </div>

      {/* Main Content + Optional Wide Desktop Sidebar */}
      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:items-start xl:gap-8">
        <div className="min-w-0">
          {/* Main Calculator Card (Protected - No Ads Inside) */}
          <section className="rmb-card p-5 sm:p-7">
            <CalculatorRenderer slug={tool.slug} />
          </section>

          {/* Formula Reference & Worked Example */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rmb-card p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
            <Calculator className="h-4 w-4 text-[#2563EB]" />
            <span>Core Formula Reference</span>
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-[#18213B] dark:text-white">
            How {tool.shortName} Works
          </h2>
          <p className="mt-3 rounded-xl border border-[#DFE5F2] bg-[#F5F7FF] p-3.5 font-mono text-xs leading-relaxed font-medium text-[#18213B] sm:text-sm dark:border-slate-800 dark:bg-[#0B1020] dark:text-slate-200">
            {tool.formulaSummary}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
            All computations run client-side inside your browser with strict input validation, zero-division protection, and consistent rounding precision.
          </p>
        </div>

        <div className="rmb-card p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <BookOpen className="h-4 w-4 text-[#F5B82E]" />
            <span>Worked Example</span>
          </div>
          <h2 className="mt-2 font-display text-lg font-bold text-[#18213B] dark:text-white">
            {tool.example.title}
          </h2>
          <p className="mt-2 text-sm font-semibold text-[#312E81] dark:text-indigo-300">
            Problem: {tool.example.problem}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#64708A] dark:text-slate-300">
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
        <h2 className="mb-4 font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
          Frequently Asked Questions
        </h2>
        <FaqAccordion items={tool.faqs} />
      </section>

      {/* Related Guides */}
      {relatedArticles.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
            Related Mathematics Guides
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedArticles.map((art) => (
              <Link
                key={art.slug}
                to={`/articles/${art.slug}`}
                className="rmb-card group p-5 transition-colors hover:border-[#2563EB]/45"
              >
                <p className="text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                  {art.category} · {art.readTime}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-[#18213B] group-hover:text-[#312E81] dark:text-white dark:group-hover:text-indigo-300">
                  {art.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#312E81] dark:text-indigo-300">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
              Related Math Tools
            </h2>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#312E81] hover:text-[#2563EB] dark:text-indigo-300"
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
        </div>

        <aside aria-label="Sidebar Advertisement" className="hidden xl:block">
          <DesktopSidebarAdSlot placementId="160x600_1" />
        </aside>
      </div>
    </div>
  );
};
