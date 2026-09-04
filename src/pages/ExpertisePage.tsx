import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Code2, 
  Share2, 
  TrendingUp, 
  Video, 
  Cpu, 
  ArrowUpRight, 
  Check, 
  X,
  Clock,
  Sparkles
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { ServiceItem } from '../types';

interface ExpertisePageProps {
  onOpenMenu: () => void;
}

const servicesData: ServiceItem[] = [
  {
    id: 'branding',
    number: '01',
    title: 'BRANDING',
    description: 'Brand identity, positioning, visual identity, logo systems, brand guidelines, messaging and creative direction.',
    deliverables: [
      'Comprehensive Brand Strategy & Positioning Architecture',
      'Primary & Secondary Logo Architecture Systems',
      'Modular Design System & Color Spectrum',
      'Typography Hierarchy & Verbal Brand Voice Guidelines',
      'Complete Master Brand Guidelines Book',
    ],
    timeline: '3 - 5 WEEKS',
    iconName: 'Compass',
    tags: ['STRATEGY', 'IDENTITY', 'POSITIONING', 'CREATIVE DIRECTION'],
  },
  {
    id: 'web-dev',
    number: '02',
    title: 'WEBSITE DEVELOPMENT',
    description: 'Premium responsive websites, digital experiences, UI/UX and conversion-focused development.',
    deliverables: [
      'Bespoke React / Vite / Modern SPA Architecture',
      'Sub-Second Performance & Fluid 3D Micro-interactions',
      'Conversion Funnel Engineering & Frictionless Checkout',
      'Mobile-First Responsive Precision Across All Viewports',
      'Enterprise SEO Architecture & Technical Indexing',
    ],
    timeline: '4 - 6 WEEKS',
    iconName: 'Code2',
    tags: ['FULL-STACK', 'REACT', 'UI/UX', 'PERFORMANCE'],
  },
  {
    id: 'social-media',
    number: '03',
    title: 'SOCIAL MEDIA MARKETING',
    description: 'Content strategy, social media management, creative production, campaigns and audience growth.',
    deliverables: [
      'Omnichannel Editorial Narrative & Strategy',
      'High-Impact Static & Dynamic Motion Feed Production',
      'Active Community Cultivation & Audience Growth Engine',
      'Influencer & Cultural Collaboration Frameworks',
      'Performance Reporting & Iterative Trend Optimization',
    ],
    timeline: 'MONTHLY ENGAGEMENT',
    iconName: 'Share2',
    tags: ['CONTENT', 'COMMUNITY', 'CAMPAIGNS', 'AUDIENCE GROWTH'],
  },
  {
    id: 'performance-marketing',
    number: '04',
    title: 'PERFORMANCE MARKETING',
    description: 'Meta Ads, Google Ads, lead generation, retargeting and conversion optimization.',
    deliverables: [
      'Meta (Instagram/Facebook) & Google Ads Infrastructure Setup',
      'Aggressive Multivariate Ad Creative & Hook Testing',
      'Full-Funnel Retargeting & Custom Audience Segments',
      'Server-Side Event Tracking (CAPI) & Pixel Instrumentation',
      'CPA / CAC Reduction & ROAS Scaling Systems',
    ],
    timeline: 'MONTHLY ENGAGEMENT',
    iconName: 'TrendingUp',
    tags: ['META ADS', 'GOOGLE ADS', 'LEAD GEN', 'CONVERSION OPT'],
  },
  {
    id: 'creative-content',
    number: '05',
    title: 'CREATIVE CONTENT',
    description: 'Reels, advertising creatives, campaign concepts, promotional graphics and visual storytelling.',
    deliverables: [
      'High-Engagement Short-Form Reels & Commercial Formats',
      'Bespoke Campaign Concepts & Creative Directives',
      'Promotional 3D Graphics & Visual Storytelling Systems',
      'Motion Design & High-Converting Paid Creative Hooks',
      'High-Fidelity Audio Engineering & Editorial Pacing',
    ],
    timeline: 'BI-WEEKLY RELEASES',
    iconName: 'Video',
    tags: ['REELS', 'AD CREATIVES', 'CAMPAIGNS', 'STORYTELLING'],
  },
  {
    id: 'digital-growth',
    number: '06',
    title: 'DIGITAL GROWTH',
    description: 'Growth strategy, customer acquisition, conversion systems and performance optimization.',
    deliverables: [
      'Comprehensive Growth Architecture & Customer Acquisition Roadmap',
      'Conversion Rate Optimization (CRO) & High-Velocity A/B Testing',
      'Automated Retention Loops & Customer Lifecycle Funnels',
      'Attribution Modeling & Executive ROI Intelligence Dashboards',
      'Continuous Performance Optimization Systems',
    ],
    timeline: 'QUARTERLY CADENCE',
    iconName: 'Cpu',
    tags: ['ACQUISITION', 'CONVERSION', 'GROWTH STRATEGY', 'OPTIMIZATION'],
  },
];

export const ExpertisePage: React.FC<ExpertisePageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Share2': return <Share2 className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'Video': return <Video className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Atmospheric ambient lighting */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              02 / EXPERTISE
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            WHAT WE DO
          </h1>

          <div className="space-y-2">
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-snug uppercase">
              CREATIVE THINKING.
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-snug uppercase">
              DIGITAL EXECUTION.
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#5E0ED7] max-w-4xl leading-snug uppercase">
              PERFORMANCE THAT MATTERS.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 3D Architectural Service Cards Grid */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <TiltCard
                key={service.id}
                className="bg-[#050505] hover:bg-[#080808] border border-neutral-900 hover:border-[#5E0ED7] p-8 sm:p-10 flex flex-col justify-between min-h-[400px] shadow-[0_8px_30px_rgba(0,0,0,0.8)] transition-all cursor-pointer group"
                onClick={() => setSelectedService(service)}
              >
                <div>
                  {/* Top Bar: Number & Icon */}
                  <div className="flex items-center justify-between pb-6 border-b border-neutral-900 mb-6">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center text-[#B8B8B8] group-hover:bg-[#5E0ED7] group-hover:text-white transition-all">
                      {getIcon(service.iconName)}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-white group-hover:text-[#5E0ED7] transition-colors mb-4">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-bold uppercase tracking-wide">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Tags & Detail CTA */}
                <div className="pt-8 border-t border-neutral-900">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 bg-[#000000] border border-neutral-800 text-[#777777] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-black tracking-widest uppercase text-white group-hover:text-[#5E0ED7] transition-colors">
                    <span>EXPLORE CAPABILITY</span>
                    <div className="w-7 h-7 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center group-hover:border-[#5E0ED7] group-hover:bg-[#5E0ED7] group-hover:text-white transition-all">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#000000] text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
            ELEVATE YOUR BUSINESS
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white">
            READY TO ELEVATE YOUR BRAND?
          </h2>
          <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold tracking-wider uppercase max-w-xl mx-auto">
            Discuss your requirements with our creative strategists and performance engineers.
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

      {/* DEDICATED SERVICE DETAIL MODAL (PITCH BLACK LUXURY) */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#050505] border border-neutral-800 w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.95)] relative text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full border border-neutral-800 bg-[#080808] flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Service Meta */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono font-black text-[#5E0ED7]">
                  {selectedService.number}
                </span>
                <span className="text-xs font-black tracking-widest uppercase text-[#777777]">
                  DEEP DIVE SPECIFICATION
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white mb-4">
                {selectedService.title}
              </h2>
              <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed mb-8 font-bold uppercase tracking-wide">
                {selectedService.description}
              </p>

              {/* Deliverables List */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                  CORE DELIVERABLES & OUTCOMES
                </h4>
                <div className="space-y-2.5">
                  {selectedService.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 bg-[#080808] border border-neutral-900">
                      <div className="w-5 h-5 rounded-full bg-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] mt-0.5 shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline & Booking */}
              <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#777777] uppercase">
                  <Clock className="w-4 h-4 text-[#5E0ED7]" />
                  <span>EXPECTED TIMELINE: {selectedService.timeline}</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <HeavyButton
                    onClick={() => {
                      setSelectedService(null);
                      navigateWithTransition('/contact', '08', 'CONTACT');
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.2em] uppercase border border-[#5E0ED7]"
                  >
                    <span>REQUEST THIS SERVICE</span>
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </HeavyButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
