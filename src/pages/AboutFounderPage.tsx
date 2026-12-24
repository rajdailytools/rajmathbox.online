import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Globe2,
  GraduationCap,
  Laptop,
  Mail,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ExploreNetworkSection } from '../components/common/ExploreNetworkSection';
import { PARENT_NETWORK_URL } from '../data/networkCatalog';

const FOUNDER_PHOTO_URL = '/assets/aistudio/1798105788942_f4e31304.jpg';

export const AboutFounderPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Meet Raj Singh Sengar, Founder of RajToolBox Network. Learn about his background, interests in technology, website development and digital platforms."
        path="/about-founder"
        type="profile"
        image={FOUNDER_PHOTO_URL}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': 'https://www.rajmathbox.online/#website',
              name: 'RajMathBox',
              url: 'https://www.rajmathbox.online/',
            },
            {
              '@type': 'Organization',
              '@id': 'https://www.rajtoolbox.com/#organization',
              name: 'RajToolBox Network',
              url: 'https://www.rajtoolbox.com/',
              founder: { '@id': 'https://www.rajmathbox.online/about-founder#person' },
              sameAs: ['https://www.rajtoolbox.com/', 'https://www.rajmathbox.online/'],
            },
            {
              '@type': 'Person',
              '@id': 'https://www.rajmathbox.online/about-founder#person',
              name: 'Raj Singh Sengar',
              jobTitle: 'Founder of RajToolBox Network',
              image: 'https://www.rajmathbox.online/assets/aistudio/1798105788942_f4e31304.jpg',
              email: 'mailto:rajdailytools@gmail.com',
              url: 'https://www.rajmathbox.online/about-founder',
              description:
                'Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital platforms focused on practical online tools, technology and useful digital resources.',
              alumniOf: {
                '@type': 'EducationalOccupationalCredential',
                credentialCategory: 'B.Sc. Physics',
              },
              sameAs: ['https://www.rajtoolbox.com/', 'https://www.rajmathbox.online/'],
            },
            {
              '@type': 'ProfilePage',
              '@id': 'https://www.rajmathbox.online/about-founder#profilepage',
              url: 'https://www.rajmathbox.online/about-founder',
              name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
              mainEntity: { '@id': 'https://www.rajmathbox.online/about-founder#person' },
              isPartOf: { '@id': 'https://www.rajmathbox.online/#website' },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajmathbox.online/' },
                { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.rajmathbox.online/about' },
                { '@type': 'ListItem', position: 3, name: 'About Founder', item: 'https://www.rajmathbox.online/about-founder' },
              ],
            },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'About Founder' },
        ]}
      />

      {/* Founder Profile Hero */}
      <article className="rmb-card overflow-hidden p-6 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Exact Uploaded Founder Photograph */}
          <div className="flex justify-center md:col-span-4">
            <div className="overflow-hidden rounded-3xl border-4 border-white shadow-[0_18px_40px_-14px_rgba(109,40,217,0.38)] ring-2 ring-[#6D28D9]/20 dark:border-[#1E2448]">
              <img
                src={FOUNDER_PHOTO_URL}
                alt="Raj Singh Sengar, Founder of RajToolBox Network, B.Sc. Physics"
                className="h-[280px] w-[225px] object-cover object-top sm:h-[310px] sm:w-[250px]"
                loading="eager"
              />
            </div>
          </div>

          {/* Verified Founder Bio */}
          <div className="text-center md:col-span-8 md:text-left">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
              Founder Profile · RajToolBox Network
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
              Raj Singh Sengar
            </h1>
            <p className="mt-2 text-sm font-bold text-[#F97316] sm:text-base">
              Founder of RajToolBox Network · B.Sc. Physics
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
              Raj Singh Sengar is the founder of RajToolBox Network, a growing collection of digital platforms focused on practical online tools, technology and useful digital resources.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
              His interests include website development, web technologies, digital platform development and technology innovation.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href={PARENT_NETWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rmb-btn-orange inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold text-white transition-transform"
              >
                <span>Visit RajToolBox.com</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#E4E8F5] bg-[#F5F0FF] px-5 py-2.5 text-sm font-bold text-[#6D28D9] hover:border-[#6D28D9] dark:border-[#2A3261] dark:bg-purple-950/50 dark:text-purple-200"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Founder</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Structured Sections: Education, Role & Focus Areas */}
      <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rmb-card p-6">
          <GraduationCap className="h-7 w-7 text-[#6D28D9] dark:text-purple-300" />
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#172554] dark:text-white">
            Academic Background
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
            Qualification: <strong className="text-[#172554] dark:text-white">B.Sc. Physics</strong>.
          </p>
        </div>

        <div className="rmb-card p-6">
          <Globe2 className="h-7 w-7 text-[#2563EB] dark:text-blue-300" />
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#172554] dark:text-white">
            Role &amp; Network
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
            Founder of <strong className="text-[#172554] dark:text-white">RajToolBox Network</strong>, bringing together focused online utility websites including RajMathBox.
          </p>
        </div>

        <div className="rmb-card p-6">
          <Laptop className="h-7 w-7 text-[#F97316]" />
          <h2 className="mt-3 font-display text-lg font-extrabold text-[#172554] dark:text-white">
            Key Interests
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B6B8C] dark:text-slate-400">
            Website development, web technologies, digital platform development, and technology innovation.
          </p>
        </div>
      </section>

      {/* Internal Links to RajMathBox */}
      <section className="mt-8 rounded-3xl bg-gradient-to-br from-[#F5F0FF] via-[#EFF6FF] to-[#FFF7ED] p-6 sm:p-8 dark:from-[#161A36] dark:via-[#141833] dark:to-[#1E1636]">
        <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
          Explore RajMathBox
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[#5B6B8C] dark:text-slate-300">
          Browse the interactive mathematics calculators and educational guides published under RajMathBox.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#6D28D9] shadow-sm hover:bg-[#F5F0FF] dark:bg-[#0D1024] dark:text-purple-200"
          >
            <Calculator className="h-4 w-4" />
            <span>Math Calculators</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#059669] shadow-sm hover:bg-[#ECFDF5] dark:bg-[#0D1024] dark:text-emerald-300"
          >
            <BookOpen className="h-4 w-4" />
            <span>Mathematics Guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="mailto:rajdailytools@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#2563EB] shadow-sm hover:bg-[#EFF6FF] dark:bg-[#0D1024] dark:text-blue-300"
          >
            <Mail className="h-4 w-4" />
            <span>rajdailytools@gmail.com</span>
          </a>
        </div>
      </section>

      {/* Explore the RajToolBox Network */}
      <ExploreNetworkSection className="mt-12" />
    </div>
  );
};
