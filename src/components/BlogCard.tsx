import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BlogArticleSummary } from '../data/blogSummaries';
import { ResilientImage } from './ResilientImage';

interface BlogCardProps {
  article: BlogArticleSummary;
  onNavigateRoute: (path: string) => void;
  headingLevel?: 'h2' | 'h3';
}

export const BlogCard: React.FC<BlogCardProps> = ({
  article,
  onNavigateRoute,
  headingLevel = 'h3',
}) => {
  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    onNavigateRoute(article.urlPath);
  };

  const HeadingTag = headingLevel;

  return (
    <article className="group flex h-full flex-col justify-between border border-[#383838] bg-[#121212] transition-colors duration-200 hover:border-[#C5A46D]">
      <div>
        <a
          href={article.urlPath}
          onClick={handleOpen}
          aria-label={`View article: ${article.title}`}
          className="block overflow-hidden border-b border-[#383838]/80 bg-[#090909]"
        >
          <div className="aspect-video w-full overflow-hidden">
            <ResilientImage
              src={article.heroImage.src}
              alt={article.heroImage.alt}
              loading="lazy"
              sizes="(max-width: 767px) calc(100vw - 48px), 400px"
              fallbackTitle={article.title}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </a>

        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A296]">
            <span className="uppercase tracking-[0.16em] text-[#C5A46D]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>

          <HeadingTag className="font-serif text-2xl font-medium leading-snug tracking-wide text-[#E8E4DC]">
            <a
              href={article.urlPath}
              onClick={handleOpen}
              className="transition-colors duration-200 hover:text-[#C5A46D]"
            >
              {article.title}
            </a>
          </HeadingTag>

          <p className="text-sm leading-relaxed text-[#A8A296]">
            {article.excerpt}
          </p>
        </div>
      </div>

      <div className="border-t border-[#383838]/70 px-6 py-4">
        <a
          href={article.urlPath}
          onClick={handleOpen}
          aria-label={`Read more about ${article.title}`}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D] whitespace-nowrap transition-colors duration-200 hover:text-[#E8E4DC]"
        >
          <span>Read More</span>
          <ArrowRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
};
