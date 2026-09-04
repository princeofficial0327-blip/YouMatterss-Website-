import React from 'react';
import { motion } from 'framer-motion';
import { Principle } from '../types';

const principles: Principle[] = [
  {
    title: 'CLARITY',
    description: 'We simplify complex ideas into clear brand and marketing direction.',
  },
  {
    title: 'CREATIVITY',
    description: 'We create work that people notice, remember, and want to engage with.',
  },
  {
    title: 'STRATEGY',
    description: 'Every creative decision is connected to a business objective.',
  },
  {
    title: 'GROWTH',
    description: 'We care about outcomes, not just aesthetics.',
  },
];

export const WhyYouMatterss: React.FC = () => {
  return (
    <section className="w-full bg-[#FBFBFC] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
              PHILOSOPHY & PURPOSE
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight uppercase text-black leading-tight mb-8">
            WHY YOU MATTERSS
          </h2>

          <div className="space-y-4 text-xl sm:text-2xl md:text-3xl font-semibold uppercase tracking-tight text-black border-l-2 border-[#5E0ED7] pl-6 sm:pl-8">
            <p>BECAUSE YOUR BUSINESS IS MORE THAN A LOGO.</p>
            <p className="text-neutral-500">
              IT IS YOUR STORY. YOUR PEOPLE. YOUR REPUTATION. YOUR FUTURE.
            </p>
          </div>

          <p className="mt-8 text-sm sm:text-base md:text-lg text-neutral-700 leading-relaxed max-w-2xl font-normal">
            YOUMATTERSS exists to help businesses communicate their value clearly, look exceptional, reach the right people, and turn attention into meaningful growth.
          </p>
        </div>

        {/* 4 Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {principles.map((item, idx) => (
            <motion.div
              key={item.title}
              id={`principle-${item.title.toLowerCase()}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white p-8 border border-neutral-200 shadow-sm flex flex-col justify-between group hover:border-[#5E0ED7] transition-all duration-300"
            >
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#5E0ED7] uppercase block mb-6">
                  PRINCIPLE 0{idx + 1}
                </span>
                <h3 className="text-xl font-semibold tracking-wider uppercase text-black mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal normal-case">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                  STANDARD
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 group-hover:bg-[#5E0ED7] transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
