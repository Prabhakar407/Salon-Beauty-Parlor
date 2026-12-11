import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Search, Check, ArrowRight, Sparkles } from 'lucide-react';
import { PageTransition, SilkReveal, useIsDesktop } from '../components/common/PageTransition';
import { SalonArtwork } from '../components/common/SalonArtwork';
import { AUDIENCE_FILTERS, SERVICE_CATEGORIES, SERVICES } from '../data/salonData';

const AUDIENCE_LABEL = {
  unisex: 'Unisex',
  women: "Women's",
  men: "Men's",
};

export function ServicesPage() {
  const isDesktop = useIsDesktop();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [audience, setAudience] = useState(searchParams.get('audience') || 'all');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    const paramAud = searchParams.get('audience') || 'all';
    const paramQ = searchParams.get('q') || '';
    setActiveCategory(paramCat);
    setAudience(paramAud);
    setQuery(paramQ);
  }, [searchParams]);

  const updateParams = (nextAud, nextCat, nextQ) => {
    const params = new URLSearchParams();
    if (nextAud && nextAud !== 'all') params.set('audience', nextAud);
    if (nextCat && nextCat !== 'all') params.set('category', nextCat);
    if (nextQ.trim()) params.set('q', nextQ.trim());
    setSearchParams(params, { replace: true });
  };

  const filteredServices = SERVICES.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesAudience =
      audience === 'all' ||
      item.audience === audience ||
      (audience === 'men' && item.audience === 'unisex') ||
      (audience === 'women' && item.audience === 'unisex');
    const matchesSearch =
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesAudience && matchesSearch;
  });

  return (
    <PageTransition>
      <section className="pt-4 pb-8 sm:pt-5 sm:pb-10 lg:pt-4 lg:pb-8 bg-[#E8E7E2]">
        <div className="atelier-container">
          {/* Header */}
          <SilkReveal className="mb-3 lg:mb-2">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl lg:whitespace-nowrap text-[#2B362E]">
              Hair, Men’s Grooming, Skin &amp; Parlor Rituals
            </h1>
          </SilkReveal>

          {/* Audience Switcher + Category Filter Bar (Laptop+ only; mobile uses Navbar drawer) */}
          <div className="hidden lg:block">
            <div className="flex flex-wrap items-center gap-2 mb-2.5 lg:mb-2">
              <span className="text-xs uppercase tracking-widest text-[#264233] font-semibold mr-2">
                Filter For:
              </span>
              {AUDIENCE_FILTERS.map((aud) => {
                const isActive = audience === aud.id;
                return (
                  <button
                    key={aud.id}
                    type="button"
                    onClick={() => {
                      setAudience(aud.id);
                      updateParams(aud.id, activeCategory, query);
                    }}
                    className={`px-3.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                      isActive
                        ? 'bg-[#264233] text-[#E8E7E2] border-[#264233]'
                        : 'bg-[#E8E7E2] text-[#2B362E] border-[#B5A486] hover:bg-[#BCC2A8]/35'
                    }`}
                  >
                    {aud.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 lg:mb-4 pb-2.5 lg:pb-2 border-b border-[#B5A486]/45">
              <div className="flex flex-wrap gap-2">
                {SERVICE_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        updateParams(audience, cat.id, query);
                      }}
                      className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                        isActive
                          ? 'text-[#E8E7E2] border-transparent'
                          : 'text-[#1A1C17] hover:text-[#264233] bg-[#E8E7E2] border-[#B5A486]/50'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="service-tab-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#264233] border border-[#B5A486]"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#264233] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    const next = e.target.value;
                    setQuery(next);
                    updateParams(audience, activeCategory, next);
                  }}
                  placeholder="Search fade, beard, facial, blowout..."
                  className="w-full rounded-full bg-[#E8E7E2] border border-[#B5A486] pl-10 pr-4 py-2 text-sm text-[#1A1C17] placeholder:text-[#2F3C35]/60 focus:outline-none focus:border-[#264233]"
                />
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <motion.div layout className="w-full md:w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 min-[2048px]:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => (
                <motion.div
                  key={service.id}
                  layout
                  exit={isDesktop ? { opacity: 0, scale: 0.96 } : undefined}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.article
                    initial={isDesktop ? { opacity: 0, y: 26 } : { opacity: 1, y: 10, scale: 0.985 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={isDesktop ? { once: true, amount: 0.12 } : { once: true, amount: 0.01, margin: '80px 0px' }}
                    whileHover={isDesktop ? { y: -4, transition: { duration: 0.35 } } : undefined}
                    transition={{
                      duration: isDesktop ? 0.7 : 0.26,
                      delay: isDesktop ? (idx % 2) * 0.1 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group h-full grid grid-cols-1 sm:grid-cols-12 rounded-3xl bg-[#264233] border border-[#B5A486]/70 hover:border-[#B5A486] overflow-hidden shadow-[0_14px_34px_rgba(26,28,23,0.14)] transition-colors"
                  >
                  <div className="sm:col-span-5 min-[2048px]:col-span-6 aspect-[4/3.6] sm:aspect-[3/4] sm:h-full bg-[#2F3C35] overflow-hidden">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <SalonArtwork
                        variant={service.artwork}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="sm:col-span-7 min-[2048px]:col-span-6 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#BCC2A8] mb-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#2F3C35] border border-[#B5A486]/60 px-2.5 py-0.5 text-xs font-medium text-[#E8E7E2]">
                            {service.badge}
                          </span>
                          <span className="rounded-full bg-[#2B362E] px-2.5 py-0.5 text-xs font-medium text-[#BCC2A8] border border-[#B5A486]/45">
                            {AUDIENCE_LABEL[service.audience]}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#B5A486]" />
                          {service.duration}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 mb-2">
                        <h2 className="font-serif text-2xl text-[#E8E7E2]">
                          {service.name}
                        </h2>
                        <span className="font-serif text-xl font-semibold text-[#BCC2A8] shrink-0">
                          ₹{service.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#BCC2A8] leading-relaxed mb-4">
                        {service.description}
                      </p>

                      <ul className="space-y-1.5 mb-5">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-[#BCC2A8]">
                            <Check className="w-3.5 h-3.5 text-[#B5A486] shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/book?service=${service.id}`}
                      className="group/btn self-center lg:self-start w-fit inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8E7E2] border border-[#B5A486] hover:bg-[#BCC2A8] text-[#264233] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:rotate-12" />
                      <span>Reserve This Ritual</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </Link>
                  </div>
                  </motion.article>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredServices.length === 0 && (
            <div className="text-center py-16 rounded-3xl bg-[#264233] border border-[#B5A486]">
              <p className="font-serif text-2xl text-[#E8E7E2] mb-2">No matching rituals found</p>
              <p className="text-sm text-[#BCC2A8] mb-4">
                Try clearing your search or switching ritual categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setAudience('all');
                  setQuery('');
                  setSearchParams({}, { replace: true });
                }}
                className="rounded-full bg-[#E8E7E2] text-[#264233] px-5 py-2 text-xs font-semibold hover:bg-[#BCC2A8] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
