import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useIsDesktop } from '../common/PageTransition';

const EASE = [0.22, 1, 0.36, 1];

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
    <span ref={ref}>
      {val}
      <sup className="text-[#CFA75C] text-xl">{suffix}</sup>
    </span>
  );
}

export function OurStorySection() {
  const isDesktop = useIsDesktop();
  return (
    <section className="relative py-12 sm:py-16 lg:py-10 lg:min-h-[100svh] min-[2048px]:min-h-0 min-[2048px]:max-h-none min-[2048px]:py-12 flex items-center bg-[#121212] overflow-hidden">
      {/* Decorative Curved Gold Line */}
      <svg
        viewBox="0 0 1200 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-48 opacity-35"
        aria-hidden="true"
      >
        <motion.path
          d="M -30 210 C 160 210, 260 295, 520 285 C 780 275, 860 110, 1230 95"
          stroke="#CFA75C"
          strokeOpacity="0.45"
          strokeWidth="2"
          initial={isDesktop ? { pathLength: 0 } : { pathLength: 1 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: isDesktop ? 1.8 : 0, ease: EASE }}
        />
      </svg>

      <div className="atelier-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Narrative + About Us + Stats: First on mobile (<lg), Right on lg+ */}
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 22 } : { opacity: 1, y: 10, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: isDesktop ? 0.15 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
            transition={{ duration: isDesktop ? 1.0 : 0.26, ease: EASE }}
            className="order-1 lg:order-2 lg:col-span-6 space-y-5"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#CFA75C] font-medium mb-1.5">
                Heritage &amp; Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E8D09B] mb-3">
                Our Story
              </h2>
              {/* Mobile / Tablet (< lg): Show left Studio Mirror Hall image just below "Our Story" */}
              <div className="lg:hidden my-4">
                <div className="overflow-hidden rounded-bl-[120px] rounded-tr-[120px] rounded-tl-3xl rounded-br-3xl border border-[#CFA75C]/40 bg-[#062419] shadow-[0_20px_50px_rgba(0,0,0,0.6)] aspect-[4/3.2]">
                  <img
                    src="/images/story-mirrors.webp"
                    alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#EAE3D5]/80 leading-relaxed max-w-xl">
                At Lumière Atelier, we believe beauty and grooming are more than skin deep—they
                are an expression of who you are. Our journey began with a simple idea: to create
                an inviting unisex sanctuary where every woman and man could explore and elevate
                their signature style.
              </p>
            </div>

            <div>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#CFA75C] bg-[#062419] text-[#E8D09B] hover:bg-[#CFA75C] hover:text-[#121212] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>

            {/* Stats + Two Clean Editorial Cards (Zero Text Overlaid on Photo) */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <div className="sm:col-span-5 flex sm:flex-col gap-8 sm:gap-4">
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-[#E8D09B]">
                    <AnimatedCounter target={20} suffix="K+" />
                  </p>
                  <p className="text-xs text-[#EAE3D5]/70 mt-0.5">Happy Guests</p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl text-[#E8D09B]">
                    <AnimatedCounter target={12} suffix="+" />
                  </p>
                  <p className="text-xs text-[#EAE3D5]/70 mt-0.5">Years Experience</p>
                </div>
              </div>

              <div className="sm:col-span-7 grid grid-cols-2 gap-3 items-stretch">
                <motion.div
                  initial={isDesktop ? { opacity: 0, y: 18 } : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: isDesktop ? 0.1 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
                  transition={{ duration: isDesktop ? 0.9 : 0.26, delay: isDesktop ? 0.15 : 0, ease: EASE }}
                  whileHover={isDesktop ? { y: -4 } : undefined}
                  className="rounded-2xl overflow-hidden border border-[#CFA75C]/40 bg-[#173A2A] aspect-[4/3.6] shadow-lg"
                >
                  <img
                    src="/images/mens-apothecary.webp"
                    alt="Grooming apothecary shelf and brass sconce"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  initial={isDesktop ? { opacity: 0, y: 18 } : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: isDesktop ? 0.1 : 0.01, margin: isDesktop ? '0px' : '80px 0px' }}
                  transition={{ duration: isDesktop ? 0.9 : 0.26, delay: isDesktop ? 0.28 : 0, ease: EASE }}
                  whileHover={isDesktop ? { y: -4 } : undefined}
                  className="rounded-2xl overflow-hidden border border-[#CFA75C]/55 bg-[#062419] flex flex-col justify-between shadow-lg"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/hero-lounge.webp"
                      alt="Lumière Atelier Unisex Salon Lounge"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 py-2 flex items-center justify-center gap-1.5 border-t border-[#CFA75C]/25">
                    <Sparkles className="w-3.5 h-3.5 text-[#CFA75C] shrink-0" />
                    <div className="text-left leading-tight">
                      <p className="font-serif text-xs sm:text-sm tracking-widest text-[#E8D09B] font-semibold">
                        LUMIÈRE
                      </p>
                      <p className="text-[8px] uppercase tracking-[0.2em] text-[#CFA75C]">
                        Unisex Salon
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Left Arched-Corner Studio Mirror Hall Visual (lg+) */}
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 24, scale: 0.97 } : false}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: isDesktop ? 1.05 : 0, ease: EASE }}
            className="hidden lg:block order-2 lg:order-1 lg:col-span-6"
          >
            <div className="overflow-hidden rounded-bl-[120px] rounded-tr-[120px] rounded-tl-3xl rounded-br-3xl border border-[#CFA75C]/40 bg-[#062419] shadow-[0_20px_50px_rgba(0,0,0,0.6)] aspect-[4/3.2]">
              <img
                src="/images/story-mirrors.webp"
                alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
