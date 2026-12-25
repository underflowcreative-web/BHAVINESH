'use client';

import { useState, useCallback, useMemo } from 'react';
import { portfolioImages, categories } from '@/data/portfolio';
import { ScrollReveal } from '@/components/scroll-reveal';
import { useCursor } from '@/hooks/use-cursor';
import { Lightbox } from '@/components/lightbox';

const INITIAL_BATCH = 16;
const LOAD_MORE_STEP = 16;

// Curated initial 16 photographs spanning all 9 photography categories
// with diverse composition, framing, lighting, and orientation.
const CURATED_INITIAL_SRCS = [
  '/images/client/1gSBrueeIOGPaTG6-jYQj5kTwrv8aUexr_DSC07008.jpg', // Weddings (landscape)
  '/images/client/1fuFPBCTCCVzMr9mKfAYrq95uJPjbAsTO_BB_(1).jpg',   // Engagement
  '/images/client/16E9CENfCEoCsCZ05I3dkHSEoBWD9Vwo2_DSC01056.jpg', // Commercial (square)
  '/images/client/11nIs1YZf75lnXDlwRCOq4EouKxNEw_Sm__DSC4308-2.JPG', // Pre-Wedding
  '/images/client/11gFgqF1pwbxe22I4vVF_Ac5vATs9-6-v_DSC07167.jpg', // Weddings (landscape)
  '/images/client/11DUziftIdW74_tDZCd4IQVyBB9g5WSbd_DSC03387.JPG', // Model Shoot
  '/images/client/1EPAIlfINCyW1_j32N_ztY9OH0o7Bsast_DJI_0221.jpg', // Drone
  '/images/client/1c5hd_OVq2UnULDeYQXK7MnTUHYuOE8vI_DSC05801.jpg', // Pre-Wedding
  '/images/client/1Mj5plVsQ7JVLNzkHt2oLJNpX0Ej-N1_p_DSC07544.jpg', // Weddings (landscape)
  '/images/client/10kD3tDoQy5sIP855aREinlfC6rQeCLun_DSC05913.JPG', // Film
  '/images/client/maternity_1l0-G4Vfu8Li5D4Q35GHtxMFNarm8xhN7.jpg', // Maternity
  '/images/client/12PgeOXTnuIV65g-FDYXumFqkfZ68yPd0_DSC03397.JPG', // Model Shoot
  '/images/client/1ljbELOPGq4p821MRMbu0H9_b3RQTnsL8__DSC1373.JPG', // Weddings
  '/images/client/16YUubuFQ0ZQ_OgGHcCAslsD4iNCsiMPM_BB_(12).jpg',  // Engagement
  '/images/client/1oFf7oXgQR0DRJjbCcblbwixRdno_5Kmw_DSC09672.JPG', // Baby Shoot
  '/images/client/1_aXNQANoYnjoj1i8oFeFK8kD0jv-321r_DSC01176.jpg', // Commercial
];

export function FeaturedWork() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const { setCursorVariant } = useCursor();

  // Complete collection for the selected category (so lightbox can browse all photos)
  const allFilteredImages = useMemo(() => {
    if (selectedCategory === 'all') {
      const bySrc = new Map(portfolioImages.map((img) => [img.src, img]));
      const curated = CURATED_INITIAL_SRCS
        .map((src) => bySrc.get(src))
        .filter((img): img is NonNullable<typeof img> => Boolean(img));
      const curatedSet = new Set(curated.map((img) => img.id));
      const featuredRest = portfolioImages.filter((img) => img.featured && !curatedSet.has(img.id));
      const remaining = portfolioImages.filter((img) => !img.featured && !curatedSet.has(img.id));
      return [...curated, ...featuredRest, ...remaining];
    }
    return portfolioImages.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  // Progressive batch mounted in the DOM
  const visibleImages = useMemo(
    () => allFilteredImages.slice(0, visibleCount),
    [allFilteredImages, visibleCount]
  );

  const hasMore = visibleCount < allFilteredImages.length;
  const remainingCount = allFilteredImages.length - visibleImages.length;

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setVisibleCount(INITIAL_BATCH);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_STEP, allFilteredImages.length));
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_BATCH);
    const section = document.getElementById('portfolio');
    if (section) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--badge-x', `${x}px`);
    e.currentTarget.style.setProperty('--badge-y', `${y}px`);
  }, []);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="portfolio" className="section-padding editorial-gap bg-primary relative scroll-mt-24">
      <ScrollReveal>
        <div className="relative mb-8 sm:mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 md:gap-12">
          <div className="relative z-10">
            <span className="text-label text-bronze tracking-[0.25em] uppercase text-[10px] sm:text-xs font-semibold mb-2 sm:mb-3 block">
              01 / Curated Portfolio
            </span>
            <h2 className="text-section-title">
              <span className="block">Featured</span>
              <span className="block text-stone">Work</span>
            </h2>
          </div>

          <div className="relative z-10 max-w-md pb-1 md:pb-2">
            <p className="text-xs sm:text-sm font-body font-light text-stone/80 leading-relaxed tracking-wide">
              Every frame tells a story. Explore a curated selection from{' '}
              <span className="text-[#8B7355] font-normal">{portfolioImages.length} photographs</span> across{' '}
              <span className="text-[#8B7355] font-normal">{categories.length} photography categories</span>.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Luxury Category Filter Row */}
      <ScrollReveal delay={0.1}>
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex items-center gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-3 mb-8 sm:mb-12 pb-3 sm:pb-5 border-b border-white/10 overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            onMouseEnter={() => setCursorVariant('button')}
            onMouseLeave={() => setCursorVariant('default')}
            className={`text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] font-heading py-2 transition-all duration-300 relative flex-shrink-0 cursor-pointer focus:outline-none focus-visible:text-white ${
              selectedCategory === 'all'
                ? 'text-white font-medium after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#8B7355]'
                : 'text-stone/60 hover:text-white'
            }`}
          >
            All Works <span className="text-[10px] text-[#8B7355]/80 font-mono ml-1">({portfolioImages.length})</span>
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                key={cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                onMouseEnter={() => setCursorVariant('button')}
                onMouseLeave={() => setCursorVariant('default')}
                className={`text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.22em] font-heading py-2 transition-all duration-300 relative flex-shrink-0 cursor-pointer focus:outline-none focus-visible:text-white ${
                  isSelected
                    ? 'text-white font-medium after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#8B7355]'
                    : 'text-stone/60 hover:text-white'
                }`}
              >
                {cat.name} <span className="text-[10px] text-[#8B7355]/80 font-mono ml-1">({cat.count})</span>
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Gallery Grid (progressively mounted) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {visibleImages.map((image, index) => {
          let spanClass = '';
          let heightClass = 'h-[240px] sm:h-[220px] md:h-[300px]';

          if (index % 5 === 0) {
            spanClass = 'sm:col-span-2 sm:row-span-2';
            heightClass = 'h-[300px] sm:h-[440px] md:h-[610px]';
          } else if (index % 5 === 3) {
            spanClass = 'sm:col-span-2';
            heightClass = 'h-[240px] sm:h-[260px] md:h-[320px]';
          }

          const catName = categories.find((c) => c.slug === image.category)?.name || image.category;

          return (
            <ScrollReveal
              key={image.id}
              delay={Math.min((index % INITIAL_BATCH) * 0.03, 0.25)}
              className={spanClass}
            >
              <button
                type="button"
                className={`portfolio-image-wrapper block text-left relative w-full overflow-hidden ${heightClass} cursor-pointer rounded-sm bg-secondary focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]`}
                onClick={() => openLightbox(index)}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setCursorVariant('view')}
                onMouseLeave={() => setCursorVariant('default')}
                aria-label={`View ${image.alt}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading={index < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="view-badge" aria-hidden="true">VIEW</span>
                <div className="portfolio-image-label">
                  <span className="text-label text-[#e8e4df]">{catName}</span>
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Progressive Load More Controls */}
      <div className="mt-10 sm:mt-14 flex flex-col items-center gap-4">
        <p className="text-[11px] uppercase tracking-[0.22em] font-heading text-stone/60">
          Showing <span className="text-[#e8e4df]">{visibleImages.length}</span> of{' '}
          <span className="text-[#e8e4df]">{allFilteredImages.length}</span> photographs
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {hasMore && (
            <button
              type="button"
              onClick={handleLoadMore}
              onMouseEnter={() => setCursorVariant('button')}
              onMouseLeave={() => setCursorVariant('default')}
              className="uppercase tracking-[0.22em] font-heading text-xs border border-[#8B7355]/55 bg-[#8B7355]/10 hover:bg-[#8B7355] text-[#e8e4df] hover:text-white px-8 py-3.5 transition-all duration-300 rounded-sm inline-flex items-center gap-3 min-h-[46px] cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]"
            >
              <span>Load More Photographs</span>
              <span className="text-[10px] font-mono opacity-80">
                (+{Math.min(LOAD_MORE_STEP, remainingCount)})
              </span>
            </button>
          )}

          {visibleCount > INITIAL_BATCH && (
            <button
              type="button"
              onClick={handleShowLess}
              onMouseEnter={() => setCursorVariant('button')}
              onMouseLeave={() => setCursorVariant('default')}
              className="uppercase tracking-[0.22em] font-heading text-xs border border-white/15 hover:border-[#8B7355]/60 text-stone hover:text-white px-6 py-3.5 transition-all duration-300 rounded-sm min-h-[46px] cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]"
            >
              Show Curated {INITIAL_BATCH}
            </button>
          )}
        </div>
      </div>

      <div className="w-full h-[1px] bg-white/10 mt-16 sm:mt-24" />

      {/* Full-Screen Lightbox across the entire selected collection */}
      <Lightbox
        images={allFilteredImages.map((img) => ({
          src: img.src,
          alt: img.alt,
          caption: img.alt,
        }))}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
