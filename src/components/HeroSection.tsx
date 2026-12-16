import React from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND_IMAGES } from '../data/brandContent';
import { ResilientImage } from './ResilientImage';
import { VelorMonogram } from './VelorLogo';

interface HeroSectionProps {
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore }) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-brand-heading"
      className="relative overflow-hidden border-b border-[#383838]/60 bg-[#090909]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-10 px-6 py-14 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.22em] text-[#A8A296]">
              <span className="text-[#C5A46D]">Premium Vodka</span>
              <span aria-hidden="true">·</span>
              <span>Fictional Student Concept</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <VelorMonogram size={44} className="text-[#C5A46D] shrink-0" />
                <div className="h-px flex-1 bg-[#383838]" aria-hidden="true" />
              </div>

              <h1
                id="hero-brand-heading"
                className="font-serif text-[clamp(3.25rem,6vw,5.25rem)] font-medium leading-[0.95] tracking-[0.14em] text-[#C5A46D]"
              >
                VÉLOR
                <span className="mt-4 block font-sans text-xs font-medium uppercase tracking-[0.24em] text-[#E8E4DC]">
                  Premium Vodka in India · Elegance in Every Detail
                </span>
              </h1>
            </div>

            <div className="h-px w-16 bg-[#C5A46D]/60" aria-hidden="true" />

            <p className="max-w-md text-[15px] leading-relaxed text-[#E8E4DC]/85">
              A luxury vodka brand concept tailored for modern hospitality and
              vodka in India—exploring faceted crystal bottle architecture,
              minimalist typography, and quiet material contrast as a
              non-commercial academic study.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="/#our-story"
              onClick={(e) => {
                e.preventDefault();
                onExplore();
              }}
              className="inline-flex min-h-[44px] items-center gap-3 border border-[#C5A46D] bg-transparent px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C5A46D] hover:text-[#090909]"
            >
              <span>Explore the Brand</span>
              <ArrowDown size={15} aria-hidden="true" />
            </a>

            <span className="text-xs text-[#A8A296]">
              Informational showcase · Not for sale
            </span>
          </div>
        </div>

        {/* Right Conceptual Bottle Showcase */}
        <div className="relative lg:col-span-7">
          <div className="relative h-full min-h-[340px] overflow-hidden border border-[#383838] bg-[#121212] sm:min-h-[440px] lg:min-h-[540px]">
            <ResilientImage
              src={BRAND_IMAGES.hero}
              alt="Tall faceted clear crystal-glass VÉLOR premium vodka bottle visibly filled nearly to the shoulder with crystal-clear vodka, brushed champagne-gold spirits cap, and black-and-gold front label on a dark stone bar counter beside an empty crystal rocks glass and carved ice block"
              loading="eager"
              sizes="(max-width: 1023px) calc(100vw - 48px), 700px"
              fallbackTitle="VÉLOR Bottle Concept"
              className="h-full w-full object-cover object-center lg:h-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-[#090909]/20"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#E8E4DC]/90">
              <span className="uppercase tracking-[0.18em] text-[#C5A46D]">
                Conceptual Spirits Vessel
              </span>
              <span className="text-[#A8A296]">
                Illustrative Visual Direction · Non-Commercial
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
