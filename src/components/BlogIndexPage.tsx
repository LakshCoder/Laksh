import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_SUMMARIES } from '../data/blogSummaries';
import { BlogCard } from './BlogCard';

interface BlogIndexPageProps {
  onNavigateRoute: (path: string) => void;
}

const CATEGORIES = [
  'All',
  'Distillation & Craft',
  'Spirits Comparison',
  'Mixology & Hospitality',
] as const;

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({
  onNavigateRoute,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? BLOG_SUMMARIES
      : BLOG_SUMMARIES.filter(
          (article) => article.category === selectedCategory,
        );

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <div className="bg-[#090909]">
      {/* Page Hero / Header */}
      <section className="border-b border-[#383838]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A8A296] transition-colors hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to VÉLOR Showcase</span>
          </a>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
                The VÉLOR Journal · Editorial Archive
              </p>
              <h1 className="font-serif text-[clamp(2.25rem,4.1vw,3.6rem)] font-medium leading-[1.06] tracking-[0.05em] text-[#E8E4DC] [text-wrap:balance]">
                VÉLOR PREMIUM VODKA BLOG: SPIRITS CRAFT &amp; VODKA IN INDIA.
              </h1>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-[#E8E4DC]/85">
                In-depth educational articles exploring what vodka is made from,
                the difference between vodka and gin, popular vodka cocktails,
                and evolving perspectives on vodka in India.
              </p>
              <p className="text-xs text-[#A8A296]">
                Adults of legal drinking age only · Educational spirits series
              </p>
            </div>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter journal articles by topic"
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#383838]/70 pt-8"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] border px-4 py-2 text-xs uppercase tracking-[0.15em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'border-[#C5A46D] bg-[#C5A46D] font-medium text-[#090909]'
                      : 'border-[#383838] bg-[#121212] text-[#E8E4DC]/80 hover:border-[#C5A46D]/60 hover:text-[#E8E4DC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="border-b border-[#383838]/60 bg-[#0d0d0d] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <BlogCard
                key={article.slug}
                article={article}
                onNavigateRoute={onNavigateRoute}
                headingLevel="h2"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Exploration CTA + Responsible Enjoyment Notice */}
      <section className="bg-[#090909] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 border border-[#383838] bg-[#121212] p-8 lg:grid-cols-12 lg:items-center lg:p-12">
            <div className="space-y-3 lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                The Brand Concept
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-wide text-[#E8E4DC]">
                Explore the VÉLOR Packaging &amp; Identity System.
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#A8A296]">
                Return to the main showcase to inspect the faceted crystal bottle
                study, matte-black presentation box, and dark-luxury design
                language. All content is informational and intended strictly for
                legal-age adults.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href="/products"
                onClick={(e) => handleLink(e, '/products')}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#C5A46D] bg-[#C5A46D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#090909] whitespace-nowrap transition-opacity hover:opacity-90"
              >
                <span>Explore VÉLOR Products</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a
                href="/brand-story"
                onClick={(e) => handleLink(e, '/brand-story')}
                className="inline-flex min-h-[44px] items-center border border-[#383838] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#E8E4DC] whitespace-nowrap transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <span>Read Brand Story</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
