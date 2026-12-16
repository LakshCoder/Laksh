import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_SUMMARIES } from '../data/blogSummaries';
import { BlogCard } from './BlogCard';

interface BlogSectionProps {
  onNavigateRoute: (path: string) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  onNavigateRoute,
}) => {
  const handleViewAll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute('/blog');
  };

  return (
    <section
      id="blog"
      aria-labelledby="blog-section-heading"
      className="scroll-mt-16 border-b border-[#383838]/60 bg-[#090909] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
              The VÉLOR Journal · Editorial Guides
            </p>
            <h2
              id="blog-section-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
            >
              SPIRITS CULTURE &amp; CRAFT.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#A8A296] lg:text-right">
              Educational essays on vodka production, spirit distinctions, and
              classic cocktail hospitality—written strictly for legal-age adult
              readers.
            </p>
            <a
              href="/blog"
              onClick={handleViewAll}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#C5A46D]/70 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#C5A46D] whitespace-nowrap transition-colors duration-200 hover:bg-[#C5A46D] hover:text-[#090909]"
            >
              <span>Visit Full Blog</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clickable Blog Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_SUMMARIES.map((article) => (
            <BlogCard
              key={article.slug}
              article={article}
              onNavigateRoute={onNavigateRoute}
              headingLevel="h3"
            />
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#A8A296]">
          Responsible Reading Notice: All articles are informational resources
          intended for adults of legal drinking age in their jurisdiction.
        </p>
      </div>
    </section>
  );
};
