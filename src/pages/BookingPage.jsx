import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Sparkles,
  User,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { PageTransition, SilkReveal, useIsDesktop } from '../components/common/PageTransition';
import { AUDIENCE_FILTERS, SERVICES, PACKAGES, STYLISTS, TIME_SLOTS } from '../data/salonData';

export function BookingPage() {
  const isDesktop = useIsDesktop();
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get('service');
  const initialPackageId = searchParams.get('package');
  const initialStylistId = searchParams.get('stylist');

  const [bookingType, setBookingType] = useState(
    initialPackageId ? 'package' : 'service'
  );
  const [audienceFilter, setAudienceFilter] = useState('all');
  const [selectedItemId, setSelectedItemId] = useState(
    initialPackageId || initialServiceId || SERVICES[0].id
  );
  const [selectedStylistId, setSelectedStylistId] = useState(
    initialStylistId || 'any'
  );
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [guest, setGuest] = useState({ name: '', email: '', phone: '', notes: '' });
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (initialPackageId && PACKAGES.some((p) => p.id === initialPackageId)) {
      setBookingType('package');
      setSelectedItemId(initialPackageId);
    } else if (initialServiceId && SERVICES.some((s) => s.id === initialServiceId)) {
      setBookingType('service');
      setSelectedItemId(initialServiceId);
    }
    if (initialStylistId && STYLISTS.some((st) => st.id === initialStylistId)) {
      setSelectedStylistId(initialStylistId);
    }
  }, [initialPackageId, initialServiceId, initialStylistId]);

  const filteredServices = SERVICES.filter((item) => {
    if (audienceFilter === 'all') return true;
    return (
      item.audience === audienceFilter ||
      (audienceFilter === 'men' && item.audience === 'unisex') ||
      (audienceFilter === 'women' && item.audience === 'unisex')
    );
  });
  const list = bookingType === 'package' ? PACKAGES : filteredServices;
  const activeItem =
    (bookingType === 'package' ? PACKAGES : SERVICES).find((i) => i.id === selectedItemId) ||
    list[0];
  const activeStylist = STYLISTS.find((s) => s.id === selectedStylistId);

  const handleConfirm = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <PageTransition>
      <section className="py-6 sm:py-8 lg:py-8 bg-[#E8E7E2]">
        <div className="atelier-container">
          <SilkReveal className="mb-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#264233] font-semibold mb-2">
              Reservations
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] xl:text-5xl lg:whitespace-nowrap text-[#2B362E]">
              Reserve Your Sanctuary Time
            </h1>
          </SilkReveal>

          {confirmed ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto rounded-3xl bg-[#264233] border-2 border-[#B5A486] p-8 sm:p-12 text-center shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-[#2F3C35] border border-[#B5A486] flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-[#E8E7E2]" />
              </div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#BCC2A8] font-semibold mb-2">
                Reservation Confirmed
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#E8E7E2] mb-4">
                We look forward to welcoming you, {guest.name}
              </h2>
              <div className="rounded-2xl bg-[#2F3C35] border border-[#B5A486]/50 p-5 text-left text-sm space-y-2 mb-8">
                <div className="flex justify-between gap-4">
                  <span className="text-[#BCC2A8]">Ritual</span>
                  <span className="font-medium text-[#E8E7E2] text-right">{activeItem.name}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#BCC2A8]">Artisan</span>
                  <span className="font-medium text-[#E8E7E2]">
                    {activeStylist ? activeStylist.name : 'First Available Master Artisan'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#BCC2A8]">Date & Time</span>
                  <span className="font-medium text-[#E8E7E2]">
                    {date} · {timeSlot}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#989F8F]/30">
                  <span className="text-[#BCC2A8]">Estimated Total</span>
                  <span className="font-serif text-xl font-semibold text-[#E8E7E2]">
                    ₹{activeItem.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="rounded-full border border-[#B5A486] px-6 py-2.5 text-xs font-medium text-[#E8E7E2] hover:bg-[#2F3C35] transition-colors"
                >
                  Book Another Ritual
                </button>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8E7E2] text-[#264233] px-6 py-2.5 text-xs font-semibold hover:bg-[#BCC2A8] transition-colors"
                >
                  <span>Return Home</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleConfirm} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Steps 1 & 2 */}
              <div className="lg:col-span-6 space-y-4">
                {/* Step 1: Service or Package */}
                <motion.div
                  initial={isDesktop ? false : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[#264233] border border-[#B5A486]/75 p-4 sm:p-5 shadow-md"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <h2 className="font-serif text-2xl text-[#E8E7E2] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#B5A486]" />
                      <span>1. Choose Your Ritual</span>
                    </h2>
                    <div className="inline-flex rounded-full bg-[#2F3C35] p-1 border border-[#B5A486]/50">
                      {[
                        { id: 'service', label: 'Single Ritual' },
                        { id: 'package', label: 'Curated Package' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setBookingType(tab.id);
                            setSelectedItemId(
                              tab.id === 'package' ? PACKAGES[0].id : SERVICES[0].id
                            );
                          }}
                          className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                            bookingType === tab.id
                              ? 'bg-[#E8E7E2] text-[#264233] font-semibold'
                              : 'text-[#BCC2A8] hover:text-[#E8E7E2]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {bookingType === 'service' && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {AUDIENCE_FILTERS.map((aud) => (
                        <button
                          key={aud.id}
                          type="button"
                          onClick={() => setAudienceFilter(aud.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            audienceFilter === aud.id
                              ? 'bg-[#E8E7E2] text-[#264233] border-[#E8E7E2]'
                              : 'bg-[#2F3C35] text-[#BCC2A8] border-[#B5A486]/45 hover:border-[#B5A486]'
                          }`}
                        >
                          {aud.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {list.map((item) => {
                      const active = activeItem.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedItemId(item.id)}
                          className={`text-left rounded-2xl p-3 border transition-all ${
                            active
                              ? 'bg-[#2F3C35] border-[#B5A486] ring-1 ring-[#B5A486] shadow-sm'
                              : 'bg-[#2B362E]/70 border-[#989F8F]/30 hover:border-[#B5A486]/70'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-lg text-[#E8E7E2] leading-snug">
                              {item.name}
                            </p>
                            <span className="text-sm font-semibold text-[#BCC2A8]">
                              ₹{item.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <p className="text-xs text-[#BCC2A8]/85 mt-1">{item.duration}</p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Step 2: Artisan */}
                <motion.div
                  initial={isDesktop ? false : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[#264233] border border-[#B5A486]/75 p-4 sm:p-5 shadow-md"
                >
                  <h2 className="font-serif text-2xl text-[#E8E7E2] flex items-center gap-2 mb-3.5">
                    <User className="w-4 h-4 text-[#B5A486]" />
                    <span>2. Select Preferred Artisan</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedStylistId('any')}
                      className={`text-left rounded-2xl p-3 border transition-all ${
                        selectedStylistId === 'any'
                          ? 'bg-[#2F3C35] border-[#B5A486] ring-1 ring-[#B5A486]'
                          : 'bg-[#2B362E]/70 border-[#989F8F]/30 hover:border-[#B5A486]/70'
                      }`}
                    >
                      <p className="font-serif text-lg text-[#E8E7E2]">First Available</p>
                      <p className="text-xs text-[#BCC2A8] mt-0.5">Matched to your ritual</p>
                    </button>

                    {STYLISTS.map((st) => {
                      const active = selectedStylistId === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setSelectedStylistId(st.id)}
                          className={`text-left rounded-2xl p-3 border transition-all ${
                            active
                              ? 'bg-[#2F3C35] border-[#B5A486] ring-1 ring-[#B5A486]'
                              : 'bg-[#2B362E]/70 border-[#989F8F]/30 hover:border-[#B5A486]/70'
                          }`}
                        >
                          <p className="font-serif text-lg text-[#E8E7E2]">{st.name}</p>
                          <p className="text-xs text-[#BCC2A8] mt-0.5">{st.role}</p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Steps 3 & 4 + Reservation Summary below them */}
              <div className="lg:col-span-6 space-y-4">
                {/* Step 3: Date & Time */}
                <motion.div
                  initial={isDesktop ? false : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[#264233] border border-[#B5A486]/75 p-4 sm:p-5 shadow-md"
                >
                  <h2 className="font-serif text-2xl text-[#E8E7E2] flex items-center gap-2 mb-3.5">
                    <Calendar className="w-4 h-4 text-[#B5A486]" />
                    <span>3. Date & Arrival Window</span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-[#E8E7E2] mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-2xl bg-[#2F3C35] border border-[#B5A486]/70 px-4 py-3 text-sm text-[#E8E7E2] focus:outline-none focus:border-[#B5A486]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#E8E7E2] mb-2">
                        Available Time Slots
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`rounded-xl py-2.5 px-2 text-xs font-medium border transition-colors ${
                              timeSlot === slot
                                ? 'bg-[#E8E7E2] text-[#264233] border-[#E8E7E2] font-semibold'
                                : 'bg-[#2F3C35] text-[#BCC2A8] border-[#B5A486]/45 hover:border-[#B5A486]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Step 4: Guest Details */}
                <motion.div
                  initial={isDesktop ? false : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl bg-[#264233] border border-[#B5A486]/75 p-4 sm:p-5 space-y-3 shadow-md"
                >
                  <h2 className="font-serif text-2xl text-[#E8E7E2]">4. Guest Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={guest.name}
                      onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                      className="rounded-2xl bg-[#2F3C35] border border-[#B5A486]/70 px-4 py-3 text-sm text-[#E8E7E2] placeholder:text-[#989F8F] focus:outline-none focus:border-[#B5A486]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={guest.email}
                      onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                      className="rounded-2xl bg-[#2F3C35] border border-[#B5A486]/70 px-4 py-3 text-sm text-[#E8E7E2] placeholder:text-[#989F8F] focus:outline-none focus:border-[#B5A486]"
                    />
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number (for SMS reminder)"
                    value={guest.phone}
                    onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                    className="w-full rounded-2xl bg-[#2F3C35] border border-[#B5A486]/70 px-4 py-3 text-sm text-[#E8E7E2] placeholder:text-[#989F8F] focus:outline-none focus:border-[#B5A486]"
                  />
                  <textarea
                    rows={2}
                    placeholder="Allergies, hair/beard notes, or tea/espresso preference (optional)"
                    value={guest.notes}
                    onChange={(e) => setGuest({ ...guest, notes: e.target.value })}
                    className="w-full rounded-2xl bg-[#2F3C35] border border-[#B5A486]/70 px-4 py-2.5 text-sm text-[#E8E7E2] placeholder:text-[#989F8F] focus:outline-none focus:border-[#B5A486]"
                  />
                </motion.div>

                {/* Reservation Summary */}
                <motion.div
                  initial={isDesktop ? false : { opacity: 1, y: 10, scale: 0.985 }}
                  whileInView={isDesktop ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={isDesktop ? undefined : { once: true, amount: 0.01, margin: '80px 0px' }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="rounded-3xl bg-[#264233] border-2 border-[#B5A486] text-[#E8E7E2] p-4 sm:p-5 shadow-xl space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#BCC2A8] font-semibold">
                        Reservation Summary
                      </p>
                      <h3 className="font-serif text-2xl mt-1 text-[#E8E7E2]">{activeItem.name}</h3>
                    </div>

                    <div className="space-y-2.5 text-sm border-y border-[#989F8F]/30 py-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[#BCC2A8] inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#B5A486]" /> Duration
                        </span>
                        <span>{activeItem.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#BCC2A8]">Artisan</span>
                        <span>{activeStylist ? activeStylist.name : 'First Available'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#BCC2A8]">Date</span>
                        <span>{date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#BCC2A8]">Arrival</span>
                        <span>{timeSlot}</span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-[#BCC2A8]">Estimated Total</span>
                      <span className="font-serif text-3xl text-[#E8E7E2]">
                        ₹{activeItem.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#E8E7E2] border border-[#B5A486] text-[#264233] py-3 text-sm font-semibold hover:bg-[#BCC2A8] transition-colors"
                    >
                      Confirm Appointment
                    </button>

                    <p className="text-xs text-[#BCC2A8]/85 text-center leading-relaxed">
                      No deposit charged today. Complimentary cancellation up to 24 hours before arrival.
                    </p>
                  </div>
                </motion.div>
              </div>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
