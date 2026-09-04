import React from 'react';
import { motion } from 'framer-motion';

export const BrandTicker: React.FC = () => {
  const tickerItems = [
    'YOU MATTER.',
    'YOUR BRAND MATTERS.',
    'YOUR GROWTH MATTERS.',
    'CREATIVE. DIGITAL. GROWTH.',
    'FEARLESS VISION DELIVERED.',
  ];

  return (
    <div
      id="brand-ticker"
      className="w-full bg-black text-white py-4 overflow-hidden border-y border-neutral-900 select-none"
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 22,
        }}
      >
        {[...tickerItems, ...tickerItems].map((item, idx) => (
          <div key={idx} className="flex items-center mx-6 sm:mx-8">
            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-200">
              {item}
            </span>
            <span className="ml-6 sm:ml-8 w-2 h-2 rounded-full bg-[#5E0ED7] inline-block" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
