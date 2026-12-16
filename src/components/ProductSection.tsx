import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_IMAGES, PRODUCT_ELEMENTS } from '../data/brandContent';
import { ResilientImage } from './ResilientImage';

interface ProductSectionProps {
  standalonePage?: boolean;
  onNavigateRoute?: (path: string) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  standalonePage = false,
  onNavigateRoute,
}) => {
  const [selectedId, setSelectedId] = useState<string>(PRODUCT_ELEMENTS[0].id);

  const activeElement =
    PRODUCT_ELEMENTS.find((item) => item.id === selectedId) ??
    PRODUCT_ELEMENTS[0];

  const HeadingTag = standalonePage ? 'h1' : 'h2';

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigateRoute) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute('/');
  };

  return (
    <section
      id="our-vodka"
      aria-labelledby="product-heading"
      className="scroll-mt-16 border-b border-[#383838]/60 bg-[#0d0d0d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {standalonePage && (
          <a
            href="/"
            onClick={handleBack}
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A8A296] transition-colors hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to VÉLOR Showcase</span>
          </a>
        )}

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
              Our Vodka · Conceptual Products
            </p>
            <HeadingTag
              id="product-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
            >
              THE SIGNATURE COLLECTION: PREMIUM VODKA PACKAGING.
            </HeadingTag>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A8A296]">
            A luxury vodka bottle study designed for modern hospitality and
            vodka in India—combining a weighted faceted crystal vessel,
            champagne-gold bar-top closure, matte-black label, and rigid
            presentation box.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Studio Product Visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden border border-[#383838] bg-[#121212]">
              <ResilientImage
                src={BRAND_IMAGES.collection}
                alt="VÉLOR Signature Collection premium vodka bottle in faceted clear crystal glass visibly filled with crystal-clear vodka below the neck, finished with brushed champagne-gold spirits cap and black-and-gold V monogram label beside an open matte-black presentation box and a crystal rocks glass holding an ice sphere"
                loading="lazy"
                fallbackTitle="The Signature Collection"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E8E4DC]/85">
                <span className="uppercase tracking-[0.16em] text-[#C5A46D]">
                  Full-Scale Spirits Proportions
                </span>
                <span className="text-[#A8A296]">
                  Illustrative concept · Not an active commercial product
                </span>
              </div>
            </div>
          </motion.div>

          {/* Interactive Packaging Anatomy */}
          <div className="flex flex-col justify-between border border-[#383838] bg-[#121212] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-[#A8A296]">
                  Inspect Packaging Component
                </p>
                <div
                  role="tablist"
                  aria-label="Signature collection components"
                  className="grid grid-cols-2 gap-2"
                >
                  {PRODUCT_ELEMENTS.map((item) => {
                    const isSelected = item.id === activeElement.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`panel-${item.id}`}
                        id={`tab-${item.id}`}
                        onClick={() => setSelectedId(item.id)}
                        className={`min-h-[44px] border px-2.5 py-2 text-left text-[11px] uppercase tracking-[0.1em] whitespace-nowrap truncate transition-colors duration-200 sm:px-3 sm:text-xs sm:tracking-[0.14em] ${
                          isSelected
                            ? 'border-[#C5A46D] bg-[#C5A46D]/12 text-[#C5A46D]'
                            : 'border-[#383838] bg-transparent text-[#E8E4DC]/75 hover:border-[#C5A46D]/50 hover:text-[#E8E4DC]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id={`panel-${activeElement.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeElement.id}`}
                className="space-y-5 border-t border-[#383838]/70 pt-6"
              >
                <h3 className="font-serif text-2xl font-medium tracking-wide text-[#E8E4DC]">
                  {activeElement.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#E8E4DC]/80">
                  {activeElement.summary}
                </p>

                <ul className="space-y-2.5 border-t border-[#383838]/50 pt-4">
                  {activeElement.materials.map((material) => (
                    <li
                      key={material}
                      className="flex items-start gap-3 text-xs leading-relaxed text-[#A8A296]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 bg-[#C5A46D]"
                      />
                      <span>{material}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-[#383838]/70 pt-4">
              <p className="text-xs leading-relaxed text-[#A8A296]">
                <span className="uppercase tracking-[0.14em] text-[#C5A46D]">
                  Placeholder Notice:
                </span>{' '}
                {activeElement.conceptNote}
              </p>
            </div>
          </div>
        </div>

        {standalonePage && onNavigateRoute && (
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#383838]/60 pt-6 text-xs uppercase tracking-[0.16em]">
            <a
              href="/blog/what-is-vodka"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigateRoute('/blog/what-is-vodka');
              }}
              className="text-[#C5A46D] transition-colors hover:text-[#E8E4DC]"
            >
              Read What Is Vodka Made From &rarr;
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigateRoute('/contact');
              }}
              className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
            >
              Contact VÉLOR About This Concept &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
