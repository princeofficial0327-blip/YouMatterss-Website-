import React from 'react';
import { motion } from 'framer-motion';
import { ValueItem } from '../types';

const values: ValueItem[] = [
  {
    number: '01',
    title: 'BOLDNESS',
    description: "We don't believe in playing safe when the opportunity calls for something better.",
  },
  {
    number: '02',
    title: 'OWNERSHIP',
    description: 'We treat every project like it matters because it does.',
  },
  {
    number: '03',
    title: 'SIMPLICITY',
    description: 'Great work should be clear, useful and easy to understand.',
  },
  {
    number: '04',
    title: 'IMPACT',
    description: 'Creative work should create movement, not just decoration.',
  },
  {
    number: '05',
    title: 'CURIOSITY',
    description: 'We keep learning, experimenting and finding better ways to solve problems.',
  },
  {
    number: '06',
    title: 'PEOPLE',
    description: 'Behind every click, lead, sale and metric is a real person.',
  },
];

export const Values: React.FC = () => {
  return (
    <section id="studios" className="w-full bg-[#FBFBFC] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                OPERATING PRINCIPLES
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase text-black">
              OUR VALUES
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-semibold tracking-wider uppercase text-neutral-600 leading-relaxed">
            THE NON-NEGOTIABLES BEHIND EVERY SYSTEM WE ARCHITECT AND EVERY BRAND WE LAUNCH.
          </p>
        </div>

        {/* 6-Card Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-14 sm:mt-20">
          {values.map((item, idx) => (
            <motion.div
              key={item.number}
              id={`value-card-${item.number}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="bg-white p-8 sm:p-10 border border-neutral-200 shadow-sm flex flex-col justify-between group hover:border-black transition-all duration-300 relative overflow-hidden"
            >
              {/* Corner accent mark */}
              <div className="w-1.5 h-1.5 bg-[#5E0ED7] absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <span className="text-sm font-semibold tracking-widest text-[#5E0ED7] block mb-6">
                  {item.number}
                </span>

                <h3 className="text-xl sm:text-2xl font-semibold tracking-wider uppercase text-black mb-4 group-hover:text-[#5E0ED7] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-100 flex items-center justify-between text-[10px] font-semibold tracking-widest text-neutral-400 uppercase">
                <span>ETHOS 0{idx + 1}</span>
                <span className="group-hover:text-black transition-colors">ACTIVE</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
