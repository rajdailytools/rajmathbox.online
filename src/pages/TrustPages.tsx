import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Check,
  Copy,
  Mail,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ExploreNetworkSection } from '../components/common/ExploreNetworkSection';
import { MATH_TOOLS } from '../data/toolsCatalog';
import { MATH_CATEGORIES } from '../data/categoriesCatalog';
import { MATH_ARTICLES } from '../data/articlesCatalog';
import { PARENT_NETWORK_URL } from '../data/networkCatalog';

const CONTACT_EMAIL = 'rajdailytools@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AboutPage: React.FC = () => (
  <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
    <SeoHead
      title="About RajMathBox – Free Online Mathematics Tools Platform"
      description="Learn about RajMathBox, part of the RajToolBox Network, founded by Raj Singh Sengar (B.Sc. Physics) for free, accurate online math calculators and guides."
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

      <p className="max-w-3xl text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
        RajMathBox (<strong className="text-[#172554] dark:text-white">www.rajmathbox.online</strong>) is a dedicated mathematics tools and learning platform inside the{' '}
        <a
          href={PARENT_NETWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#6D28D9] underline underline-offset-4 hover:text-[#F97316] dark:text-purple-300"
        >
          RajToolBox Network
        </a>
        . Founded by{' '}
        <Link
          to="/about-founder"
          className="font-bold text-[#172554] underline underline-offset-4 hover:text-[#6D28D9] dark:text-white dark:hover:text-purple-300"
        >
          Raj Singh Sengar
        </Link>{' '}
        (B.Sc. Physics), RajMathBox brings everyday arithmetic, algebra, geometry, statistics, number theory, and financial calculations together with clear formula guides.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            icon: Calculator,
            label: `${MATH_TOOLS.length} Working Calculators`,
            desc: `Organized across ${MATH_CATEGORIES.length} categories with step-by-step formulas and unit/currency options.`,
          },
          {
            icon: BookOpen,
            label: `${MATH_ARTICLES.length} Mathematics Guides`,
            desc: 'Clear reference guides covering fundamentals, algebra, geometry, trigonometry, calculus, and statistics.',
          },
          {
            icon: ShieldCheck,
            label: 'Browser-Based Privacy',
            desc: 'All calculations run directly in your browser. Saved tools and theme settings stay in your local storage.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E4E8F5] bg-[#F8FAFF] p-4 dark:border-[#2A3261] dark:bg-[#0D1024]/70"
            >
              <Icon className="h-6 w-6 text-[#6D28D9] dark:text-purple-300" />
              <h2 className="mt-2 font-display text-sm font-extrabold text-[#172554] dark:text-white">
                {item.label}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5B6B8C] dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          to="/tools"
          className="rmb-btn-orange inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
        >
          <span>Explore Math Tools</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/guides"
          className="inline-flex items-center gap-2 rounded-full border border-[#E4E8F5] bg-white px-5 py-3 text-sm font-bold text-[#6D28D9] hover:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-purple-300"
        >
          <BookOpen className="h-4 w-4" />
          <span>Browse Guides</span>
        </Link>
        <Link
          to="/about-founder"
          className="inline-flex items-center gap-2 rounded-full border border-[#E4E8F5] bg-white px-5 py-3 text-sm font-bold text-[#172554] hover:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-slate-200"
        >
          <User className="h-4 w-4" />
          <span>About Founder</span>
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-[#E4E8F5] bg-white px-5 py-3 text-sm font-bold text-[#172554] hover:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-slate-200"
        >
          <Mail className="h-4 w-4" />
          <span>Contact Us</span>
        </Link>
        <a
          href={PARENT_NETWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#6D28D9]/25 bg-[#F5F0FF] px-5 py-3 text-sm font-bold text-[#6D28D9] hover:border-[#6D28D9] dark:border-purple-500/40 dark:bg-purple-950/30 dark:text-purple-200"
        >
          <span>RajToolBox.com</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>

    <ExploreNetworkSection id="rajtoolbox-network" className="mt-12" />
  </div>
);

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [validated, setValidated] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildMessageBody = () =>
    `Full Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || 'RajMathBox Inquiry'
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) next.subject = 'Please enter a subject.';
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }

    setErrors(next);
    setValidated(Object.keys(next).length === 0);
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = `To: ${CONTACT_EMAIL}\nSubject: ${subject.trim()}\n\n${buildMessageBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title="Contact Us | RajMathBox"
        description="Contact RajMathBox and founder Raj Singh Sengar at rajdailytools@gmail.com for feedback, calculator suggestions, or bug reports."
        path="/contact"
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="rmb-card space-y-7 p-6 sm:p-10">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#172554] sm:text-4xl dark:text-white">
            Contact Us
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
            Have feedback, found a calculation issue, or want to suggest a new mathematics calculator for RajMathBox? Reach out directly using the details or form below.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4E8F5] bg-[#F5F0FF]/60 p-5 sm:p-6 dark:border-[#2A3261] dark:bg-[#0D1024]/70">
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-6 w-6 shrink-0 text-[#6D28D9] dark:text-purple-300" />
            <div>
              <p className="font-display text-sm font-extrabold text-[#172554] dark:text-white">
                Official Contact Email
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 block font-mono text-sm font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#6D28D9] dark:text-blue-300"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="mt-2 text-xs text-[#5B6B8C] dark:text-slate-400">
                Founder: Raj Singh Sengar (B.Sc. Physics) · RajToolBox Network
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-bold text-[#172554] dark:text-slate-100"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setValidated(false);
                }}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-[#E4E8F5] bg-white px-4 py-2.5 text-sm text-[#172554] outline-none transition-colors focus:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-bold text-[#172554] dark:text-slate-100"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setValidated(false);
                }}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#E4E8F5] bg-white px-4 py-2.5 text-sm text-[#172554] outline-none transition-colors focus:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-bold text-[#172554] dark:text-slate-100"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setValidated(false);
              }}
              placeholder="Calculator suggestion, bug report, or question"
              className="mt-1.5 w-full rounded-xl border border-[#E4E8F5] bg-white px-4 py-2.5 text-sm text-[#172554] outline-none transition-colors focus:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
            />
            {errors.subject && (
              <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-bold text-[#172554] dark:text-slate-100"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setValidated(false);
              }}
              placeholder="Write your message here..."
              className="mt-1.5 w-full rounded-xl border border-[#E4E8F5] bg-white px-4 py-2.5 text-sm text-[#172554] outline-none transition-colors focus:border-[#6D28D9] dark:border-[#2A3261] dark:bg-[#0D1024] dark:text-white"
            />
            {errors.message && (
              <p className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="rmb-btn-orange inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
          >
            <Send className="h-4 w-4" />
            <span>Prepare Email Message</span>
          </button>
        </form>

        {validated && (
          <div className="rounded-2xl border border-[#F59E0B]/45 bg-[#FFFBEB] p-5 text-sm text-[#78350F] dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-200">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706] dark:text-amber-400" />
              <div className="space-y-3">
                <p className="font-bold">
                  Direct server email delivery is not configured on this static deployment, so your message has not been sent automatically.
                </p>
                <p className="text-xs leading-relaxed sm:text-sm">
                  Your message passed validation. Use the pre-filled email button below to send it from your email app to{' '}
                  <strong className="font-mono">{CONTACT_EMAIL}</strong>, or copy the formatted message.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#6D28D9] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#5B21B6] sm:text-sm"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/40 bg-white px-5 py-2.5 text-xs font-bold text-[#78350F] hover:bg-amber-50 sm:text-sm dark:border-amber-500/40 dark:bg-[#0D1024] dark:text-amber-200"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Message Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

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
        At RajMathBox (https://www.rajmathbox.online), user privacy matters. All mathematical calculations run directly inside your browser—we do not collect or store the numbers or equations you enter on our servers.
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
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-semibold text-[#6D28D9] underline dark:text-purple-300"
        >
          {CONTACT_EMAIL}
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
        By accessing or using RajMathBox (https://www.rajmathbox.online), part of the RajToolBox Network, you agree to use our calculators, guides, and tools for lawful educational, personal, or informational purposes.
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
        The RajMathBox name, design, branding, and custom source code belong to RajToolBox Network (Founder: Raj Singh Sengar, B.Sc. Physics).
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
