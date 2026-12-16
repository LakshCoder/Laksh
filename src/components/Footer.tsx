import React from 'react';
import { BLOG_SUMMARIES } from '../data/blogSummaries';
import { NAV_LINKS } from '../data/brandContent';

interface FooterProps {
  onNavigateRoute: (path: string) => void;
  onOpenLegal: (docId: 'privacy' | 'terms' | 'legal') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateRoute,
  onOpenLegal,
}) => {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute(path);
  };

  return (
    <footer className="border-t border-[#383838]/70 bg-[#090909] py-14">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-3 md:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block font-serif text-2xl font-medium tracking-[0.22em] text-[#C5A46D]"
            >
              VÉLOR
            </a>
            <p className="text-xs uppercase tracking-[0.2em] text-[#E8E4DC]/80">
              ELEGANCE IN EVERY DETAIL.
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-[#A8A296]">
              Fictional, non-commercial student branding concept. No real vodka
              product is offered for sale, order, or delivery on this website.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3 md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C5A46D]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink(e, '/')}
                  className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => handleLink(e, '/about-us')}
                  className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/brand-story"
                  onClick={(e) => handleLink(e, '/brand-story')}
                  className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Brand Story
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => handleLink(e, '/products')}
                  className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handleLink(e, '/blog')}
                  className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Contact
                </a>
              </li>
              {NAV_LINKS.filter((item) => item.id === 'craftsmanship' || item.id === 'our-identity').map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Journal Articles */}
          <div className="space-y-3 md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C5A46D]">
              Journal Articles
            </p>
            <ul className="space-y-2.5 text-xs">
              {BLOG_SUMMARIES.map((article) => (
                <li key={article.slug}>
                  <a
                    href={article.urlPath}
                    onClick={(e) => handleLink(e, article.urlPath)}
                    className="block leading-relaxed text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                  >
                    {article.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Policy Placeholders */}
          <div className="space-y-3 md:col-span-2">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C5A46D]">
              Legal &amp; Notices
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-left text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-left text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('legal')}
                  className="text-left text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
                >
                  Legal Notice
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#383838]/60 pt-6 text-xs text-[#A8A296]">
          <span>VÉLOR · Fictional Student Concept</span>
          <span>
            Informational Presentation Only · Adults of Legal Drinking Age
          </span>
        </div>
      </div>
    </footer>
  );
};
