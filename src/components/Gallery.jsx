import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryData, accentTokens } from '../data/data';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const items = galleryData.items;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FEF2F0] text-[#E05A47] border border-[#E05A47]/25 text-xs font-bold uppercase tracking-wider mb-3">
              {galleryData.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14213D]">
              {galleryData.title}
            </h2>
          </div>
          <p className="text-sm font-medium text-[#14213D]/60">
            {galleryData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] sm:auto-rows-[220px] gap-4 sm:gap-5">
          {items.map((item, idx) => {
            const token = accentTokens[item.accent] || accentTokens.coral;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open ${item.title} in fullscreen gallery`}
                className={`${item.span} relative rounded-3xl overflow-hidden cursor-pointer group border border-[#14213D]/10 shadow-sm text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E05A47]/40`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/85 via-[#14213D]/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${token.solid}`}
                >
                  {item.category}
                </span>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Keyboard Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} Gallery Viewer`}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#14213D]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-[#E05A47] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="w-full max-h-[72vh] object-contain bg-[#14213D]/5"
              />
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#14213D]">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-[#14213D]/60">
                    {activeItem.category} • Use ← / → keys or Esc
                  </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#14213D] text-white text-xs font-bold">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
