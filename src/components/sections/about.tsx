'use client';

import { ScrollReveal } from '@/components/scroll-reveal';

export function About() {
  return (
    <section
      id="about"
      className="min-h-[60vh] sm:min-h-[85vh] flex items-center justify-center bg-primary section-padding py-20 sm:py-28 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-7 sm:gap-10">
        <ScrollReveal>
          <span className="text-label text-bronze tracking-[0.25em] uppercase text-[10px] sm:text-xs font-semibold block mb-4">
            02 / About Us
          </span>
          <div className="w-12 sm:w-16 h-[1px] bg-bronze mx-auto" />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-quote font-accent text-white whitespace-pre-line leading-tight">
            {"We capture the moments\nthat matter."}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-sm sm:text-base font-body font-light text-[#e8e4df]/75 leading-relaxed max-w-2xl">
            We are a photography and filmmaking team led by Bhavinesh Bharathan, based in Kerala and available for celebrations across India and at destinations worldwide. Our approach blends candid storytelling with thoughtful editorial composition to preserve the emotions, traditions, and quiet details of every wedding.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <p className="text-label text-stone tracking-[0.25em] uppercase text-[11px] sm:text-xs">
            Bhavinesh Bharathan &amp; Team
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
