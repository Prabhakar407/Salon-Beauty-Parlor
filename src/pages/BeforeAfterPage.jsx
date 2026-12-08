import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveHorizontal, Clock, Sparkles, ArrowRight, User } from 'lucide-react';
import { PageTransition, SilkReveal, useIsDesktop } from '../components/common/PageTransition';
import { SalonArtwork } from '../components/common/SalonArtwork';
import { BEFORE_AFTER_TRANSFORMATIONS } from '../data/salonData';

const BA_CATEGORIES = ['All', "Women's Hair", "Men's Grooming", 'Hair Grooming', 'Skin & Facial', 'Bridal'];

function ComparisonSlider({ beforeArt, afterArt, title }) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef(null);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, Math.round(pct))));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        updateFromClientX(e.clientX);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1 || e.pointerType === 'touch') {
          updateFromClientX(e.clientX);
        }
      }}
      className="relative aspect-[4/4.2] w-full overflow-hidden select-none cursor-ew-resize touch-pan-y bg-[#121212]"
    >
      <div className="absolute inset-0">
        <SalonArtwork variant={afterArt} className="w-full h-full" />
      </div>

      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <SalonArtwork variant={beforeArt} className="w-full h-full" />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#121212]/85 backdrop-blur-sm text-[#EAE3D5] border border-[#CFA75C]/35 px-3 py-1 text-[11px] font-medium tracking-wide">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#062419]/90 backdrop-blur-sm text-[#E8D09B] border border-[#CFA75C]/60 px-3 py-1 text-[11px] font-semibold tracking-wide">
        After
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#CFA75C] shadow-[0_0_14px_rgba(207,167,92,0.5)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#062419] border-2 border-[#CFA75C] shadow-lg flex items-center justify-center text-[#E8D09B]">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Before and after comparison slider for ${title}`}
        className="sr-only"
      />
    </div>
  );
}

export function BeforeAfterPage() {
  const isDesktop = useIsDesktop();
  const [activeCat, setActiveCat] = useState('All');

  const items =
    activeCat === 'All'
      ? BEFORE_AFTER_TRANSFORMATIONS
      : BEFORE_AFTER_TRANSFORMATIONS.filter((item) => item.category === activeCat);

  return (
    <PageTransition>
      <section className="py-8 sm:py-10 lg:py-12 bg-[#121212]">
        <div className="atelier-container">
          <SilkReveal className="max-w-3xl mb-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#E8D09B]">
              Before &amp; After Atelier Studies
            </h1>
          </SilkReveal>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-7 pb-4 border-b border-[#173A2A]">
            {BA_CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    active ? 'text-[#E8D09B]' : 'text-[#EAE3D5]/75 bg-[#062419]/70 hover:text-[#E8D09B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ba-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#173A2A] border border-[#CFA75C]/55"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Transformations Grid */}
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 min-[2048px]:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={isDesktop ? { opacity: 0, y: 16 } : { opacity: 1, y: 10, scale: 0.985 }}
                  animate={isDesktop ? { opacity: 1, y: 0 } : undefined}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  exit={isDesktop ? { opacity: 0, scale: 0.96 } : undefined}
                  transition={{ duration: isDesktop ? 0.35 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[#062419] border border-[#173A2A] hover:border-[#CFA75C]/50 overflow-hidden shadow-lg transition-all grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 min-[2048px]:col-span-6 aspect-[4/4.8] sm:aspect-auto sm:h-full overflow-hidden bg-[#062419]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <ComparisonSlider
                        beforeArt={item.beforeArt}
                        afterArt={item.afterArt}
                        title={item.title}
                      />
                    )}
                  </div>

                  <div className="sm:col-span-7 min-[2048px]:col-span-6 p-4 sm:p-5 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#EAE3D5]/70 mb-1.5">
                        <span className="rounded-full bg-[#173A2A] border border-[#CFA75C]/35 text-[#E8D09B] px-2.5 py-0.5 font-semibold">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#CFA75C]" />
                            {item.duration}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <User className="w-3 h-3 text-[#CFA75C]" />
                            {item.stylistName}
                          </span>
                        </div>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl text-[#E8D09B] mb-2.5 leading-snug">
                        {item.title}
                      </h2>

                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <div className="rounded-xl bg-[#121212]/80 border border-[#173A2A] px-3 py-2">
                          <span className="uppercase tracking-wider text-[10px] font-semibold text-[#CFA75C] mr-1.5">
                            Before:
                          </span>
                          <span className="text-[#EAE3D5]/80 leading-snug">{item.beforeNote}</span>
                        </div>
                        <div className="rounded-xl bg-[#173A2A]/75 border border-[#CFA75C]/35 px-3 py-2">
                          <span className="uppercase tracking-wider text-[10px] font-semibold text-[#E8D09B] mr-1.5">
                            After:
                          </span>
                          <span className="text-[#EAE3D5]/95 leading-snug">{item.afterNote}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {item.techniques.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1 rounded-full border border-[#CFA75C]/25 bg-[#121212]/50 px-2.5 py-0.5 text-[10px] text-[#E8D09B]"
                          >
                            <Sparkles className="w-2.5 h-2.5 text-[#CFA75C]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/book?service=${item.serviceId}&stylist=${item.stylistId}`}
                      className="group self-start w-fit inline-flex items-center justify-center gap-2 rounded-lg bg-[#CFA75C] text-[#121212] px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#E8D09B] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Book This Transformation</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
