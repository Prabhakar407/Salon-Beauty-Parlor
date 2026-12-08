import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const SILK_EASE = [0.22, 1, 0.36, 1];

/**
 * Returns true on laptop and larger viewports (>= 1024px) so mobile/tablet
 * devices render content immediately without scroll-reveal or curtain delays.
 */
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

/**
 * PageTransition wraps each route page with a dark velvet & gold-rimmed
 * curtain reveal evocative of stepping into an evening botanical sanctuary.
 */
export function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  if (!isDesktop) {
    return (
      <motion.div
        initial={{ opacity: 0.85, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: SILK_EASE }}
        className="relative"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.55, ease: SILK_EASE }}
      className="relative"
    >
      {/* Velvet Curtain Sweep Overlay */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.65, ease: SILK_EASE }}
        style={{ transformOrigin: 'top' }}
        className="pointer-events-none fixed inset-0 z-40 bg-gradient-to-b from-[#062419] via-[#121212] to-[#173A2A] border-b border-[#CFA75C]/40"
      />
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered editorial reveal for headings, cards, and media blocks.
 */
export function SilkReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (!isDesktop) {
    return (
      <motion.div
        initial={{ opacity: 1, y: 10, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.01, margin: '80px 0px' }}
        transition={{ duration: 0.26, ease: SILK_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const offset =
    direction === 'up'
      ? { y: 26, x: 0 }
      : direction === 'down'
      ? { y: -26, x: 0 }
      : direction === 'left'
      ? { x: 28, y: 0 }
      : { x: -28, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: SILK_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Delicate metallic gold hairline divider with animated sparkle motif.
 */
export function ShimmerDivider({ className = '' }) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktop();

  if (prefersReduced || !isDesktop) {
    return (
      <div className={`flex items-center justify-center gap-4 my-3 ${className}`}>
        <div className="h-px w-20 sm:w-32 bg-gradient-to-l from-[#CFA75C] to-transparent" />
        <Sparkles className="w-4 h-4 text-[#E8D09B]" strokeWidth={1.5} />
        <div className="h-px w-20 sm:w-32 bg-gradient-to-r from-[#CFA75C] to-transparent" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-4 my-3 ${className}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: SILK_EASE }}
        className="h-px w-20 sm:w-32 origin-right bg-gradient-to-l from-[#CFA75C] to-transparent"
      />
      <Sparkles className="w-4 h-4 text-[#E8D09B]" strokeWidth={1.5} />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: SILK_EASE }}
        className="h-px w-20 sm:w-32 origin-left bg-gradient-to-r from-[#CFA75C] to-transparent"
      />
    </div>
  );
}
