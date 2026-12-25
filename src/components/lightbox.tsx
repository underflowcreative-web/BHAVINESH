"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { useCursor } from "@/hooks/use-cursor";

interface LightboxProps {
  images: { src: string; alt: string; caption?: string }[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, isOpen, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);
  const { setCursorVariant } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const lenis = useLenis();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  const navigate = useCallback(
    (dir: number) => {
      if (images.length <= 1) return;
      setDirection(dir);
      setCurrentIndex((prev) => {
        const next = prev + dir;
        if (next < 0) return images.length - 1;
        if (next >= images.length) return 0;
        return next;
      });
    },
    [images.length]
  );

  // Preload adjacent images while open
  useEffect(() => {
    if (!isOpen || images.length <= 1) return;
    const nextIdx = (currentIndex + 1) % images.length;
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    [nextIdx, prevIdx].forEach((idx) => {
      const src = images[idx]?.src;
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [isOpen, currentIndex, images]);

  // Scroll lock, keyboard navigation, focus trap & return focus
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigate(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        navigate(1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
      setCursorVariant("default");
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus({ preventScroll: true });
      }
    };
  }, [isOpen, navigate, onClose, lenis, setCursorVariant]);

  // Drag / swipe handling
  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipeThreshold = 50;
    const velocityThreshold = 500;

    if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      navigate(-1);
    } else if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      navigate(1);
    }
  };

  if (!images.length) return null;

  const currentImage = images[currentIndex];
  const rawCaption = currentImage?.caption || currentImage?.alt || "";
  const cleanCaption = rawCaption.replace(/^Bhavinesh Bharathan Photography\s*-\s*/i, "");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox viewer"
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[2000] bg-[#060606]/96 backdrop-blur-md flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Close button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            onMouseEnter={() => setCursorVariant("button")}
            onMouseLeave={() => setCursorVariant("default")}
            className="lightbox-control fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] sm:top-6 sm:right-6 md:top-8 md:right-8 z-[2010] text-label text-stone hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355] flex items-center justify-center gap-2 min-w-[44px] h-11 px-3 bg-black/50 sm:bg-black/30 rounded-full backdrop-blur-sm border border-white/10 hover:border-[#8B7355]/60 cursor-pointer"
            aria-label="Close lightbox"
          >
            <span className="hidden md:inline text-[10px] tracking-[0.22em]">CLOSE</span>
            <span className="text-xl leading-none" aria-hidden="true">×</span>
          </button>

          {/* Counter */}
          <div
            aria-live="polite"
            className="fixed top-[max(1rem,env(safe-area-inset-top))] left-[max(1rem,env(safe-area-inset-left))] sm:top-6 sm:left-6 md:top-8 md:left-8 z-[2010] text-label text-[#e8e4df]/80 bg-black/50 sm:bg-black/30 px-3.5 py-2 rounded-full backdrop-blur-sm border border-white/10 text-[11px] font-mono tracking-[0.18em]"
          >
            {String(currentIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </div>

          {/* Navigation arrows */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => navigate(-1)}
                onMouseEnter={() => setCursorVariant("lightbox-left")}
                onMouseLeave={() => setCursorVariant("default")}
                className="lightbox-control fixed left-[max(0.5rem,env(safe-area-inset-left))] sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-[2010] w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center text-stone hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355] bg-black/50 sm:bg-black/30 rounded-full backdrop-blur-sm border border-white/10 hover:border-[#8B7355]/60 cursor-pointer"
                aria-label="Previous image"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => navigate(1)}
                onMouseEnter={() => setCursorVariant("lightbox-right")}
                onMouseLeave={() => setCursorVariant("default")}
                className="lightbox-control fixed right-[max(0.5rem,env(safe-area-inset-right))] sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-[2010] w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center text-stone hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8B7355] bg-black/50 sm:bg-black/30 rounded-full backdrop-blur-sm border border-white/10 hover:border-[#8B7355]/60 cursor-pointer"
                aria-label="Next image"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Image */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
              }}
              className="w-full h-full flex items-center justify-center px-3 pt-16 pb-20 sm:px-16 sm:pt-16 sm:pb-24 md:px-24 md:py-20 cursor-grab active:cursor-grabbing"
              onMouseEnter={() => setCursorVariant("drag")}
              onMouseLeave={() => setCursorVariant("default")}
              custom={direction}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              drag={images.length > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
            >
              <img
                src={currentImage?.src}
                alt={currentImage?.alt || ""}
                className="max-w-full max-h-full object-contain select-none shadow-2xl"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Photo Caption */}
          {cleanCaption && (
            <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-[2010] max-w-[88vw] sm:max-w-xl px-4 py-2 rounded-full bg-black/55 backdrop-blur-sm border border-white/10 text-center pointer-events-none">
              <p className="font-heading text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#e8e4df]/85 truncate">
                {cleanCaption}
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
