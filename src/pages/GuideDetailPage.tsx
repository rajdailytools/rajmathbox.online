import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { getArticleBySlug, getGuideGroup } from '../data/articlesCatalog';
import { getToolBySlug } from '../data/toolsCatalog';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { ToolCard } from '../components/common/ToolCard';
import { NotFoundPage } from './TrustPages';
import { AdsterraNativeBanner, DesktopSidebarAdSlot } from '../components/ads/AdsterraAds';

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const groupLabel = getGuideGroup(article);

  const relatedTools = article.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const canonicalUrl = `https://www.rajmathbox.online/guides/${article.slug}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={`/guides/${article.slug}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: article.title,
              description: article.seoDescription,
              author: {
                '@type': 'Person',
                name: 'Raj Singh Sengar',
                url: 'https://www.rajmathbox.online/about-founder',
              },
              publisher: {
                '@type': 'Organization',
                name: 'RajToolBox Network',
                url: 'https://www.rajtoolbox.com/',
              },
              mainEntityOfPage: canonicalUrl,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajmathbox.online/' },
                { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.rajmathbox.online/guides' },
                { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
              ],
            },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Guides', to: '/guides' },
          { label: groupLabel },
          { label: article.title },
        ]}
      />

      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_176px] xl:items-start xl:gap-8">
        <div className="min-w-0">
          <article className="rmb-card p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5B6B8C] dark:text-slate-400">
              <span className="font-bold text-[#6D28D9] dark:text-purple-300">{groupLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <Link to="/about-founder" className="hover:text-[#6D28D9] hover:underline">
                Raj Singh Sengar
              </Link>
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#172554] sm:text-4xl dark:text-white">
              {article.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#5B6B8C] sm:text-lg dark:text-slate-300">
              {article.intro}
            </p>

            <hr className="my-7 border-[#E4E8F5] dark:border-slate-800" />

            <div className="space-y-9">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-base leading-relaxed text-[#172554]/90 dark:text-slate-300">
                      {p}
                    </p>
                  ))}

                  {section.subSections &&
                    section.subSections.map((sub, sIdx) => (
                      <div key={sIdx} className="mt-4 space-y-2.5 pl-1">
                        <h3 className="font-display text-lg font-bold text-[#6D28D9] dark:text-purple-300">
                          {sub.heading}
                        </h3>
                        {sub.paragraphs.map((sp, spIdx) => (
                          <p key={spIdx} className="text-base leading-relaxed text-[#5B6B8C] dark:text-slate-300">
                            {sp}
                          </p>
                        ))}
                        {sub.bullets && (
                          <ul className="mt-2 space-y-2">
                            {sub.bullets.map((b, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#172554] sm:text-base dark:text-slate-200">
                                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#059669]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}

                  {section.formulas && section.formulas.length > 0 && (
                    <div className="rounded-2xl border border-[#E4E8F5] bg-[#F5F0FF]/70 p-4 sm:p-5 dark:border-[#2A3261] dark:bg-[#0D1024]">
                      <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">
                        Key Mathematical Formulas
                      </p>
                      <div className="space-y-1.5">
                        {section.formulas.map((f, fIdx) => (
                          <p key={fIdx} className="font-mono text-sm font-medium text-[#172554] dark:text-slate-200">
                            {f}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {section.example && (
                    <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/70 p-5 dark:border-orange-500/30 dark:bg-orange-950/20">
                      <h3 className="font-display text-base font-extrabold text-[#172554] dark:text-orange-200">
                        Solved Example: {section.example.title}
                      </h3>
                      <ol className="mt-3 space-y-1.5 text-sm text-[#172554] dark:text-slate-200">
                        {section.example.steps.map((st, stIdx) => (
                          <li key={stIdx} className="flex gap-2">
                            <span className="font-mono font-bold text-[#EA580C] dark:text-orange-300">
                              {stIdx + 1}.
                            </span>
                            <span>{st}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="mt-3 font-mono text-sm font-bold text-[#6D28D9] dark:text-amber-300">
                        Final Answer: {section.example.answer}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>

          <AdsterraNativeBanner className="mt-10" />

          {article.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={article.faqs} />
            </section>
          )}

          {relatedTools.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                Try These Related Calculators
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {relatedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          )}

          {relatedArticles.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 font-display text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                Continue Learning
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedArticles.map((ra) => (
                  <Link
                    key={ra.slug}
                    to={`/guides/${ra.slug}`}
                    className="rmb-card group p-5 transition-colors hover:border-[#6D28D9]/45"
                  >
                    <p className="text-xs font-bold text-[#6D28D9] dark:text-purple-300">
                      {getGuideGroup(ra)}
                    </p>
                    <h3 className="mt-2 font-display text-base font-extrabold text-[#172554] group-hover:text-[#6D28D9] dark:text-white dark:group-hover:text-purple-300">
                      {ra.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] dark:text-blue-300">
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
