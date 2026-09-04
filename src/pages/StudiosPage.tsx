import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';

interface StudiosPageProps {
  onOpenMenu: () => void;
}

const studiosList = [
  {
    number: '01',
    name: 'BRAND STUDIO',
    tagline: 'STRATEGY. IDENTITY. CREATIVE DIRECTION.',
    description:
      'We distill the foundational ambition of your company into an unmistakable aesthetic architecture that commands authority across every medium and customer touchpoint.',
    pillars: ['Strategy', 'Identity', 'Creative Direction'],
    capabilities: [
      'Comprehensive Brand Positioning & Strategic Moat',
      'Visual Identity Systems & Logo Architecture',
      'Custom Editorial Typography & Design Systems',
      'Executive Creative Direction & Brand Governance',
    ],
    accentGlow: 'rgba(94,14,215,0.15)',
  },
  {
    number: '02',
    name: 'DIGITAL STUDIO',
    tagline: 'WEBSITES. DIGITAL EXPERIENCES. TECHNOLOGY.',
    description:
      'We engineer ultra-fast, cinematic digital web products crafted for sensory delight and ruthless conversion rates across desktop and mobile.',
    pillars: ['Websites', 'Digital Experiences', 'Technology'],
    capabilities: [
      'Premium Responsive Web Architecture & Design',
      'Fluid 3D Micro-interactions & Spatial Interfaces',
      'High-Performance UI/UX & Conversion Systems',
      'Full-Stack Modern Engineering & Edge Performance',
    ],
    accentGlow: 'rgba(37,99,235,0.12)',
  },
  {
    number: '03',
    name: 'GROWTH STUDIO',
    tagline: 'MARKETING. PERFORMANCE. ACQUISITION. OPTIMIZATION.',
    description:
      'We build end-to-end commercial performance acquisition engines that convert casual audience attention into high-LTV customers and compounding revenue.',
    pillars: ['Marketing', 'Performance', 'Acquisition', 'Optimization'],
    capabilities: [
      'Meta Ads & Google Ads Full-Funnel Architecture',
      'High-Conversion Creative Hooks & Reel Production',
      'Conversion Rate Optimization (CRO) & Funnel Scaling',
      'Attribution Modeling & Real-Time Performance Analytics',
    ],
    accentGlow: 'rgba(94,14,215,0.18)',
  },
];

export const StudiosPage: React.FC<StudiosPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 relative bg-[#000000] overflow-hidden">
        {/* Atmospheric ambient lighting */}
        <div className="absolute top-10 left-1/3 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              03 / STUDIOS
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            ONE STUDIO. MANY WAYS TO BUILD.
          </h1>

          <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
            THREE SPECIALIZED DISCIPLINES OPERATING AS A SINGLE LUXURY PERFORMANCE HOUSE.
          </p>
        </div>
      </section>

      {/* Three Studios Deep Dive */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900 relative">
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
          {studiosList.map((studio, idx) => (
            <div
              key={studio.number}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Info Panel */}
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] px-3.5 py-1 bg-[#080808] border border-neutral-800 tracking-widest">
                      STUDIO DIVISION {studio.number}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
                  </div>

                  <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight">
                    {studio.name}
                  </h2>

                  <p className="text-xs sm:text-sm font-black tracking-[0.25em] uppercase text-[#5E0ED7]">
                    {studio.tagline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed max-w-xl font-bold uppercase tracking-wide">
                    {studio.description}
                  </p>

                  {/* Pillars */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs font-mono font-black tracking-[0.25em] text-[#777777] uppercase">
                      CORE PILLARS:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {studio.pillars.map((item, i) => (
                        <span
                          key={i}
                          className="text-xs font-mono font-bold px-3.5 py-1.5 bg-[#080808] border border-neutral-800 text-white uppercase tracking-wider"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Capabilities List */}
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-neutral-900">
                    {studio.capabilities.map((cap, cIdx) => (
                      <div key={cIdx} className="flex items-center gap-2.5 text-xs text-[#B8B8B8] font-bold uppercase tracking-wide">
                        <CheckCircle2 className="w-4 h-4 text-[#5E0ED7] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <HeavyButton
                      onClick={() => navigateWithTransition('/contact', '08', `COLLABORATE: ${studio.name}`)}
                      className="px-7 py-3.5 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase border border-[#5E0ED7]"
                    >
                      <span>COLLABORATE WITH {studio.name}</span>
                      <ArrowUpRight className="w-4 h-4 ml-1" />
                    </HeavyButton>
                  </div>
                </div>
              </div>

              {/* Unique Visual Environment Display */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                <TiltCard
                  className="bg-[#050505] border border-neutral-800 p-8 sm:p-12 min-h-[380px] sm:min-h-[440px] flex flex-col justify-between relative overflow-hidden group shadow-[0_12px_40px_rgba(0,0,0,0.9)]"
                >
                  {/* Subtle Studio Ambient Light */}
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-50 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 60% 40%, ${studio.accentGlow} 0%, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-xs font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                      ACTIVE DIVISION
                    </span>
                    <div className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                  </div>

                  <div className="relative z-10 space-y-3">
                    <span className="text-5xl sm:text-6xl font-black font-mono text-white tracking-tighter block">
                      #{studio.number}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-white">
                      {studio.name}
                    </h3>
                    <p className="text-xs text-[#777777] font-black uppercase tracking-widest">
                      {studio.tagline}
                    </p>
                  </div>

                  <div className="relative z-10 pt-6 border-t border-neutral-900 text-xs font-black tracking-widest text-[#B8B8B8] uppercase">
                    READY FOR ENGAGEMENT ↗
                  </div>
                </TiltCard>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
