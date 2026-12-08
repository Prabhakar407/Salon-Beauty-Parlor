import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Sparkles,
  Calendar,
  Phone,
  ChevronDown,
  Search,
  ArrowRight,
} from 'lucide-react';
import {
  NAV_LINKS,
  AUDIENCE_FILTERS,
  SERVICE_CATEGORIES,
  SERVICES,
} from '../../data/salonData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [quickAudience, setQuickAudience] = useState('all');
  const [quickCategory, setQuickCategory] = useState('all');
  const [quickSearch, setQuickSearch] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const quickMatchesCount = SERVICES.filter((item) => {
    const matchesAud =
      quickAudience === 'all' ||
      item.audience === quickAudience ||
      (quickAudience === 'men' && item.audience === 'unisex') ||
      (quickAudience === 'women' && item.audience === 'unisex');
    const matchesCat = quickCategory === 'all' || item.category === quickCategory;
    const matchesQuery =
      !quickSearch.trim() ||
      item.name.toLowerCase().includes(quickSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(quickSearch.toLowerCase());
    return matchesAud && matchesCat && matchesQuery;
  }).length;

  const navigateWithFilters = (aud = quickAudience, cat = quickCategory, q = quickSearch) => {
    const params = new URLSearchParams();
    if (aud && aud !== 'all') params.set('audience', aud);
    if (cat && cat !== 'all') params.set('category', cat);
    if (q.trim()) params.set('q', q.trim());
    const qs = params.toString();
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(qs ? `/services?${qs}` : '/services');
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#E8E7E2]/98 backdrop-blur-md shadow-[0_8px_28px_rgba(26,28,23,0.1)] border-b border-[#B5A486]/65'
          : 'bg-[#E8E7E2]/95 backdrop-blur-md border-b border-[#B5A486]/45'
      }`}
    >
      <div className="atelier-container">
        <div className="flex items-center justify-between h-[64px] sm:h-[72px] 2xl:h-[80px] min-[2048px]:h-[92px]">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 2xl:gap-3 focus:outline-none"
            aria-label="Lumière Atelier Home"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 2xl:w-10 2xl:h-10 min-[2048px]:w-11 min-[2048px]:h-11 rounded-full bg-[#264233] border border-[#B5A486] flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
              <Sparkles className="w-4 h-4 2xl:w-5 2xl:h-5 text-[#BCC2A8]" strokeWidth={1.6} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-xl lg:text-2xl 2xl:text-[26px] min-[2048px]:text-3xl tracking-wide font-semibold text-[#2B362E]">
                Lumière Atelier
              </span>
              <span className="text-xs sm:text-xs 2xl:text-xs min-[2048px]:text-sm uppercase tracking-[0.22em] text-[#264233]/80 mt-0.5">
                Unisex Salon & Parlor
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 2xl:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              if (item.path === '/services') {
                const isServicesRoute = location.pathname === '/services';
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    className="relative px-2.5 xl:px-3.5 2xl:px-4 min-[2048px]:px-5 py-2 min-[2048px]:py-2.5 text-[13px] xl:text-sm 2xl:text-[15px] min-[2048px]:text-base font-medium tracking-wide whitespace-nowrap inline-flex items-center gap-1 transition-colors"
                  >
                    <span
                      className={`relative z-10 transition-colors duration-300 ${
                        isServicesRoute || servicesOpen
                          ? 'text-[#E8E7E2]'
                          : 'text-[#1A1C17] hover:text-[#264233]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <ChevronDown
                      className={`relative z-10 w-3.5 h-3.5 transition-transform duration-300 ${
                        servicesOpen
                          ? 'rotate-180 text-[#BCC2A8]'
                          : isServicesRoute
                          ? 'text-[#BCC2A8]'
                          : 'text-[#264233]'
                      }`}
                    />
                    {(isServicesRoute || servicesOpen) && (
                      <motion.span
                        layoutId="nav-silk-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#264233] border border-[#B5A486]"
                      />
                    )}
                  </button>
                );
              }

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className="relative px-2.5 xl:px-3.5 2xl:px-4 min-[2048px]:px-5 py-2 min-[2048px]:py-2.5 text-[13px] xl:text-sm 2xl:text-[15px] min-[2048px]:text-base font-medium tracking-wide whitespace-nowrap transition-colors"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`relative z-10 transition-colors duration-300 ${
                          isActive
                            ? 'text-[#E8E7E2]'
                            : 'text-[#1A1C17] hover:text-[#264233]'
                        }`}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-silk-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#264233] border border-[#B5A486]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#264233] text-[#E8E7E2] border border-[#B5A486]/70 px-4 xl:px-5 2xl:px-6 min-[2048px]:px-7 py-2 2xl:py-2.5 min-[2048px]:py-3 text-xs xl:text-sm 2xl:text-[15px] min-[2048px]:text-base font-semibold tracking-wide whitespace-nowrap hover:bg-[#2F3C35] transition-colors duration-300 shadow-sm"
            >
              <Calendar className="w-4 h-4 shrink-0 text-[#BCC2A8]" strokeWidth={1.8} />
              <span className="lg:hidden xl:inline">Book Appointment</span>
              <span className="hidden lg:inline xl:hidden">Book Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#B5A486] bg-[#264233] text-[#E8E7E2] hover:bg-[#2F3C35] transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* In-Flow Desktop Services Filter Bar */}
      <AnimatePresence initial={false}>
        {servicesOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block overflow-hidden bg-[#264233] border-t border-[#B5A486]/50"
          >
            <div className="atelier-container py-4 space-y-3">
              {/* Row 1: Search + Audience Filter For */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    navigateWithFilters();
                  }}
                  className="flex items-center gap-2 flex-1 min-w-[260px] max-w-md"
                >
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-[#BCC2A8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={quickSearch}
                      onChange={(e) => setQuickSearch(e.target.value)}
                      placeholder="Search fade, beard, facial, blowout..."
                      className="w-full rounded-full bg-[#2F3C35] border border-[#B5A486]/60 pl-9 pr-3 py-1.5 text-xs text-[#E8E7E2] placeholder:text-[#BCC2A8]/65 focus:outline-none focus:border-[#B5A486]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#B5A486] text-[#1A1C17] px-4 py-1.5 text-xs font-semibold hover:bg-[#BCC2A8] transition-colors shrink-0"
                  >
                    Search ({quickMatchesCount})
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#BCC2A8] font-semibold mr-1">
                    Filter For:
                  </span>
                  {AUDIENCE_FILTERS.map((aud) => {
                    const active = quickAudience === aud.id;
                    return (
                      <button
                        key={aud.id}
                        type="button"
                        onClick={() => {
                          setQuickAudience(aud.id);
                          navigateWithFilters(aud.id, quickCategory, quickSearch);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#B5A486] text-[#1A1C17] border-[#B5A486]'
                            : 'bg-[#2F3C35] text-[#BCC2A8] border-[#B5A486]/35 hover:border-[#B5A486]'
                        }`}
                      >
                        {aud.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setServicesOpen(false)}
                  aria-label="Close services filter bar"
                  className="w-7 h-7 rounded-full border border-[#B5A486]/60 text-[#BCC2A8] flex items-center justify-center hover:bg-[#2F3C35]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Row 2: All Ritual Categories + Direct Link */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#989F8F]/25">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#989F8F] font-semibold mr-1">
                    Rituals:
                  </span>
                  {SERVICE_CATEGORIES.map((cat) => {
                    const active = quickCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setQuickCategory(cat.id);
                          navigateWithFilters(quickAudience, cat.id, quickSearch);
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[#E8E7E2] text-[#264233] border-[#B5A486]'
                            : 'bg-[#2F3C35] text-[#BCC2A8] border-[#B5A486]/35 hover:text-[#E8E7E2] hover:border-[#B5A486]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  to="/services"
                  onClick={() => setServicesOpen(false)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#BCC2A8] hover:text-[#E8E7E2] transition-colors whitespace-nowrap"
                >
                  <span>Full Service Menu</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#B5A486]/45 bg-[#264233]"
          >
            <div className="px-5 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
              {NAV_LINKS.map((item, idx) => {
                if (item.path === '/services') {
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.3 }}
                      className="rounded-2xl bg-[#2F3C35] border border-[#B5A486]/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-base font-medium text-[#E8E7E2]"
                      >
                        <span className="font-serif text-xl">{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#BCC2A8] transition-transform ${
                            mobileServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="px-4 pb-4 space-y-2.5 border-t border-[#B5A486]/25 pt-3"
                          >
                            <div className="relative">
                              <Search className="w-3.5 h-3.5 text-[#BCC2A8] absolute left-3 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                value={quickSearch}
                                onChange={(e) => setQuickSearch(e.target.value)}
                                placeholder="Search services..."
                                className="w-full rounded-full bg-[#264233] border border-[#B5A486]/50 pl-9 pr-3 py-1.5 text-xs text-[#E8E7E2] placeholder:text-[#BCC2A8]/65 focus:outline-none"
                              />
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {AUDIENCE_FILTERS.map((aud) => (
                                <button
                                  key={aud.id}
                                  type="button"
                                  onClick={() => navigateWithFilters(aud.id, 'all', quickSearch)}
                                  className="px-2.5 py-1 rounded-full text-xs bg-[#264233] text-[#BCC2A8] border border-[#B5A486]/50"
                                >
                                  {aud.label}
                                </button>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {SERVICE_CATEGORIES.map((cat) => (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onClick={() => navigateWithFilters('all', cat.id, quickSearch)}
                                  className="px-2.5 py-1 rounded-full text-xs bg-[#2B362E] text-[#E8E7E2] border border-[#B5A486]/40"
                                >
                                  {cat.label}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035, duration: 0.3 }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-4 py-2.5 rounded-2xl text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#2F3C35] text-[#E8E7E2] border border-[#B5A486]'
                            : 'text-[#BCC2A8] hover:bg-[#2F3C35]/70 hover:text-[#E8E7E2]'
                        }`
                      }
                    >
                      <span className="font-serif text-xl">{item.label}</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#B5A486] opacity-90" />
                    </NavLink>
                  </motion.div>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[#989F8F]/30 flex flex-col sm:flex-row gap-2.5">
                <Link
                  to="/book"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8E7E2] text-[#264233] px-5 py-2.5 text-sm font-semibold hover:bg-[#BCC2A8] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  Book Your Ritual
                </Link>
                <a
                  href="tel:+919845072190"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#B5A486] px-5 py-2.5 text-sm font-medium text-[#E8E7E2] hover:bg-[#2F3C35] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#BCC2A8]" />
                  +91 98450 72190
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
