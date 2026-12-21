import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Globe2, Mail, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { MATH_TOOLS } from '../data/toolsCatalog';
import { MATH_CATEGORIES } from '../data/categoriesCatalog';
import { COUNTRIES_CATALOG } from '../data/countriesCatalog';

export const AboutPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <SeoHead
      title="About RajMathBox – Free Online Mathematics Tools Platform"
      description="Learn about RajMathBox, part of the RajToolBox Network, founded by Raj Singh Sengar to deliver free, accurate, privacy-focused online math calculators."
      path="/about"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

    <div className="rmb-card space-y-6 p-6 sm:p-10">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
          Part of RajToolBox Network
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
          About RajMathBox
        </h1>
      </div>

      <p className="text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
        RajMathBox (<strong className="text-[#172554] dark:text-white">rajmathbox.online</strong>) is a dedicated mathematics tools platform built under the <strong className="text-[#172554] dark:text-white">RajToolBox Network</strong>. Founded and owned by <strong className="text-[#172554] dark:text-white">Raj Singh Sengar</strong>, our mission is to make everyday arithmetic, algebra, geometry, statistics, number theory, and financial mathematics fast, accurate, and accessible on every device.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: Calculator, label: `${MATH_TOOLS.length} Real Calculators`, desc: 'Every tool computes locally with step-by-step formulas.' },
          { icon: ShieldCheck, label: 'Privacy First', desc: 'Your numbers never leave your browser.' },
          { icon: Globe2, label: `${COUNTRIES_CATALOG.length} Countries & ${MATH_CATEGORIES.length} Categories`, desc: 'Metric/imperial units & global currencies.' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-[#E4E8F5] bg-[#F8FAFF] p-4 dark:border-[#2A3261] dark:bg-[#0D1024]/70">
              <Icon className="h-6 w-6 text-[#6D28D9] dark:text-purple-300" />
              <h2 className="mt-2 font-display text-sm font-extrabold text-[#172554] dark:text-white">{item.label}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5B6B8C] dark:text-slate-400">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="pt-2">
        <Link
          to="/tools"
          className="rmb-btn-orange inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
        >
          <span>Explore All Math Tools</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <SeoHead
      title="Contact Us | RajMathBox"
      description="Get in touch with the RajMathBox team for feedback, calculator suggestions, or bug reports."
      path="/contact"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

    <div className="rmb-card space-y-6 p-6 sm:p-10">
      <h1 className="font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
        Contact Us
      </h1>
      <p className="text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
        Have feedback, found a calculation issue, or want to suggest a new mathematics calculator for RajMathBox? Reach out directly using the official email below.
      </p>

      <div className="rounded-2xl border border-[#E4E8F5] bg-[#F5F0FF]/60 p-6 dark:border-[#2A3261] dark:bg-[#0D1024]/70">
        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-6 w-6 shrink-0 text-[#6D28D9] dark:text-purple-300" />
          <div>
            <p className="font-display text-sm font-extrabold text-[#172554] dark:text-white">
              Official Contact Email
            </p>
            <a
              href="mailto:rajtoolboxofficial@gmail.com"
              className="mt-1 block font-mono text-sm font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#6D28D9] dark:text-blue-300"
            >
              rajtoolboxofficial@gmail.com
            </a>
            <p className="mt-2 text-xs text-[#5B6B8C] dark:text-slate-400">
              Owner &amp; Founder: Raj Singh Sengar · RajToolBox Network
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <SeoHead
      title="Privacy Policy | RajMathBox"
      description="Read the RajMathBox privacy policy explaining local browser calculations, localStorage preferences, and third-party advertising."
      path="/privacy-policy"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />

    <div className="rmb-card space-y-5 p-6 text-sm leading-relaxed text-[#5B6B8C] sm:p-10 sm:text-base dark:text-slate-300">
      <h1 className="font-display text-3xl font-extrabold text-[#172554] dark:text-white">
        Privacy Policy
      </h1>
      <p>
        At RajMathBox (https://rajmathbox.online), user privacy matters. All mathematical calculations run directly inside your browser—we do not collect or store the numbers or equations you enter on our servers.
      </p>
      <h2 className="font-display text-lg font-extrabold text-[#172554] dark:text-white">
        Local Storage Preferences
      </h2>
      <p>
        We use browser <code className="rounded bg-[#F5F0FF] px-1.5 py-0.5 text-xs text-[#6D28D9] dark:bg-slate-800 dark:text-purple-300">localStorage</code> solely to save your light/dark theme preference and your bookmarked/saved calculators list on your own device.
      </p>
      <h2 className="font-display text-lg font-extrabold text-[#172554] dark:text-white">
        Advertising Partners
      </h2>
      <p>
        To keep all calculators free, RajMathBox may display advertisements served by third-party ad networks. These networks may use standard cookies or device identifiers in accordance with their own privacy policies to deliver relevant advertisements.
      </p>
      <h2 className="font-display text-lg font-extrabold text-[#172554] dark:text-white">
        Contact
      </h2>
      <p>
        For privacy-related questions, contact us at{' '}
        <a href="mailto:rajtoolboxofficial@gmail.com" className="font-semibold text-[#6D28D9] underline dark:text-purple-300">
          rajtoolboxofficial@gmail.com
        </a>.
      </p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <SeoHead
      title="Terms and Conditions | RajMathBox"
      description="Review the terms and conditions for using RajMathBox free online mathematics calculators and tools."
      path="/terms-and-conditions"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />

    <div className="rmb-card space-y-5 p-6 text-sm leading-relaxed text-[#5B6B8C] sm:p-10 sm:text-base dark:text-slate-300">
      <h1 className="font-display text-3xl font-extrabold text-[#172554] dark:text-white">
        Terms and Conditions
      </h1>
      <p>
        By accessing or using RajMathBox (https://rajmathbox.online), part of the RajToolBox Network, you agree to use our calculators and tools for lawful educational, personal, or informational purposes.
      </p>
      <h2 className="font-display text-lg font-extrabold text-[#172554] dark:text-white">
        Use of Tools
      </h2>
      <p>
        All tools are provided free of charge on an “as is” basis. While we test our calculation engines carefully, you should independently verify critical engineering, academic, legal, or financial computations.
      </p>
      <h2 className="font-display text-lg font-extrabold text-[#172554] dark:text-white">
        Intellectual Property
      </h2>
      <p>
        The RajMathBox name, design, branding, and custom source code belong to RajToolBox Network (Owner &amp; Founder: Raj Singh Sengar).
      </p>
    </div>
  </div>
);

export const DisclaimerPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
    <SeoHead
      title="Disclaimer | RajMathBox"
      description="Important accuracy and educational disclaimer for RajMathBox online mathematics calculators."
      path="/disclaimer"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />

    <div className="rmb-card space-y-5 p-6 text-sm leading-relaxed text-[#5B6B8C] sm:p-10 sm:text-base dark:text-slate-300">
      <h1 className="font-display text-3xl font-extrabold text-[#172554] dark:text-white">
        Disclaimer
      </h1>
      <p>
        RajMathBox provides free online mathematics calculators for educational, learning, and everyday reference purposes. We make every effort to ensure formula correctness and floating-point precision, including exact BigInt fraction arithmetic and input validation.
      </p>
      <p>
        Results from financial calculators (such as Simple &amp; Compound Interest or Profit &amp; Loss) are purely mathematical projections and do not constitute licensed financial, tax, or investment advice.
      </p>
    </div>
  </div>
);

export const NotFoundPage: React.FC = () => (
  <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
    <SeoHead
      title="Page Not Found | RajMathBox"
      description="The requested page could not be found on RajMathBox."
      path="/404"
    />
    <div className="rmb-card p-8 sm:p-12">
      <p className="font-display text-6xl font-extrabold bg-gradient-to-r from-[#6D28D9] to-[#F97316] bg-clip-text text-transparent">
        404
      </p>
      <h1 className="mt-3 font-display text-2xl font-extrabold text-[#172554] sm:text-3xl dark:text-white">
        Page Not Found
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#5B6B8C] sm:text-base dark:text-slate-400">
        The calculator, category, or page you were looking for does not exist or may have moved.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rmb-btn-orange inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
        >
          <span>Back to Home</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/tools"
          className="rounded-full border border-[#E4E8F5] bg-white px-6 py-3 text-sm font-bold text-[#6D28D9] hover:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-purple-300"
        >
          Explore All {MATH_TOOLS.length} Tools
        </Link>
      </div>
    </div>
  </div>
);
