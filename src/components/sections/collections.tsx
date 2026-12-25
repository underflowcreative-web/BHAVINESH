'use client';

import { ScrollReveal } from '@/components/scroll-reveal';
import { useCursor } from '@/hooks/use-cursor';
import { collectionsData, preWeddingCard } from '@/data/collections';

export function Collections() {
  const { setCursorVariant } = useCursor();

  const handleEnquire = (collectionTitle: string, eventType: string) => {
    window.dispatchEvent(
      new CustomEvent('select-collection-enquiry', {
        detail: { collectionTitle, eventType },
      })
    );

    const contactElem = document.getElementById('contact');
    if (contactElem) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      contactElem.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="collections" className="section-padding editorial-gap bg-primary relative overflow-hidden">
      {/* Background Decorative Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="collectionsGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#8B7355" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#collectionsGrid)" />
        </svg>
      </div>

      {/* Section Intro (Title reduced by 35%, description emphasized) */}
      <ScrollReveal>
        <div className="relative mb-12 sm:mb-20 md:mb-36 max-w-5xl">
          <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.35em] font-heading font-semibold text-[#8B7355]">
              06 / Curated Packages
            </span>
            <div className="h-[1px] w-12 sm:w-20 bg-[#8B7355]/40" />
          </div>

          <div className="space-y-4 sm:space-y-6">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl text-white font-light tracking-tight">
              Photography <span className="text-stone italic font-serif">Collections</span>
            </h2>

            <div className="h-[1px] w-20 sm:w-32 bg-[#8B7355]" />

            <p className="text-xs sm:text-base font-body font-light text-[#c2bbae]/90 leading-relaxed sm:leading-loose max-w-2xl tracking-wide pt-1">
              Every celebration is a unique story waiting to be told. Explore our signature photography experiences — designed with discreet coverage, artistic precision, and heirloom deliverables.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Vertically Stacked Full-Width Luxury Feature Blocks */}
      <div className="space-y-12 sm:space-y-20 md:space-y-36">
        {collectionsData.map((item, index) => {
          const formattedNumber = String(index + 1).padStart(2, '0');

          return (
            <ScrollReveal key={item.id} delay={0.1}>
              <div className="w-full bg-[#080808] border border-[#8B7355]/20 hover:border-[#8B7355]/60 transition-all duration-700 p-5 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden group shadow-2xl rounded-sm">
                {/* Background Ambient Radial Glow */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_top_right,rgba(139,115,85,0.08),transparent_70%)] pointer-events-none group-hover:opacity-150 transition-opacity duration-700" />

                {/* Corner Decorative Marking */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 text-[#8B7355]/20 text-xs font-mono select-none">
                  +
                </div>
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 text-[#8B7355]/20 text-xs font-mono select-none">
                  +
                </div>

                {/* Block Header: Number, Title & Price Badge */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-10 border-b border-white/10 relative z-10">
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                      <span className="font-display text-3xl sm:text-4xl md:text-6xl text-[#8B7355]/40 font-bold group-hover:text-[#8B7355]/70 transition-colors duration-500">
                        {formattedNumber}
                      </span>
                      {item.badge && (
                        <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.25em] font-heading font-medium text-[#8B7355] bg-[#8B7355]/10 border border-[#8B7355]/30 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-light tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <div className="text-left md:text-right pt-2 md:pt-0">
                    <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] font-heading font-medium text-[#8B7355] bg-[#8B7355]/10 border border-[#8B7355]/30 px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm">
                      Pricing available on request.
                    </span>
                  </div>
                </div>

                {item.description && (
                  <div className="py-4 sm:py-6 border-b border-white/5 relative z-10">
                    <p className="text-xs sm:text-sm font-body font-light text-stone/80 leading-relaxed max-w-3xl">
                      {item.description}
                    </p>
                  </div>
                )}

                {/* 3-Column Specifications Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12 py-6 sm:py-10 relative z-10">
                  {/* Column 1: Coverage */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#8B7355] rounded-full" />
                      <h4 className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.25em] font-heading text-stone/50 font-semibold">
                        Coverage & Schedule
                      </h4>
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#e8e4df]/90 font-body font-light pl-3.5 border-l border-white/10">
                      {item.coverage.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 2: Creative Team */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#8B7355] rounded-full" />
                      <h4 className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.25em] font-heading text-stone/50 font-semibold">
                        Creative Team
                      </h4>
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#e8e4df]/90 font-body font-light pl-3.5 border-l border-white/10">
                      {item.team.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 3: Deliverables */}
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#8B7355] rounded-full" />
                      <h4 className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.25em] font-heading text-stone/50 font-semibold">
                        Includes & Deliverables
                      </h4>
                    </div>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#e8e4df]/90 font-body font-light pl-3.5 border-l border-white/10">
                      {item.includes.map((inc, i) => (
                        <li key={i}>{inc}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Bar: Action Button Aligned Right */}
                <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6 relative z-10">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-heading text-stone/40 hidden sm:inline-block">
                    Bhavinesh Bharathan Photography
                  </span>

                  <button
                    onClick={() => handleEnquire(item.title, item.eventTypeOption)}
                    onMouseEnter={() => setCursorVariant('button')}
                    onMouseLeave={() => setCursorVariant('default')}
                    className="w-full sm:w-auto sm:ml-auto tracking-[0.12em] font-heading text-xs sm:text-sm border border-[#8B7355]/50 hover:border-[#8B7355] bg-[#8B7355]/10 hover:bg-[#8B7355] text-white hover:text-primary px-6 sm:px-8 py-3.5 sm:py-4 transition-all duration-300 rounded-sm font-medium inline-flex items-center justify-center gap-2.5 group/btn min-h-[46px] cursor-pointer"
                  >
                    <span>{item.ctaText}</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform duration-300" aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          );
        })}

        {/* Pre-Wedding Experience Highlighted Suite Block */}
        <ScrollReveal delay={0.2}>
          <div className="w-full bg-gradient-to-r from-[#0a0a0a] via-[#111111] to-[#0a0a0a] border border-[#8B7355]/40 p-5 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-2xl rounded-sm">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_top_right,rgba(139,115,85,0.12),transparent_70%)] pointer-events-none" />

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 border-b border-[#8B7355]/30 relative z-10">
              <div className="space-y-2 sm:space-y-3">
                <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.25em] sm:tracking-[0.28em] font-heading text-[#8B7355] font-semibold bg-[#8B7355]/10 border border-[#8B7355]/30 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full inline-block">
                  Specialized Experience
                </span>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-light tracking-tight">
                  {preWeddingCard.title}
                </h3>
              </div>

              <div className="text-left md:text-right pt-2 md:pt-0">
                <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] font-heading font-medium text-[#8B7355] bg-[#8B7355]/10 border border-[#8B7355]/30 px-3 py-1.5 sm:px-4 sm:py-2 rounded-sm">
                  Pricing available on request.
                </span>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="py-6 sm:py-10 relative z-10">
              <h4 className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.25em] font-heading text-stone/50 font-semibold mb-3 sm:mb-4">
                Session Deliverables
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 text-xs sm:text-sm text-[#e8e4df]/90 font-body font-light">
                {preWeddingCard.includes.map((inc, i) => (
                  <li key={i} className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 bg-black/40 border border-white/5 rounded-sm">
                    <span className="w-1.5 h-1.5 bg-[#8B7355] rounded-full flex-shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Bar */}
            <div className="pt-6 sm:pt-8 border-t border-[#8B7355]/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6 relative z-10">
              <span className="text-[10px] uppercase tracking-[0.2em] font-heading text-stone/40 hidden sm:inline-block">
                Exclusive Couple Session
              </span>

              <button
                onClick={() => handleEnquire(preWeddingCard.title, preWeddingCard.eventTypeOption)}
                onMouseEnter={() => setCursorVariant('button')}
                onMouseLeave={() => setCursorVariant('default')}
                className="w-full sm:w-auto sm:ml-auto tracking-[0.12em] font-heading text-xs sm:text-sm bg-[#8B7355] hover:bg-[#8B7355]/80 text-white px-6 sm:px-9 py-3.5 sm:py-4 transition-all duration-300 rounded-sm font-medium inline-flex items-center justify-center gap-2.5 shadow-lg min-h-[46px] cursor-pointer"
              >
                <span>{preWeddingCard.ctaText}</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Compact Verified Non-Price Collection Comparison */}
        <ScrollReveal delay={0.15}>
          <div className="pt-4 sm:pt-8">
            <h3 className="font-display text-2xl sm:text-3xl text-white font-light mb-2">
              Compare collections
            </h3>
            <p className="text-xs sm:text-sm font-body font-light text-stone/75 mb-6">
              An overview of verified coverage, team size, and deliverables across our five signature wedding collections.
            </p>
            <div className="overflow-x-auto border border-white/10 rounded-sm bg-[#080808]">
              <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm font-body">
                <thead>
                  <tr className="border-b border-white/10 text-stone/70 font-heading text-[11px] uppercase tracking-[0.16em]">
                    <th className="py-4 px-5 font-medium">Collection</th>
                    <th className="py-4 px-5 font-medium">Coverage</th>
                    <th className="py-4 px-5 font-medium">Team</th>
                    <th className="py-4 px-5 font-medium">Key inclusions</th>
                  </tr>
                </thead>
                <tbody>
                  {collectionsData.map((col) => (
                    <tr key={col.id} className="border-b border-white/5 last:border-b-0 align-top">
                      <td className="py-4 px-5 text-white font-medium whitespace-nowrap">
                        {col.title}
                      </td>
                      <td className="py-4 px-5 text-[#e8e4df]/80 font-light">
                        {col.coverage.join(', ')}
                      </td>
                      <td className="py-4 px-5 text-[#e8e4df]/80 font-light">
                        {col.team.join(', ')}
                      </td>
                      <td className="py-4 px-5 text-[#e8e4df]/80 font-light">
                        {col.includes.join(', ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
