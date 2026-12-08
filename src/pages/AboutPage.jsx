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
      <section className="pt-5 pb-10 sm:pt-6 sm:pb-12 bg-[#E8E7E2]">
        <div className="atelier-container">
          {/* Brand Story */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
            <SilkReveal direction="left" className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[#264233] font-semibold">
                Our Story
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2B362E] leading-tight">
                A unisex sanctuary founded on calm craft and botanical radiance.
              </h1>
              {/* Mobile / Tablet (< lg): Show image just below heading */}
              <div className="lg:hidden">
                <div className="rounded-t-[160px] rounded-b-3xl overflow-hidden border-2 border-[#B5A486] aspect-[5/4.5] max-w-lg mx-auto shadow-xl bg-[#264233]">
                  <img
                    src="/images/story-mirrors.webp"
                    alt="Illuminated arched mirrors and styling chairs at Lumière Atelier"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#1A1C17]/80 leading-relaxed">
                Founded in 2014 on Mercer Botanical Row, Lumière Atelier began with a simple
                intention: to replace rushed salon chairs and harsh chemical fumes with a
                botanical unisex sanctuary where both women and men experience restorative care.
              </p>
              <p className="text-sm sm:text-base text-[#1A1C17]/80 leading-relaxed">
                Our master colorists, men’s grooming barbers, holistic estheticians, and
                bridal artists work collaboratively across hair, beard, skin, and nails—treating
                every guest’s craft as one harmonious ritual.
              </p>
            </SilkReveal>

            <SilkReveal direction="right" className="hidden lg:block lg:col-span-6">
              <div className="rounded-t-[160px] rounded-b-3xl overflow-hidden border-2 border-[#B5A486] aspect-[5/4.5] max-w-lg mx-auto shadow-2xl bg-[#264233]">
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
                  <div className="w-fit rounded-2xl bg-[#264233] border border-[#B5A486]/75 hover:border-[#B5A486] px-5 py-4 flex items-center gap-3.5 transition-colors shadow-md">
                    <div className="w-10 h-10 rounded-xl bg-[#2F3C35] border border-[#B5A486]/60 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#BCC2A8]" strokeWidth={1.6} />
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl text-[#E8E7E2] leading-snug whitespace-nowrap">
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
            <p className="text-xs uppercase tracking-[0.22em] text-[#264233] font-semibold mb-2">
              Meet the Team
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] xl:text-5xl lg:whitespace-nowrap text-[#2B362E]">
              Master Stylists, Barbers &amp; Estheticians
            </h2>
          </SilkReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STYLISTS.map((stylist, idx) => (
              <SilkReveal key={stylist.id} delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.35 }}
                  className="h-full flex flex-col rounded-3xl bg-[#264233] border border-[#B5A486]/70 hover:border-[#B5A486] overflow-hidden shadow-[0_14px_34px_rgba(26,28,23,0.14)] hover:shadow-xl transition-all"
                >
                  <div className="aspect-[4/3.2] overflow-hidden bg-[#2F3C35]">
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
                      <span className="text-xs uppercase tracking-wider text-[#BCC2A8] font-semibold">
                        {stylist.experience} Experience
                      </span>
                      <h3 className="font-serif text-2xl text-[#E8E7E2] mt-0.5">{stylist.name}</h3>
                      <p className="text-xs sm:text-sm font-medium text-[#BCC2A8] mb-2.5">{stylist.role}</p>
                      <p className="text-xs sm:text-sm text-[#E8E7E2] bg-[#2F3C35] border border-[#B5A486]/45 rounded-xl px-3 py-2">
                        <strong className="font-semibold text-[#BCC2A8]">Specialty:</strong>{' '}
                        {stylist.specialty}
                      </p>
                    </div>

                    <Link
                      to={`/book?stylist=${stylist.id}`}
                      className="group/btn mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#BCC2A8] hover:text-[#E8E7E2] transition-colors"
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
