"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useCursor } from "@/hooks/use-cursor";
import { categories } from "@/data/portfolio";

const desktopNavLinks = [
  { label: "Work", href: "/#portfolio" },
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#collections" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const menuItems = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#portfolio" },
  { label: "Categories", href: "/#categories" },
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#collections" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "FAQ", href: "/#faq" },
  { label: "Book now", href: "/#contact" },
  { label: "Instagram", href: "https://instagram.com/bhavinesh_bharathan", external: true },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setCursorVariant } = useCursor();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      {/* Sticky/Fixed Header */}
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[900] section-padding flex items-center justify-between gap-4 transition-all duration-500 ${
          scrolled ? "site-header-scrolled py-3.5" : "site-header-top py-5 sm:py-6"
        }`}
        initial={prefersReducedMotion ? false : { y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.9,
          delay: prefersReducedMotion ? 0 : 3.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Logo / Brand */}
        <Link
          href="/"
          className="relative z-[950] nav-link-premium flex-shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]"
          onMouseEnter={() => setCursorVariant("link")}
          onMouseLeave={() => setCursorVariant("default")}
        >
          <span className="font-heading text-xs sm:text-sm tracking-[0.16em] sm:tracking-[0.25em] uppercase text-[#e8e4df] font-light whitespace-nowrap">
            BHAVINESH BHARATHAN
          </span>
        </Link>

        {/* Desktop Inline Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 relative z-[950]"
        >
          {desktopNavLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] font-heading uppercase tracking-[0.22em] text-[#e8e4df]/85 hover:text-[#8B7355] transition-colors duration-300 nav-link-premium py-1 focus:outline-none focus-visible:text-[#8B7355]"
              onMouseEnter={() => setCursorVariant("link")}
              onMouseLeave={() => setCursorVariant("default")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls: Book Now + Menu */}
        <div className="relative z-[950] flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <Link
            href="/#contact"
            onMouseEnter={() => setCursorVariant("button")}
            onMouseLeave={() => setCursorVariant("default")}
            className="hidden sm:inline-flex items-center justify-center tracking-[0.12em] font-heading text-xs bg-[#8B7355] hover:bg-[#8B7355]/85 text-white px-4 lg:px-5 py-2.5 rounded-sm transition-all duration-300 min-h-[38px] whitespace-nowrap focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
          >
            Book now
          </Link>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu-overlay"
            className="w-11 h-11 flex flex-col items-end justify-center gap-[6px] group cursor-pointer p-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355]"
            onMouseEnter={() => setCursorVariant("button")}
            onMouseLeave={() => setCursorVariant("default")}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <motion.span
              className="block h-[1.5px] bg-[#e8e4df] origin-right"
              animate={{
                width: 28,
                rotate: isOpen ? -45 : 0,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.span
              className="block h-[1.5px] bg-[#e8e4df]"
              animate={{
                width: isOpen ? 0 : 20,
                opacity: isOpen ? 0 : 1,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.span
              className="block h-[1.5px] bg-[#e8e4df] origin-right"
              animate={{
                width: isOpen ? 28 : 14,
                rotate: isOpen ? 45 : 0,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </button>
        </div>
      </motion.header>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            className="fixed inset-0 z-[890] bg-primary flex items-center overflow-y-auto py-20 sm:py-24"
            initial={prefersReducedMotion ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { clipPath: "inset(0 0 0 0%)" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { clipPath: "inset(0 0 0 100%)" }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Grain texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <svg className="w-full h-full">
                <filter id="menuNoise">
                  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#menuNoise)" />
              </svg>
            </div>

            {/* Menu Content */}
            <div className="section-padding w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
              <nav aria-label="Full navigation" className="lg:col-span-7 flex flex-col gap-0.5 sm:gap-1.5">
                {menuItems.map((item, i) => (
                  <div key={item.label} className="overflow-hidden">
                    <motion.div
                      initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.5,
                        delay: prefersReducedMotion ? 0 : 0.06 + i * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xl sm:text-3xl lg:text-4xl font-display text-[#e8e4df] hover:text-bronze transition-colors duration-300 py-1.5 nav-link-premium min-h-[44px] flex items-center"
                          onClick={() => setIsOpen(false)}
                          onMouseEnter={() => setCursorVariant("link")}
                          onMouseLeave={() => setCursorVariant("default")}
                        >
                          <span className="inline-flex items-center gap-3 sm:gap-4">
                            <span className="text-label text-stone/40 font-heading text-xs">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {item.label}
                            <span className="text-xs sm:text-sm text-stone/40" aria-hidden="true">↗</span>
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-xl sm:text-3xl lg:text-4xl font-display text-[#e8e4df] hover:text-bronze transition-colors duration-300 py-1.5 nav-link-premium min-h-[44px] flex items-center"
                          onClick={() => setIsOpen(false)}
                          onMouseEnter={() => setCursorVariant("link")}
                          onMouseLeave={() => setCursorVariant("default")}
                        >
                          <span className="inline-flex items-center gap-3 sm:gap-4">
                            <span className="text-label text-stone/40 font-heading text-xs">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            {item.label}
                          </span>
                        </Link>
                      )}
                    </motion.div>
                  </div>
                ))}
              </nav>

              {/* Categories Column */}
              <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 sm:pt-8 lg:pt-0 lg:pl-12">
                <span className="text-label text-bronze tracking-[0.25em] uppercase text-xs font-semibold">
                  Collections ({categories.length})
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm font-heading">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setIsOpen(false)}
                      onMouseEnter={() => setCursorVariant("link")}
                      onMouseLeave={() => setCursorVariant("default")}
                      className="text-stone hover:text-white transition-colors duration-300 flex items-center justify-between py-2 sm:py-1 border-b border-white/5 min-h-[38px]"
                    >
                      <span className="truncate pr-1">{cat.name}</span>
                      <span className="text-xs text-stone/40 font-mono">{cat.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
