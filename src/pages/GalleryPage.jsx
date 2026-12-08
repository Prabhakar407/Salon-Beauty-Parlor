import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PageTransition, SilkReveal, useIsDesktop } from '../components/common/PageTransition';
import { SalonArtwork } from '../components/common/SalonArtwork';
import { GALLERY_ITEMS } from '../data/salonData';

const GALLERY_CATS = ['All', 'Hair', "Men's", 'Bridal', 'Skin', 'Nails', 'Space'];

export function GalleryPage() {
  const isDesktop = useIsDesktop();
  const [filter, setFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  return (
    <PageTransition>
      <section className="pt-7 pb-10 sm:pt-9 sm:pb-12 bg-[#E8E7E2]">
        <div className="atelier-container">
          <SilkReveal className="mb-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#264233] font-semibold mb-1">
              Visual Lookbook
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] xl:text-5xl lg:whitespace-nowrap text-[#2B362E]">
              Atelier Portfolio &amp; Sanctuary
            </h1>
          </SilkReveal>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {GALLERY_CATS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                    active ? 'text-[#E8E7E2] border-transparent' : 'text-[#1A1C17] bg-[#E8E7E2] border-[#B5A486]/60 hover:text-[#264233]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#264233] border border-[#B5A486]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Responsive Lookbook Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={isDesktop ? { opacity: 0, scale: 0.95 } : { opacity: 1, y: 10, scale: 0.985 }}
                  animate={isDesktop ? { opacity: 1, scale: 1 } : undefined}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  exit={isDesktop ? { opacity: 0, scale: 0.95 } : undefined}
                  transition={{ duration: isDesktop ? 0.35 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedIndex(idx)}
                  className="group text-left rounded-3xl overflow-hidden bg-[#264233] border border-[#B5A486]/70 hover:border-[#B5A486] shadow-[0_12px_28px_rgba(26,28,23,0.14)] hover:shadow-xl transition-all focus:outline-none flex flex-col"
                >
                  <div className="aspect-[4/3.4] w-full overflow-hidden bg-[#2F3C35]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <SalonArtwork
                        variant={item.artwork}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="rounded-full bg-[#2F3C35] border border-[#B5A486]/60 px-2.5 py-0.5 text-xs font-medium text-[#BCC2A8]">
                          {item.category}
                        </span>
                        <Maximize2 className="w-3.5 h-3.5 text-[#B5A486] opacity-80 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <h2 className="font-serif text-lg sm:text-xl text-[#E8E7E2] mb-0.5">{item.title}</h2>
                      <p className="text-xs sm:text-sm text-[#BCC2A8] leading-relaxed">{item.caption}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#1A1C17]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl bg-[#264233] border-2 border-[#B5A486] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#264233]/90 border border-[#B5A486] text-[#E8E7E2] flex items-center justify-center hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[4/3.5] w-full">
                {selectedItem.image ? (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <SalonArtwork variant={selectedItem.artwork} className="w-full h-full" />
                )}
              </div>

              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#BCC2A8] font-semibold">
                    {selectedItem.category}
                  </span>
                  <h3 className="font-serif text-2xl text-[#E8E7E2]">{selectedItem.title}</h3>
                  <p className="text-xs sm:text-sm text-[#BCC2A8] mt-1">{selectedItem.caption}</p>
                </div>

                {items.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="w-10 h-10 rounded-full border border-[#B5A486] bg-[#2F3C35] text-[#E8E7E2] flex items-center justify-center hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="w-10 h-10 rounded-full border border-[#B5A486] bg-[#2F3C35] text-[#E8E7E2] flex items-center justify-center hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
