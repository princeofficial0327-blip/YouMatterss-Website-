import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, ArrowUpRight, Star, ShieldCheck, Lock } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { Feedback3DScene } from '../components/3d/Feedback3DScene';
import { FeedbackForm } from '../components/FeedbackForm';
import { VideoTestimonials } from '../components/VideoTestimonials';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { TestimonialItem } from '../types';
import { CustomerAvatar } from '../components/CustomerAvatar';
import { maskEmail } from '../utils/feedbackHelper';

interface FeedbackPageProps {
  onOpenMenu: () => void;
}

const initialTestimonials: TestimonialItem[] = [
  {
    id: '1',
    quote: 'YOUMATTERS TRANSFORMED OUR POSITIONING ENTIRELY. WE STOPPED COMPETING ON PRICE AND COMMENCED CLOSING ENTERPRISE CONTRACTS AT 3X OUR PREVIOUS VALUATION.',
    attribution: 'ALEXANDER VANCE',
    role: 'FOUNDER & CEO // AUTONOMOUS LOGISTICS PLATFORM',
    metric: '3.4X PIPELINE EXPANSION',
    email: 'alexander.vance@autologistics.io',
    maskedEmail: 'alexander.vance****@autologistics.io',
    rating: 5,
  },
  {
    id: '2',
    quote: 'THEIR CREATIVE RIGOR IS UNMATCHED. THE REBRAND AND WEB ARCHITECTURE DELIVERED A VISUAL AUTHORITY THAT IMMEDIATELY RESONATED WITH TIER-1 INSTITUTIONAL INVESTORS.',
    attribution: 'ELENA ROSTOVA',
    role: 'MANAGING PARTNER // GLOBAL EARLY-STAGE FUND',
    metric: 'SEED ROUND OVERSUBSCRIBED',
    email: 'elena.rostova@globalfund.vc',
    maskedEmail: 'elena.rostova****@globalfund.vc',
    rating: 5,
  },
  {
    id: '3',
    quote: 'WE HAD BURNED BUDGET WITH THREE CONVENTIONAL AGENCIES WHO DELIVERED COOKIE-CUTTER ADS. YOUMATTERS BUILT A HIGH-PERFORMANCE ENGINE THAT DROPPED OUR CAC BY 42%.',
    attribution: 'MARCUS STERLING',
    role: 'CHIEF COMMERCIAL OFFICER // DIRECT CONSUMER COMMERCE',
    metric: '42% REDUCTION IN CAC',
    email: 'marcus.sterling@consumerbrand.co',
    maskedEmail: 'marcus.sterling****@consumerbrand.co',
    rating: 5,
  },
  {
    id: '4',
    quote: 'THE LEVEL OF CARE, SPEED, AND INTELLECTUAL HONESTY YOUMATTERS BRINGS TO EVERY STRATEGY SESSION IS UNPRECEDENTED IN THE INDUSTRY.',
    attribution: 'SARAH CHEN',
    role: 'CO-FOUNDER // DEVELOPER INFRASTRUCTURE SUITE',
    metric: 'CATEGORY LEADERSHIP',
    email: 'sarah.chen@devinfra.tech',
    maskedEmail: 'sarah.chen****@devinfra.tech',
    rating: 5,
  },
];

export const FeedbackPage: React.FC<FeedbackPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  // Load custom reviews submitted by clients from localStorage with automatic privacy masking
  const [allTestimonials, setAllTestimonials] = useState<TestimonialItem[]>(() => {
    try {
      const stored = localStorage.getItem('youmatters_user_reviews');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const sanitized: TestimonialItem[] = parsed.map((item) => ({
            ...item,
            maskedEmail: item.maskedEmail || (item.email ? maskEmail(item.email) : ''),
          }));
          return [...sanitized, ...initialTestimonials];
        }
      }
    } catch {
      // fallback
    }
    return initialTestimonials;
  });

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % allTestimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + allTestimonials.length) % allTestimonials.length);
  };

  const handleReviewSubmitted = (newReview: TestimonialItem) => {
    const sanitized: TestimonialItem = {
      ...newReview,
      maskedEmail: newReview.maskedEmail || (newReview.email ? maskEmail(newReview.email) : ''),
    };
    setAllTestimonials((prev) => [sanitized, ...prev]);
    setActiveIndex(0);
  };

  const current = allTestimonials[activeIndex] || allTestimonials[0];

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero with Integrated High-End 3D Visual Environment */}
      <section className="w-full min-h-[550px] pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden flex items-center">
        {/* Three.js 3D Visual Stage (Metallic Rings, Glass Facets, Ambient Refractions) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-85">
          <Feedback3DScene />
        </div>

        {/* Ambient atmospheric flare (0.04 opacity) */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.04] rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              {t.feedback.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            {t.feedback.heroTitle}
          </h1>

          <p className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
            {t.feedback.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Featured Testimonial Slider (Curved Glassmorphism Editorial Card) */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          {/* Controls Bar */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-900">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-black text-[#5E0ED7]">
                0{activeIndex + 1} / 0{allTestimonials.length}
              </span>
              <span className="text-xs text-[#777777] font-bold uppercase tracking-widest">
                • {t.feedback.verifiedPartnership}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer shadow-md active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer shadow-md active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Featured Card */}
          <TiltCard className="bg-[#050505]/90 border border-white/10 p-8 sm:p-14 shadow-[0_24px_80px_rgba(0,0,0,0.95)] backdrop-blur-2xl relative rounded-[32px] sm:rounded-[40px]">
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7]">
                <Quote className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5E0ED7]/10 border border-[#5E0ED7]/20 text-[10px] font-mono font-bold text-[#5E0ED7] uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PRIVACY ENFORCED</span>
              </div>
            </div>

            <h2 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase text-white leading-snug mb-10 font-['Inter',sans-serif]">
              “{current.quote}”
            </h2>

            <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              {/* Profile Photo + Customer Attribution Details */}
              <div className="flex items-center gap-4">
                <CustomerAvatar
                  name={current.attribution}
                  avatarUrl={current.avatarUrl}
                  size="lg"
                />
                <div>
                  <h4 className="text-sm sm:text-base font-black tracking-widest uppercase text-white">
                    — {current.attribution}
                  </h4>
                  {/* Automatically Masked Email Address */}
                  {current.maskedEmail && (
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-mono font-bold text-[#5E0ED7] tracking-wider">
                        {current.maskedEmail}
                      </span>
                    </div>
                  )}
                  <p className="text-xs font-mono font-bold text-[#777777] uppercase mt-0.5">
                    {current.role}
                  </p>
                </div>
              </div>

              {current.metric && (
                <div className="px-4 py-1.5 rounded-full bg-[#080808] border border-neutral-800 text-xs font-mono font-bold text-[#5E0ED7] uppercase shrink-0">
                  {current.metric}
                </div>
              )}
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Grid of All Editorial Quotes */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#000000] border-b border-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-white">
              {t.feedback.executiveEndorsements}
            </h3>
            <span className="text-xs font-mono font-bold text-[#777777] uppercase">
              {t.feedback.confidentialDossier}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allTestimonials.map((item, i) => (
              <TiltCard
                key={item.id}
                className="bg-[#050505]/90 border border-white/10 hover:border-[#5E0ED7]/50 p-8 sm:p-10 flex flex-col justify-between min-h-[300px] shadow-[0_8px_30px_rgba(0,0,0,0.8)] backdrop-blur-xl rounded-[28px] sm:rounded-[32px] transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#5E0ED7] font-black">#0{i + 1}</span>
                    <span className="text-[10px] font-mono font-bold text-[#B8B8B8] uppercase px-3 py-1 rounded-full bg-[#080808] border border-neutral-800">
                      {item.metric || 'VERIFIED FEEDBACK'}
                    </span>
                  </div>
                  {/* Feedback / Review Text */}
                  <p className="text-xs sm:text-sm font-bold uppercase text-[#B8B8B8] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                {/* Customer Identity: Profile Picture + Name + Masked Email Address */}
                <div className="pt-6 border-t border-neutral-900 flex items-center gap-4 mt-6">
                  <CustomerAvatar
                    name={item.attribution}
                    avatarUrl={item.avatarUrl}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black text-white uppercase tracking-wider truncate">
                      — {item.attribution}
                    </div>
                    {/* Publicly Masked Email */}
                    {item.maskedEmail && (
                      <div className="text-[11px] font-mono font-bold text-[#5E0ED7] tracking-wider truncate">
                        {item.maskedEmail}
                      </div>
                    )}
                    <div className="text-[10px] font-mono font-bold text-[#777777] uppercase truncate">
                      {item.role}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO TESTIMONIALS: REAL VOICES. REAL IMPACT. */}
      <VideoTestimonials badge="CLIENT DISPATCHES // CINEMATIC PROOF" />

      {/* INTERACTIVE CUSTOMER FEEDBACK FORM SECTION */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303]">
        <div className="max-w-4xl mx-auto">
          <FeedbackForm onReviewSubmitted={handleReviewSubmitted} />
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
