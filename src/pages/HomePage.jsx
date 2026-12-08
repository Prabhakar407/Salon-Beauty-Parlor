import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Clock,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PageTransition, useIsDesktop } from '../components/common/PageTransition';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { OurStorySection } from '../components/sections/OurStorySection';
import { SERVICES } from '../data/salonData';

const EASE = [0.22, 1, 0.36, 1];

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Unlock Your Radiance · Unisex Atelier',
    title: 'Experience Luxury Unisex Beauty & Grooming',
    description:
      'Begin your journey to radiant style with Lumière Atelier—a deep-emerald sanctuary crafted for women and men alike.',
    image: '/images/hero-lounge.webp',
    alt: 'Lumière Atelier deep forest green and gold luxury unisex salon lounge',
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
    alt: 'Master barber tailoring a men’s haircut in dark forest green lounge',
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
  const isDesktop = useIsDesktop();
  const currentSlide = HERO_SLIDES[slideIdx];

  const featuredServices = FEATURED_RITUALS.map((entry) => ({
    ...SERVICES.find((s) => s.id === entry.id),
    cardImage: entry.image,
  })).filter((s) => Boolean(s.id));

  const nextSlide = () => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length);
  const prevSlide = () => setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <PageTransition>
      {/* SECTION 1: Hero2.png-Inspired Full-Bleed Split Hero with Ken Burns Zoom */}
      <section className="relative bg-[#121212] border-b border-[#CFA75C]/25 overflow-hidden">
        <div className="relative min-h-[calc(100svh-72px)] lg:min-h-[100svh] min-[2048px]:min-h-[50svh] min-[2048px]:h-[50svh] flex items-center">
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
              <div className="absolute inset-0 bg-[#121212]/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#121212]/25 lg:via-[#062419]/50 lg:to-[#121212]/90" />
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Slider Controls */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero showcase"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#062419]/85 border border-[#CFA75C]/50 text-[#E8D09B] items-center justify-center hover:bg-[#CFA75C] hover:text-[#121212] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero showcase"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#062419]/85 border border-[#CFA75C]/50 text-[#E8D09B] items-center justify-center hover:bg-[#CFA75C] hover:text-[#121212] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Right Editorial Panel */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-12 min-[2048px]:py-6 flex justify-center lg:justify-end">
            <motion.div
              key={currentSlide.id + '-card'}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="w-full max-w-xl lg:max-w-none lg:w-[50%] text-center lg:text-left bg-transparent lg:bg-[#062419]/92 lg:backdrop-blur-md border-0 lg:border lg:border-[#CFA75C]/45 rounded-none lg:rounded-3xl p-2 sm:p-4 lg:p-10 min-[2048px]:p-8 shadow-none lg:shadow-[0_24px_60px_rgba(0,0,0,0.65)] space-y-4 sm:space-y-5"
            >
              <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#E8D09B] lg:text-[#CFA75C] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#CFA75C]" />
                <span>{currentSlide.eyebrow}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[48px] leading-[1.08] text-[#FAF7F2] lg:text-[#E8D09B] font-semibold lg:font-normal drop-shadow-sm lg:drop-shadow-none">
                {currentSlide.title}
              </h1>

              <p className="text-sm sm:text-base text-[#FAF7F2]/90 lg:text-[#EAE3D5]/80 leading-relaxed max-w-lg lg:max-w-xl mx-auto lg:mx-0">
                {currentSlide.description}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 lg:pt-1">
                <Link
                  to={currentSlide.ctaTo}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#CFA75C] text-[#121212] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#E8D09B] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E8D09B]/70 lg:border-[#CFA75C]/50 bg-[#121212]/45 lg:bg-transparent text-[#FAF7F2] lg:text-[#E8D09B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#173A2A] transition-all duration-300 hover:-translate-y-0.5"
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
                      slideIdx === idx ? 'w-8 bg-[#CFA75C]' : 'w-2.5 bg-[#173A2A] hover:bg-[#CFA75C]/50'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom-Left Floating "Book your Appointment Now!" Corner Tab */}
          <Link
            to="/book"
            className="group hidden md:inline-flex items-center gap-3 absolute bottom-0 left-0 z-20 bg-[#121212] border-t border-r border-[#CFA75C]/60 rounded-tr-[36px] px-6 py-3.5 shadow-2xl hover:bg-[#173A2A] transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#CFA75C] group-hover:rotate-12 transition-transform" />
            <div className="leading-tight">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#CFA75C]">
                Book your
              </span>
              <span className="font-serif italic text-lg text-[#E8D09B]">
                Appointment Now!
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* SECTION 2: Sanctuary Feature — Text First on Mobile, Clean Arched Photo */}
      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-10 lg:min-h-[100svh] min-[2048px]:min-h-[50svh] min-[2048px]:h-[50svh] min-[2048px]:py-6 flex items-center bg-[#121212]">
        <div className="atelier-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={isDesktop ? { opacity: 0, y: 20 } : { opacity: 1, y: 10, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: isDesktop ? 0.15 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
              transition={{ duration: isDesktop ? 1.0 : 0.26, ease: EASE }}
              className="order-1 lg:col-span-6 space-y-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#062419] border border-[#CFA75C]/40 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#CFA75C] font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Unisex Salon · Men’s Grooming, Hair & Skin</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl lg:text-[52px] 2xl:text-6xl font-normal tracking-tight text-[#E8D09B] leading-[1.08]">
                Quiet luxury for{' '}
                <span className="italic text-[#CFA75C]">luminous</span> hair, grooming,
                and ritual care.
              </h2>

              {/* Mobile / Tablet (< lg): Show Sanctuary Image right below heading */}
              <div className="lg:hidden space-y-3 py-1">
                <div className="rounded-t-[170px] rounded-b-3xl overflow-hidden border border-[#CFA75C]/45 shadow-[0_20px_50px_rgba(0,0,0,0.65)] aspect-[5/4.6] max-w-md mx-auto bg-[#062419]">
                  <img
                    src="/images/sanctuary-arch.webp"
                    alt="Emerald velvet lounge and lush botanical sanctuary"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="max-w-md mx-auto flex items-center gap-3 bg-[#062419] border border-[#CFA75C]/35 rounded-2xl px-4 py-2.5">
                  <Sparkles className="w-4 h-4 text-[#CFA75C] shrink-0" />
                  <p className="text-xs text-[#EAE3D5]/90 leading-snug">
                    <span className="text-[#E8D09B] font-semibold">Botanical Serum Bar:</span>{' '}
                    Cold-pressed argan, neroli &amp; rosemary oil blends.
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#EAE3D5]/80 max-w-xl leading-relaxed">
                Welcome to Lumière Atelier—a botanical unisex salon and beauty parlor where
                Parisian hair sculpting, bespoke men’s scissor tailoring & beard care,
                Gua Sha facials, and bridal artistry unfold at an unhurried pace.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 w-fit mx-auto lg:mx-0 lg:flex lg:flex-row lg:items-center lg:w-auto gap-3 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#CFA75C] text-[#121212] px-6 py-3 text-sm font-semibold hover:bg-[#E8D09B] transition-all duration-300 hover:-translate-y-0.5 shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve a Ritual</span>
                </Link>
                <Link
                  to="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#CFA75C]/50 bg-[#062419] text-[#E8D09B] px-6 py-3 text-sm font-medium hover:bg-[#173A2A] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Service Menu</span>
                  <ArrowRight className="w-4 h-4 text-[#CFA75C] transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-5 border-t border-[#173A2A] max-w-lg">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#E8D09B]">100%</p>
                  <p className="text-xs text-[#EAE3D5]/70 mt-0.5">Clean Botanicals</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#E8D09B]">4.9★</p>
                  <p className="text-xs text-[#EAE3D5]/70 mt-0.5">640+ Guest Reviews</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl text-[#E8D09B]">12+</p>
                  <p className="text-xs text-[#EAE3D5]/70 mt-0.5">Years of Craft</p>
                </div>
              </div>
            </motion.div>

            {/* Right Arched Image (lg+) */}
            <div className="hidden lg:block order-2 lg:col-span-6">
              <motion.div
                initial={isDesktop ? { opacity: 0, y: 24, scale: 0.97 } : false}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: isDesktop ? 1.05 : 0, ease: EASE }}
                className="rounded-t-[200px] rounded-b-3xl overflow-hidden border border-[#CFA75C]/45 shadow-[0_20px_50px_rgba(0,0,0,0.65)] aspect-[5/4.4] w-full max-w-xl min-[2048px]:max-w-lg min-[2048px]:max-h-[43svh] mx-auto bg-[#062419]"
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

      {/* SECTION 3: Signature Unisex & Men's Rituals Grid (No text over images) */}
      <section className="py-10 sm:py-14 lg:py-10 lg:min-h-[100svh] min-[2048px]:min-h-[50svh] min-[2048px]:h-[50svh] min-[2048px]:py-6 flex items-center bg-[#121212] border-t border-[#173A2A]">
        <div className="atelier-container">
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 16 } : { opacity: 1, y: 10, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: isDesktop ? 0.15 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
            transition={{ duration: isDesktop ? 1.1 : 0.26, ease: EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 sm:mb-8 min-[2048px]:mb-5"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#CFA75C] font-medium mb-1">
                Curated Menu
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E8D09B]">
                Signature Unisex &amp; Men’s Rituals
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#E8D09B] hover:text-[#CFA75C] transition-colors"
            >
              <span>View all 14 unisex rituals</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={isDesktop ? { opacity: 0, rotateX: 12, y: 24 } : { opacity: 1, y: 10, scale: 0.985 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: isDesktop ? 0.1 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
                transition={{ duration: isDesktop ? 1.15 : 0.26, delay: isDesktop ? idx * 0.14 : 0, ease: EASE }}
                whileHover={isDesktop ? { y: -6 } : undefined}
                style={isDesktop ? { transformPerspective: 900 } : undefined}
                className="group h-full flex flex-col rounded-3xl bg-[#062419] border border-[#173A2A] hover:border-[#CFA75C]/65 overflow-hidden hover:shadow-[0_24px_55px_rgba(207,167,92,0.2),0_18px_40px_rgba(0,0,0,0.7)] transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#121212]">
                  <img
                    src={service.cardImage}
                    alt={service.name}
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#EAE3D5]/70 mb-2">
                      <span className="rounded-full bg-[#121212] px-2.5 py-0.5 text-[10px] font-medium text-[#CFA75C] border border-[#CFA75C]/35">
                        {service.badge}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#CFA75C]" />
                        {service.duration}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="font-serif text-xl text-[#E8D09B] group-hover:text-[#CFA75C] transition-colors">
                        {service.name}
                      </h3>
                      <span className="font-semibold text-sm text-[#CFA75C] shrink-0">
                        ₹{service.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-[#EAE3D5]/75 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <Link
                    to={`/book?service=${service.id}`}
                    className="group/btn mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CFA75C] hover:text-[#E8D09B] transition-colors"
                  >
                    <span>Book Ritual</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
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
