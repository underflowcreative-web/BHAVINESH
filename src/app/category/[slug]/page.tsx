"use client";

import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { useState, useCallback } from "react";
import { portfolioImages, categories } from "@/data/portfolio";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Lightbox } from "@/components/lightbox";
import Link from "next/link";
import { useCursor } from "@/hooks/use-cursor";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const category = categories.find((c) => c.slug === slug);
  const images = portfolioImages.filter((img) => img.category === slug);

  const INITIAL_BATCH = 24;
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const { setCursorVariant } = useCursor();

  const visibleImages = images.slice(0, visibleCount);
  const hasMore = visibleCount < images.length;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--badge-x', `${x}px`);
    e.currentTarget.style.setProperty('--badge-y', `${y}px`);
  }, []);

  if (!category) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-editorial text-[#e8e4df] mb-4">Category not found</h1>
          <Link
            href="/"
            className="text-label text-stone hover:text-bronze transition-colors duration-300 nav-link-premium"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={category.coverImage}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
        </div>

        <div className="relative section-padding pb-10 sm:pb-16 w-full">
          <ScrollReveal>
            <Link
              href="/#categories"
              className="text-label text-stone/60 hover:text-bronze transition-colors duration-300 mb-4 sm:mb-6 inline-block nav-link-premium min-h-[38px] flex items-center"
            >
              ← Back to Categories
            </Link>
            <h1 className="text-section-title text-[#e8e4df]">{category.name}</h1>
            <p className="text-body-lg mt-2 sm:mt-4 max-w-lg text-xs sm:text-base">{category.description}</p>
            <p className="text-label text-stone/40 mt-3 sm:mt-4 text-[11px] sm:text-xs">{images.length} Photographs</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="section-padding editorial-gap">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-2.5 sm:gap-3 md:gap-4">
          {visibleImages.map((image, index) => (
            <ScrollReveal key={image.id} delay={Math.min((index % INITIAL_BATCH) * 0.03, 0.25)}>
              <button
                type="button"
                className="portfolio-image-wrapper block w-full text-left mb-2.5 sm:mb-3 md:mb-4 break-inside-avoid rounded-sm bg-secondary focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]"
                onClick={() => openLightbox(index)}
                onMouseMove={handleMouseMove}
                aria-label={`View ${image.alt}`}
              >
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full object-cover"
                  style={{
                    height: index % 3 === 0 ? "380px" : index % 3 === 1 ? "280px" : "320px",
                  }}
                  loading={index < 4 ? "eager" : "lazy"}
                  decoding="async"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
                <span className="view-badge" aria-hidden="true">View</span>
                <div className="portfolio-image-label">
                  <span className="text-label text-[#e8e4df]">{category.name}</span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 sm:mt-14 flex flex-col items-center gap-4">
          <p className="text-[11px] uppercase tracking-[0.22em] font-heading text-stone/60">
            Showing <span className="text-[#e8e4df]">{visibleImages.length}</span> of{" "}
            <span className="text-[#e8e4df]">{images.length}</span> photographs
          </p>
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + INITIAL_BATCH, images.length))}
              onMouseEnter={() => setCursorVariant("button")}
              onMouseLeave={() => setCursorVariant("default")}
              className="tracking-[0.12em] font-heading text-xs sm:text-[13px] border border-[#8B7355]/55 bg-[#8B7355]/10 hover:bg-[#8B7355] text-[#e8e4df] hover:text-white px-8 py-3.5 transition-all duration-300 rounded-sm inline-flex items-center gap-3 min-h-[46px] cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]"
            >
              <span>Load more photographs</span>
              <span className="text-[10px] font-mono opacity-80">
                (+{Math.min(INITIAL_BATCH, images.length - visibleImages.length)})
              </span>
            </button>
          )}
        </div>
      </section>

      {/* Gallery End CTA */}
      <section className="section-padding py-16 sm:py-20 md:py-28 bg-primary relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,115,85,0.05),transparent_70%)] pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4 sm:space-y-6">
          <div className="h-[1px] w-12 bg-[#8B7355]/40 mx-auto" />
          <h3 className="font-display text-2xl sm:text-3xl text-white font-light tracking-tight">
            Love What You See?
          </h3>
          <p className="text-xs sm:text-sm font-body font-light text-[#c2bbae]/80 leading-relaxed tracking-wide">
            Let&apos;s create something beautiful together. Enquire now to discuss your {category.name.toLowerCase()} photography experience.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
            <a
              href="/#contact"
              onMouseEnter={() => setCursorVariant('button')}
              onMouseLeave={() => setCursorVariant('default')}
              className="tracking-[0.12em] font-heading text-xs sm:text-[13px] bg-[#8B7355] hover:bg-[#8B7355]/80 text-white px-7 sm:px-8 py-3.5 transition-all duration-300 rounded-sm font-medium inline-flex items-center justify-center gap-2 min-h-[46px]"
            >
              <span>Enquire now</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href="/#contact"
              onMouseEnter={() => setCursorVariant('button')}
              onMouseLeave={() => setCursorVariant('default')}
              className="tracking-[0.12em] font-heading text-xs sm:text-[13px] border border-white/20 hover:border-[#8B7355] text-[#e8e4df] hover:text-[#8B7355] px-7 sm:px-8 py-3.5 transition-all duration-300 rounded-sm inline-flex items-center justify-center gap-2 min-h-[46px]"
            >
              <span>Book a session</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={images.map((img) => ({ src: img.src, alt: img.alt, caption: img.alt }))}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
