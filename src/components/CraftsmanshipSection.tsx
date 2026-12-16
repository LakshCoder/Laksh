import React from 'react';
import { motion } from 'motion/react';
import { BRAND_IMAGES, CRAFT_VALUES } from '../data/brandContent';
import { ResilientImage } from './ResilientImage';

export const CraftsmanshipSection: React.FC = () => {
  return (
    <section
      id="craftsmanship"
      aria-labelledby="craftsmanship-heading"
      className="scroll-mt-16 border-b border-[#383838]/60 bg-[#090909] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
                Craftsmanship · Design Approach
              </p>
              <h2
                id="craftsmanship-heading"
                className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
              >
                PRECISION IN EVERY DETAIL: VODKA BOTTLE CRAFTSMANSHIP.
              </h2>
              <p className="max-w-xl text-[15px] leading-relaxed text-[#E8E4DC]/80">
                Our minimalist vodka bottle design treats packaging as quiet
                architecture. Rather than making unverified production or
                provenance claims, VÉLOR expresses craftsmanship through
                deliberate proportion, material finish, and disciplined visual
                restraint.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#383838]/70 pt-8 sm:grid-cols-2">
              {CRAFT_VALUES.map((item) => (
                <div key={item.index} className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-serif text-base tabular-nums text-[#C5A46D]">
                      {item.index}
                    </span>
                    <h3 className="font-serif text-lg font-medium tracking-wide text-[#E8E4DC]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A8A296]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Macro Study Image */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden border border-[#383838] bg-[#121212]">
              <ResilientImage
                src={BRAND_IMAGES.craftsmanship}
                alt="Macro study of sculpted faceted crystal vodka bottle shoulders visibly filled with crystal-clear vodka and a crisp liquid meniscus below the neck, smooth brushed champagne-gold spirits cap, and matte-black neck collar with fine gold trim on wet dark slate beside clear ice cubes"
                loading="lazy"
                fallbackTitle="Packaging Craftsmanship Study"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E8E4DC]/85">
                <span className="uppercase tracking-[0.16em] text-[#C5A46D]">
                  Faceted Shoulder &amp; Closure Study
                </span>
                <span className="text-[#A8A296]">
                  Design concept · No manufacturing claims
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
