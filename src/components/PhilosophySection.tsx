import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_IMAGES, PHILOSOPHY_PILLARS } from '../data/brandContent';
import { ResilientImage } from './ResilientImage';

interface PhilosophySectionProps {
  standaloneMode?: 'about' | 'brand-story';
  onNavigateRoute?: (path: string) => void;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({
  standaloneMode,
  onNavigateRoute,
}) => {
  const isStandalone = Boolean(standaloneMode);
  const HeadingTag = isStandalone ? 'h1' : 'h2';

  const eyebrow =
    standaloneMode === 'about'
      ? 'About Us · VÉLOR Concept'
      : standaloneMode === 'brand-story'
        ? 'Brand Story · Design Origin'
        : 'About Us · Brand Story';

  const headingText =
    standaloneMode === 'about'
      ? 'ABOUT VÉLOR: A PREMIUM VODKA CONCEPT FOR INDIA.'
      : standaloneMode === 'brand-story'
        ? 'BEYOND THE ORDINARY: THE VÉLOR PREMIUM VODKA BRAND STORY.'
        : 'BEYOND THE ORDINARY: OUR PREMIUM VODKA STORY.';

  const leadText =
    standaloneMode === 'about'
      ? 'VÉLOR is an academic luxury vodka brand concept examining how architectural packaging, dark-luxury minimalism, and clear spirits storytelling resonate with contemporary hospitality and vodka in India.'
      : 'VÉLOR is a luxury vodka brand concept created as an academic design study in editorial stillness, disciplined geometry, and modern hospitality—presenting an imagined spirits identity without fabricated heritage or commercial claims.';

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigateRoute) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute('/');
  };

  return (
    <section
      id="our-story"
      aria-labelledby="philosophy-heading"
      className="scroll-mt-16 border-b border-[#383838]/60 bg-[#090909] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {isStandalone && (
          <a
            href="/"
            onClick={handleBack}
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A8A296] transition-colors hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to VÉLOR Showcase</span>
          </a>
        )}

        {/* Header Row */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
              {eyebrow}
            </p>
            <HeadingTag
              id="philosophy-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
            >
              {headingText}
            </HeadingTag>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#E8E4DC]/80">
              {leadText}
            </p>
          </div>
        </div>

        <div className="my-12 h-px w-full bg-[#383838]/70" aria-hidden="true" />

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden border border-[#383838] bg-[#121212]">
              <ResilientImage
                src={BRAND_IMAGES.lounge}
                alt="Tall faceted clear crystal-glass VÉLOR vodka bottle filled with transparent crystal-clear vodka to the upper shoulder, with gold cap and matte-black label centred on a dark stone lounge counter in front of backlit bar shelving and crystal cocktail glasses"
                loading="lazy"
                fallbackTitle="VÉLOR Back-Bar Context"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs tracking-[0.12em] text-[#E8E4DC]/85">
                Concept Study — Intended for adult design &amp; hospitality
                audiences in India (25–40) · No historical origin fabricated.
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col justify-between divide-y divide-[#383838]/60 border-y border-[#383838]/60 lg:col-span-5">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-6 first:pt-5 last:pb-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-lg tabular-nums text-[#C5A46D]">
                    {pillar.index}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-medium tracking-wide text-[#E8E4DC]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A8A296]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {isStandalone && onNavigateRoute && (
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#383838]/60 pt-6 text-xs uppercase tracking-[0.16em]">
            <a
              href="/products"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigateRoute('/products');
              }}
              className="text-[#C5A46D] transition-colors hover:text-[#E8E4DC]"
            >
              Inspect Signature Collection Packaging &rarr;
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigateRoute('/blog');
              }}
              className="text-[#E8E4DC]/80 transition-colors hover:text-[#C5A46D]"
            >
              Read VÉLOR Premium Vodka Articles &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
