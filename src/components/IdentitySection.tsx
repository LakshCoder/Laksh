import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PALETTE_SWATCHES } from '../data/brandContent';
import { VelorMonogram } from './VelorLogo';

export const IdentitySection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lockupMode, setLockupMode] = useState<'obsidian' | 'gold-plate'>(
    'obsidian',
  );

  const handleCopyHex = async (hex: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Clipboard API may be restricted in sandboxed frames; still show visual confirmation
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((current) => (current === hex ? null : current));
    }, 1800);
  };

  return (
    <section
      id="our-identity"
      aria-labelledby="identity-heading"
      className="scroll-mt-16 border-b border-[#383838]/60 bg-[#0d0d0d] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
              Our Identity · Visual System
            </p>
            <h2
              id="identity-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
            >
              DESIGNED TO BE DISTINCTIVE: LUXURY VODKA IDENTITY.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A8A296]">
            A cohesive dark-luxury spirits identity uniting the VÉLOR serif
            wordmark, faceted V monogram, restrained four-tone palette,
            typographic hierarchy, and crystal bottle geometry.
          </p>
        </div>

        {/* Row 1: Logo & Monogram + Typography Specimen */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Logo & V Monogram Lockup */}
          <div className="flex flex-col justify-between border border-[#383838] bg-[#121212] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#383838]/70 pb-4">
              <span className="text-xs uppercase tracking-[0.18em] text-[#A8A296]">
                01. Wordmark &amp; V Monogram
              </span>

              <div className="flex flex-wrap items-center gap-1 border border-[#383838] p-0.5">
                <button
                  type="button"
                  onClick={() => setLockupMode('obsidian')}
                  className={`min-h-[44px] px-3 py-2 text-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                    lockupMode === 'obsidian'
                      ? 'bg-[#C5A46D] text-[#090909] font-medium'
                      : 'text-[#A8A296] hover:text-[#E8E4DC]'
                  }`}
                >
                  Obsidian
                </button>
                <button
                  type="button"
                  onClick={() => setLockupMode('gold-plate')}
                  className={`min-h-[44px] px-3 py-2 text-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                    lockupMode === 'gold-plate'
                      ? 'bg-[#C5A46D] text-[#090909] font-medium'
                      : 'text-[#A8A296] hover:text-[#E8E4DC]'
                  }`}
                >
                  Ivory Study
                </button>
              </div>
            </div>

            <div
              className={`my-6 flex min-h-[210px] flex-col items-center justify-center gap-4 border p-8 text-center transition-colors duration-200 ${
                lockupMode === 'obsidian'
                  ? 'border-[#383838] bg-[#090909] text-[#C5A46D]'
                  : 'border-[#C5A46D]/40 bg-[#E8E4DC] text-[#090909]'
              }`}
            >
              <VelorMonogram
                size={56}
                className={
                  lockupMode === 'obsidian'
                    ? 'text-[#C5A46D]'
                    : 'text-[#090909]'
                }
              />
              <span className="font-serif text-4xl font-medium tracking-[0.26em]">
                VÉLOR
              </span>
              <span
                className={`text-xs uppercase tracking-[0.22em] sm:text-[11px] sm:tracking-[0.26em] ${
                  lockupMode === 'obsidian'
                    ? 'text-[#E8E4DC]/80'
                    : 'text-[#383838]'
                }`}
              >
                ELEGANCE IN EVERY DETAIL.
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#A8A296]">
              The primary lockup pairs the double-stroke faceted V monogram with
              wide-tracked serif capitals, engineered for crisp foil stamping on
              matte-black labels and presentation cases.
            </p>
          </div>

          {/* Typography System */}
          <div className="flex flex-col justify-between border border-[#383838] bg-[#121212] p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-[#383838]/70 pb-4">
              <span className="text-xs uppercase tracking-[0.18em] text-[#A8A296]">
                02. Typographic Pairing &amp; Hierarchy
              </span>
            </div>

            <div className="my-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="space-y-3 border-b border-[#383838]/50 pb-6 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] sm:text-[11px]">
                  Display Serif · Cormorant Garamond
                </p>
                <p className="font-serif text-4xl leading-none tracking-[0.06em] text-[#E8E4DC]">
                  Aa Bb Cc
                </p>
                <p className="font-serif text-xl italic text-[#E8E4DC]/85">
                  Timeless editorial proportion
                </p>
                <p className="text-xs leading-relaxed text-[#A8A296]">
                  Used for the VÉLOR wordmark, section headlines, and numeral
                  indices with generous letter spacing.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D] sm:text-[11px]">
                  Body &amp; UI Sans · Manrope
                </p>
                <p className="font-sans text-3xl font-medium leading-none tracking-tight text-[#E8E4DC]">
                  Aa Bb Cc
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-[#E8E4DC]/85">
                  RESTRAINED UPPERCASE LABELS
                </p>
                <p className="text-xs leading-relaxed text-[#A8A296]">
                  Chosen for crisp legibility at 14–16px on dark obsidian
                  surfaces and clean tabular alignment.
                </p>
              </div>
            </div>

            <div className="border-t border-[#383838]/70 pt-4 text-xs text-[#A8A296]">
              Bottle &amp; Packaging Alignment: Heavy clear glass silhouette ·
              Champagne-gold spirits closure · Matte-black rigid case.
            </div>
          </div>
        </div>

        {/* Row 2: Colour Palette Swatches */}
        <div className="mt-8 border border-[#383838] bg-[#121212] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#383838]/70 pb-4">
            <span className="text-xs uppercase tracking-[0.18em] text-[#A8A296]">
              03. Core Colour Palette (Click to Copy Hex)
            </span>
            <span className="text-xs text-[#A8A296]">
              60% Obsidian · 30% Charcoal &amp; Ivory · 10% Champagne Gold
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PALETTE_SWATCHES.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  aria-label={`Copy ${swatch.name} hex code ${swatch.hex}`}
                  className="group flex flex-col justify-between border border-[#383838] bg-[#090909] p-4 text-left transition-colors duration-200 hover:border-[#C5A46D]"
                >
                  <div>
                    <div
                      className="mb-4 flex h-24 w-full items-end justify-between border border-[#383838]/70 p-3"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          swatch.textDark ? 'text-[#090909]' : 'text-[#E8E4DC]'
                        }`}
                      >
                        {swatch.hex}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs uppercase tracking-wider sm:text-[11px] ${
                          swatch.textDark ? 'text-[#090909]' : 'text-[#E8E4DC]'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              size={13}
                              aria-hidden="true"
                              className="opacity-70 transition-opacity group-hover:opacity-100"
                            />
                            <span>Copy</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="font-serif text-lg font-medium text-[#E8E4DC]">
                        {swatch.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#C5A46D] sm:text-[11px]">
                        {swatch.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#A8A296]">
                    {swatch.usage}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
