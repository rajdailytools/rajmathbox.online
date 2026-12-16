import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

const IdentityBanner: React.FC = () => (
  <div className="mt-6 rounded-xl border border-[#DFE5F2] bg-[#F5F7FF] p-4 text-sm dark:border-slate-800 dark:bg-[#0B1020]">
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
          Website
        </span>
        <span className="font-display font-bold text-[#18213B] dark:text-white">RajMathBox</span>
      </div>
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
          Owner / Founder
        </span>
        <span className="font-display font-bold text-[#18213B] dark:text-white">Raj Singh Sengar</span>
      </div>
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
          Parent Network
        </span>
        <span className="font-display font-bold text-[#312E81] dark:text-indigo-300">
          RajToolBox Network
        </span>
      </div>
    </div>
  </div>
);

export const AboutPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
    <SeoHead
      title="About Us – RajMathBox | Part of RajToolBox Network"
      description="Learn about RajMathBox, founded by Raj Singh Sengar under the RajToolBox Network to provide free, accurate, browser-based mathematics calculators and educational guides."
      path="/about"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

    <div className="rmb-card p-6 sm:p-10">
      <h1 className="font-display text-3xl font-extrabold text-[#18213B] dark:text-white">
        About RajMathBox
      </h1>
      <p className="mt-2 text-base font-medium text-[#2563EB] dark:text-blue-400">
        Calculate. Understand. Master Mathematics.
      </p>

      <IdentityBanner />

      <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64708A] dark:text-slate-300">
        <p>
          RajMathBox is a dedicated mathematics utilities and learning platform created by{' '}
          <strong className="text-[#18213B] dark:text-white">Raj Singh Sengar</strong> as part of the{' '}
          <strong className="text-[#18213B] dark:text-white">RajToolBox Network</strong>. Our goal is to make mathematical computation transparent, reliable, and accessible to students, educators, engineers, and everyday problem solvers worldwide.
        </p>
        <p>
          Every calculator on RajMathBox—from exact BigInt fraction arithmetic and quadratic complex-root analysis to 3D volume mensuration and financial interest calculators—executes 100% locally inside your web browser. Rather than returning a bare number, each tool shows the underlying formula, step-by-step intermediate derivations, and plain-language interpretations.
        </p>
        <p>
          Alongside our 18 interactive calculators, RajMathBox publishes 30 structured mathematics guides designed to reinforce core concepts across arithmetic, algebra, number theory, geometry, and competitive exam preparation.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB]"
        >
          <span>Explore All 18 Tools</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 rounded-xl border border-[#DFE5F2] bg-white px-5 py-2.5 text-sm font-semibold text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <span>Browse 30 Math Guides</span>
        </Link>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <SeoHead
        title="Contact Us – RajMathBox | RajToolBox Network"
        description="Contact RajMathBox founder Raj Singh Sengar for calculator feedback, formula requests, bug reports, or educational partnerships."
        path="/contact"
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="rmb-card p-6 sm:p-10">
        <h1 className="font-display text-3xl font-extrabold text-[#18213B] dark:text-white">
          Contact Us
        </h1>
        <p className="mt-2 text-base text-[#64708A] dark:text-slate-300">
          Have a suggestion for a new mathematics tool, noticed an edge case, or want to reach the RajToolBox Network team?
        </p>

        <IdentityBanner />

        <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#DFE5F2] bg-white p-4 dark:border-slate-800 dark:bg-[#0B1020]">
          <Mail className="h-5 w-5 text-[#2563EB]" />
          <div>
            <p className="text-xs text-[#64708A] dark:text-slate-400">Official Support Email</p>
            <a
              href="mailto:rajtoolboxofficial@gmail.com"
              className="font-mono text-sm font-semibold text-[#312E81] hover:underline dark:text-indigo-300"
            >
              rajtoolboxofficial@gmail.com
            </a>
          </div>
        </div>

        {sent ? (
          <div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950/30">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="font-display text-lg font-bold text-emerald-900 dark:text-emerald-200">
                  Message Prepared Successfully
                </h2>
                <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                  Thank you, {name}. You can also reach us directly anytime at rajtoolboxofficial@gmail.com.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-4 rounded-lg bg-[#312E81] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB]"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="rmb-input w-full px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rmb-input w-full px-4 py-2.5 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#64708A] dark:text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share feedback, tool suggestions, or questions..."
                className="rmb-input w-full px-4 py-3 text-sm"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#312E81] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
    <SeoHead
      title="Privacy Policy – RajMathBox | Client-Side Mathematics Tools"
      description="Read the RajMathBox Privacy Policy. All math calculators process inputs locally in your browser without uploading calculation data to external servers."
      path="/privacy-policy"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
    <div className="rmb-card p-6 sm:p-10">
      <h1 className="font-display text-3xl font-extrabold text-[#18213B] dark:text-white">
        Privacy Policy
      </h1>
      <IdentityBanner />
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#64708A] sm:text-base dark:text-slate-300">
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900 dark:bg-emerald-950/20">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p className="text-sm text-emerald-900 dark:text-emerald-200">
            All calculators and mathematical parsers on RajMathBox execute strictly inside your web browser. Numerical inputs, equations, and financial values are never transmitted to remote calculation servers.
          </p>
        </div>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          1. Local Browser Preferences
        </h2>
        <p>
          RajMathBox stores only your selected visual theme (light or dark mode) and bookmarked calculator slugs inside your browser’s localStorage so your workspace preferences persist across visits.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          2. No Account Requirement
        </h2>
        <p>
          You can access all 18 mathematics calculators and all 30 educational articles freely without creating an account or submitting personal data.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          3. Contact Regarding Privacy
        </h2>
        <p>
          For any privacy inquiries regarding RajMathBox or the RajToolBox Network, contact founder Raj Singh Sengar at rajtoolboxofficial@gmail.com.
        </p>
      </div>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
    <SeoHead
      title="Terms and Conditions – RajMathBox | RajToolBox Network"
      description="Terms and Conditions governing the use of RajMathBox online mathematics calculators and educational content."
      path="/terms-and-conditions"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms and Conditions' }]} />
    <div className="rmb-card p-6 sm:p-10">
      <h1 className="font-display text-3xl font-extrabold text-[#18213B] dark:text-white">
        Terms and Conditions
      </h1>
      <IdentityBanner />
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#64708A] sm:text-base dark:text-slate-300">
        <p>
          By accessing and using RajMathBox (https://rajmathbox.online/), operated by Raj Singh Sengar under the RajToolBox Network, you agree to the following terms of use.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          1. Permitted Educational &amp; Personal Use
        </h2>
        <p>
          All calculators, formula references, and learning articles on RajMathBox are provided free of charge for personal, academic, classroom, and general analytical use.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          2. Intellectual Property
        </h2>
        <p>
          The RajMathBox brand, interface architecture, original explanatory articles, and client-side calculation engines belong to RajMathBox and the RajToolBox Network. Automated scraping or bulk republishing of our 30 original guides without attribution is prohibited.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          3. Service Availability
        </h2>
        <p>
          We strive to maintain continuous availability and accurate mathematical logic, and reserve the right to refine calculators or documentation at any time.
        </p>
      </div>
    </div>
  </div>
);

export const DisclaimerPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
    <SeoHead
      title="Disclaimer – RajMathBox | Educational & Calculation Notice"
      description="Mathematical, academic, and financial calculation disclaimer for RajMathBox tools and tutorials."
      path="/disclaimer"
    />
    <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Disclaimer' }]} />
    <div className="rmb-card p-6 sm:p-10">
      <h1 className="font-display text-3xl font-extrabold text-[#18213B] dark:text-white">
        Disclaimer
      </h1>
      <IdentityBanner />
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#64708A] sm:text-base dark:text-slate-300">
        <p>
          RajMathBox provides mathematical calculators, step-by-step derivations, and learning articles for educational and informational purposes.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          Verification of Critical Results
        </h2>
        <p>
          While our algorithms are engineered for high precision—including exact BigInt arithmetic for fractions and rigorous validation across algebra, number theory, and geometry—users should independently verify outputs before relying on them for engineering tolerances, tax filings, legal contracts, or institutional financial decisions.
        </p>
        <h2 className="font-display text-xl font-bold text-[#18213B] dark:text-white">
          No Professional Financial Advice
        </h2>
        <p>
          Tools such as the Profit and Loss Calculator and Simple and Compound Interest Calculator compute standard textbook mathematical formulas and do not constitute licensed financial or investment advice.
        </p>
      </div>
    </div>
  </div>
);

export const NotFoundPage: React.FC = () => (
  <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
    <SeoHead
      title="Page Not Found (404) | RajMathBox"
      description="The requested page could not be found on RajMathBox. Explore our 18 mathematics calculators and 30 learning guides."
      path="/404"
    />
    <div className="rmb-card p-8 sm:p-12">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#2563EB]">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#18213B] sm:text-4xl dark:text-white">
        Page Not Found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#64708A] dark:text-slate-400">
        The calculator or mathematics article URL you requested does not exist or may have moved.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-[#312E81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB]"
        >
          Back to Home
        </Link>
        <Link
          to="/tools"
          className="rounded-xl border border-[#DFE5F2] bg-white px-5 py-2.5 text-sm font-semibold text-[#18213B] hover:bg-[#F5F7FF] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          Browse All 18 Calculators
        </Link>
      </div>
    </div>
  </div>
);
