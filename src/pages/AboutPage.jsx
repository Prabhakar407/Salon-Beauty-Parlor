import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';
import { PageTransition, SilkReveal, ShimmerDivider } from '../components/common/PageTransition';
import { SalonArtwork } from '../components/common/SalonArtwork';
import { STYLISTS } from '../data/salonData';

const PILLARS = [
  {
    icon: Leaf,
    title: 'Pure Botanical Apothecary',
    text: 'Every shampoo, glaze, beard oil, and facial serum is free from harsh sulfates, ammonia, and synthetic fragrance.',
  },
  {
    icon: HeartHandshake,
    title: 'Unhurried One-on-One Care',
    text: 'We book generous buffers between guests so your ritual is serene, conversational, and deeply restorative.',
  },
  {
    icon: Sparkles,
    title: 'Architectural Precision',
    text: 'Unisex cuts, barber tailoring, and sculptural facial techniques designed to age gracefully between appointments.',
  },
];

export function AboutPage() {
  return (
    <PageTransition>
      <section className="pt-5 pb-10 sm:pt-6 sm:pb-12 bg-[#121212]">
        <div className="atelier-container">
          {/* Brand Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
            <SilkReveal direction="left" className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#CFA75C] font-medium">
                Our Story
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#E8D09B] leading-tight">
                A unisex sanctuary founded on calm craft and botanical radiance.
              </h1>
              {/* Mobile / Tablet (< lg): Show image just below heading */}
              <div className="lg:hidden">
                <div className="rounded-t-[160px] rounded-b-3xl overflow-hidden border border-[#CFA75C]/45 aspect-[5/4.5] max-w-lg mx-auto shadow-2xl bg-[#062419]">
                  <img
                    src="/images/story-mirrors.webp"
                    alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#EAE3D5]/80 leading-relaxed">
                Founded in 2014 on Mercer Botanical Row, Lumière Atelier began with a simple
                intention: to replace rushed salon chairs and harsh chemical fumes with a
                dark-luxury unisex space where both women and men experience restorative care.
              </p>
              <p className="text-sm sm:text-base text-[#EAE3D5]/80 leading-relaxed">
                Our master colorists, men’s grooming barbers, holistic estheticians, and
                bridal artists work collaboratively across hair, beard, skin, and nails—treating
                every guest’s craft as one harmonious ritual.
              </p>
            </SilkReveal>

            <SilkReveal direction="right" className="hidden lg:block lg:col-span-6">
              <div className="rounded-t-[160px] rounded-b-3xl overflow-hidden border border-[#CFA75C]/45 aspect-[5/4.5] max-w-lg mx-auto shadow-2xl bg-[#062419]">
                <img
                  src="/images/story-mirrors.webp"
                  alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </SilkReveal>
          </div>

          {/* 3 Pillars — fit text width */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mb-10">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <SilkReveal key={pillar.title} delay={idx * 0.08}>
                  <div className="w-fit rounded-2xl bg-[#062419] border border-[#173A2A] hover:border-[#CFA75C]/45 px-5 py-4 flex items-center gap-3.5 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#173A2A] border border-[#CFA75C]/35 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#E8D09B]" strokeWidth={1.6} />
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl text-[#E8D09B] leading-snug whitespace-nowrap">
                      {pillar.title}
                    </h2>
                  </div>
                </SilkReveal>
              );
            })}
          </div>

          <ShimmerDivider />

          {/* Master Artisans */}
          <SilkReveal className="text-center mx-auto mb-5 sm:mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#CFA75C] font-medium mb-2">
              Meet the Team
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] xl:text-5xl lg:whitespace-nowrap text-[#E8D09B]">
              Master Stylists, Barbers &amp; Estheticians
            </h2>
          </SilkReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STYLISTS.map((stylist, idx) => (
              <SilkReveal key={stylist.id} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.35 }}
                  className="h-full flex flex-col rounded-3xl bg-[#062419] border border-[#173A2A] hover:border-[#CFA75C]/50 overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="aspect-[4/3.2] overflow-hidden bg-[#062419]">
                    {stylist.image ? (
                      <img
                        src={stylist.image}
                        alt={stylist.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <SalonArtwork variant={stylist.artwork} className="w-full h-full" />
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#CFA75C] font-semibold">
                        {stylist.experience} Experience
                      </span>
                      <h3 className="font-serif text-2xl text-[#E8D09B] mt-0.5">{stylist.name}</h3>
                      <p className="text-xs font-medium text-[#CFA75C]/90 mb-2.5">{stylist.role}</p>
                      <p className="text-[11px] text-[#E8D09B] bg-[#173A2A]/75 border border-[#CFA75C]/25 rounded-xl px-3 py-2">
                        <strong className="font-semibold text-[#CFA75C]">Specialty:</strong>{' '}
                        {stylist.specialty}
                      </p>
                    </div>

                    <Link
                      to={`/book?stylist=${stylist.id}`}
                      className="group/btn mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#CFA75C] hover:text-[#E8D09B] transition-colors"
                    >
                      <span>Book with {stylist.name.split(' ')[0]}</span>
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
