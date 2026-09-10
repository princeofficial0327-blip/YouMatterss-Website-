import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Founder } from '../components/Founder';
import { Pricing } from '../components/Pricing';
import { VideoTestimonials } from '../components/VideoTestimonials';
import { OfferCountdown } from '../components/OfferCountdown';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_MEDIA } from '../config/images';

interface HomePageProps {
  onOpenMenu: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenMenu }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  // Pause Hero background video when scrolled out of view or tab hidden to preserve GPU/battery
  useEffect(() => {
    const video = videoRef.current;
    const hero = heroSectionRef.current;
    if (!video || !hero) return;

    let isIntersecting = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry ? entry.isIntersecting : true;
        if (isIntersecting && typeof document !== 'undefined' && !document.hidden) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0 }
    );
    observer.observe(hero);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (isIntersecting) {
        video.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Cinematic opening sequence
  const [openingPhase, setOpeningPhase] = useState<'punchline' | 'reveal' | 'ready'>('punchline');

  useEffect(() => {
    const t1 = setTimeout(() => {
      setOpeningPhase('reveal');
    }, 1400);

    const t2 = setTimeout(() => {
      setOpeningPhase('ready');
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* ========================================================================= */}
      {/* 0. CINEMATIC OPENING OVERLAY: WHERE LUXURY MEETS PERFORMANCE */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {openingPhase !== 'ready' && (
          <motion.div
            key="cinematic-opening"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.03,
              transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
            }}
            className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col items-center justify-center pointer-events-none select-none px-6"
          >
            {/* Extremely subtle blue ambient lighting behind opening */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(94,14,215,0.22)_0%,rgba(37,99,235,0.06)_45%,transparent_75%)]" />

            <div className="relative z-10 max-w-4xl text-center space-y-6">
              {openingPhase === 'punchline' && (
                <motion.div
                  key="phase-punchline"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <span className="text-[11px] sm:text-xs font-black tracking-[0.4em] uppercase text-[#5E0ED7] block font-mono">
                    YOUMATTERS PRESENTS
                  </span>
                  <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
                    WHERE LUXURY MEETS PERFORMANCE
                  </h1>
                </motion.div>
              )}

              {openingPhase === 'reveal' && (
                <motion.div
                  key="phase-reveal"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <span className="text-xs sm:text-sm font-black tracking-[0.35em] uppercase text-[#B8B8B8] block font-mono">
                    FEARLESS VISION DELIVERED
                  </span>
                  <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase text-white font-['Inter',sans-serif]">
                    YOUMATTERS
                  </h2>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 1. CINEMATIC FULLSCREEN HERO SECTION */}
      {/* Clean, cinematic, and focused purely on: */}
      {/* YOUMATTERS / WHERE LUXURY MEETS PERFORMANCE / FEARLESS VISION DELIVERED */}
      {/* ========================================================================= */}
      <section ref={heroSectionRef} className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#000000]">
        {/* Fullscreen Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {DEFAULT_MEDIA.heroVideo && DEFAULT_MEDIA.heroVideo.trim() !== '' ? (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-60 scale-105 filter brightness-95 contrast-125"
              src={DEFAULT_MEDIA.heroVideo.trim()}
            />
          ) : null}
          {/* True cinematic dark grading overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-black pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(94,14,215,0.18)_0%,transparent_60%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.08)_0%,transparent_60%)] pointer-events-none" />
        </div>

        {/* Top Navigation Bar */}
        <div className="relative z-30">
          <Navbar onOpenMenu={onOpenMenu} />
        </div>

        {/* ========================================================================= */}
        {/* 1. HERO COMPOSITION: LEFT = UNOBSTRUCTED ANIMATED RING, RIGHT = HERO COPY */}
        {/* ========================================================================= */}
        <div className="relative z-20 w-full px-5 sm:px-8 md:px-12 pt-6 sm:pt-10 md:pt-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* LEFT COLUMN: UNOBSTRUCTED FOCAL ZONE FOR 3D ANIMATED RING */}
            <div className="hidden lg:block lg:col-span-5 pointer-events-none min-h-[300px]" />

            {/* RIGHT COLUMN: REPOSITIONED HERO COPY */}
            <div className="lg:col-span-7 flex flex-col space-y-4 sm:space-y-6">
              {/* Punchline badge */}
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#CCCCCC]">
                  CREATIVE • DIGITAL • PERFORMANCE
                </span>
              </div>

              {/* Dominant Headline: WHERE LUXURY MEETS PERFORMANCE (Exact font, weight, tracking, size preserved) */}
              <div className="overflow-hidden pt-1">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white uppercase leading-[0.92] select-none font-['Inter',sans-serif]">
                  <div className="overflow-hidden">
                    <motion.div
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      WHERE LUXURY
                    </motion.div>
                  </div>
                  <div className="overflow-hidden">
                    <motion.div
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ delay: 0.28, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="text-white"
                    >
                      MEETS PERFORMANCE
                    </motion.div>
                  </div>
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. OPEN NEGATIVE SPACE / REFINED EDITORIAL STATEMENT & ARROW BUTTON */}
        {/* Placed on the right column so the central/left animated ring remains 100% visible */}
        {/* ========================================================================= */}
        <div className="relative z-20 w-full px-5 sm:px-8 md:px-12 my-auto py-6 sm:py-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Unobstructed zone for animated ring */}
            <div className="hidden lg:block lg:col-span-5 pointer-events-none min-h-[140px]" />

            {/* Editorial statement block */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.6 }}
              className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-[#050505]/70 border border-white/10 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.7)]"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                  <h2 className="text-xs sm:text-sm font-extrabold tracking-[0.12em] uppercase text-white font-['Inter',sans-serif]">
                    BUILT FOR AMBITION. DESIGNED FOR IMPACT.
                  </h2>
                </div>
                <p className="text-sm sm:text-[15px] md:text-base text-[#D0D0D0] font-medium leading-[1.65]">
                  YOUMATTERS brings strategy, creativity, technology and performance together to turn ambitious ideas into brands people remember.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. BOTTOM HORIZONTAL STATISTICS RAIL: 300+ CRAFTED BRANDS | 200+ DIGITAL PRODUCTS */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 w-full px-5 sm:px-8 md:px-12 pb-8 sm:pb-12 md:pb-14"
        >
          <div className="max-w-7xl mx-auto rounded-2xl sm:rounded-3xl bg-[#050505]/75 border border-white/10 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start relative">
              {/* Thin vertical divider between statistics on desktop */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent -translate-x-1/2" />

              {/* STAT 1: 300+ CRAFTED BRANDS */}
              <div className="space-y-2.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none font-['Inter',sans-serif]">
                    300
                  </span>
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-[#5E0ED7] leading-none select-none">
                    +
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                  <h3 className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-white font-['Inter',sans-serif]">
                    CRAFTED BRANDS
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#C4C4C4] font-medium leading-[1.6] max-w-md">
                  Brands built with purpose, distinction and a clear vision for growth.
                </p>
              </div>

              {/* STAT 2: 200+ DIGITAL PRODUCTS */}
              <div className="space-y-2.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none font-['Inter',sans-serif]">
                    200
                  </span>
                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-[#5E0ED7] leading-none select-none">
                    +
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                  <h3 className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-white font-['Inter',sans-serif]">
                    DIGITAL PRODUCTS
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#C4C4C4] font-medium leading-[1.6] max-w-md">
                  Digital experiences designed to perform, engage and move businesses forward.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 2. BRAND TICKER MARQUEE */}
      {/* ========================================================================= */}
      <div className="w-full bg-[#030303] border-y border-white/10 py-4 overflow-hidden relative z-10 select-none">
        <motion.div
          animate={{ x: [0, -1120] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap items-center gap-10 text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#B8B8B8] uppercase transform-gpu"
          style={{ willChange: 'transform' }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10">
              <span className="text-white">WHERE LUXURY MEETS PERFORMANCE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
              <span>YOU MATTER. YOUR BRAND MATTERS. YOUR PERFORMANCE MATTERS.</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
              <span className="text-[#5E0ED7]">CREATIVE • DIGITAL • PERFORMANCE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* ========================================================================= */}
      {/* 5. OWNER / FOUNDER SECTION (NEAR THE BOTTOM OF THE FIRST PAGE) */}
      {/* ========================================================================= */}
      <Founder />

      {/* ========================================================================= */}
      {/* 5.5 VIDEO TESTIMONIALS: REAL VOICES. REAL IMPACT. */}
      {/* ========================================================================= */}
      <VideoTestimonials badge="CLIENT PROOF // VIDEO TESTIMONIALS" />

      {/* ========================================================================= */}
      {/* 6. HURRY UP: REAL-TIME LIVE COUNTDOWN WITH TRUE GLASSMORPHISM */}
      {/* Real editable offer details, countdown, benefits & active claim redirection */}
      {/* ========================================================================= */}
      <OfferCountdown />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
