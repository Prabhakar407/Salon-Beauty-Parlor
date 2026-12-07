import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

const REASONS = [
  {
    id: 'team',
    title: 'Professional Team',
    text: 'Our skilled unisex stylists, master barbers, and estheticians are passionate about precision craft.',
    image: '/images/why-team.jpg',
    alt: 'Stylist finishing glossy waves in front of backlit gold arch mirrors',
    layout: 'image-top',
    radiusClass: 'rounded-tl-[64px] rounded-tr-2xl rounded-b-2xl',
    waveDelay: 1.25,
  },
  {
    id: 'hygiene',
    title: 'Hygienic Place',
    text: 'Cleanliness and hygiene are non-negotiable—medical-grade tool sterilization and fresh linens for every guest.',
    image: '/images/why-hygiene.jpg',
    alt: 'Spotless deep forest green and fluted brass luxury salon studio',
    layout: 'text-top',
    radiusClass: 'rounded-2xl',
    waveDelay: 1.45,
  },
  {
    id: 'products',
    title: 'Premium Products',
    text: 'We exclusively use clean, botanical, ammonia-free, and dermatologist-tested formulations.',
    image: '/images/why-products.jpg',
    alt: 'Luxury botanical salon bottles on dark marble vanity beside gold arch mirror',
    layout: 'image-top',
    radiusClass: 'rounded-2xl',
    waveDelay: 1.65,
  },
  {
    id: 'satisfaction',
    title: 'Customer Satisfaction',
    text: 'Our goal is to exceed your expectations—whether for a razor-sharp fade, silk blowout, or facial glow.',
    image: '/images/why-satisfaction.jpg',
    alt: 'Happy salon guest enjoying finished glossy styling',
    layout: 'text-top',
    radiusClass: 'rounded-br-[64px] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl',
    waveDelay: 1.85,
  },
];

const WAVE_PATH =
  'M -40 150 C 140 150, 210 75, 340 105 C 470 135, 510 240, 645 205 C 780 170, 770 30, 880 55 C 990 80, 1045 205, 1240 155';

export function WhyChooseUsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative py-12 sm:py-16 lg:py-10 lg:min-h-[calc(100svh-72px)] flex items-center bg-[#062419] border-y border-[#CFA75C]/25 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="text-center max-w-xl mx-auto mb-8 sm:mb-10"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#CFA75C] font-medium mb-1.5">
            The Atelier Standard
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E8D09B] mb-2">
            Why Choose Us
          </h2>
          <p className="text-sm text-[#EAE3D5]/75 leading-relaxed">
            We offer a complete unisex experience designed around your comfort,
            care, and satisfaction.
          </p>
        </motion.div>

        {/* Staggered 4-Column Mosaic Synchronized with Traveling Wave Line */}
        <div className="relative">
          {/* Flowing S-Curve Wave Ribbon (Soft Gold Halo + Crisp Metallic Stroke) */}
          <svg
            viewBox="0 0 1200 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="hidden lg:block pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-64 z-0"
            aria-hidden="true"
          >
            {/* Soft champagne ambient glow */}
            <motion.path
              d={WAVE_PATH}
              stroke="#E8D09B"
              strokeOpacity="0.16"
              strokeWidth="8"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0.2 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
            {/* Crisp metallic gold wave */}
            <motion.path
              d={WAVE_PATH}
              stroke="#CFA75C"
              strokeOpacity="0.55"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {REASONS.map((item, idx) => {
              const isImageTop = item.layout === 'image-top';

              const imageBlock = (
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                  transition={{
                    duration: 4.4 + idx * 0.35,
                    delay: idx * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                  className={`overflow-hidden border border-[#CFA75C]/40 bg-[#121212] shadow-[0_14px_32px_rgba(0,0,0,0.45)] aspect-[4/3] ${item.radiusClass}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </motion.div>
              );

              const textBlock = (
                <div className="rounded-2xl bg-[#173A2A]/65 backdrop-blur-sm border border-[#CFA75C]/25 p-4 sm:p-5 hover:border-[#CFA75C]/60 transition-colors">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#E8D09B] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EAE3D5]/80 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );

              return (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          y: isImageTop ? 34 : -34,
                          scale: 0.94,
                        }
                  }
                  whileInView={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: [0, 0.85, 1],
                          y: isImageTop ? [34, -8, 0] : [-34, 8, 0],
                          scale: [0.94, 1.02, 1],
                        }
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.9,
                    delay: item.waveDelay,
                    times: [0, 0.65, 1],
                    ease: EASE,
                  }}
                  className={`h-full flex flex-col justify-between gap-4 ${
                    item.layout === 'text-top' ? 'lg:pt-5' : ''
                  }`}
                >
                  {isImageTop ? (
                    <>
                      {imageBlock}
                      {textBlock}
                    </>
                  ) : (
                    <>
                      {textBlock}
                      {imageBlock}
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
