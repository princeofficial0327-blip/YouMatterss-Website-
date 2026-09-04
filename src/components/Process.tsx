import React from 'react';
import { motion } from 'framer-motion';
import { ProcessStep } from '../types';

const steps: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'We understand your business, audience, competition, goals, and opportunity.',
  },
  {
    step: '02',
    title: 'DEFINE',
    description: 'We turn insights into a clear creative and growth strategy.',
  },
  {
    step: '03',
    title: 'CREATE',
    description: 'We design the brand, content, website, campaigns, and digital experiences.',
  },
  {
    step: '04',
    title: 'GROW',
    description: 'We launch, measure, optimize, and continuously improve performance.',
  },
];

export const Process: React.FC = () => {
  return (
    <section id="story" className="w-full bg-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                OUR APPROACH
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase text-black">
              HOW WE BUILD
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-semibold tracking-wider uppercase text-neutral-600 leading-relaxed">
            FOUR RIGOROUS STAGES OF ARCHITECTING BRANDS AND DIGITAL ACQUISITION SYSTEMS.
          </p>
        </div>

        {/* 4 Steps Horizontal / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mt-16 sm:mt-20">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              id={`process-step-${item.step}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col border-t-2 border-black pt-6 group relative"
            >
              {/* Step indicator */}
              <div className="flex items-baseline justify-between mb-8">
                <span className="text-3xl sm:text-4xl md:text-5xl font-semibold text-black tracking-tight group-hover:text-[#5E0ED7] transition-colors">
                  {item.step}
                </span>
                <span className="text-[10px] font-semibold tracking-widest uppercase text-neutral-400">
                  PHASE
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold tracking-wider uppercase text-black mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-600 normal-case font-normal leading-relaxed">
                {item.description}
              </p>

              {/* Subtle hover accent line */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#5E0ED7] transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
