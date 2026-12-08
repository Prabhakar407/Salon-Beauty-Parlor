import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  ChevronDown,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { PageTransition, SilkReveal } from '../components/common/PageTransition';
import { FAQS } from '../data/salonData';

const SALON_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru+Karnataka+560038';
const SALON_EMBED_URL =
  'https://www.google.com/maps?q=100+Feet+Road+Indiranagar+Bengaluru+Karnataka+560038&output=embed';

/**
 * Floating location-pin "O" badge inspired by Location.png.
 */
function PinLetterO({ imageSrc, imageAlt, delay = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: -18, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative inline-flex flex-col items-center justify-center mx-0.5 sm:mx-1 align-middle select-none"
      aria-label="o"
    >
      <motion.span
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.4, delay, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[clamp(1.75rem,5.2vw,4.75rem)] h-[clamp(1.75rem,5.2vw,4.75rem)] inline-flex items-center justify-center"
      >
        <span className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#CFA75C] shadow-[0_12px_28px_rgba(0,0,0,0.65)] bg-[#062419] z-10 flex items-center justify-center">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover scale-110 brightness-95"
          />
          <span className="absolute inset-[18%] rounded-full border-[2.5px] sm:border-[4px] lg:border-[5px] border-[#E8D09B] shadow-[0_0_12px_rgba(0,0,0,0.65)] pointer-events-none" />
        </span>

        <span
          aria-hidden="true"
          className="absolute -bottom-1 sm:-bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 sm:w-4 sm:h-4 rotate-45 bg-[#CFA75C] z-0 rounded-br-sm"
        />
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{ scaleX: [1, 0.82, 1], opacity: [0.7, 0.4, 0.7] }}
        transition={{ duration: 3.4, delay, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-1.5 sm:mt-2.5 w-6 sm:w-10 h-1 sm:h-1.5 rounded-full bg-black/70 blur-[3px]"
      />
    </motion.span>
  );
}

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Centered Location & Contact Banner (No bottom horizontal line, no subtitle text) */}
      <section className="relative overflow-hidden bg-[#121212] pt-7 pb-2 sm:pt-9 sm:pb-3">
        <svg
          viewBox="0 0 1440 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
          aria-hidden="true"
        >
          <path d="M-40 90C180 60 320 140 540 110C760 80 960 20 1200 70C1340 100 1420 60 1480 40" stroke="#173A2A" strokeWidth="18" />
          <path d="M-20 260C220 220 420 290 680 230C920 175 1120 280 1480 220" stroke="#173A2A" strokeWidth="14" />
          <path d="M220 -20L140 340M520 -20L610 340M890 -20L820 340M1190 -20L1280 340" stroke="#173A2A" strokeWidth="12" />
          <path d="M360 0L430 340M1020 0L960 340" stroke="#CFA75C" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="6 10" />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121212]/40 via-transparent to-[#121212]" />

        <div className="atelier-container relative z-10 text-center">
          <h1 className="inline-flex flex-nowrap whitespace-nowrap items-center justify-center gap-x-1.5 sm:gap-x-3 text-[clamp(1.4rem,5.2vw,4.5rem)] font-bold tracking-tight text-[#E8D09B]">
            <span className="inline-flex items-center">
              <span>L</span>
              <PinLetterO
                imageSrc="/images/hero-lounge.webp"
                imageAlt="Lumière Atelier salon lounge"
                delay={0.05}
              />
              <span>cation</span>
            </span>

            <span className="font-serif italic font-normal text-[#CFA75C] px-0.5 sm:px-1">&amp;</span>

            <span className="inline-flex items-center">
              <span>C</span>
              <PinLetterO
                imageSrc="/images/story-mirrors.webp"
                imageAlt="Lumière Atelier styling sanctuary"
                delay={0.22}
              />
              <span>ntact</span>
            </span>
          </h1>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="pb-12 pt-0 sm:pt-1 bg-[#121212]">
        <div className="atelier-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info & Map */}
            <div className="lg:col-span-5 space-y-6">
              <SilkReveal>
                <div className="rounded-3xl bg-[#062419] border border-[#CFA75C]/30 p-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#CFA75C] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="font-serif text-xl text-[#E8D09B]">Bengaluru Flagship Parlor</h2>
                      <p className="text-sm text-[#EAE3D5]/75">
                        42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038, India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#CFA75C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-xl text-[#E8D09B]">Studio Hours</h3>
                      <p className="text-sm text-[#EAE3D5]/75">
                        Mon, Wed – Sat: 9:30 AM – 7:30 PM
                        <br />
                        Sunday: 10:30 AM – 5:00 PM · Tuesday: Closed (Holiday)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#CFA75C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-xl text-[#E8D09B]">Direct Concierge</h3>
                      <a
                        href="tel:+919845072190"
                        className="text-sm text-[#EAE3D5]/80 hover:text-[#CFA75C] transition-colors"
                      >
                        +91 98450 72190
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#CFA75C] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-xl text-[#E8D09B]">Email</h3>
                      <p className="text-sm text-[#EAE3D5]/75">concierge@lumiereatelier.in</p>
                    </div>
                  </div>
                </div>
              </SilkReveal>

              {/* Interactive Salon Location Map + Direct Link */}
              <SilkReveal delay={0.08}>
                <div className="rounded-3xl bg-[#062419] border border-[#CFA75C]/60 overflow-hidden">
                  <div className="aspect-[16/9] w-full bg-[#121212] relative">
                    <iframe
                      title="Lumière Atelier Salon Location Map"
                      src={SALON_EMBED_URL}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0 grayscale contrast-125 opacity-85"
                    />
                  </div>
                  <div className="px-5 py-3.5 flex items-center justify-between gap-3 border-t border-[#CFA75C]/35">
                    <span className="text-xs text-[#EAE3D5]/80">
                      100 Feet Road, Indiranagar, Bengaluru
                    </span>
                    <a
                      href={SALON_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#CFA75C] text-[#121212] px-3.5 py-1.5 text-xs font-semibold hover:bg-[#E8D09B] transition-colors shrink-0"
                    >
                      <span>View Salon on Map</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </SilkReveal>
            </div>

            {/* Right Inquiry Form & Frequently Asked */}
            <div className="lg:col-span-7 space-y-6">
              <SilkReveal delay={0.1}>
                <div className="rounded-3xl bg-[#062419] border border-[#CFA75C]/30 p-5 sm:p-6 shadow-xl">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 space-y-3"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#173A2A] border border-[#CFA75C]/50 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6 text-[#E8D09B]" />
                      </div>
                      <h2 className="font-serif text-3xl text-[#E8D09B]">
                        Message Received with Warmth
                      </h2>
                      <p className="text-sm text-[#EAE3D5]/75 max-w-md mx-auto">
                        Thank you, {form.name || 'guest'}. Our salon concierge will respond to{' '}
                        <span className="text-[#E8D09B] font-medium">{form.email}</span> shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ name: '', email: '', topic: 'General Inquiry', message: '' });
                        }}
                        className="rounded-lg bg-[#CFA75C] text-[#121212] px-6 py-2 text-xs font-semibold hover:bg-[#E8D09B] transition-colors"
                      >
                        Send Another Note
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-[#E8D09B] mb-0.5">
                          Send a Concierge Note
                        </h2>
                        <p className="text-xs sm:text-sm text-[#EAE3D5]/70">
                          For wedding couple or group suites, please include your preferred date.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-medium text-[#E8D09B] mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Aarav Sharma"
                            className="w-full rounded-lg bg-[#121212] border border-[#CFA75C]/50 px-4 py-2.5 text-sm text-[#E8D09B] placeholder:text-[#EAE3D5]/40 focus:outline-none focus:border-[#E8D09B]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#E8D09B] mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@example.in"
                            className="w-full rounded-lg bg-[#121212] border border-[#CFA75C]/50 px-4 py-2.5 text-sm text-[#E8D09B] placeholder:text-[#EAE3D5]/40 focus:outline-none focus:border-[#E8D09B]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#E8D09B] mb-1">
                          Inquiry Topic
                        </label>
                        <select
                          value={form.topic}
                          onChange={(e) => setForm({ ...form, topic: e.target.value })}
                          className="w-full rounded-lg bg-[#121212] border border-[#CFA75C]/50 px-4 py-2.5 text-sm text-[#E8D09B] focus:outline-none focus:border-[#E8D09B]"
                        >
                          <option>General Inquiry</option>
                          <option>Men’s Grooming & Barber Suite</option>
                          <option>Bridal & Wedding Couple Suite</option>
                          <option>Color & Skin Consultation</option>
                          <option>Wax-Sealed Gift Cards</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#E8D09B] mb-1">
                          Your Message
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Share how we may welcome you..."
                          className="w-full rounded-lg bg-[#121212] border border-[#CFA75C]/50 px-4 py-2.5 text-sm text-[#E8D09B] placeholder:text-[#EAE3D5]/40 focus:outline-none focus:border-[#E8D09B]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#CFA75C] text-[#121212] px-7 py-3 text-sm font-semibold hover:bg-[#E8D09B] transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Concierge Message</span>
                      </button>
                    </form>
                  )}
                </div>
              </SilkReveal>

              {/* FAQ Accordion */}
              <SilkReveal delay={0.14}>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#E8D09B] mb-3">
                  Frequently Asked
                </h2>
                <div className="space-y-2.5">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={item.q}
                        className="rounded-2xl bg-[#062419] border border-[#CFA75C]/45 hover:border-[#CFA75C]/75 overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left"
                        >
                          <span className="text-sm font-medium text-[#E8D09B]">{item.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#CFA75C] shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 pb-3.5 text-xs sm:text-sm text-[#EAE3D5]/75 leading-relaxed">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </SilkReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
