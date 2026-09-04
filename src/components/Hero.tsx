import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from './Navbar';
import { usePageTransition } from './PageTransitionOverlay';

interface HeroProps {
  onOpenMenu: () => void;
}

const stats = [
  { value: '300', labelTop: 'CRAFTED', labelBottom: 'BRANDS' },
  { value: '200', labelTop: 'DIGITAL', labelBottom: 'PRODUCTS' },
  { value: '100', labelTop: 'VENTURES', labelBottom: 'FUNDED' },
];

const headingWords = ['Fearless', 'Vision', 'Delivered'];

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const Hero: React.FC<HeroProps> = ({ onOpenMenu }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { transitionTo } = usePageTransition();

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    transitionTo('#contact', 'INITIATE COLLABORATION');
  };

  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    transitionTo('#work', 'SELECTED WORK');
  };

  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden font-['Inter',sans-serif] bg-neutral-100"
    >
      {/* Background Video: full-screen, autoplay, loop, muted, object-cover */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle translucent veil to ensure pristine typography legibility while showcasing the video */}
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[0.5px] pointer-events-none" />
      </div>

      {/* 1. TOP NAV (fixed height structure) */}
      <Navbar onOpenMenu={onOpenMenu} />

      {/* 2. STATS ROW (middle section: flex-1, vertically centered, right-aligned) */}
      <div className="relative z-10 flex-1 flex items-center justify-end px-5 sm:px-8 md:px-12 py-8 md:py-0">
        <div className="flex items-center gap-5 sm:gap-8 md:gap-10">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.labelTop}
              id={`stat-card-${idx}`}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              custom={idx + 2}
              className="text-right flex flex-col items-end"
            >
              {/* Number with "+" rendered separately in accent color #5E0ED7 at 0.5em */}
              <div
                className="font-semibold text-black leading-none flex items-baseline justify-end tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3.5rem)' }}
              >
                <span className="text-[#5E0ED7] font-semibold select-none mr-0.5 text-[0.5em] relative -top-[0.25em]">
                  +
                </span>
                <span>{stat.value}</span>
              </div>
              {/* Label: text-[10px] sm:text-xs md:text-sm, font-semibold, tracking-widest, uppercase, black */}
              <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black whitespace-pre-line leading-tight">
                {stat.labelTop}
                {'\n'}
                {stat.labelBottom}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. BOTTOM SECTION (pinned to bottom with padding) */}
      <div className="relative z-10 px-5 sm:px-8 md:px-12 pb-8 md:pb-12 flex flex-col gap-6 md:gap-12">
        {/* Row A (tagline + CTA) */}
        <div className="flex flex-row items-center justify-between gap-4">
          {/* Left: Small uppercase tagline */}
          <motion.p
            id="hero-tagline-text"
            variants={fadeUp}
            initial="initial"
            animate="animate"
            custom={5}
            className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black max-w-[130px] sm:max-w-[160px] md:max-w-xs leading-relaxed"
          >
            Shaping Bold
            <br />
            Visions Into Power
            <br />
            For Your Tribe
          </motion.p>

          {/* Right: CTA link "Work With Us" with ArrowUpRight icon */}
          <motion.a
            id="hero-cta-link"
            href="#contact"
            onClick={scrollToContact}
            variants={fadeUp}
            initial="initial"
            animate="animate"
            custom={6}
            className="inline-flex items-center gap-1 sm:gap-2 text-base sm:text-xl md:text-2xl font-semibold text-[#5E0ED7] tracking-widest uppercase whitespace-nowrap hover:opacity-80 transition-all duration-200 group cursor-pointer"
          >
            <span>Work With Us</span>
            <ArrowUpRight className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </motion.a>
        </div>

        {/* Row B (description + main heading) */}
        <div className="flex flex-row items-end justify-between gap-3 sm:gap-4">
          {/* Left: Fixed-width container containing description */}
          <motion.div
            id="hero-description-block"
            variants={fadeUp}
            initial="initial"
            animate="animate"
            custom={7}
            className="w-[120px] sm:w-[180px] md:w-[280px] shrink-0 flex flex-col gap-3"
          >
            <p className="text-[9px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black text-left md:text-right leading-relaxed">
              Creative Studios Built Around Elevating Your Vision Into Striking Reality
            </p>
            <a
              id="hero-secondary-work-link"
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center gap-1 text-[9px] sm:text-xs font-semibold tracking-widest uppercase text-black hover:text-[#5E0ED7] transition-colors duration-200 text-left md:text-right group cursor-pointer"
            >
              <span>Explore Our Work</span>
              <span className="text-[#5E0ED7] transition-transform duration-200 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </motion.div>

          {/* Right: The main heading — three words stacked vertically */}
          <div className="flex flex-col items-end text-right select-none">
            {headingWords.map((word, index) => (
              <div key={word} className="overflow-hidden">
                <motion.h1
                  id={`hero-heading-${word.toLowerCase()}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.4 + index * 0.14,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-semibold text-black uppercase text-right leading-[0.88] tracking-tight block"
                  style={{
                    fontSize: 'clamp(2rem, 9vw, 9rem)',
                    lineHeight: 0.88,
                  }}
                >
                  {word}
                </motion.h1>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
