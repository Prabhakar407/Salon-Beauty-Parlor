import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageTransition, SilkReveal } from '../components/common/PageTransition';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';

export function WhyChooseUsPage() {
  return (
    <PageTransition>
      <WhyChooseUsSection />
      <section className="py-14 bg-[#E8E7E2]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SilkReveal className="rounded-3xl bg-[#264233] border-2 border-[#B5A486] p-8 sm:p-12 space-y-4 shadow-xl">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#E8E7E2]">
              Experience the Atelier Standard in Person
            </h2>
            <p className="text-sm text-[#BCC2A8] max-w-xl mx-auto">
              Reserve your tailored hair, men’s grooming, facial, or bridal ritual with our master team.
            </p>
            <div className="pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#E8E7E2] border border-[#B5A486] text-[#264233] px-7 py-3 text-sm font-semibold hover:bg-[#BCC2A8] transition-colors"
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
