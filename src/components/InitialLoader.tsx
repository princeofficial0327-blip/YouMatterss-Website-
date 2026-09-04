import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface InitialLoaderProps {
  onComplete: () => void;
}

export const InitialLoader: React.FC<InitialLoaderProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'brand' | 'punchline' | 'done'>('brand');

  useEffect(() => {
    // Stage 1: Brand Name reveals heavily
    const timer1 = setTimeout(() => {
      setStage('punchline');
    }, 700);

    // Stage 2: Punchline reveals heavily, then transitions into the experience
    const timer2 = setTimeout(() => {
      setStage('done');
      setTimeout(onComplete, 550);
    }, 1700);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          key="initial-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[10000] bg-black text-white flex flex-col items-center justify-center select-none overflow-hidden"
        >
          {/* Subtle Blue/Purple Ambient Light (0.05 opacity) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(94,14,215,0.18)_0%,rgba(37,99,235,0.05)_50%,transparent_75%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center px-6 space-y-4">
            {/* YOUMATTERS Brand Name — Bold, Heavy, Monolithic Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif]"
            >
              YOUMATTERS
            </motion.h1>

            {/* Subtle Brand Purple Rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-16 h-[2px] bg-[#5E0ED7] origin-center"
            />

            {/* Punchline Reveal: WHERE LUXURY MEETS PERFORMANCE */}
            <div className="overflow-hidden pt-2">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: stage === 'punchline' ? 1 : 0,
                  y: stage === 'punchline' ? 0 : 16,
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-sm md:text-base font-bold tracking-[0.3em] uppercase text-[#B8B8B8]"
              >
                WHERE LUXURY MEETS PERFORMANCE
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
