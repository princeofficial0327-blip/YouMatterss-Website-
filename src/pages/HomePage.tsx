import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Compass, Sparkles, Layers, Award, MessageSquare, TrendingUp, Users, Send, BookOpen } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { AnimatedNumber } from '../components/3d/AnimatedNumber';
import { usePageTransition } from '../components/PageTransitionOverlay';

interface HomePageProps {
  onOpenMenu: () => void;
}

// Exactly two verified stats — REMOVED 100+ VENTURES FUNDED as strictly mandated
const statsData = [
  { value: 300, prefix: '+', labelTop: 'CRAFTED', labelBottom: 'BRANDS' },
  { value: 200, prefix: '+', labelTop: 'DIGITAL', labelBottom: 'PRODUCTS' },
];

const portals = [
  {
    num: '00',
    title: 'STORY',
    tagline: 'Why YOUMATTERS exists & our core philosophy.',
    path: '/story',
    icon: Compass,
  },
  {
    num: '01',
    title: 'EXPERTISE',
    tagline: 'What we do: Branding, Web Dev, Performance & Growth.',
    path: '/expertise',
    icon: Sparkles,
  },
  {
    num: '02',
    title: 'STUDIOS',
    tagline: 'Brand Studio, Digital Studio & Growth Studio.',
    path: '/studios',
    icon: Layers,
  },
  {
    num: '03',
    title: 'WORK',
    tagline: 'Built to be seen. Curated portfolio cases.',
    path: '/work',
    icon: Award,
  },
  {
    num: '04',
    title: 'FEEDBACK',
    tagline: 'Client stories, real feedback & business impact.',
    path: '/feedback',
    icon: MessageSquare,
  },
  {
    num: '05',
    title: 'PRICING',
    tagline: 'Digital growth & website development packages.',
    path: '/pricing',
    icon: TrendingUp,
  },
  {
    num: '06',
    title: 'ABOUT',
    tagline: 'Our ethos, non-negotiables & leadership.',
    path: '/about',
    icon: Users,
  },
  {
    num: '07',
    title: 'CONTACT',
    tagline: 'Direct inquiry & collaborative project brief.',
    path: '/contact',
    icon: Send,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenMenu }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { navigateWithTransition } = usePageTransition();

  // Cinematic opening sequence state
  // Stage 0: WHERE LUXURY MEETS PERFORMANCE (Cinematic opening punchline)
  // Stage 1: YOUMATTERS / CREATIVE. DIGITAL. PERFORMANCE.
  // Stage 2: Hero unlocked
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
      {/* CINEMATIC OPENING OVERLAY: WHERE LUXURY MEETS PERFORMANCE */}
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
                  <span className="text-[11px] sm:text-xs font-black tracking-[0.4em] uppercase text-[#5E0ED7] block">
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
                  <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif]">
                    YOUMATTERS
                  </h2>
                  <p className="text-xs sm:text-base font-bold tracking-[0.35em] uppercase text-[#5E0ED7]">
                    CREATIVE. DIGITAL. PERFORMANCE.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 1. FULL-SCREEN LUXURY VIDEO HERO */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#000000]">
        {/* Full-screen autoplaying, looping, muted video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-60 brightness-75"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4"
        />

        {/* Pitch Black & Very Subtle Blue Ambient Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-[#000000] z-1 pointer-events-none" />
        {/* Subtle Blue ambient lighting (0.05 opacity) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.06),transparent_65%)] z-1 pointer-events-none" />
        {/* Brand Purple subtle ambient glow (0.12 opacity) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(94,14,215,0.12),transparent_70%)] z-1 pointer-events-none" />

        {/* TOP BAR / NAVBAR */}
        <div className="relative z-30">
          <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
        </div>

        {/* TOP BRAND PUNCHLINE BANNER (Immediately visible at front) */}
        <div className="relative z-20 w-full px-5 sm:px-8 md:px-12 pt-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase text-white font-['Inter',sans-serif]">
                WHERE LUXURY MEETS PERFORMANCE
              </span>
            </div>
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#B8B8B8] hidden sm:inline">
              CREATIVE. DIGITAL. PERFORMANCE.
            </span>
          </div>
        </div>

        {/* MIDDLE RIGHT: VERIFIED STATS COUNTER ROW (ONLY +300 & +200) */}
        <div className="relative z-20 w-full px-5 sm:px-8 md:px-12 my-auto py-8">
          <div className="max-w-7xl mx-auto flex justify-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
              className="flex flex-row items-center gap-8 sm:gap-14 border border-white/10 backdrop-blur-xl bg-white/[0.035] px-8 py-4 rounded-[28px] shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
            >
              {statsData.map((stat, idx) => (
                <div key={idx} className="flex items-baseline gap-2.5">
                  <div className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white flex items-baseline font-['Inter',sans-serif]">
                    <span className="text-[#5E0ED7] font-black text-[0.55em] mr-0.5 leading-none">
                      {stat.prefix}
                    </span>
                    <AnimatedNumber value={stat.value} duration={1.6} />
                  </div>
                  <div className="flex flex-col text-[10px] sm:text-[11px] md:text-xs font-extrabold tracking-[0.2em] text-[#B8B8B8] uppercase leading-tight font-['Inter',sans-serif]">
                    <span>{stat.labelTop}</span>
                    <span>{stat.labelBottom}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* BOTTOM CONTENT BLOCK: DOMINANT LUXURY HERO HIERARCHY */}
        <div className="relative z-20 w-full px-5 sm:px-8 md:px-12 pb-12 sm:pb-16 md:pb-20">
          <div className="max-w-7xl mx-auto flex flex-col justify-end space-y-6 sm:space-y-8">
            {/* Dominant Hero Statement: WHERE LUXURY MEETS PERFORMANCE */}
            <div className="overflow-hidden pt-2">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight text-white uppercase leading-[0.9] select-none font-['Inter',sans-serif]">
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    WHERE LUXURY
                  </motion.div>
                </div>
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-white"
                  >
                    MEETS PERFORMANCE
                  </motion.div>
                </div>
              </h1>
            </div>

            {/* Secondary Supporting Statement + Positioning Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 border-l-2 border-[#5E0ED7] pl-4 sm:pl-6"
            >
              <span className="text-base sm:text-xl md:text-2xl font-black tracking-[0.2em] uppercase text-white font-['Inter',sans-serif]">
                FEARLESS VISION DELIVERED
              </span>
              <span className="hidden sm:inline text-[#5E0ED7] font-bold">•</span>
              <span className="text-xs sm:text-sm font-extrabold tracking-[0.25em] uppercase text-[#5E0ED7]">
                CREATIVE. DIGITAL. PERFORMANCE.
              </span>
            </motion.div>

            {/* Supporting Copy + Physical Weighted CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-4 border-t border-white/10"
            >
              <p className="max-w-xl text-xs sm:text-sm md:text-base font-extrabold tracking-wider uppercase text-[#B8B8B8] leading-relaxed font-['Inter',sans-serif]">
                WE BUILD BRANDS, DIGITAL EXPERIENCES AND PERFORMANCE SYSTEMS THAT MAKE BUSINESSES MATTER.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <HeavyButton
                  onClick={() => navigateWithTransition('/contact', '07', 'CONTACT')}
                  className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase rounded-full border border-[#5E0ED7] shadow-[0_8px_30px_rgba(94,14,215,0.4)]"
                >
                  <span>WORK WITH US</span>
                  <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </HeavyButton>

                <HeavyButton
                  onClick={() => navigateWithTransition('/work', '03', 'WORK')}
                  className="px-8 py-4 bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-black tracking-[0.25em] uppercase rounded-full border border-white/10 hover:border-white/20 backdrop-blur-md"
                >
                  <span>EXPLORE OUR WORK</span>
                  <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#5E0ED7]" />
                </HeavyButton>
              </div>
            </motion.div>
          </div>
        </div>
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
      {/* 3. DEDICATED 3D DESTINATION PORTALS (PITCH-BLACK ENVIRONMENT) */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#000000] py-24 sm:py-32 px-5 sm:px-8 md:px-12 relative overflow-hidden border-b border-white/10">
        {/* Subtle Blue ambient light in background (0.05 opacity) */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#2563EB]/[0.05] rounded-full blur-[150px] pointer-events-none" />
        {/* Subtle Purple accent radial */}
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#5E0ED7]/[0.08] rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  DEDICATED MULTI-PAGE ECOSYSTEM
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
                A COMPLETE CREATIVE & PERFORMANCE STUDIO.
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#B8B8B8] font-bold tracking-wider uppercase leading-relaxed">
              Every discipline operates with its own dedicated focus. Step into our world to experience how luxury positioning, high-speed digital engineering, and ruthless performance transform ambitious businesses.
            </p>
          </div>

          {/* Dedicated Interactive 3D Destination Portals in Dark Glassmorphism */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portals.map((portal) => {
              const Icon = portal.icon;
              return (
                <TiltCard
                  key={portal.path}
                  className="bg-white/[0.035] hover:bg-white/[0.06] border border-white/10 hover:border-[#5E0ED7] p-7 sm:p-8 flex flex-col justify-between min-h-[280px] group cursor-pointer transition-all duration-300 backdrop-blur-xl rounded-[28px] sm:rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                  onClick={() => navigateWithTransition(portal.path, portal.num, portal.title)}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                        {portal.num}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#B8B8B8] group-hover:bg-[#5E0ED7] group-hover:text-white transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black tracking-wider uppercase text-white mb-2.5 group-hover:text-[#5E0ED7] transition-colors font-['Inter',sans-serif]">
                      {portal.title}
                    </h3>
                    <p className="text-xs text-[#777777] font-bold uppercase leading-relaxed tracking-wide">
                      {portal.tagline}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-extrabold tracking-widest uppercase text-[#B8B8B8] group-hover:text-white transition-colors">
                    <span>ENTER {portal.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#5E0ED7] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </TiltCard>
              );
            })}
          </div>

          {/* Philosophy Conviction Banner in Dark Glassmorphism */}
          <div className="mt-16 sm:mt-24 p-8 sm:p-12 bg-white/[0.035] border border-white/10 backdrop-blur-xl rounded-[32px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs font-black tracking-[0.3em] uppercase text-[#5E0ED7]">
                CORE CONVICTION
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                WE DO NOT BELIEVE IN AVERAGE WORK.
              </p>
              <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold tracking-wider uppercase max-w-xl">
                We craft brands that command authority, digital products that convert at scale, and performance engines built for compounding revenue.
              </p>
            </div>

            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '07', 'CONTACT')}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase whitespace-nowrap rounded-full border border-[#5E0ED7] shadow-[0_8px_30px_rgba(94,14,215,0.4)]"
            >
              <span>DISCUSS YOUR PROJECT</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </HeavyButton>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
