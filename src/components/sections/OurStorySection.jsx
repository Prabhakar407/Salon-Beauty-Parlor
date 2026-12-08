import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useIsDesktop } from '../common/PageTransition';

const EASE = 'easeInOut';

function AnimatedCounter({ target, suffix = '+' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="inline-flex items-baseline justify-center">
      <span>{val}</span>
      <span className="text-[#BCC2A8] text-xl sm:text-2xl min-[2048px]:text-3xl ml-0.5">{suffix}</span>
    </span>
  );
}

export function OurStorySection() {
  const isDesktop = useIsDesktop();

  return (
    <section className="relative py-10 sm:py-12 lg:py-10 lg:min-h-[100svh] min-[2048px]:min-h-0 min-[2048px]:py-14 flex items-center bg-[#E8E7E2] overflow-hidden">
      <div className="atelier-container">
        <div className="max-w-5xl xl:max-w-[1120px] min-[2048px]:max-w-[1680px] min-[2400px]:max-w-[1880px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 min-[2048px]:gap-16 min-[2400px]:gap-24 items-center">
          {/* Left Narrative + Compact Milestone Ribbon (Always First on Mobile) */}
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 20 } : { opacity: 1, y: 10, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: isDesktop ? 0.15 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
            transition={{ duration: isDesktop ? 0.85 : 0.26, ease: EASE }}
            className="lg:col-span-6 space-y-3 sm:space-y-3.5 min-[2048px]:space-y-5"
          >
            <div>
              <p className="text-xs min-[2048px]:text-sm uppercase tracking-[0.24em] text-[#264233] font-semibold mb-1">
                Heritage &amp; Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl min-[2048px]:text-6xl text-[#2B362E] mb-2.5">
                Our Story
              </h2>

              {/* Mobile / Tablet (< lg): Show Studio Mirror Hall image right below "Our Story" */}
              <div className="lg:hidden my-3">
                <div className="overflow-hidden rounded-t-[130px] rounded-b-3xl border-2 border-[#B5A486] bg-[#264233] shadow-[0_20px_50px_rgba(26,28,23,0.16)] aspect-[4/3] max-w-md mx-auto">
                  <img
                    src="/images/story-mirrors.webp"
                    alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <p className="text-sm sm:text-base min-[2048px]:text-lg text-[#1A1C17]/85 leading-relaxed">
                At Lumière Atelier, we believe beauty and grooming are more than skin deep—they
                are an expression of who you are. Founded in 2014, our sanctuary brings together
                women’s hair artistry, bespoke men’s barber tailoring, and botanical skin rituals
                under one calm roof.
              </p>
            </div>

            {/* Integrated Milestone Ribbon with compact height */}
            <div className="grid grid-cols-3 rounded-2xl bg-[#264233] border border-[#B5A486] py-1.5 px-2 min-[2048px]:py-2 shadow-md">
              <div className="text-center px-2">
                <p className="font-serif text-xl sm:text-2xl min-[2048px]:text-3xl text-[#E8E7E2] leading-none">
                  <AnimatedCounter target={20} suffix="K+" />
                </p>
                <p className="text-xs min-[2048px]:text-sm text-[#BCC2A8] mt-0.5">Happy Guests</p>
              </div>
              <div className="text-center px-2 border-x border-[#989F8F]/30">
                <p className="font-serif text-xl sm:text-2xl min-[2048px]:text-3xl text-[#E8E7E2] leading-none">
                  <AnimatedCounter target={12} suffix="+" />
                </p>
                <p className="text-xs min-[2048px]:text-sm text-[#BCC2A8] mt-0.5">Years Craft</p>
              </div>
              <div className="text-center px-2">
                <p className="font-serif text-xl sm:text-2xl min-[2048px]:text-3xl text-[#E8E7E2] leading-none">
                  <AnimatedCounter target={100} suffix="%" />
                </p>
                <p className="text-xs min-[2048px]:text-sm text-[#BCC2A8] mt-0.5">Botanical</p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#264233] border border-[#B5A486] text-[#E8E7E2] hover:bg-[#2F3C35] px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Discover Our Team &amp; Ethos</span>
                <ArrowRight className="w-4 h-4 text-[#BCC2A8] transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Architectural Asymmetric Photo Trio (lg+) */}
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 20 } : { opacity: 1, y: 10, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: isDesktop ? 0.1 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
            transition={{ duration: isDesktop ? 0.9 : 0.26, ease: EASE }}
            className="hidden lg:grid lg:col-span-6 grid-cols-12 gap-4 min-[2048px]:gap-6 items-center"
          >
            <div className="col-span-7 overflow-hidden rounded-t-[140px] rounded-b-3xl border-2 border-[#B5A486] bg-[#264233] shadow-[0_20px_50px_rgba(26,28,23,0.16)] aspect-[4/4.6]">
              <img
                src="/images/story-mirrors.webp"
                alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="col-span-5 space-y-4 min-[2048px]:space-y-6">
              <div className="overflow-hidden rounded-2xl border-2 border-[#B5A486]/80 bg-[#2F3C35] aspect-[4/3.2] shadow-lg">
                <img
                  src="/images/mens-apothecary.webp"
                  alt="Grooming apothecary shelf and brass sconce"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border-2 border-[#B5A486]/80 bg-[#264233] aspect-[4/3.2] shadow-lg">
                <img
                  src="/images/hero-lounge.webp"
                  alt="Lumière Atelier Unisex Salon Lounge"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
