import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import { COUNTRIES_CATALOG } from '../data/countriesCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CountryFlag } from '../components/common/CountryFlag';
import { ResponsiveBannerSlot } from '../components/ads/AdsterraAds';

export const CountriesPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title="Explore Math Tools by Country (10 Regions) | RajMathBox"
        description="Choose your country for convenient currency symbols and metric or imperial measurement defaults across RajMathBox free online mathematics calculators."
        path="/countries"
      />

      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Countries' }]} />

      <div className="mb-8 rounded-3xl bg-gradient-to-br from-[#EFF6FF] via-[#F5F0FF] to-[#FFF7ED] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#1E1636]">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563EB] dark:text-blue-300">
          <Globe2 className="h-4 w-4" />
          <span>10 Supported Regions</span>
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
          Explore Math Tools by Country
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6B8C] sm:text-base dark:text-slate-300">
          Mathematical rules are universal everywhere. Select a country below to browse calculators with local currency symbols (₹, $, £, €, AED, ¥) and preferred metric or imperial unit defaults.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {COUNTRIES_CATALOG.map((country) => (
          <Link
            key={country.slug}
            to={`/country/${country.slug}/`}
            className="rmb-card group flex flex-col items-center p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#6D28D9]/45 hover:shadow-[0_14px_28px_-12px_rgba(109,40,217,0.24)]"
          >
            <CountryFlag slug={country.slug} className="h-12 w-[72px] transition-transform group-hover:scale-105" />
            <h2 className="mt-4 font-display text-base font-extrabold text-[#172554] group-hover:text-[#6D28D9] dark:text-white dark:group-hover:text-purple-300">
              {country.name}
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#5B6B8C] dark:text-slate-400">
              {country.currencyCode} ({country.currencySymbol.trim()}) · {country.measurementSystem}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] group-hover:text-[#F97316] dark:text-purple-300">
              <span>View Tools</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>

      <ResponsiveBannerSlot
        desktopPlacement="468x60_1"
        mobilePlacement="320x50_1"
        className="mt-10"
      />
    </div>
  );
};
