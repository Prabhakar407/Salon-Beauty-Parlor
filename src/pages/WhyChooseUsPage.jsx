import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageTransition, SilkReveal } from '../components/common/PageTransition';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';

export function WhyChooseUsPage() {
  return (
    <PageTransition>
      <WhyChooseUsSection />
      <section className="py-14 bg-[#121212]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SilkReveal className="rounded-3xl bg-[#062419] border border-[#CFA75C]/35 p-8 sm:p-12 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#E8D09B]">
              Experience the Atelier Standard in Person
            </h2>
            <p className="text-sm text-[#EAE3D5]/75 max-w-xl mx-auto">
              Reserve your tailored hair, men’s grooming, facial, or bridal ritual with our master team.
            </p>
            <div className="pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#CFA75C] text-[#121212] px-7 py-3 text-sm font-semibold hover:bg-[#E8D09B] transition-colors"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </SilkReveal>
        </div>
      </section>
    </PageTransition>
  );
}
