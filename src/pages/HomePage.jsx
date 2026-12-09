import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PageTransition, useIsDesktop } from '../components/common/PageTransition';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { OurStorySection } from '../components/sections/OurStorySection';
import { SERVICES } from '../data/salonData';

const EASE = 'easeInOut';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Unlock Your Radiance · Unisex Atelier',
    title: 'Experience Luxury Unisex Beauty & Grooming',
    description:
      'Begin your journey to radiant style with Lumière Atelier—a forest-green botanical sanctuary crafted for women and men alike.',
    image: '/images/hero-lounge.webp',
    alt: 'Lumière Atelier forest green and soft gold luxury unisex salon lounge',
    ctaLabel: 'Contact Now',
    ctaTo: '/contact',
  },
  {
    id: 'slide-2',
    eyebrow: "Men's Barber & Grooming Lounge",
    title: 'Architectural Cuts, Shaves & Skin Detox',
    description:
      'Experience scissor-over-comb precision, warm eucalyptus straight-razor shaves, and charcoal cedar facials in quiet luxury.',
    image: '/images/ritual-mens-cut.webp',
    alt: 'Master barber tailoring a men’s haircut in forest green lounge',
    ctaLabel: "Explore Men's Menu",
    ctaTo: '/services?audience=men',
  },
  {
    id: 'slide-3',
    eyebrow: 'Hair Artistry & Bridal Sanctuary',
    title: 'Luminous Balayage & Silk Blowout Gloss',
    description:
      'Hand-painted sunlit color, camellia silk blowouts, and Rose Quartz Gua Sha facials designed for effortless movement.',
    image: '/images/why-team.webp',
    alt: 'Stylist finishing luminous wavy hair in front of backlit gold arch mirrors',
    ctaLabel: 'View Before & After',
    ctaTo: '/before-after',
  },
];

const FEATURED_RITUALS = [
  { id: 'silk-blowout', image: '/images/why-team.webp' },
  { id: 'mens-scissor-tailor', image: '/images/ritual-mens-cut.webp' },
  { id: 'gua-sha-facial', image: '/images/services/gua-sha-facial.webp' },
  { id: 'mens-beard-ritual', image: '/images/services/mens-beard-ritual.webp' },
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeRitualIdx, setActiveRitualIdx] = useState(0);
  const isDesktop = useIsDesktop();
  const currentSlide = HERO_SLIDES[slideIdx];

  const featuredServices = FEATURED_RITUALS.map((entry) => ({
    ...SERVICES.find((s) => s.id === entry.id),
    cardImage: entry.image,
  })).filter((s) => Boolean(s.id));

  const activeRitual = featuredServices[activeRitualIdx] || featuredServices[0];

  useEffect(() => {
    if (featuredServices.length <= 1) return;
    const timer = setInterval(() => {
      setActiveRitualIdx((prev) => (prev + 1) % featuredServices.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [activeRitualIdx, featuredServices.length]);

  const nextSlide = () => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length);
  const prevSlide = () => setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <PageTransition>
      {/* SECTION 1: Full-Bleed Split Hero with Ken Burns Zoom */}
      <section className="relative bg-[#2F3C35] border-b border-[#B5A486]/45 overflow-hidden">
        <div className="relative min-h-[calc(100svh-64px)] sm:min-h-[calc(100svh-72px)] lg:h-[calc(100svh-72px)] lg:min-h-[calc(100svh-72px)] 2xl:h-[calc(100svh-80px)] 2xl:min-h-[calc(100svh-80px)] min-[2048px]:min-h-[50svh] min-[2048px]:h-[50svh] flex items-center">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute inset-0"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.alt}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#2B362E]/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#1A1C17]/20 lg:via-[#2F3C35]/45 lg:to-[#264233]/90" />
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Slider Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero showcase"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#264233]/90 border border-[#B5A486] text-[#E8E7E2] items-center justify-center hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero showcase"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#264233]/90 border border-[#B5A486] text-[#E8E7E2] items-center justify-center hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Right Editorial Panel */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-12 min-[2048px]:py-6 flex justify-center lg:justify-end">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={currentSlide.id + '-card'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="w-full max-w-xl lg:max-w-none lg:w-[50%] text-center lg:text-left bg-transparent lg:bg-[#264233]/94 lg:backdrop-blur-md border-0 lg:border lg:border-[#B5A486]/70 rounded-none lg:rounded-3xl p-2 sm:p-4 lg:p-10 min-[2048px]:p-8 shadow-none lg:shadow-[0_24px_60px_rgba(26,28,23,0.45)] space-y-4 sm:space-y-5"
              >
                <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs uppercase tracking-[0.26em] text-[#BCC2A8] font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#B5A486]" />
                  <span>{currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[48px] min-[2048px]:text-[56px] leading-[1.08] text-[#E8E7E2] font-semibold lg:font-normal drop-shadow-sm lg:drop-shadow-none">
                  {currentSlide.title}
                </h1>

                <p className="text-sm sm:text-base min-[2048px]:text-lg text-[#E8E7E2]/90 lg:text-[#BCC2A8] leading-relaxed max-w-lg lg:max-w-xl mx-auto lg:mx-0">
                  {currentSlide.description}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 lg:pt-1">
                  <Link
                    to={currentSlide.ctaTo}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8E7E2] text-[#264233] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-[#BCC2A8] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#B5A486] bg-[#2F3C35]/60 lg:bg-transparent text-[#E8E7E2] px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-[#2F3C35] transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Browse Unisex Menu</span>
                  </Link>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-2 pt-2 lg:pt-1">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        slideIdx === idx ? 'w-8 bg-[#B5A486]' : 'w-2.5 bg-[#989F8F]/45 hover:bg-[#B5A486]/70'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom-Left Floating "Book your Appointment Now!" Corner Tab */}
          <Link
            to="/book"
            className="group hidden md:inline-flex items-center gap-3 absolute bottom-0 left-0 z-20 bg-[#264233] border-t border-r border-[#B5A486] rounded-tr-[36px] px-6 py-3.5 shadow-2xl hover:bg-[#2F3C35] transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#BCC2A8] group-hover:rotate-12 transition-transform" />
            <div className="leading-tight">
              <span className="block text-xs uppercase tracking-[0.18em] text-[#BCC2A8]">
                Book your
              </span>
              <span className="font-serif italic text-lg text-[#E8E7E2]">
                Appointment Now!
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* SECTION 2: Sanctuary Feature — Warm Ivory Backdrop */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-10 lg:min-h-[100svh] min-[2048px]:min-h-[50svh] min-[2048px]:h-[50svh] min-[2048px]:py-6 flex items-center bg-[#E8E7E2]">
        <div className="atelier-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={isDesktop ? { opacity: 0, y: 28 } : { opacity: 0.9, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: isDesktop ? 0.6 : 0.3, ease: EASE }}
              className="order-1 lg:col-span-6 space-y-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#264233] border border-[#B5A486] px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#BCC2A8] font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#B5A486]" />
                <span>Unisex Salon · Men’s Grooming, Hair & Skin</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] 2xl:text-6xl font-normal tracking-tight text-[#2B362E] leading-[1.08]">
                Quiet luxury for{' '}
                <span className="italic text-[#264233]">luminous</span> hair, grooming,
                and ritual care.
              </h2>

              {/* Mobile / Tablet (< lg): Show Sanctuary Image right below heading */}
              <div className="lg:hidden space-y-3 py-1">
                <div className="rounded-t-[170px] rounded-b-3xl overflow-hidden border-2 border-[#B5A486] shadow-[0_20px_50px_rgba(26,28,23,0.18)] aspect-[5/4.6] max-w-md mx-auto bg-[#264233]">
                  <img
                    src="/images/sanctuary-arch.webp"
                    alt="Emerald velvet lounge and lush botanical sanctuary"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="max-w-md mx-auto flex items-center gap-3 bg-[#264233] border border-[#B5A486] rounded-2xl px-4 py-2.5">
                  <Sparkles className="w-4 h-4 text-[#BCC2A8] shrink-0" />
                  <p className="text-xs text-[#BCC2A8] leading-snug">
                    <span className="text-[#E8E7E2] font-semibold">Botanical Serum Bar:</span>{' '}
                    Cold-pressed argan, neroli &amp; rosemary oil blends.
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#1A1C17]/80 max-w-xl leading-relaxed">
                Welcome to Lumière Atelier—a botanical unisex salon and beauty parlor where
                Parisian hair sculpting, bespoke men’s scissor tailoring & beard care,
                Gua Sha facials, and bridal artistry unfold at an unhurried pace.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 w-fit mx-auto lg:mx-0 lg:flex lg:flex-row lg:items-center lg:w-auto gap-3 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#264233] text-[#E8E7E2] px-6 py-3 text-sm font-semibold hover:bg-[#2F3C35] transition-all duration-300 hover:-translate-y-0.5 shadow-md"
                >
                  <Calendar className="w-4 h-4 text-[#BCC2A8]" />
                  <span>Reserve a Ritual</span>
                </Link>
                <Link
                  to="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#B5A486] bg-[#E8E7E2] text-[#2B362E] px-6 py-3 text-sm font-medium hover:bg-[#264233] hover:text-[#E8E7E2] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Service Menu</span>
                  <ArrowRight className="w-4 h-4 text-[#264233] group-hover:text-[#BCC2A8] transition-all duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-5 border-t border-[#B5A486]/45 max-w-lg">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#2B362E]">100%</p>
                  <p className="text-xs text-[#1A1C17]/75 mt-0.5">Clean Botanicals</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#2B362E]">4.9★</p>
                  <p className="text-xs text-[#1A1C17]/75 mt-0.5">640+ Guest Reviews</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#2B362E]">12+</p>
                  <p className="text-xs text-[#1A1C17]/75 mt-0.5">Years of Craft</p>
                </div>
              </div>
            </motion.div>

            {/* Right Arched Image (lg+) */}
            <div className="hidden lg:block order-2 lg:col-span-6">
              <motion.div
                initial={isDesktop ? { opacity: 0, y: 28 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: isDesktop ? 0.6 : 0, delay: isDesktop ? 0.1 : 0, ease: EASE }}
                className="rounded-t-[200px] rounded-b-3xl overflow-hidden border-2 border-[#B5A486] shadow-[0_20px_50px_rgba(26,28,23,0.18)] aspect-[5/4.4] w-full max-w-xl min-[2048px]:max-w-lg min-[2048px]:max-h-[43svh] mx-auto bg-[#264233]"
              >
                <img
                  src="/images/sanctuary-arch.webp"
                  alt="Emerald velvet lounge and lush botanical sanctuary"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Signature Unisex & Men's Rituals — Interactive Menu Index + Live Showcase Stage */}
      <section className="py-7 sm:py-9 lg:py-8 lg:min-h-[100svh] min-[2048px]:min-h-0 min-[2048px]:py-10 lg:flex lg:items-center bg-[#E8E7E2] border-y border-[#B5A486]/45">
        <div className="atelier-container">
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 28 } : { opacity: 0.9, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: isDesktop ? 0.6 : 0.3, ease: EASE }}
            className="max-w-5xl xl:max-w-[1120px] min-[2048px]:max-w-[1680px] min-[2400px]:max-w-[1880px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4 sm:mb-5 min-[2048px]:mb-8 pb-3.5 border-b border-[#B5A486]/45"
          >
            <div>
              <p className="text-xs min-[2048px]:text-sm uppercase tracking-[0.22em] text-[#264233] font-semibold mb-0.5">
                Curated Menu
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] min-[2048px]:text-5xl text-[#2B362E]">
                Signature Unisex &amp; Men’s Rituals
              </h2>
            </div>
            <Link
              to="/services"
              className="group self-start md:self-auto shrink-0 inline-flex items-center gap-2 rounded-full border border-[#B5A486] bg-[#264233] px-4 py-2 min-[2048px]:px-6 min-[2048px]:py-2.5 text-xs min-[2048px]:text-sm uppercase tracking-[0.16em] font-semibold text-[#E8E7E2] hover:bg-[#2F3C35] transition-all duration-300"
            >
              <span>View all 14 unisex rituals</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#BCC2A8] transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>

          <div className="max-w-5xl xl:max-w-[1120px] min-[2048px]:max-w-[1680px] min-[2400px]:max-w-[1880px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 min-[2048px]:gap-14 min-[2400px]:gap-20 items-start">
            {/* Left Column: 4 Compact Interactive Numbered Ritual Planks (Two-Layer Transition) */}
            <div className="lg:col-span-7 flex flex-col gap-2.5 min-[2048px]:gap-4">
              {featuredServices.map((service, idx) => {
                const isActive = idx === activeRitualIdx;
                return (
                  <motion.div
                    key={service.id}
                    initial={isDesktop ? { opacity: 0, y: 28 } : { opacity: 0.9, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: isDesktop ? 0.6 : 0.3,
                      delay: isDesktop ? idx * 0.08 : 0,
                      ease: EASE,
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => setActiveRitualIdx(idx)}
                      whileHover={isDesktop ? { x: 4, transition: { duration: 0.2, ease: EASE } } : undefined}
                      className={`w-full text-left rounded-2xl p-2.5 sm:p-3 min-[2048px]:p-4 border transition-[background-color,border-color,box-shadow,color] duration-300 flex items-center gap-3 sm:gap-3.5 min-[2048px]:gap-5 ${
                        isActive
                          ? 'bg-[#264233] border-[#B5A486] shadow-[0_12px_28px_rgba(26,28,23,0.18)]'
                          : 'bg-[#E8E7E2] border-[#B5A486]/60 hover:border-[#264233] hover:bg-[#BCC2A8]/25'
                      }`}
                    >
                      <span
                        className={`font-serif text-lg sm:text-xl min-[2048px]:text-2xl font-semibold w-6 shrink-0 ${
                          isActive ? 'text-[#BCC2A8]' : 'text-[#264233]/65'
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <div className="w-14 h-14 sm:w-16 sm:h-16 min-[2048px]:w-20 min-[2048px]:h-20 rounded-xl overflow-hidden border border-[#B5A486]/60 bg-[#264233] shrink-0">
                        <img
                          src={service.cardImage}
                          alt={service.name}
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center flex-nowrap whitespace-nowrap gap-1.5 sm:gap-2 text-xs min-[2048px]:text-sm uppercase tracking-wider mb-0.5 overflow-hidden">
                          <span className={`truncate ${isActive ? 'text-[#BCC2A8] font-semibold' : 'text-[#264233] font-semibold'}`}>
                            {service.badge}
                          </span>
                          <span className={isActive ? 'text-[#989F8F] shrink-0' : 'text-[#1A1C17]/40 shrink-0'}>·</span>
                          <span className={`inline-flex items-center gap-1 shrink-0 ${isActive ? 'text-[#BCC2A8]' : 'text-[#1A1C17]/80'}`}>
                            <Clock className={`w-3 h-3 ${isActive ? 'text-[#B5A486]' : 'text-[#264233]'}`} />
                            {service.duration}
                          </span>
                        </div>
                        <h3 className={`font-serif text-lg sm:text-xl min-[2048px]:text-2xl font-semibold leading-snug truncate ${isActive ? 'text-[#E8E7E2]' : 'text-[#1A1C17]'}`}>
                          {service.name}
                        </h3>
                        <p className={`text-xs sm:text-sm min-[2048px]:text-base line-clamp-1 ${isActive ? 'text-[#BCC2A8]/90' : 'text-[#1A1C17]/80'}`}>
                          {service.description}
                        </p>
                      </div>

                      <div className="text-right shrink-0 pl-2">
                        <span className={`font-serif text-base sm:text-lg min-[2048px]:text-2xl font-semibold block ${isActive ? 'text-[#E8E7E2]' : 'text-[#264233]'}`}>
                          ₹{service.price.toLocaleString('en-IN')}
                        </span>
                        <span
                          className={`text-xs uppercase tracking-wider ${
                            isActive ? 'text-[#BCC2A8]' : 'text-[#1A1C17]/65'
                          }`}
                        >
                          {isActive ? 'Selected' : 'Inspect'}
                        </span>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Column: Compact Live Framed Showcase Stage (Outer entrance + Inner swap transition) */}
            {activeRitual && (
              <motion.div
                initial={isDesktop ? { opacity: 0, y: 28 } : { opacity: 0.9, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: isDesktop ? 0.6 : 0.3, delay: isDesktop ? 0.12 : 0, ease: EASE }}
                className="lg:col-span-5 rounded-3xl bg-[#264233] border-2 border-[#B5A486] overflow-hidden shadow-[0_20px_50px_rgba(26,28,23,0.22)] flex flex-col"
              >
                <div className="relative h-44 sm:h-52 lg:h-48 min-[2048px]:h-64 w-full overflow-hidden bg-[#2F3C35]">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.img
                      key={activeRitual.id}
                      src={activeRitual.cardImage}
                      alt={activeRitual.name}
                      decoding="async"
                      initial={{ opacity: 0, scale: isDesktop ? 1.04 : 1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: isDesktop ? 0.45 : 0.2, ease: EASE }}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>

                <div className="p-4 sm:p-5 min-[2048px]:p-6 flex flex-col gap-3 min-[2048px]:gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#2F3C35] border border-[#B5A486]/60 px-3 py-0.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#BCC2A8]">
                        {activeRitual.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#BCC2A8]">
                        <Clock className="w-3.5 h-3.5 text-[#B5A486]" />
                        {activeRitual.duration}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-xl sm:text-2xl min-[2048px]:text-3xl text-[#E8E7E2] leading-tight">
                        {activeRitual.name}
                      </h3>
                      <span className="font-serif text-xl sm:text-2xl min-[2048px]:text-3xl font-semibold text-[#BCC2A8] shrink-0">
                        ₹{activeRitual.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm min-[2048px]:text-base text-[#BCC2A8] leading-relaxed">
                      {activeRitual.description}
                    </p>

                    {activeRitual.highlights && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {activeRitual.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="inline-flex items-center gap-1 rounded-full bg-[#2F3C35] border border-[#B5A486]/45 px-2.5 py-0.5 text-xs text-[#BCC2A8]"
                          >
                            <Check className="w-3 h-3 text-[#B5A486] shrink-0" />
                            <span>{highlight}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#989F8F]/25">
                    <Link
                      to={`/book?service=${activeRitual.id}`}
                      className="group/btn inline-flex items-center gap-2 rounded-lg bg-[#E8E7E2] text-[#264233] hover:bg-[#BCC2A8] px-4 py-2 min-[2048px]:px-5 min-[2048px]:py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300"
                    >
                      <span>Reserve This Ritual</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                    <Link
                      to="/services"
                      className="text-xs sm:text-sm uppercase tracking-wider text-[#BCC2A8] hover:text-[#E8E7E2] font-medium transition-colors"
                    >
                      Explore Full Menu →
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: Why Choose Us */}
      <WhyChooseUsSection />

      {/* SECTION 5: Our Story */}
      <OurStorySection />
    </PageTransition>
  );
}
