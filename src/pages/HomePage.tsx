import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { Founder } from '../components/Founder';
import { Pricing } from '../components/Pricing';
import { OfferCountdown } from '../components/OfferCountdown';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { DEFAULT_MEDIA } from '../config/images';

interface HomePageProps {
  onOpenMenu: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenMenu }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();

  const expertiseHighlights = [
    {
      category: t.home.brandingCategory,
      title: t.home.brandingTitle,
      desc: t.home.brandingDesc,
      tags: ['Brand Strategy', 'Visual Identity', 'Typography Systems', 'Design Systems'],
    },
    {
      category: t.home.digitalCategory,
      title: t.home.digitalTitle,
      desc: t.home.digitalDesc,
      tags: ['React & Next.js', 'WebGL & 3D', 'Headless CMS', 'Motion Systems'],
    },
    {
      category: t.home.perfCategory,
      title: t.home.perfTitle,
      desc: t.home.perfDesc,
      tags: ['Conversion Rate Optimization', 'Paid Acquisition', 'Funnel Analytics', 'Retention'],
    },
  ];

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
      <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#000000]">
        {/* Fullscreen Video Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-60 scale-105 filter brightness-95 contrast-125"
            src={DEFAULT_MEDIA.heroVideo}
          />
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
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.3em] uppercase text-[#B8B8B8]">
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

            {/* Editorial statement block & Explore button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.6 }}
              className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-5 sm:p-6 rounded-2xl bg-[#050505]/60 border border-white/10 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.7)]"
            >
              <div className="space-y-1.5 max-w-lg">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                  <h2 className="text-xs sm:text-sm font-black tracking-[0.22em] uppercase text-white font-['Inter',sans-serif]">
                    BUILT FOR AMBITION. DESIGNED FOR IMPACT.
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#A0A0A0] font-normal leading-relaxed">
                  YOUMATTERS brings strategy, creativity, technology and performance together to turn ambitious ideas into brands people remember.
                </p>
              </div>

              {/* Working Arrow Button: EXPLORE YOUMATTERS ↗ */}
              <button
                onClick={() => navigateWithTransition('/story', '00', t.nav.story)}
                className="group inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.22em] uppercase border border-[#5E0ED7] shadow-[0_8px_25px_rgba(94,14,215,0.4)] transition-all duration-300 shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>EXPLORE YOUMATTERS</span>
                <span className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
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
                  <h3 className="text-xs sm:text-sm font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif]">
                    CRAFTED BRANDS
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#A0A0A0] font-normal leading-relaxed max-w-md">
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
                  <h3 className="text-xs sm:text-sm font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif]">
                    DIGITAL PRODUCTS
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#A0A0A0] font-normal leading-relaxed max-w-md">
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
          className="flex whitespace-nowrap items-center gap-10 text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#B8B8B8] uppercase"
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
      {/* 3. INTRODUCTION SECTION: THE YOUMATTERS DOCTRINE */}
      {/* Clean, spacious and focused narrative (Distinction/Momentum removed per spec) */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#000000] py-24 sm:py-32 px-5 sm:px-8 md:px-12 relative overflow-hidden border-b border-neutral-900">
        {/* Subtle Blue ambient flare (0.04 opacity) */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#2563EB]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  {t.home.philosophyBadge}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
                {t.home.philosophyTitle}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-xl md:text-2xl font-bold uppercase tracking-wide text-white leading-relaxed font-['Inter',sans-serif]">
                {t.home.philosophyDesc}
              </p>
              <div className="h-[2px] w-24 bg-[#5E0ED7]" />
              <p className="text-xs sm:text-sm text-[#888888] font-mono font-bold tracking-widest uppercase leading-relaxed">
                FEARLESS VISION DELIVERED WITH UNRIVALLED ENGINEERING FIDELITY ACROSS GLOBAL FLAGSHIP BRANDS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. REMAINING CONTENT: EXPERTISE CAPABILITIES (BRAND, DIGITAL & GROWTH) */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#030303] py-24 sm:py-32 px-5 sm:px-8 md:px-12 relative overflow-hidden border-b border-neutral-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  {t.home.expertiseBadge}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
                {t.home.expertiseTitle}
              </h2>
            </div>

            <HeavyButton
              onClick={() => navigateWithTransition('/expertise', '01', t.nav.expertise)}
              className="px-6 py-3 rounded-full bg-white/[0.04] hover:bg-[#5E0ED7] text-white text-xs font-black tracking-[0.2em] uppercase border border-white/10"
            >
              <span>{t.home.viewFullCapabilities}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-[#5E0ED7]" />
            </HeavyButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {expertiseHighlights.map((item, idx) => (
              <TiltCard
                key={idx}
                className="p-8 sm:p-10 rounded-[32px] bg-[#050505]/90 border border-white/10 hover:border-[#5E0ED7]/50 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between min-h-[360px] group transition-all"
              >
                <div className="space-y-4">
                  <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest block">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-[#5E0ED7] transition-colors font-['Inter',sans-serif]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B8] font-medium uppercase leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-wrap gap-2">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono font-bold text-neutral-400 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>

          {/* ========================================================================= */}
          {/* ANIMATED MOVING HORIZONTAL LINE */}
          {/* ========================================================================= */}
          <div className="relative w-full h-[1px] bg-white/10 overflow-hidden my-14 sm:my-18">
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-[#5E0ED7] to-transparent pointer-events-none"
            />
          </div>

          {/* ========================================================================= */}
          {/* PREMIUM EDITORIAL BRAND STATEMENT (LEFT-ALIGNED UNDER THE MOVING LINE) */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-8 xl:col-span-7 space-y-6"
            >
              {/* Statement Heading */}
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight font-['Inter',sans-serif]">
                  WE DON'T JUST BUILD.<br />
                  <span className="text-[#5E0ED7]">WE CREATE ADVANTAGE.</span>
                </h3>
              </div>

              {/* Supporting Copy */}
              <p className="text-sm sm:text-base text-[#B8B8B8] font-medium leading-relaxed max-w-2xl font-['Inter',sans-serif]">
                YOUMATTERS combines strategic thinking, fearless creativity and precise digital execution to transform ambitious businesses into brands that lead, compete and grow.
              </p>

              {/* Small Premium Indicator: STRATEGY → CREATIVE → TECHNOLOGY → PERFORMANCE */}
              <div className="pt-1">
                <div className="inline-flex flex-wrap items-center gap-2 sm:gap-3 py-2 px-4 rounded-full bg-white/[0.03] border border-white/10 text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] text-[#A0A0A0] uppercase backdrop-blur-md">
                  <span className="text-white">STRATEGY</span>
                  <span className="text-[#5E0ED7]">→</span>
                  <span className="text-white">CREATIVE</span>
                  <span className="text-[#5E0ED7]">→</span>
                  <span className="text-white">TECHNOLOGY</span>
                  <span className="text-[#5E0ED7]">→</span>
                  <span className="text-white">PERFORMANCE</span>
                </div>
              </div>

              {/* Subtle CTA: DISCOVER OUR APPROACH ↗ */}
              <div className="pt-2">
                <button
                  onClick={() => navigateWithTransition('/story', '00', t.nav.story)}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#050505] hover:bg-[#5E0ED7] border border-white/15 hover:border-[#5E0ED7] text-white text-xs font-black tracking-[0.22em] uppercase backdrop-blur-xl transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.6)] cursor-pointer"
                >
                  <span>DISCOVER OUR APPROACH</span>
                  <span className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Right side: generous open negative space */}
            <div className="hidden lg:block lg:col-span-4 xl:col-span-5 pointer-events-none min-h-[100px]" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. OWNER / FOUNDER SECTION (NEAR THE BOTTOM OF THE FIRST PAGE) */}
      {/* ========================================================================= */}
      <Founder />

      {/* ========================================================================= */}
      {/* 6. HURRY UP: REAL-TIME LIVE COUNTDOWN WITH TRUE GLASSMORPHISM */}
      {/* Real editable offer details, countdown, benefits & active claim redirection */}
      {/* ========================================================================= */}
      <OfferCountdown />

      {/* ========================================================================= */}
      {/* 7. FINAL LUXURY PARTNERSHIP CTA */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#000000] py-24 sm:py-32 px-5 sm:px-8 md:px-12 relative overflow-hidden border-b border-neutral-900">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="p-8 sm:p-14 md:p-20 rounded-[36px] sm:rounded-[44px] bg-gradient-to-br from-[#080808] via-[#050505] to-[#020202] border border-white/15 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.95)] flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden">
            {/* Ambient Purple radial */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#5E0ED7]/[0.15] rounded-full blur-[140px] pointer-events-none" />

            <div className="space-y-4 max-w-2xl text-center lg:text-left">
              <span className="text-xs font-mono font-black tracking-[0.3em] uppercase text-[#5E0ED7]">
                {t.home.partnershipBadge}
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif] leading-tight">
                {t.home.partnershipTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold tracking-wider uppercase leading-relaxed">
                {t.home.partnershipDesc}
              </p>
            </div>

            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '07', t.nav.contact)}
              className="px-10 py-5 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs sm:text-sm font-black tracking-[0.25em] uppercase whitespace-nowrap rounded-full border border-[#5E0ED7] shadow-[0_12px_40px_rgba(94,14,215,0.5)] cursor-pointer"
            >
              <span>{t.home.initiatePartnership}</span>
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </HeavyButton>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
