import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, Globe, TrendingUp, Sparkles, ShoppingBag } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';

interface PricingPageProps {
  onOpenMenu: () => void;
}

interface PlanItem {
  id: string;
  number: string;
  name: string;
  price: string;
  period: string;
  positioning: string;
  speciality: string;
  specialityLabel: string;
  deliverables: string[];
  cta: string;
  popular?: boolean;
}

// Category 1: Digital Growth Plans (Retained monthly scale plans)
const digitalGrowthPlans: PlanItem[] = [
  {
    id: 'starter',
    number: '01',
    name: 'STARTER',
    price: '₹10,000',
    period: '/ MONTH',
    positioning: 'FOR BUSINESSES BEGINNING THEIR DIGITAL JOURNEY.',
    speciality: 'Establish your brand foundation with focused creative assets and initial audience reach.',
    specialityLabel: 'BEST FOR EARLY STAGE',
    deliverables: [
      'Social media strategic foundation',
      '12 high-impact social media creatives',
      'Basic monthly content planning & schedule',
      'Profile optimization & digital touchpoints',
      'Monthly performance review & insights',
      'Dedicated creative account producer',
    ],
    cta: 'START WITH US',
  },
  {
    id: 'growth',
    number: '02',
    name: 'GROWTH',
    price: '₹20,000',
    period: '/ MONTH',
    positioning: 'FOR BUSINESSES READY TO BUILD A STRONGER DIGITAL PRESENCE.',
    speciality: 'Our premier recurring engine combining luxury visuals, short-form video, and active audience expansion.',
    specialityLabel: 'MOST POPULAR GROWTH',
    deliverables: [
      'Everything in Starter tier',
      '20 high-conversion social media creatives',
      'Reels & short-form video production',
      'Omnichannel content calendar & hooks',
      'Audience growth & engagement strategy',
      'Campaign creative & visual branding',
      'Bi-weekly performance analytics',
      'Monthly strategic growth consultation',
    ],
    popular: true,
    cta: 'CHOOSE GROWTH',
  },
  {
    id: 'scale',
    number: '03',
    name: 'SCALE',
    price: '₹35,000',
    period: '/ MONTH',
    positioning: 'FOR BUSINESSES SERIOUS ABOUT AGGRESSIVE DIGITAL GROWTH.',
    speciality: 'High-intensity performance marketing and conversion optimization designed to capture market dominance.',
    specialityLabel: 'BEST FOR AGGRESSIVE SCALE',
    deliverables: [
      'Everything in Growth tier',
      'Performance marketing strategy',
      'Meta Ads management & creative scaling',
      'Lead generation campaign funnels',
      'Advanced creative production & hooks',
      'Conversion rate optimization (CRO)',
      'Full-funnel retargeting architecture',
      'Detailed monthly attribution reporting',
      'Direct partner & strategy lead access',
    ],
    cta: "LET'S SCALE",
  },
];

// Category 2: Website Development Plans (New One-Time Project Pricing)
const websitePlans: PlanItem[] = [
  {
    id: 'basic-website',
    number: '01',
    name: 'BASIC WEBSITE',
    price: '₹30,000',
    period: 'ONE-TIME PROJECT',
    positioning: 'FOR INDIVIDUALS, STARTUPS AND SMALL BUSINESSES THAT NEED A PROFESSIONAL DIGITAL PRESENCE.',
    speciality: 'A clean, premium and responsive website designed to establish your brand online.',
    specialityLabel: 'BEST FOR STARTUPS & SMALL BUSINESSES',
    deliverables: [
      'Up to 5 pages',
      'Premium responsive design',
      'Mobile optimization',
      'Desktop optimization',
      'Contact form',
      'WhatsApp integration',
      'Basic SEO setup',
      'Social media integration',
      'Fast-loading structure',
      'Basic animations',
      'Professional typography',
      'Deployment assistance',
    ],
    cta: 'BUILD MY WEBSITE',
  },
  {
    id: 'business-website',
    number: '02',
    name: 'BUSINESS WEBSITE',
    price: '₹45,000',
    period: 'ONE-TIME PROJECT',
    positioning: 'FOR BUSINESSES THAT NEED A STRONGER BRAND EXPERIENCE AND A WEBSITE DESIGNED TO GENERATE LEADS.',
    speciality: 'A premium multi-page business website combining strong branding, modern UX and conversion-focused design.',
    specialityLabel: 'BEST FOR GROWING BUSINESSES',
    deliverables: [
      'Up to 10 pages',
      'Premium custom UI/UX',
      'Fully responsive design',
      'Advanced animations',
      'Framer Motion interactions',
      'Contact forms',
      'WhatsApp integration',
      'Lead-generation sections',
      'Basic SEO setup',
      'Google Maps integration',
      'Social media integration',
      'Analytics integration',
      'Performance optimization',
      'Deployment assistance',
    ],
    popular: true,
    cta: 'BUILD MY BUSINESS WEBSITE',
  },
  {
    id: 'ecommerce-website',
    number: '03',
    name: 'E-COMMERCE WEBSITE',
    price: '₹60,000',
    period: 'ONE-TIME PROJECT',
    positioning: 'FOR BUSINESSES READY TO SELL PRODUCTS ONLINE WITH A PROFESSIONAL DIGITAL STORE.',
    speciality: 'A complete e-commerce experience designed around products, customers, conversion and growth.',
    specialityLabel: 'BEST FOR ONLINE STORES',
    deliverables: [
      'Custom e-commerce design',
      'Product catalogue',
      'Product detail pages',
      'Shopping cart',
      'Checkout experience',
      'Payment gateway integration',
      'Order management structure',
      'Customer account functionality',
      'Mobile optimization',
      'Desktop optimization',
      'Search functionality',
      'Product filtering',
      'WhatsApp integration',
      'Basic SEO setup',
      'Analytics integration',
      'Performance optimization',
      'Deployment assistance',
    ],
    cta: 'BUILD MY STORE',
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();

  const handleSelectPlan = (planName: string, price: string) => {
    navigateWithTransition('/contact', '07', `INQUIRE: ${planName} (${price})`);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-white/10 bg-[#000000] relative overflow-hidden">
        {/* Subtle blue environmental glow */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              05 / PRICING
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            SIMPLE PLANS.
            <br />
            SERIOUS PERFORMANCE.
          </h1>

          <p className="text-base sm:text-xl md:text-2xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed uppercase">
            TRANSPARENT, PERFORMANCE-ALIGNED COMMITMENTS CRAFTED FOR UNFAIR COMMERCIAL ADVANTAGE.
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1: DIGITAL GROWTH PLANS (Existing 3 Plans in Glassmorphic Cards) */}
      {/* ========================================================================= */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto">
          {/* Category Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  CATEGORY 01
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                DIGITAL GROWTH PLANS
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#B8B8B8] font-bold tracking-wider uppercase leading-relaxed">
              RECURRING SOCIAL, CREATIVE, AND PERFORMANCE MARKETING INFRASTRUCTURE TO POWER SUSTAINED BRAND TRACTION.
            </p>
          </div>

          {/* 3 Digital Growth Cards (Dark Glassmorphism) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {digitalGrowthPlans.map((tier) => (
              <TiltCard
                key={tier.id}
                className={`p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative backdrop-blur-xl rounded-[28px] sm:rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
                  tier.popular
                    ? 'bg-white/[0.05] border-2 border-[#5E0ED7] shadow-[0_20px_50px_rgba(94,14,215,0.25)]'
                    : 'bg-white/[0.035] border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Speciality Badge */}
                {tier.popular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-[#5E0ED7] text-white text-[10px] font-mono font-black tracking-widest uppercase rounded-full shadow-lg">
                    {tier.specialityLabel}
                  </div>
                )}

                <div>
                  {/* Top Meta */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                      TIER #{tier.number}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#777777] uppercase tracking-wider px-2.5 py-1 bg-white/[0.03] rounded-full border border-white/5">
                      {tier.specialityLabel}
                    </span>
                  </div>

                  {/* Plan Name & Positioning */}
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-white mb-2 font-['Inter',sans-serif]">
                    {tier.name}
                  </h3>
                  <p className="text-xs font-black tracking-wider text-[#5E0ED7] uppercase mb-4">
                    {tier.positioning}
                  </p>
                  <p className="text-xs text-[#B8B8B8] leading-relaxed mb-6 font-bold uppercase tracking-wide">
                    {tier.speciality}
                  </p>

                  {/* Investment Amount */}
                  <div className="flex items-baseline gap-2 mb-8 pb-6 border-b border-white/10">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                      {tier.price}
                    </span>
                    <span className="text-xs font-bold text-[#777777] uppercase tracking-widest">
                      {tier.period}
                    </span>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="space-y-3 mb-10">
                    <span className="text-[10px] font-mono font-black tracking-widest text-[#777777] uppercase block">
                      DELIVERABLE SPECIFICATIONS:
                    </span>
                    {tier.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs">
                        <Check className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                        <span className="text-[#B8B8B8] font-bold uppercase tracking-wide leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button Action */}
                <div className="pt-6 border-t border-white/10">
                  <HeavyButton
                    onClick={() => handleSelectPlan(tier.name, tier.price)}
                    className={`w-full py-4 text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-all rounded-full border ${
                      tier.popular
                        ? 'bg-[#5E0ED7] hover:bg-[#4e09b5] text-white border-[#5E0ED7] shadow-[0_4px_20px_rgba(94,14,215,0.4)]'
                        : 'bg-white/[0.04] hover:bg-[#5E0ED7] hover:border-[#5E0ED7] text-white border-white/10'
                    }`}
                  >
                    <span>{tier.cta}</span>
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </HeavyButton>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: DRAMATIC TRANSITION & WEBSITE DEVELOPMENT PRICING */}
      {/* ========================================================================= */}
      <section className="w-full py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10 relative overflow-hidden">
        {/* Environmental lighting */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#5E0ED7]/[0.06] rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Dramatic Typography Category Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-20 pb-12 border-b border-white/10">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  CATEGORY 02 — DEDICATED WEBSITES
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
                WEBSITES BUILT TO PERFORM.
              </h2>
              <p className="text-sm sm:text-base font-extrabold tracking-wider uppercase text-[#5E0ED7] leading-relaxed">
                FROM SIMPLE BUSINESS PRESENCES TO COMPLETE E-COMMERCE EXPERIENCES, WE BUILD FAST, PREMIUM AND CONVERSION-FOCUSED WEBSITES.
              </p>
            </div>

            <div className="p-6 rounded-[24px] bg-white/[0.035] border border-white/10 backdrop-blur-xl max-w-sm">
              <span className="text-[10px] font-mono font-black tracking-widest text-[#B8B8B8] uppercase block mb-1">
                ENGINEERING STANDARD
              </span>
              <p className="text-xs font-bold text-white uppercase tracking-wide">
                100% RESPONSIVE • SPEED OPTIMIZED • MODERN UX • WHATSAPP & LEAD INTEGRATIONS
              </p>
            </div>
          </div>

          {/* 3 Website Plans Cards (Dark Glassmorphism with Curved Corners) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {websitePlans.map((plan) => (
              <TiltCard
                key={plan.id}
                className={`p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative backdrop-blur-xl rounded-[28px] sm:rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
                  plan.popular
                    ? 'bg-white/[0.05] border-2 border-[#5E0ED7] shadow-[0_20px_50px_rgba(94,14,215,0.25)]'
                    : 'bg-white/[0.035] border border-white/10 hover:border-white/20'
                }`}
              >
                {/* Most Popular Website Highlight */}
                {plan.popular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-[#5E0ED7] text-white text-[10px] font-mono font-black tracking-widest uppercase rounded-full shadow-lg">
                    MOST POPULAR WEBSITE
                  </div>
                )}

                <div>
                  {/* Top Meta */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                      TIER #{plan.number}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#B8B8B8] uppercase tracking-wider px-3 py-1 bg-white/[0.04] rounded-full border border-white/10">
                      {plan.specialityLabel}
                    </span>
                  </div>

                  {/* Plan Name & Positioning */}
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-white mb-2 font-['Inter',sans-serif]">
                    {plan.name}
                  </h3>
                  <p className="text-xs font-black tracking-wider text-[#5E0ED7] uppercase mb-4">
                    {plan.positioning}
                  </p>
                  <p className="text-xs text-[#B8B8B8] leading-relaxed mb-6 font-bold uppercase tracking-wide">
                    {plan.speciality}
                  </p>

                  {/* Investment Amount (Prominent One-Time Price) */}
                  <div className="flex flex-col mb-8 pb-6 border-b border-white/10">
                    <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                      {plan.price}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#777777] uppercase tracking-widest mt-1">
                      ONE-TIME PROJECT PRICE
                    </span>
                  </div>

                  {/* Inclusions / Deliverables Checklist */}
                  <div className="space-y-3 mb-10">
                    <span className="text-[10px] font-mono font-black tracking-widest text-[#777777] uppercase block">
                      INCLUDED ARCHITECTURE:
                    </span>
                    {plan.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs">
                        <Check className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                        <span className="text-[#B8B8B8] font-bold uppercase tracking-wide leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button Action */}
                <div className="pt-6 border-t border-white/10">
                  <HeavyButton
                    onClick={() => handleSelectPlan(plan.name, plan.price)}
                    className={`w-full py-4 text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-all rounded-full border ${
                      plan.popular
                        ? 'bg-[#5E0ED7] hover:bg-[#4e09b5] text-white border-[#5E0ED7] shadow-[0_4px_20px_rgba(94,14,215,0.4)]'
                        : 'bg-white/[0.04] hover:bg-[#5E0ED7] hover:border-[#5E0ED7] text-white border-white/10'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </HeavyButton>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Bespoke Enterprise Architecture Notice */}
          <div className="mt-16 sm:mt-24 p-8 sm:p-14 bg-white/[0.035] border border-white/10 backdrop-blur-xl rounded-[32px] shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
            <div className="space-y-3 max-w-2xl relative z-10">
              <span className="text-xs font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                BESPOKE ENTERPRISE MANDATES
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                NEED CUSTOM SOFTWARE OR ENTERPRISE COMMERCE?
              </h3>
              <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                For custom React/Next.js web applications, headless Shopify Plus architecture, multi-vendor marketplaces, or international conversion infrastructure.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['CUSTOM WEB PLATFORMS', 'HEADLESS COMMERCE', 'BESPOKE 3D EXPERIENCES', 'API & CRM AUTOMATION'].map((tag, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-mono font-bold px-3 py-1 bg-black/50 border border-white/10 text-white rounded-full uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <HeavyButton
              onClick={() => handleSelectPlan('CUSTOM ENTERPRISE MANDATE', 'CUSTOM')}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.2em] uppercase whitespace-nowrap shadow-xl border border-[#5E0ED7] rounded-full relative z-10"
            >
              <span>DISCUSS CUSTOM SCOPE</span>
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
