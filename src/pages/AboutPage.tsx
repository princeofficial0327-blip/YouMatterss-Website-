import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Upload, 
  Check, 
  Edit2, 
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
import { usePageTransition } from '../components/PageTransitionOverlay';

interface AboutPageProps {
  onOpenMenu: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const [founderName, setFounderName] = useState(() => {
    return localStorage.getItem('youmatters_founder_name') || 'FOUNDER & PRINCIPAL';
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [founderPhoto, setFounderPhoto] = useState<string | null>(() => {
    return localStorage.getItem('youmatters_founder_photo') || null;
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        setFounderPhoto(result);
        localStorage.setItem('youmatters_founder_photo', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveName = (newName: string) => {
    setFounderName(newName);
    localStorage.setItem('youmatters_founder_name', newName);
    setIsEditingName(false);
  };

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
              05 / ABOUT
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            BUILT ON BELIEF.
          </h1>

          <div className="space-y-2">
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
              YOU MATTER.
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
              YOUR BRAND MATTERS.
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#5E0ED7] max-w-4xl leading-relaxed uppercase">
              YOUR PERFORMANCE MATTERS.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION: FOUNDER (Editorial Portrait inside Luxury Frame) */}
      <section className="w-full py-20 sm:py-32 px-5 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Luxury Editorial Portrait Frame */}
          <div className="lg:col-span-5">
            <TiltCard className="bg-white/[0.035] border border-white/10 backdrop-blur-xl p-5 sm:p-7 rounded-[32px] sm:rounded-[36px] shadow-[0_25px_60px_rgba(0,0,0,0.9)] relative group hover:border-[#5E0ED7]/40 transition-all">
              <div className="relative w-full aspect-[4/5] bg-black/40 border border-white/10 rounded-[24px] sm:rounded-[28px] overflow-hidden flex flex-col items-center justify-center shadow-inner">
                {founderPhoto ? (
                  <img
                    src={founderPhoto}
                    alt={founderName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-95"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#0a0a0a] via-[#050505] to-[#000000]">
                    <div className="w-24 h-24 rounded-full border border-neutral-800 flex items-center justify-center mb-6 bg-[#030303]">
                      <div className="w-3 h-3 rounded-full bg-[#5E0ED7]" />
                    </div>
                    <span className="text-xs font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase mb-2">
                      EDITORIAL PORTRAIT
                    </span>
                    <p className="text-xs font-black tracking-widest text-[#777777] uppercase max-w-xs mb-6">
                      YOUMATTERS CREATIVE ARCHITECTURE
                    </p>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-[#080808] hover:bg-[#5E0ED7] text-white border border-neutral-800 hover:border-[#5E0ED7] text-[10px] font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer rounded-full"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>INTEGRATE PHOTOGRAPH</span>
                    </button>
                  </div>
                )}

                {/* Floating Upload Controls on Hover */}
                {founderPhoto && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute top-4 right-4 px-3 py-1.5 bg-black/80 hover:bg-[#5E0ED7] text-white border border-neutral-700 text-[10px] font-black tracking-widest uppercase transition-all backdrop-blur-md flex items-center gap-1.5 cursor-pointer opacity-0 group-hover:opacity-100 rounded-full"
                  >
                    <Upload className="w-3 h-3" />
                    <span>REPLACE PHOTO</span>
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>

              {/* Editorial Frame Plaque */}
              <div className="pt-5 flex items-center justify-between border-t border-white/10 mt-4">
                <div>
                  <span className="text-[10px] font-mono font-black tracking-widest text-[#5E0ED7] uppercase block">
                    YOUMATTERS EXECUTIVE OFFICE
                  </span>
                  <span className="text-xs font-black tracking-widest text-white uppercase">
                    CREATIVE DIRECTION & PERFORMANCE
                  </span>
                </div>
                <div className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              </div>
            </TiltCard>
          </div>

          {/* Right: Narrative, Quote, & Biography */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                FOUNDER
              </span>
            </div>

            {/* Editable Name Line */}
            <div className="space-y-1">
              <span className="text-xs font-mono font-black tracking-widest text-[#777777] uppercase">
                LEADERSHIP & CREATIVE STRATEGY
              </span>

              <div className="flex items-center gap-3">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      defaultValue={founderName}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveName(e.currentTarget.value);
                      }}
                      onBlur={(e) => handleSaveName(e.currentTarget.value)}
                      autoFocus
                      className="px-3 py-1.5 bg-[#080808] border border-[#5E0ED7] text-xl font-black uppercase text-white focus:outline-none"
                    />
                    <button
                      onClick={() => setIsEditingName(false)}
                      className="p-2 bg-[#5E0ED7] text-white cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
                      {founderName}
                    </h2>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-xs font-mono flex items-center gap-1 text-[#777777] hover:text-[#5E0ED7] transition-colors cursor-pointer"
                      title="Edit name"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Founder Quote */}
            <div className="p-8 sm:p-10 bg-white/[0.035] border border-white/10 backdrop-blur-xl rounded-[28px] space-y-4 shadow-xl">
              <p className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase text-white leading-snug font-['Inter',sans-serif]">
                “I FOUNDED YOUMATTERS BECAUSE AMBITIOUS BUSINESSES SHOULD NEVER BE PENALIZED BY MEDIOCRE DESIGN OR AMATEUR CAMPAIGNS. WHEN LUXURY CREATIVE MEETS RUTHLESS PERFORMANCE, YOU BECOME IMPOSSIBLE TO IGNORE.”
              </p>
              <div className="pt-4 border-t border-white/10 text-xs font-mono font-black text-[#5E0ED7] uppercase tracking-widest">
                FOUNDER'S CORE COMMITMENT
              </div>
            </div>

            {/* Founder Bio */}
            <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-bold uppercase tracking-wide">
              With a background spanning high-luxury creative direction and performance engineering, the studio operates under a strict principle: eliminate every trace of generic agency fluff. Every client engagement is overseen directly by senior creative leadership.
            </p>

            <div className="pt-4">
              <HeavyButton
                onClick={() => navigateWithTransition('/contact', '07', 'CONTACT')}
                className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase rounded-full border border-[#5E0ED7] shadow-[0_8px_30px_rgba(94,14,215,0.4)]"
              >
                <span>INITIATE ENGAGEMENT</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </HeavyButton>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SECTIONS: PHILOSOPHY, STANDARD, WHY WE DON'T WORK WITH EVERYONE, EXCELLENCE */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The YOUMATTERS Philosophy */}
            <TiltCard className="p-8 sm:p-10 bg-white/[0.035] border border-white/10 hover:border-[#5E0ED7] backdrop-blur-xl rounded-[28px] sm:rounded-[32px] flex flex-col justify-between min-h-[320px] transition-all shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <div>
                <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest block mb-4">
                  01 / PHILOSOPHY
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  THE YOUMATTERS PHILOSOPHY
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  We reject the prevailing agency dogma that forces brands to choose between high-art creative and ruthless performance advertising. True market authority demands both: visual prestige that commands immediate pricing power, coupled with analytics instrumentation that scales predictable customer acquisition.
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
                  02 / PRECISION
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  THE STANDARD OF WORK
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  Every deliverable leaving our studio undergoes rigorous stress-testing. We do not ship templates. We do not outsource to offshore commodity farms. Every typography curve, WebGL interaction, and Meta ad hook is meticulously engineered to achieve market dominance.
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
                    03 / SELECTIVITY
                  </span>
                  <Lock className="w-4 h-4 text-[#5E0ED7]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  WHY WE DON'T WORK WITH EVERYONE
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  We cap our client roster strictly at any given time. We do not accept assignments from brands seeking cheap shortcuts, hollow buzzwords, or uninspired copy-cat campaigns. We collaborate exclusively with ambitious founders who are prepared to set the benchmark in their respective industries.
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
                    04 / EXCELLENCE
                  </span>
                  <Award className="w-4 h-4 text-[#5E0ED7]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 font-['Inter',sans-serif]">
                  THE COMMITMENT TO EXCELLENCE
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                  When you partner with YOUMATTERS, you gain dedicated allies who obsess over your growth as intensely as you do. From initial positioning workshops to continuous ad iteration, our reputation is inextricably tied to your enterprise commercial outcomes.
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
