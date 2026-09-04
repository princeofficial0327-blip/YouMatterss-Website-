import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldAlert, Sparkles, Layers, Zap } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';

interface StoryPageProps {
  onOpenMenu: () => void;
}

export const StoryPage: React.FC<StoryPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Main Story Hero: Pitch-Black + Subtle Blue Ambient Glow */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Subtle Blue ambient light (0.05 opacity) */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-[#5E0ED7]/[0.08] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Page Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              01 / STORY
            </span>
          </div>

          {/* Hero Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white max-w-5xl leading-[0.9] mb-8 font-['Inter',sans-serif]">
            EVERY BUSINESS HAS A STORY.
          </h1>

          {/* Supporting Statement */}
          <p className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed">
            WE TURN YOUR STORY INTO A BRAND PEOPLE NOTICE, REMEMBER AND TRUST.
          </p>
        </div>
      </section>

      {/* Chapter 01: Why YOUMATTERS Exists & The Blind Spot */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#030303] relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#5E0ED7] uppercase">
              CHAPTER I
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white leading-tight">
              WHY YOUMATTERS EXISTS.
            </h2>
            <p className="text-xs font-black tracking-[0.25em] text-[#777777] uppercase">
              THE COMMODITY TRAP IN CONTEMPORARY BUSINESS
            </p>
          </div>

          <div className="lg:col-span-8 space-y-8 text-[#B8B8B8] text-base sm:text-lg leading-relaxed font-bold">
            <p className="text-xl sm:text-2xl font-extrabold leading-relaxed text-white">
              Every day, extraordinary companies go completely unnoticed. They possess exceptional talent, proprietary capability, and undeniable vision—yet they look, sound, and convert identically to their competitors.
            </p>

            <div className="p-8 bg-[#050505] border border-neutral-900 space-y-3">
              <div className="flex items-center gap-2 text-[#5E0ED7]">
                <ShieldAlert className="w-5 h-5" />
                <span className="text-xs font-black tracking-widest uppercase">
                  WHY BUSINESSES NEED MORE THAN A LOGO
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#B8B8B8]">
                A logo is not a brand, and an advertisement is not a strategy. Traditional agencies either design ornamental graphics without commercial teeth, or run reckless ad campaigns that incinerate capital without building long-term equity. The result is price resistance, invisible positioning, and zero defensibility.
              </p>
            </div>

            <p>
              YOUMATTERS was founded on a singular realization: <strong>creative excellence and performance engineering must operate as one indivisible organism.</strong> When world-class aesthetics meet precision performance, a business stops competing on price and begins dominating its category.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter 02: Why Creative and Performance Must Work Together */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#5E0ED7] uppercase">
              CHAPTER II
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white leading-tight">
              WHY CREATIVE & PERFORMANCE MUST WORK TOGETHER.
            </h2>
            <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed font-bold">
              Luxury positioning without performance is vanity. Performance marketing without luxury creative is a race to the bottom. YOUMATTERS was engineered at the exact intersection of both disciplines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-5 bg-[#050505] border border-neutral-900">
                <span className="text-xs font-mono font-black text-[#5E0ED7]">01</span>
                <h4 className="text-sm font-black uppercase text-white mt-1.5">CREATIVE</h4>
                <p className="text-xs text-[#777777] font-bold mt-1 uppercase">Stops the scroll and commands immediate authority.</p>
              </div>
              <div className="p-5 bg-[#050505] border border-neutral-900">
                <span className="text-xs font-mono font-black text-[#5E0ED7]">02</span>
                <h4 className="text-sm font-black uppercase text-white mt-1.5">DIGITAL</h4>
                <p className="text-xs text-[#777777] font-bold mt-1 uppercase">Delivers frictionless, high-converting customer touchpoints.</p>
              </div>
              <div className="p-5 bg-[#050505] border border-neutral-900">
                <span className="text-xs font-mono font-black text-[#5E0ED7]">03</span>
                <h4 className="text-sm font-black uppercase text-white mt-1.5">PERFORMANCE</h4>
                <p className="text-xs text-[#777777] font-bold mt-1 uppercase">Turns attention into predictable, compounding revenue.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TiltCard className="bg-[#050505] text-white p-8 sm:p-12 border border-neutral-800 shadow-2xl">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-900">
                <span className="text-xs font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                  WHERE LUXURY MEETS PERFORMANCE
                </span>
                <div className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              </div>
              <p className="text-2xl sm:text-3xl font-black tracking-tight uppercase leading-snug mb-6 text-white">
                “WHEN YOU ALIGN LUXURY CREATIVE WITH RUTHLESS PERFORMANCE, YOU BECOME IMPOSSIBLE TO IGNORE.”
              </p>
              <div className="text-xs font-bold tracking-[0.25em] text-[#777777] uppercase">
                YOUMATTERS CREATIVE CODES
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Core Philosophy: YOU MATTER. YOUR BRAND MATTERS. YOUR PERFORMANCE MATTERS. */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-[#030303] text-white relative overflow-hidden border-b border-neutral-900">
        {/* Subtle Blue ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#2563EB]/[0.05] rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              OUR UNCOMPROMISING PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white">
              WHAT WE STAND FOR.
            </h2>
          </div>

          {/* 3 Core Tenets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TiltCard className="bg-[#050505] border border-neutral-900 p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <span className="text-xs font-mono font-black text-[#5E0ED7]">01</span>
              <div className="space-y-3 my-auto">
                <h3 className="text-2xl font-black tracking-tight uppercase text-white">
                  YOU MATTER.
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase leading-relaxed tracking-wide">
                  You took immense commercial risk to build something meaningful. Your ambition deserves more than lazy templates and uninspired compromises.
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-900 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                <span className="text-[10px] tracking-widest text-[#777777] font-bold uppercase">YOUMATTERS TENET</span>
              </div>
            </TiltCard>

            <TiltCard className="bg-[#050505] border border-neutral-900 p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <span className="text-xs font-mono font-black text-[#5E0ED7]">02</span>
              <div className="space-y-3 my-auto">
                <h3 className="text-2xl font-black tracking-tight uppercase text-white">
                  YOUR BRAND MATTERS.
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase leading-relaxed tracking-wide">
                  Your brand is your ultimate commercial asset. It dictates your pricing power, customer loyalty, and long-term valuation in the market.
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-900 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                <span className="text-[10px] tracking-widest text-[#777777] font-bold uppercase">YOUMATTERS TENET</span>
              </div>
            </TiltCard>

            <TiltCard className="bg-[#050505] border border-neutral-900 p-8 sm:p-10 flex flex-col justify-between min-h-[300px]">
              <span className="text-xs font-mono font-black text-[#5E0ED7]">03</span>
              <div className="space-y-3 my-auto">
                <h3 className="text-2xl font-black tracking-tight uppercase text-white">
                  YOUR PERFORMANCE MATTERS.
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase leading-relaxed tracking-wide">
                  Aesthetics without commercial conversion is useless. Every design system, line of code, and ad campaign must produce measurable growth.
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-900 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                <span className="text-[10px] tracking-widest text-[#777777] font-bold uppercase">YOUMATTERS TENET</span>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Story Conclusion & Finish CTA: YOUR STORY DESERVES MORE. */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-[#000000] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
            NEXT STEP
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-white">
            YOUR STORY DESERVES MORE.
          </h2>
          <p className="text-sm sm:text-base text-[#B8B8B8] font-bold tracking-wider uppercase max-w-xl mx-auto">
            Let’s construct a brand that commands immediate authority, sparks obsession, and scales with uncompromising performance.
          </p>
          <div className="pt-4 flex justify-center">
            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '08', 'CONTACT')}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase border border-[#5E0ED7]"
            >
              <span>WORK WITH US</span>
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
