import React, { useEffect, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Leaf, Award } from 'lucide-react';
import { useIsDesktop } from '../common/PageTransition';

const EASE = 'easeInOut';

const REASONS = [
  {
    id: 'team',
    num: '01',
    title: 'Professional Team',
    text: 'Skilled unisex stylists, master barbers, and estheticians dedicated to architectural precision.',
    image: '/images/why-team.webp',
    alt: 'Stylist finishing glossy waves in front of backlit gold arch mirrors',
  },
  {
    id: 'hygiene',
    num: '02',
    title: 'Hygienic Sanctuary',
    text: 'Medical-grade tool sterilization, single-use prep, and fresh linens for every guest.',
    image: '/images/why-hygiene.webp',
    alt: 'Spotless deep forest green and fluted brass luxury salon studio',
  },
  {
    id: 'products',
    num: '03',
    title: 'Botanical Formulas',
    text: 'Clean, ammonia-free, sulfate-free, and dermatologist-tested botanical treatments.',
    image: '/images/why-products.webp',
    alt: 'Luxury botanical salon bottles on dark marble vanity beside gold arch mirror',
  },
  {
    id: 'satisfaction',
    num: '04',
    title: 'Bespoke Satisfaction',
    text: 'Tailored consultations for razor-sharp fades, silk blowouts, and luminous skin.',
    image: '/images/why-satisfaction.webp',
    alt: 'Happy salon guest enjoying finished glossy styling',
  },
];

const STANDARDS = [
  { icon: ShieldCheck, label: 'Autoclave Sterilized Tools' },
  { icon: Leaf, label: '100% Clean Botanicals' },
  { icon: Award, label: '4.9★ · 640+ Guest Reviews' },
];

export function WhyChooseUsSection() {
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const [order, setOrder] = useState([0, 1, 2, 3]);

  // Rotate the 2x2 cards clockwise every 7 seconds on laptop and larger screens
  useEffect(() => {
    if (!isDesktop || prefersReduced) {
      setOrder([0, 1, 2, 3]);
      return;
    }
    const timer = setInterval(() => {
      setOrder(([tl, tr, bl, br]) => [bl, tl, br, tr]);
    }, 7000);
    return () => clearInterval(timer);
  }, [isDesktop, prefersReduced]);

  const orderedReasons = order.map((idx) => REASONS[idx]);

  return (
    <section className="relative py-8 sm:py-10 lg:py-8 min-[2048px]:min-h-[50svh] min-[2048px]:py-6 flex items-center bg-[#2F3C35] border-y border-[#B5A486]/45 overflow-hidden">
      <div className="atelier-container">
        <div className="max-w-5xl xl:max-w-[1120px] min-[2048px]:max-w-[1680px] min-[2400px]:max-w-[1880px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 min-[2048px]:gap-16 min-[2400px]:gap-24 items-center">
          {/* Left Editorial Manifesto Column */}
          <motion.div
            initial={
              prefersReduced
                ? false
                : isDesktop
                ? { opacity: 0, y: 28 }
                : { opacity: 0.9, y: 14 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: prefersReduced ? 0 : isDesktop ? 0.6 : 0.3, ease: EASE }}
            className="lg:col-span-4 space-y-4 min-[2048px]:space-y-6"
          >
            <div>
              <p className="text-xs min-[2048px]:text-sm uppercase tracking-[0.26em] text-[#BCC2A8] font-medium mb-1.5">
                The Atelier Standard
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl min-[2048px]:text-6xl text-[#E8E7E2] leading-tight">
                Why Choose Us
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] min-[2048px]:text-base text-[#BCC2A8] leading-relaxed">
              Every detail of Lumière Atelier is calibrated for unhurried calm—combining
              surgical hygiene, pure botanicals, and master unisex craft.
            </p>

            {/* Equal-width text-hugging standard pills */}
            <div className="pt-2 border-t border-[#989F8F]/30">
              <div className="inline-flex flex-col gap-2.5 w-fit">
                {STANDARDS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="w-full flex items-center gap-3 rounded-xl bg-[#264233] border border-[#B5A486]/55 px-4 py-2.5"
                    >
                      <Icon className="w-4 h-4 min-[2048px]:w-5 min-[2048px]:h-5 text-[#B5A486] shrink-0" />
                      <span className="text-xs sm:text-sm min-[2048px]:text-base font-medium text-[#E8E7E2] whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right 2x2 Architectural Pillar Cards (Clockwise 7s rotation on lg+) */}
          <LayoutGroup id="why-choose-us-grid">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 min-[2048px]:gap-5">
              {orderedReasons.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout={isDesktop && !prefersReduced ? 'position' : false}
                  transition={{ layout: { duration: 0.75, ease: EASE } }}
                  className="h-full"
                >
                  <motion.article
                    initial={
                      prefersReduced
                        ? false
                        : isDesktop
                        ? { opacity: 0, y: 28 }
                        : { opacity: 0.9, y: 14 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: prefersReduced ? 0 : isDesktop ? 0.6 : 0.3,
                      delay: prefersReduced || !isDesktop ? 0 : idx * 0.08,
                      ease: EASE,
                    }}
                    whileHover={
                      isDesktop && !prefersReduced
                        ? { y: -4, transition: { duration: 0.25, ease: EASE } }
                        : undefined
                    }
                    className="group h-full rounded-2xl bg-[#264233] border border-[#B5A486]/60 hover:border-[#B5A486] overflow-hidden shadow-lg transition-colors duration-300 flex flex-col"
                  >
                    <div className="aspect-[16/8.5] w-full overflow-hidden bg-[#2B362E]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5 sm:p-4 space-y-1 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-xl min-[2048px]:text-2xl text-[#E8E7E2] group-hover:text-[#BCC2A8] transition-colors">
                          {item.title}
                        </h3>
                        <span className="font-serif text-sm font-semibold text-[#B5A486]">
                          {item.num}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] min-[2048px]:text-sm text-[#BCC2A8] leading-snug">
                        {item.text}
                      </p>
                    </div>
                  </motion.article>
                </motion.div>
              ))}
            </div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
