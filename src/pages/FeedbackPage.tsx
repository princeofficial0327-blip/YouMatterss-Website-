import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { TestimonialItem } from '../types';

interface FeedbackPageProps {
  onOpenMenu: () => void;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: '1',
    quote: 'YOUMATTERS TRANSFORMED OUR POSITIONING ENTIRELY. WE STOPPED COMPETING ON PRICE AND COMMENCED CLOSING ENTERPRISE CONTRACTS AT 3X OUR PREVIOUS VALUATION.',
    attribution: 'FOUNDER & CEO',
    role: 'AUTONOMOUS LOGISTICS PLATFORM',
    metric: '3.4X PIPELINE EXPANSION',
  },
  {
    id: '2',
    quote: 'THEIR CREATIVE RIGOR IS UNMATCHED. THE REBRAND AND WEB ARCHITECTURE DELIVERED A VISUAL AUTHORITY THAT IMMEDIATELY RESONATED WITH TIER-1 INSTITUTIONAL INVESTORS.',
    attribution: 'MANAGING PARTNER',
    role: 'GLOBAL EARLY-STAGE FUND',
    metric: 'SEED ROUND OVERSUBSCRIBED',
  },
  {
    id: '3',
    quote: 'WE HAD BURNED BUDGET WITH THREE CONVENTIONAL AGENCIES WHO DELIVERED COOKIE-CUTTER ADS. YOUMATTERS BUILT A HIGH-PERFORMANCE ENGINE THAT DROPPED OUR CAC BY 42%.',
    attribution: 'CHIEF COMMERCIAL OFFICER',
    role: 'DIRECT CONSUMER COMMERCE',
    metric: '42% REDUCTION IN CAC',
  },
  {
    id: '4',
    quote: 'THE LEVEL OF CARE, SPEED, AND INTELLECTUAL HONESTY YOUMATTERS BRINGS TO EVERY STRATEGY SESSION IS UNPRECEDENTED IN THE INDUSTRY.',
    attribution: 'CO-FOUNDER',
    role: 'DEVELOPER INFRASTRUCTURE SUITE',
    metric: 'CATEGORY LEADERSHIP',
  },
];

export const FeedbackPage: React.FC<FeedbackPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Ambient atmospheric glow */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              07 / FEEDBACK
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            WORDS THAT MATTER.
          </h1>

          <p className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
            HEAR DIRECTLY FROM THE AMBITIOUS FOUNDERS, DIRECTORS, AND EXECUTIVES WE PARTNER WITH.
          </p>
        </div>
      </section>

      {/* Featured Testimonial Slider (Typography-driven Luxury Editorial) */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          {/* Controls Bar */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-900">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-black text-[#5E0ED7]">
                0{activeIndex + 1} / 0{testimonialsData.length}
              </span>
              <span className="text-xs text-[#777777] font-bold uppercase tracking-widest">
                • VERIFIED CLIENT PARTNERSHIP
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Featured Card */}
          <TiltCard className="bg-[#050505] border border-neutral-800 p-8 sm:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative">
            <div className="w-12 h-12 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] mb-8">
              <Quote className="w-6 h-6" />
            </div>

            <h2 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase text-white leading-snug mb-10 font-['Inter',sans-serif]">
              “{current.quote}”
            </h2>

            <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm sm:text-base font-black tracking-widest uppercase text-white">
                  — {current.attribution}
                </h4>
                <p className="text-xs font-mono font-bold text-[#777777] uppercase mt-0.5">
                  {current.role}
                </p>
              </div>

              <div className="px-4 py-1.5 bg-[#080808] border border-neutral-800 text-xs font-mono font-bold text-[#5E0ED7] uppercase">
                {current.metric}
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Grid of All Editorial Quotes */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-white">
              EXECUTIVE ENDORSEMENTS
            </h3>
            <span className="text-xs font-mono font-bold text-[#777777] uppercase">
              CONFIDENTIAL CLIENT DOSSIER
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsData.map((item, i) => (
              <TiltCard
                key={item.id}
                className="bg-[#050505] border border-neutral-900 hover:border-neutral-800 p-8 sm:p-10 flex flex-col justify-between min-h-[280px] shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#5E0ED7] font-black">#0{i + 1}</span>
                    <span className="text-[10px] font-mono font-bold text-[#777777] uppercase px-2 py-0.5 bg-[#080808] border border-neutral-800">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold uppercase text-[#B8B8B8] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>
                <div className="pt-6 border-t border-neutral-900">
                  <div className="text-xs font-black text-white uppercase tracking-wider">
                    — {item.attribution}
                  </div>
                  <div className="text-[10px] font-mono font-bold text-[#777777] uppercase">
                    {item.role}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          <div className="mt-16 text-center">
            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '09', 'CONTACT')}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase border border-[#5E0ED7]"
            >
              <span>DISCUSS YOUR OBJECTIVES</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </HeavyButton>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
