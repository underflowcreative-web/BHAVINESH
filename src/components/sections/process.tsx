'use client';

import { ScrollReveal } from '@/components/scroll-reveal';

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Enquiry',
    description: 'Share your wedding dates, location, and vision through our enquiry form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Consultation',
    description: 'Our team discusses your celebration schedule, preferences, and creative direction.',
  },
  {
    step: '03',
    title: 'Booking',
    description: 'Once your collection is finalized, we confirm your dates through our booking process.',
  },
  {
    step: '04',
    title: 'The shoot',
    description: 'Our photographers and filmmakers document your celebration discreetly and naturally.',
  },
  {
    step: '05',
    title: 'Preview',
    description: 'We share a curated preview of your photographs according to our delivery process.',
  },
  {
    step: '06',
    title: 'Delivery',
    description: 'Your finished photographs and films are delivered according to the agreed collection terms.',
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="section-padding editorial-gap bg-primary relative overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-12 sm:mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
            <div>
              <span className="text-label text-bronze tracking-[0.25em] uppercase text-[10px] sm:text-xs font-semibold mb-2 sm:mb-3 block">
                Our process
              </span>
              <h2 className="text-section-title">
                <span className="block text-white font-display">How we</span>
                <span className="block text-stone font-display">Work</span>
              </h2>
            </div>
            <p className="text-body-lg text-stone max-w-md text-xs sm:text-base">
              Our creative process begins with understanding your story — guiding you clearly from initial conversation to final delivery.
            </p>
          </div>
        </ScrollReveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {PROCESS_STAGES.map((stage, index) => (
            <ScrollReveal key={stage.step} delay={Math.min(index * 0.05, 0.25)} className="h-full">
              <li className="h-full p-6 sm:p-8 bg-card/70 border border-white/10 hover:border-bronze/40 rounded-sm transition-colors duration-300 flex flex-col gap-3">
                <span className="font-heading text-[11px] font-mono tracking-[0.22em] text-bronze">
                  {stage.step}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white font-light">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm font-body font-light text-stone/85 leading-relaxed">
                  {stage.description}
                </p>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
