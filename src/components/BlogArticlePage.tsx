import React from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { getArticleBySlug } from '../data/blogArticles';
import { BLOG_SUMMARIES } from '../data/blogSummaries';
import { normalizeCanonicalOrigin } from '../data/routes.ts';
import { BlogCard } from './BlogCard';
import { ResilientImage } from './ResilientImage';

interface BlogArticlePageProps {
  slug: string;
  onNavigateRoute: (path: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  slug,
  onNavigateRoute,
}) => {
  const article = getArticleBySlug(slug);
  if (!article) return null;

  const relatedArticles = BLOG_SUMMARIES.filter(
    (item) => item.slug !== article.slug,
  );

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  const origin = normalizeCanonicalOrigin(
    typeof window !== 'undefined' ? window.location.origin : '',
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.metaDescription,
        image: `${origin}${article.heroImage.src}`,
        url: `${origin}${article.urlPath}`,
        author: {
          '@type': 'Organization',
          name: 'VÉLOR Editorial',
        },
        publisher: {
          '@type': 'Organization',
          name: 'VÉLOR',
        },
        articleSection: article.category,
      },
      ...(article.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              url: `${origin}${article.urlPath}`,
              mainEntity: article.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="bg-[#090909]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <article className="border-b border-[#383838]/60 py-14 lg:py-20">
        <div className="mx-auto max-w-[1040px] px-6 lg:px-10">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Article breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#A8A296]"
          >
            <a
              href="/blog"
              onClick={(e) => handleLink(e, '/blog')}
              className="inline-flex min-h-[44px] items-center gap-2 text-[#C5A46D] transition-colors hover:text-[#E8E4DC]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Articles</span>
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#E8E4DC]"
            >
              VÉLOR Home
            </a>
          </nav>

          {/* Article Header */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A8A296]">
              <span className="uppercase tracking-[0.18em] text-[#C5A46D]">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Legal Drinking Age Readership</span>
            </div>

            <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[1.08] tracking-[0.03em] text-[#E8E4DC] [text-wrap:balance]">
              {article.title}
            </h1>

            <p className="max-w-[68ch] text-base leading-relaxed text-[#E8E4DC]/80 sm:text-lg">
              {article.excerpt}
            </p>
          </header>

          {/* Hero Figure with Description */}
          <figure className="my-10 overflow-hidden border border-[#383838] bg-[#121212]">
            <div className="aspect-video w-full">
              <ResilientImage
                src={article.heroImage.src}
                alt={article.heroImage.alt}
                loading="eager"
                sizes="(max-width: 1023px) calc(100vw - 48px), 960px"
                fallbackTitle={article.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <figcaption className="border-t border-[#383838]/80 px-5 py-3.5 text-xs leading-relaxed text-[#A8A296]">
              {article.heroImage.caption}
            </figcaption>
          </figure>

          {/* Article Body */}
          <div className="mx-auto max-w-[72ch] space-y-10">
            {/* Introduction */}
            <div className="space-y-5 border-b border-[#383838]/60 pb-8">
              {article.introduction.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[16px] leading-[1.78] text-[#E8E4DC]/90"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Detailed H2 & H3 Sections */}
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-5">
                <h2 className="font-serif text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[0.03em] text-[#E8E4DC]">
                  {section.heading}
                </h2>

                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[16px] leading-[1.78] text-[#E8E4DC]/85"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.subsections && (
                  <div className="space-y-6 pt-2">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading} className="space-y-3">
                        <h3 className="font-serif text-xl font-medium tracking-wide text-[#C5A46D] sm:text-2xl">
                          {sub.heading}
                        </h3>
                        <div className="space-y-4">
                          {sub.paragraphs.map((subParagraph, spIdx) => (
                            <p
                              key={spIdx}
                              className="text-[16px] leading-[1.78] text-[#E8E4DC]/85"
                            >
                              {subParagraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {section.inlineImage && (
                  <figure className="my-8 overflow-hidden border border-[#383838] bg-[#121212]">
                    <div className="aspect-[16/10] w-full">
                      <ResilientImage
                        src={section.inlineImage.src}
                        alt={section.inlineImage.alt}
                        loading="lazy"
                        sizes="(max-width: 767px) calc(100vw - 48px), 700px"
                        fallbackTitle="VÉLOR Visual Study"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <figcaption className="border-t border-[#383838]/80 px-5 py-3.5 text-xs leading-relaxed text-[#A8A296]">
                      {section.inlineImage.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}

            {/* Responsible Drinking & Age Restriction Notice */}
            <aside
              aria-labelledby="responsible-drinking-heading"
              className="border border-[#383838] bg-[#121212] p-6 sm:p-8"
            >
              <div className="mb-3 flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#C5A46D]">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Age Restriction &amp; Moderation</span>
              </div>
              <h2
                id="responsible-drinking-heading"
                className="font-serif text-2xl font-medium text-[#E8E4DC]"
              >
                {article.responsibleDrinkingNote.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {article.responsibleDrinkingNote.paragraphs.map(
                  (paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed text-[#A8A296]"
                    >
                      {paragraph}
                    </p>
                  ),
                )}
              </div>
            </aside>

            {/* Conclusion */}
            <section className="space-y-4 border-t border-[#383838]/60 pt-8">
              <h2 className="font-serif text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[0.03em] text-[#E8E4DC]">
                {article.conclusion.heading}
              </h2>
              {article.conclusion.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[16px] leading-[1.78] text-[#E8E4DC]/85"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {/* Frequently Asked Questions (AEO / GEO) */}
            {article.faqs.length > 0 && (
              <section
                aria-labelledby="article-faq-heading"
                className="space-y-6 border-t border-[#383838]/60 pt-8"
              >
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                    Quick Reference · Q&amp;A
                  </p>
                  <h2
                    id="article-faq-heading"
                    className="font-serif text-[clamp(1.65rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[0.03em] text-[#E8E4DC]"
                  >
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="divide-y divide-[#383838]/60 border-y border-[#383838]/60">
                  {article.faqs.map((faq) => (
                    <div key={faq.question} className="space-y-2.5 py-6">
                      <h3 className="font-serif text-xl font-medium tracking-wide text-[#C5A46D] sm:text-2xl">
                        {faq.question}
                      </h3>
                      <p className="text-[16px] leading-[1.75] text-[#E8E4DC]/85">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Contextual Internal Links */}
            <nav
              aria-label="Related articles and VÉLOR pages"
              className="border border-[#383838] bg-[#121212] p-6 sm:p-8"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                Further Reading &amp; Brand Exploration
              </p>
              <ul className="mt-4 divide-y divide-[#383838]/60">
                {article.internalLinks.map((item) => (
                  <li key={item.href} className="py-3.5 first:pt-1 last:pb-1">
                    <a
                      href={item.href}
                      onClick={(e) => handleLink(e, item.href)}
                      className="inline-flex min-h-[44px] items-center gap-2 font-serif text-lg font-medium text-[#E8E4DC] transition-colors hover:text-[#C5A46D]"
                    >
                      <span>{item.anchorText}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8A296]">
                      {item.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </nav>

            {/* VÉLOR Exploration CTA */}
            <section className="border border-[#C5A46D]/45 bg-[#121212] p-5 sm:p-9">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                {article.cta.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-wide text-[#E8E4DC] sm:text-3xl">
                {article.cta.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A8A296]">
                {article.cta.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={article.cta.primaryTarget}
                  onClick={(e) => handleLink(e, article.cta.primaryTarget)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#C5A46D] bg-[#C5A46D] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#090909] transition-opacity hover:opacity-90 sm:w-auto sm:px-6 sm:tracking-[0.16em] sm:whitespace-nowrap"
                >
                  <span>{article.cta.primaryLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
                </a>
                <a
                  href={article.cta.secondaryTarget}
                  onClick={(e) => handleLink(e, article.cta.secondaryTarget)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#383838] px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.14em] text-[#E8E4DC] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D] sm:w-auto sm:px-6 sm:tracking-[0.16em] sm:whitespace-nowrap"
                >
                  <span>{article.cta.secondaryLabel}</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section
        aria-labelledby="related-articles-heading"
        className="bg-[#0d0d0d] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                Continue Reading
              </p>
              <h2
                id="related-articles-heading"
                className="mt-2 font-serif text-3xl font-medium tracking-wide text-[#E8E4DC]"
              >
                More from the VÉLOR Journal.
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleLink(e, '/blog')}
              className="inline-flex min-h-[44px] items-center text-xs uppercase tracking-[0.18em] text-[#C5A46D] transition-colors hover:text-[#E8E4DC]"
            >
              Browse All VÉLOR Vodka Articles &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {relatedArticles.map((related) => (
              <BlogCard
                key={related.slug}
                article={related}
                onNavigateRoute={onNavigateRoute}
                headingLevel="h3"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
