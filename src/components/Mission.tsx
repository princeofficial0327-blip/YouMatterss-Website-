import React from 'react';
import { motion } from 'framer-motion';

export const Mission: React.FC = () => {
  return (
    <section className="w-full bg-black text-white py-24 sm:py-32 md:py-44 px-5 sm:px-8 md:px-12 relative overflow-hidden border-b border-neutral-900">
      {/* Subtle purple radial aura in corner */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#5E0ED7]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
            OUR MISSION
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-semibold uppercase tracking-tight text-white leading-tight mb-12"
        >
          TO HELP AMBITIOUS BUSINESSES BECOME BRANDS PEOPLE{' '}
          <span className="text-[#5E0ED7]">NOTICE</span>,{' '}
          <span className="text-white">TRUST</span> AND{' '}
          <span className="text-[#5E0ED7]">CHOOSE</span>.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl text-sm sm:text-base md:text-xl font-medium tracking-wide uppercase text-neutral-300 leading-relaxed border-l-2 border-[#5E0ED7] pl-6"
        >
          WE BELIEVE EVERY BUSINESS HAS SOMETHING WORTH SAYING. OUR JOB IS TO HELP YOU SAY IT BETTER — AND BUILD THE DIGITAL SYSTEMS THAT TURN THAT MESSAGE INTO GROWTH.
        </motion.p>
      </div>
    </section>
  );
};
