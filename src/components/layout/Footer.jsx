import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Clock, Phone, Mail, Instagram, ArrowRight, Check } from 'lucide-react';
import { NAV_LINKS } from '../../data/salonData';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#062419] text-[#E8D09B] border-t border-[#CFA75C]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#121212] border border-[#CFA75C]/60 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#E8D09B]" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-wide text-[#E8D09B]">
                  Lumière Atelier
                </p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#CFA75C]">
                  Unisex Salon & Beauty Parlor
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#EAE3D5]/75 leading-relaxed">
              An atmospheric unisex sanctuary devoted to hair artistry, men’s precision
              grooming, sculpted skincare rituals, and bridal radiance.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#CFA75C]/35 bg-[#121212]/60 flex items-center justify-center text-[#E8D09B] hover:bg-[#173A2A] hover:border-[#CFA75C] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:concierge@lumiereatelier.com"
                aria-label="Email Concierge"
                className="w-9 h-9 rounded-full border border-[#CFA75C]/35 bg-[#121212]/60 flex items-center justify-center text-[#E8D09B] hover:bg-[#173A2A] hover:border-[#CFA75C] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E8D09B] mb-4">Explore Pages</h3>
            <ul className="space-y-2.5 text-sm text-[#EAE3D5]/75">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#CFA75C] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/book"
                  className="text-[#CFA75C] hover:text-[#E8D09B] transition-colors inline-flex items-center gap-1.5 font-medium"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E8D09B] mb-4">Sanctuary & Hours</h3>
            <ul className="space-y-3 text-sm text-[#EAE3D5]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#CFA75C] shrink-0 mt-0.5" />
                <span>42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#CFA75C] shrink-0 mt-0.5" />
                <span>
                  Mon, Wed – Sat: 9:30 AM – 7:30 PM
                  <br />
                  Sun: 10:30 AM – 5:00 PM (Tue Closed)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#CFA75C] shrink-0" />
                <span>+91 98450 72190</span>
              </li>
            </ul>
          </div>

          {/* Seasonal Notes Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E8D09B] mb-4">Seasonal Notes</h3>
            <p className="text-sm text-[#EAE3D5]/75 mb-4">
              Receive seasonal ritual menus, grooming openings, and botanical care notes.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex rounded-full bg-[#121212] border border-[#CFA75C]/35 p-1 focus-within:border-[#CFA75C] transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent px-3.5 py-2 text-xs sm:text-sm text-[#E8D09B] placeholder:text-[#EAE3D5]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#CFA75C] text-[#121212] px-4 py-2 text-xs font-semibold hover:bg-[#E8D09B] transition-colors shrink-0"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : 'Join'}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#CFA75C]">
                  Thank you — you’re on the Atelier guest list.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#173A2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE3D5]/55">
          <p>© {new Date().getFullYear()} Lumière Atelier Unisex Salon & Beauty Parlor. All rights reserved.</p>
          <p className="tracking-wider uppercase text-[#CFA75C]/80">Botanical Craft · Mindful Luxury</p>
        </div>
      </div>
    </footer>
  );
}
