'use client';

import { useCallback } from 'react';
import Link from 'next/link';
import { categories } from '@/data/portfolio';
import { ScrollReveal } from '@/components/scroll-reveal';
import { useCursor } from '@/hooks/use-cursor';

const PORTFOLIO_CTA_BY_SLUG: Record<string, string> = {
  weddings: 'View wedding portfolio',
  engagement: 'View engagement portfolio',
  'pre-wedding': 'View pre-wedding portfolio',
  'model-shoot': 'View portrait portfolio',
  commercial: 'View commercial portfolio',
  film: 'View film portfolio',
  drone: 'View aerial portfolio',
  maternity: 'View maternity portfolio',
  'baby-shoot': 'View baby shoot portfolio',
};

export function PortfolioCategories() {
  const { setCursorVariant } = useCursor();
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--badge-x', `${x}px`);
    e.currentTarget.style.setProperty('--badge-y', `${y}px`);
  }, []);

  return (
    <section id="categories" className="section-padding editorial-gap bg-primary">
      <ScrollReveal>
        <div className="mb-12 sm:mb-20 md:mb-32">
          <span className="text-label text-bronze tracking-[0.25em] uppercase text-[10px] sm:text-xs font-semibold mb-2 sm:mb-3 block">
            03 / Collections
          </span>
          <h2 className="text-section-title">
            <span className="block">Explore</span>
            <span className="block text-stone">Categories</span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="flex flex-col">
        {categories.map((category, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div key={category.slug} className="my-10 sm:my-16 md:my-32 flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-16 items-center">
              {/* Image side */}
              <ScrollReveal 
                direction={isEven ? 'right' : 'left'} 
                className={`w-full md:w-[60%] ${!isEven ? 'md:order-2' : ''}`}
              >
                <Link href={`/category/${category.slug}`}>
                  <div 
                    className="portfolio-image-wrapper relative w-full h-[260px] sm:h-[380px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-sm"
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setCursorVariant('view')}
                    onMouseLeave={() => setCursorVariant('default')}
                  >
                    <img
                      src={category.coverImage}
                      alt={category.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="view-badge" aria-hidden="true">View</span>
                  </div>
                </Link>
              </ScrollReveal>
              
              {/* Text side */}
              <ScrollReveal 
                direction={isEven ? 'left' : 'right'} 
                className={`w-full md:w-[40%] flex flex-col justify-center ${!isEven ? 'md:order-1 items-start md:items-end md:text-right' : ''}`}
              >
                <div className={`max-w-md ${!isEven ? 'md:ml-auto' : ''}`}>
                  <h3 className="text-editorial font-display mb-3 sm:mb-6">{category.name}</h3>
                  <p className="text-body-lg text-stone mb-5 sm:mb-8">{category.description}</p>
                  
                  <div className={`flex flex-col gap-3 sm:gap-4 ${!isEven ? 'md:items-end' : ''}`}>
                    <span className="text-label text-stone/60 text-[11px] sm:text-xs">{category.count} photographs</span>
                    <Link 
                      href={`/category/${category.slug}`} 
                      className="text-label tracking-[0.14em] normal-case text-sm hover:text-bronze transition-colors flex items-center gap-2 group nav-link-premium min-h-[44px]"
                      onMouseEnter={() => setCursorVariant('link')}
                      onMouseLeave={() => setCursorVariant('default')}
                    >
                      {PORTFOLIO_CTA_BY_SLUG[category.slug] || 'View collection'} <span className="transform group-hover:translate-x-1 transition-transform" aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
