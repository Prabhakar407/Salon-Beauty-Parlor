import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, Gift, Clock, ArrowRight } from 'lucide-react';
import { PageTransition, SilkReveal } from '../components/common/PageTransition';
import { SalonArtwork } from '../components/common/SalonArtwork';
import { PACKAGES } from '../data/salonData';

export function PackagesPage() {
  return (
    <PageTransition>
      <section className="pt-5 pb-10 sm:pt-6 sm:pb-12 bg-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SilkReveal className="text-center mx-auto mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#CFA75C] font-medium mb-1">
              Curated Journeys
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl lg:whitespace-nowrap text-[#E8D09B]">
              Unisex, Grooming &amp; Bridal Packages
            </h1>
          </SilkReveal>

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {PACKAGES.map((pkg, idx) => (
              <SilkReveal key={pkg.id} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.35 }}
                  className={`h-full grid grid-cols-1 sm:grid-cols-12 rounded-3xl overflow-hidden border transition-all ${
                    pkg.featured
                      ? 'bg-[#062419] text-[#E8D09B] border-[#CFA75C] shadow-[0_20px_45px_rgba(0,0,0,0.6)]'
                      : 'bg-[#062419]/75 text-[#E8D09B] border-[#173A2A] hover:border-[#CFA75C]/60'
                  }`}
                >
                  <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto sm:h-full w-full bg-[#062419] relative overflow-hidden">
                    {pkg.image ? (
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <SalonArtwork variant={pkg.artwork} className="w-full h-full" />
                    )}
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#121212]/90 backdrop-blur-sm border border-[#CFA75C]/40 text-[#E8D09B] px-2.5 py-0.5 text-[10px] font-semibold">
                        {pkg.savings}
                      </span>
                      {pkg.featured && (
                        <span className="rounded-full bg-[#CFA75C] text-[#121212] px-2.5 py-0.5 text-[10px] font-semibold inline-flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" /> Most Requested
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#CFA75C]">
                          <Clock className="w-3 h-3" />
                          <span>{pkg.duration}</span>
                        </span>
                        <span className="font-serif text-2xl font-semibold text-[#CFA75C]">
                          ₹{pkg.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h2 className="font-serif text-xl sm:text-2xl text-[#E8D09B] mb-0.5 leading-snug">
                        {pkg.name}
                      </h2>
                      <p className="text-[11px] pb-2.5 mb-2.5 border-b border-[#173A2A] text-[#EAE3D5]/70">
                        {pkg.subtitle}
                      </p>

                      <ul className="space-y-1.5 mb-4">
                        {pkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#CFA75C]" />
                            <span className="text-[#EAE3D5]/90 leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/book?package=${pkg.id}`}
                      className="group/btn inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-xs font-semibold bg-[#CFA75C] text-[#121212] hover:bg-[#E8D09B] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Reserve Package</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </Link>
                  </div>
                </motion.div>
              </SilkReveal>
            ))}
          </div>

          {/* Gift Card Banner */}
          <SilkReveal className="mt-14">
            <div className="rounded-3xl bg-[#062419] border border-[#CFA75C]/40 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#173A2A] border border-[#CFA75C]/40 flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5 text-[#E8D09B]" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#E8D09B]">
                    Gift a Botanical Sanctuary Morning
                  </h3>
                  <p className="text-sm text-[#EAE3D5]/75 mt-1 max-w-xl">
                    Available as wax-sealed linen cards in-studio or instant digital invitations
                    for any ritual or custom value.
                  </p>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#CFA75C] text-[#121212] px-6 py-3 text-sm font-semibold hover:bg-[#E8D09B] transition-colors shrink-0"
              >
                <span>Inquire for Gift Cards</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </SilkReveal>
        </div>
      </section>
    </PageTransition>
  );
}
