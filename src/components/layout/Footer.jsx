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
    <footer className="bg-[#2F3C35] text-[#BCC2A8] border-t border-[#B5A486]/45">
      <div className="atelier-container py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#264233] border border-[#B5A486] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#BCC2A8]" strokeWidth={1.6} />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-wide text-[#E8E7E2]">
                  Lumière Atelier
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-[#BCC2A8]">
                  Unisex Salon & Beauty Parlor
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#BCC2A8] leading-relaxed">
              An atmospheric unisex sanctuary devoted to hair artistry, men’s precision
              grooming, sculpted skincare rituals, and bridal radiance.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#B5A486]/60 bg-[#264233] flex items-center justify-center text-[#BCC2A8] hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:concierge@lumiereatelier.com"
                aria-label="Email Concierge"
                className="w-9 h-9 rounded-full border border-[#B5A486]/60 bg-[#264233] flex items-center justify-center text-[#BCC2A8] hover:bg-[#B5A486] hover:text-[#1A1C17] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E8E7E2] mb-4">Explore Pages</h3>
            <ul className="space-y-2.5 text-sm text-[#BCC2A8]">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-[#E8E7E2] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/book"
                  className="text-[#E8E7E2] hover:text-[#B5A486] transition-colors inline-flex items-center gap-1.5 font-medium"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E8E7E2] mb-4">Sanctuary & Hours</h3>
            <ul className="space-y-3 text-sm text-[#BCC2A8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B5A486] shrink-0 mt-0.5" />
                <span>42, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B5A486] shrink-0 mt-0.5" />
                <span>
                  Mon, Wed – Sat: 9:30 AM – 7:30 PM
                  <br />
                  Sun: 10:30 AM – 5:00 PM (Tue Closed)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B5A486] shrink-0" />
                <span>+91 98450 72190</span>
              </li>
            </ul>
          </div>

          {/* Seasonal Notes Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#E8E7E2] mb-4">Seasonal Notes</h3>
            <p className="text-sm text-[#BCC2A8] mb-4">
              Receive seasonal ritual menus, grooming openings, and botanical care notes.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex rounded-full bg-[#264233] border border-[#B5A486]/60 p-1 focus-within:border-[#B5A486] transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent px-3.5 py-2 text-xs sm:text-sm text-[#E8E7E2] placeholder:text-[#989F8F] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#B5A486] text-[#1A1C17] px-4 py-2 text-xs font-semibold hover:bg-[#BCC2A8] transition-colors shrink-0"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : 'Join'}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#E8E7E2]">
                  Thank you — you’re on the Atelier guest list.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#989F8F]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#989F8F]">
          <p>© {new Date().getFullYear()} Lumière Atelier Unisex Salon & Beauty Parlor. All rights reserved.</p>
          <p className="tracking-wider uppercase text-[#BCC2A8]">Botanical Craft · Mindful Luxury</p>
        </div>
      </div>
    </footer>
  );
}
