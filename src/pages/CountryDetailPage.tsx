import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Globe2, Info } from 'lucide-react';
import { COUNTRIES_CATALOG, getCountryBySlug } from '../data/countriesCatalog';
import { MATH_TOOLS, getToolBySlug } from '../data/toolsCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CountryFlag } from '../components/common/CountryFlag';
import { ToolCard } from '../components/common/ToolCard';
import { NotFoundPage } from './TrustPages';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const CountryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const country = slug ? getCountryBySlug(slug) : undefined;

  if (!country) {
    return <NotFoundPage />;
  }

  const recommendedTools = country.recommendedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const otherTools = MATH_TOOLS.filter(
    (t) => !country.recommendedToolSlugs.includes(t.slug)
  );

  const buildQuerySuffix = (toolSlug: string) => {
    const params = new URLSearchParams();
    if (
      toolSlug === 'profit-and-loss-calculator' ||
      toolSlug === 'simple-and-compound-interest-calculator'
    ) {
      params.set('currency', country.currencySymbol);
    }
    if (
      toolSlug === 'area-and-perimeter-calculator' ||
      toolSlug === 'volume-calculator' ||
      toolSlug === 'geometry-calculator'
    ) {
      const supportedUnit =
        toolSlug === 'geometry-calculator' &&
        country.defaultLengthUnit !== 'cm' &&
        country.defaultLengthUnit !== 'm'
          ? 'cm'
          : country.defaultLengthUnit;
      params.set('unit', supportedUnit);
    }
    const str = params.toString();
    return str ? `?${str}` : '';
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        path={`/country/${country.slug}/`}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Countries', to: '/countries' },
          { label: country.name },
        ]}
      />

      {/* Country Header */}
      <section className="rounded-3xl bg-gradient-to-br from-[#F5F0FF] via-[#EFF6FF] to-[#FFF7ED] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#1E1636]">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <CountryFlag slug={country.slug} className="h-16 w-24 shadow-md" />
          <div className="flex-1">
            <p className="flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2563EB] sm:justify-start dark:text-blue-300">
              <Globe2 className="h-4 w-4" />
              <span>
                {country.currencyCode} ({country.currencySymbol.trim()}) · {country.measurementSystem}
              </span>
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
              Math Tools for {country.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
              {country.description}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#E4E8F5] bg-white/85 p-3.5 text-xs leading-relaxed text-[#172554] dark:border-[#2A3261] dark:bg-[#0D1024]/70 dark:text-slate-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
          <span>{country.curriculumNote}</span>
        </div>
      </section>

      {/* Recommended Tools */}
      <section className="mt-10">
        <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
          Recommended Calculators for {country.name}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              variant="circular"
              querySuffix={buildQuerySuffix(tool.slug)}
            />
          ))}
        </div>
      </section>

      <ResponsiveBannerSlot
        desktopPlacement="300x250_1"
        mobilePlacement="320x50_1"
        className="mt-10"
      />

      {/* Remaining Tools */}
      {otherTools.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
            More Free Math Tools
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                querySuffix={buildQuerySuffix(tool.slug)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Switch Country */}
      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-extrabold text-[#172554] dark:text-white">
            Switch Country
          </h2>
          <Link to="/countries" className="inline-flex items-center gap-1 text-sm font-bold text-[#6D28D9] hover:underline">
            <span>All 10</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {COUNTRIES_CATALOG.filter((c) => c.slug !== country.slug).map((c) => (
            <Link
              key={c.slug}
              to={`/country/${c.slug}/`}
              className="rmb-card flex flex-col items-center gap-2 px-2 py-3 text-center transition-colors hover:border-[#6D28D9]/40"
            >
              <CountryFlag slug={c.slug} className="h-6 w-9" />
              <span className="font-display text-xs font-extrabold text-[#172554] dark:text-slate-100">
                {c.shortName}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
