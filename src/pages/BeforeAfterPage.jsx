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
      className="relative aspect-[4/4.2] w-full overflow-hidden select-none cursor-ew-resize touch-pan-y bg-[#2F3C35]"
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

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#2F3C35]/90 backdrop-blur-sm text-[#E8E7E2] border border-[#B5A486]/60 px-3 py-1 text-[11px] font-medium tracking-wide">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#264233]/95 backdrop-blur-sm text-[#E8E7E2] border border-[#B5A486] px-3 py-1 text-[11px] font-semibold tracking-wide">
        After
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#B5A486] shadow-[0_0_14px_rgba(181,164,134,0.6)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#264233] border-2 border-[#B5A486] shadow-lg flex items-center justify-center text-[#E8E7E2]">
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
      <section className="py-8 sm:py-10 lg:pt-5 lg:pb-10 bg-[#E8E7E2]">
        <div className="atelier-container">
          <SilkReveal className="max-w-3xl mb-6 lg:mb-3">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2B362E]">
              Before &amp; After Atelier Studies
            </h1>
          </SilkReveal>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-7 lg:mb-4 pb-4 lg:pb-2.5 border-b border-[#B5A486]/45">
            {BA_CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                    active ? 'text-[#E8E7E2] border-transparent' : 'text-[#1A1C17] bg-[#E8E7E2] border-[#B5A486]/60 hover:text-[#264233]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ba-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#264233] border border-[#B5A486]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Transformations Grid */}
          <motion.div layout className="w-full sm:w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 min-[2048px]:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  exit={isDesktop ? { opacity: 0, scale: 0.96 } : undefined}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                >
                  <motion.article
                    initial={isDesktop ? { opacity: 0, y: 24 } : { opacity: 1, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={isDesktop ? { y: -4, transition: { duration: 0.22, ease: 'easeInOut' } } : undefined}
                    transition={{
                      duration: isDesktop ? 0.55 : 0.26,
                      delay: isDesktop ? idx * 0.08 : 0,
                      ease: 'easeInOut',
                    }}
                    className="h-full rounded-3xl bg-[#264233] border border-[#B5A486]/75 hover:border-[#B5A486] overflow-hidden shadow-[0_14px_34px_rgba(26,28,23,0.14)] transition-colors grid grid-cols-1 sm:grid-cols-12"
                  >
                  <div className="sm:col-span-5 min-[2048px]:col-span-6 aspect-[4/4.8] sm:aspect-auto sm:h-full overflow-hidden bg-[#2F3C35]">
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
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#BCC2A8] mb-1.5">
                        <span className="rounded-full bg-[#2F3C35] border border-[#B5A486]/60 text-[#E8E7E2] px-2.5 py-0.5 font-semibold">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#B5A486]" />
                            {item.duration}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-[#B5A486]" />
                            {item.stylistName}
                          </span>
                        </div>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl text-[#E8E7E2] mb-2.5 leading-snug">
                        {item.title}
                      </h2>

                      <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm">
                        <div className="rounded-xl bg-[#2F3C35] border border-[#989F8F]/35 px-3 py-2">
                          <span className="uppercase tracking-wider text-xs font-semibold text-[#B5A486] mr-1.5">
                            Before:
                          </span>
                          <span className="text-[#BCC2A8] leading-snug">{item.beforeNote}</span>
                        </div>
                        <div className="rounded-xl bg-[#2B362E] border border-[#B5A486]/55 px-3 py-2">
                          <span className="uppercase tracking-wider text-xs font-semibold text-[#E8E7E2] mr-1.5">
                            After:
                          </span>
                          <span className="text-[#E8E7E2] leading-snug">{item.afterNote}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {item.techniques.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1 rounded-full border border-[#B5A486]/45 bg-[#2F3C35] px-2.5 py-0.5 text-xs text-[#BCC2A8]"
                          >
                            <Sparkles className="w-3 h-3 text-[#B5A486]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/book?service=${item.serviceId}&stylist=${item.stylistId}`}
                      className="group self-start w-fit inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8E7E2] border border-[#B5A486] text-[#264233] px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-[#BCC2A8] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Book This Transformation</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                  </motion.article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
