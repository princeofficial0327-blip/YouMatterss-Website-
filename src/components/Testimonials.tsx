import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TestimonialItem } from '../types';

const defaultTestimonials: TestimonialItem[] = [
  {
    id: 't-1',
    quote: 'YOUMATTERSS HELPED US TURN OUR IDEAS INTO A BRAND THAT FINALLY FELT LIKE US. THE WHOLE PROCESS WAS SIMPLE, CREATIVE AND PROFESSIONAL.',
    attribution: 'CLIENT TESTIMONIAL',
    role: 'FOUNDER & CEO // DIRECT CONSUMER BRAND',
  },
  {
    id: 't-2',
    quote: 'THE BIGGEST DIFFERENCE WAS THE STRATEGY. WE STOPPED POSTING JUST TO POST AND STARTED CREATING CONTENT WITH A PURPOSE.',
    attribution: 'CLIENT TESTIMONIAL',
    role: 'HEAD OF GROWTH // B2B TECH STARTUP',
  },
  {
    id: 't-3',
    quote: 'THEIR APPROACH IS CREATIVE WITHOUT LOSING SIGHT OF BUSINESS. THE WORK FEELS MODERN, BUT MORE IMPORTANTLY, IT FEELS EFFECTIVE.',
    attribution: 'CLIENT TESTIMONIAL',
    role: 'CREATIVE DIRECTOR // LIFESTYLE VENTURES',
  },
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((c) => (c === 0 ? defaultTestimonials.length - 1 : c - 1));
  };

  const next = () => {
    setCurrentIndex((c) => (c === defaultTestimonials.length - 1 ? 0 : c + 1));
  };

  const current = defaultTestimonials[currentIndex];

  return (
    <section id="feedback" className="w-full bg-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                REPUTATION & PARTNERSHIPS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase text-black">
              PEOPLE WHO MATTER
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-semibold tracking-wider uppercase text-neutral-600 leading-relaxed">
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
                <blockquote className="text-lg sm:text-2xl md:text-3xl font-semibold uppercase tracking-tight text-black leading-snug">
                  “{current.quote}”
                </blockquote>

                <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold tracking-widest uppercase text-[#5E0ED7]">
                      — {current.attribution}
                    </div>
                    <div className="text-[11px] font-semibold tracking-widest uppercase text-neutral-500 mt-0.5">
                      {current.role}
                    </div>
                  </div>

                  <div className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">
                    [EDITABLE CLIENT RECORD 0{currentIndex + 1} / 0{defaultTestimonials.length}]
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="mt-10 pt-6 border-t border-neutral-200 flex items-center justify-between">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {defaultTestimonials.map((_, idx) => (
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
