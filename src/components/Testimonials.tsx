import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { TestimonialItem } from '../types';
import { CustomerAvatar } from './CustomerAvatar';
import { maskEmail } from '../utils/feedbackHelper';

const defaultTestimonials: TestimonialItem[] = [
  {
    id: 't-1',
    quote: 'YOUMATTERSS HELPED US TURN OUR IDEAS INTO A BRAND THAT FINALLY FELT LIKE US. THE WHOLE PROCESS WAS SIMPLE, CREATIVE AND PROFESSIONAL.',
    attribution: 'ALEXANDER CHASE',
    role: 'FOUNDER & CEO // DIRECT CONSUMER BRAND',
    email: 'alexander.chase@directbrand.co',
    maskedEmail: 'alexander.chase****@directbrand.co',
  },
  {
    id: 't-2',
    quote: 'THE BIGGEST DIFFERENCE WAS THE STRATEGY. WE STOPPED POSTING JUST TO POST AND STARTED CREATING CONTENT WITH A PURPOSE.',
    attribution: 'MARCUS VANCE',
    role: 'HEAD OF GROWTH // B2B TECH STARTUP',
    email: 'marcus.vance@techgrowth.io',
    maskedEmail: 'marcus.vance****@techgrowth.io',
  },
  {
    id: 't-3',
    quote: 'THEIR APPROACH IS CREATIVE WITHOUT LOSING SIGHT OF BUSINESS. THE WORK FEELS MODERN, BUT MORE IMPORTANTLY, IT FEELS EFFECTIVE.',
    attribution: 'ELENA STERLING',
    role: 'CREATIVE DIRECTOR // LIFESTYLE VENTURES',
    email: 'elena.sterling@lifestyleventures.com',
    maskedEmail: 'elena.sterling****@lifestyleventures.com',
  },
];

export const Testimonials: React.FC = () => {
  const [items, setItems] = useState<TestimonialItem[]>(defaultTestimonials);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('youmatters_user_reviews');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const sanitized = parsed.map((item) => ({
            ...item,
            maskedEmail: item.maskedEmail || (item.email ? maskEmail(item.email) : ''),
          }));
          setItems([...sanitized, ...defaultTestimonials]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const prev = () => {
    setCurrentIndex((c) => (c === 0 ? items.length - 1 : c - 1));
  };

  const next = () => {
    setCurrentIndex((c) => (c === items.length - 1 ? 0 : c + 1));
  };

  const current = items[currentIndex] || items[0];

  return (
    <section id="feedback" className="w-full bg-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-bold tracking-[0.14em] uppercase text-neutral-500">
                REPUTATION & PARTNERSHIPS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight uppercase text-black">
              PEOPLE WHO MATTER
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-neutral-700 leading-relaxed">
            PERSPECTIVES FROM FOUNDERS AND PRODUCT TEAMS WHO TRUSTED US WITH THEIR BRANDS.
          </p>
        </div>

        {/* Testimonial Stage */}
        <div className="mt-14 sm:mt-20 max-w-5xl mx-auto bg-[#FBFBFC] border border-neutral-200 p-8 sm:p-14 md:p-18 relative">
          <Quote className="w-12 h-12 text-[#5E0ED7]/20 absolute top-8 left-8 sm:top-12 sm:left-12" />

          <div className="min-h-[220px] sm:min-h-[200px] flex flex-col justify-center relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <blockquote className="text-lg sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-black leading-snug">
                  “{current.quote}”
                </blockquote>

                <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Customer Identity: Profile Picture + Name + Masked Email */}
                  <div className="flex items-center gap-4">
                    <CustomerAvatar
                      name={current.attribution}
                      avatarUrl={current.avatarUrl}
                      size="md"
                      lightTheme={true}
                    />
                    <div>
                      <div className="text-sm font-bold tracking-[0.12em] uppercase text-black">
                        — {current.attribution}
                      </div>
                      {/* Privacy-Protected Masked Email Address */}
                      {current.maskedEmail && (
                        <div className="flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider text-[#5E0ED7]">
                          <span>{current.maskedEmail}</span>
                          <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#5E0ED7]/10 text-[#5E0ED7] border border-[#5E0ED7]/20 font-mono font-bold">
                            PROTECTED
                          </span>
                        </div>
                      )}
                      <div className="text-xs font-semibold tracking-[0.1em] uppercase text-neutral-500 mt-0.5">
                        {current.role}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs font-mono font-bold tracking-widest uppercase text-neutral-400">
                    [CLIENT RECORD 0{currentIndex + 1} / 0{items.length}]
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="mt-10 pt-6 border-t border-neutral-200 flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-[#5E0ED7]' : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                id="testimonial-prev-btn"
                onClick={prev}
                className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-black hover:border-black hover:bg-black hover:text-white transition-all cursor-pointer active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                id="testimonial-next-btn"
                onClick={next}
                className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-black hover:border-black hover:bg-black hover:text-white transition-all cursor-pointer active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
