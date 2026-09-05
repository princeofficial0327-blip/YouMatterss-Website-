import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Shield, 
  Sparkles, 
  Flame,
  Award,
  Lock
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { Founder } from '../components/Founder';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';

interface AboutPageProps {
  onOpenMenu: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero: BUILT ON BELIEF. */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Subtle atmospheric ambient glow */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              {t.about.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            {t.about.heroTitle}
          </h1>

          <div className="space-y-2">
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
              {t.about.youMatter}
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
              {t.about.brandMatters}
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#5E0ED7] max-w-4xl leading-relaxed uppercase">
              {t.about.perfMatters}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION: FOUNDER (Unified High-End Component with Controls) */}
      <Founder />

      {/* CORE SECTIONS: PHILOSOPHY, STANDARD, WHY WE DON'T WORK WITH EVERYONE, EXCELLENCE */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The YOUMATTERS Philosophy */}
            <TiltCard className="p-8 sm:p-10 bg-white/[0.035] border border-white/10 hover:border-[#5E0ED7] backdrop-blur-xl rounded-[28px] sm:rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <div>
                <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest block mb-4">
                  {t.about.philosophyBadge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  {t.about.philosophyTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  {t.about.philosophyDesc}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 text-[10px] font-mono font-black text-[#777777] uppercase tracking-widest">
                WHERE LUXURY MEETS PERFORMANCE
              </div>
            </TiltCard>

            {/* The Standard of Work */}
            <TiltCard className="p-8 sm:p-10 bg-white/[0.035] border border-white/10 hover:border-[#5E0ED7] backdrop-blur-xl rounded-[28px] sm:rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <div>
                <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest block mb-4">
                  {t.about.precisionBadge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  {t.about.precisionTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  {t.about.precisionDesc}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 text-[10px] font-mono font-black text-[#777777] uppercase tracking-widest">
                UNCOMPROMISING PRECISION
              </div>
            </TiltCard>

            {/* Why We Don't Work With Everyone */}
            <TiltCard className="p-8 sm:p-10 bg-white/[0.035] border border-white/10 hover:border-[#5E0ED7] backdrop-blur-xl rounded-[28px] sm:rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                    {t.about.selectivityBadge}
                  </span>
                  <Lock className="w-4 h-4 text-[#5E0ED7]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  {t.about.selectivityTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  {t.about.selectivityDesc}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 text-[10px] font-mono font-black text-[#777777] uppercase tracking-widest">
                STRICT ENGAGEMENT CAP
              </div>
            </TiltCard>

            {/* The Commitment to Excellence */}
            <TiltCard className="p-8 sm:p-10 bg-white/[0.035] border border-white/10 hover:border-[#5E0ED7] backdrop-blur-xl rounded-[28px] sm:rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                    {t.about.masteryBadge}
                  </span>
                  <Award className="w-4 h-4 text-[#5E0ED7]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  {t.about.masteryTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  {t.about.masteryDesc}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 text-[10px] font-mono font-black text-[#777777] uppercase tracking-widest">
                COMPOUNDING RESULTS
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
