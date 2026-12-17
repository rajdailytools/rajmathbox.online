import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { getArticleBySlug } from '../data/articlesCatalog';
import { getToolBySlug } from '../data/toolsCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { ToolCard } from '../components/common/ToolCard';
import { NotFoundPage } from './TrustPages';
import { AdsterraNativeBanner, DesktopSidebarAdSlot } from '../components/ads/AdsterraAds';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/articles/${article.slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.seoDescription,
          author: {
            '@type': 'Person',
            name: 'Raj Singh Sengar',
          },
          publisher: {
            '@type': 'Organization',
            name: 'RajMathBox',
          },
          mainEntityOfPage: `https://rajmathbox.online/articles/${article.slug}`,
        }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Articles', to: '/articles' },
          { label: article.category },
          { label: article.title },
        ]}
      />

      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:items-start xl:gap-8">
        <div className="min-w-0">
          <article className="rmb-card p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64708A] dark:text-slate-400">
          <span className="font-semibold text-[#2563EB] dark:text-blue-400">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>By Raj Singh Sengar</span>
        </div>

        <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#18213B] sm:text-4xl dark:text-white">
          {article.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#64708A] sm:text-lg dark:text-slate-300">
          {article.intro}
        </p>

        <hr className="my-7 border-[#DFE5F2] dark:border-slate-800" />

        <div className="space-y-9">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base leading-relaxed text-[#18213B]/90 dark:text-slate-300">
                  {p}
                </p>
              ))}

              {section.subSections &&
                section.subSections.map((sub, sIdx) => (
                  <div key={sIdx} className="mt-4 space-y-2.5 pl-1">
                    <h3 className="font-display text-lg font-semibold text-[#312E81] dark:text-indigo-300">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs.map((sp, spIdx) => (
                      <p key={spIdx} className="text-base leading-relaxed text-[#64708A] dark:text-slate-300">
                        {sp}
                      </p>
                    ))}
                    {sub.bullets && (
                      <ul className="mt-2 space-y-2">
                        {sub.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#18213B] dark:text-slate-200">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

              {section.formulas && section.formulas.length > 0 && (
                <div className="rounded-xl border border-[#DFE5F2] bg-[#F5F7FF] p-4 dark:border-slate-800 dark:bg-[#0B1020]">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#312E81] dark:text-indigo-300">
                    Key Mathematical Formulas
                  </p>
                  <div className="space-y-1.5">
                    {section.formulas.map((f, fIdx) => (
                      <p key={fIdx} className="font-mono text-sm font-medium text-[#18213B] dark:text-slate-200">
                        {f}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {section.example && (
                <div className="rounded-xl border border-[#F5B82E]/40 bg-amber-50/40 p-5 dark:border-amber-500/30 dark:bg-amber-950/15">
                  <h3 className="font-display text-base font-bold text-[#18213B] dark:text-amber-200">
                    Solved Example: {section.example.title}
                  </h3>
                  <ol className="mt-3 space-y-1.5 text-sm text-[#18213B] dark:text-slate-200">
                    {section.example.steps.map((st, stIdx) => (
                      <li key={stIdx} className="flex gap-2">
                        <span className="font-mono font-semibold text-[#312E81] dark:text-indigo-300">
                          {stIdx + 1}.
                        </span>
                        <span>{st}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3 font-mono text-sm font-bold text-[#312E81] dark:text-amber-300">
                    Final Answer: {section.example.answer}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      <AdsterraNativeBanner className="mt-10" />

      {/* FAQs */}
      {article.faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
            Article FAQs
          </h2>
          <FaqAccordion items={article.faqs} />
        </section>
      )}

      {/* Interactive Calculators Linked to This Topic */}
      {relatedTools.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
            Try These Related Calculators
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Further Reading */}
      {relatedArticles.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-xl font-bold text-[#18213B] sm:text-2xl dark:text-white">
            Continue Learning
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedArticles.map((ra) => (
              <Link
                key={ra.slug}
                to={`/articles/${ra.slug}`}
                className="rmb-card group p-5 transition-colors hover:border-[#2563EB]/45"
              >
                <p className="text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                  {ra.category}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-[#18213B] group-hover:text-[#312E81] dark:text-white dark:group-hover:text-indigo-300">
                  {ra.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#312E81] dark:text-indigo-300">
                  <BookOpen className="h-3.5 w-3.5" />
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
          <DesktopSidebarAdSlot placementId="160x300_1" />
        </aside>
      </div>
    </div>
  );
};
