import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { PageTransition, SilkReveal } from '../components/common/PageTransition';
import { SalonArtwork } from '../components/common/SalonArtwork';
import { PACKAGES } from '../data/salonData';

export function PackagesPage() {
  return (
    <PageTransition>
      <section className="pt-5 pb-10 sm:pt-6 sm:pb-12 bg-[#E8E7E2]">
        <div className="atelier-container">
          <SilkReveal className="text-center mx-auto mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#264233] font-semibold mb-1">
              Curated Journeys
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl lg:whitespace-nowrap text-[#2B362E]">
              Unisex, Grooming &amp; Bridal Packages
            </h1>
          </SilkReveal>

          <div className="max-w-6xl 2xl:max-w-[1380px] min-[2048px]:max-w-[1560px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-x-16 xl:gap-x-24 min-[2048px]:gap-x-48 items-stretch">
            {PACKAGES.map((pkg, idx) => (
              <SilkReveal key={pkg.id} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35 }}
                  className={`h-full grid grid-cols-1 sm:grid-cols-12 rounded-3xl overflow-hidden border transition-all ${
                    pkg.featured
                      ? 'bg-[#264233] text-[#E8E7E2] border-2 border-[#B5A486] shadow-[0_20px_45px_rgba(26,28,23,0.2)]'
                      : 'bg-[#264233] text-[#E8E7E2] border border-[#B5A486]/70 hover:border-[#B5A486] shadow-[0_14px_34px_rgba(26,28,23,0.14)]'
                  }`}
                >
                  <div className="sm:col-span-5 min-[2048px]:col-span-6 aspect-[3/4] sm:h-full w-full bg-[#2F3C35] overflow-hidden">
                    {pkg.image ? (
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <SalonArtwork variant={pkg.artwork} className="w-full h-full" />
                    )}
                  </div>

                  <div className="sm:col-span-7 min-[2048px]:col-span-6 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        <span className="rounded-full bg-[#2F3C35] border border-[#B5A486]/60 text-[#BCC2A8] px-3 py-0.5 text-xs font-semibold">
                          {pkg.savings}
                        </span>
                        {pkg.featured && (
                          <span className="rounded-full bg-[#B5A486] text-[#1A1C17] px-3 py-0.5 text-xs font-semibold inline-flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Most Requested
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#BCC2A8]">
                          <Clock className="w-3.5 h-3.5 text-[#B5A486]" />
                          <span>{pkg.duration}</span>
                        </span>
                        <span className="font-serif text-2xl font-semibold text-[#BCC2A8]">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h2 className="font-serif text-xl sm:text-2xl text-[#E8E7E2] mb-0.5 leading-snug">
                        {pkg.name}
                      </h2>
                      <p className="text-xs sm:text-sm pb-2.5 mb-2.5 border-b border-[#989F8F]/30 text-[#BCC2A8]">
                        {pkg.subtitle}
                      </p>

                      <ul className="space-y-1.5 mb-4">
                        {pkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B5A486]" />
                            <span className="text-[#BCC2A8] leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/book?package=${pkg.id}`}
                      className="group/btn self-center lg:self-start w-fit inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold bg-[#E8E7E2] border border-[#B5A486] text-[#264233] hover:bg-[#BCC2A8] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Reserve Package</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </Link>
                  </div>
                </motion.div>
              </SilkReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
