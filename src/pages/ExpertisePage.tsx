import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Code2, 
  Share2, 
  TrendingUp, 
  Video, 
  Cpu, 
  Building2,
  ArrowUpRight, 
  Check, 
  X,
  Clock,
  Sparkles,
  Sliders,
  Film
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { ServiceItem } from '../types';
import { ServiceVideoModal } from '../components/ServiceVideoModal';

interface ExpertisePageProps {
  onOpenMenu: () => void;
}

export const ExpertisePage: React.FC<ExpertisePageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const servicesData: ServiceItem[] = [
    {
      id: 'branding',
      number: '01',
      title: t.expertise.brandingTitle,
      description: t.expertise.brandingDesc,
      deliverables: [
        'Brand Strategy & Positioning Architecture',
        'Primary & Secondary Logo Architecture Systems',
        'Modular Design System & Color Spectrum',
        'Typography Hierarchy & Brand Voice Guidelines',
        'Complete Master Brand Guidelines Book',
      ],
      timeline: t.expertise.brandingTimeline,
      iconName: 'Compass',
      tags: ['STRATEGY', 'IDENTITY', 'POSITIONING', 'CREATIVE DIRECTION'],
    },
    {
      id: 'web-dev',
      number: '02',
      title: t.expertise.webTitle,
      description: t.expertise.webDesc,
      deliverables: [
        'Bespoke React / Vite / Modern Architecture',
        'Sub-Second Performance & Fluid Micro-interactions',
        'Conversion Funnel Engineering & Frictionless Flow',
        'Mobile-First Responsive Precision Across All Viewports',
        'Enterprise SEO Architecture & Technical Indexing',
      ],
      timeline: t.expertise.webTimeline,
      iconName: 'Code2',
      tags: ['FULL-STACK', 'REACT', 'UI/UX', 'PERFORMANCE'],
    },
    {
      id: 'social-media',
      number: '03',
      title: t.expertise.socialTitle,
      description: t.expertise.socialDesc,
      deliverables: [
        'Omnichannel Editorial Narrative & Strategy',
        'High-Impact Static & Dynamic Motion Feed Production',
        'Active Community Cultivation & Audience Growth Engine',
        'Influencer & Cultural Collaboration Frameworks',
        'Performance Reporting & Iterative Trend Optimization',
      ],
      timeline: t.expertise.socialTimeline,
      iconName: 'Share2',
      tags: ['CONTENT', 'COMMUNITY', 'CAMPAIGNS', 'AUDIENCE GROWTH'],
    },
    {
      id: 'performance-marketing',
      number: '04',
      title: t.expertise.perfTitle,
      description: t.expertise.perfDesc,
      deliverables: [
        'Meta (Instagram/Facebook) & Google Ads Infrastructure Setup',
        'Aggressive Multivariate Ad Creative & Hook Testing',
        'Full-Funnel Retargeting & Custom Audience Segments',
        'Server-Side Event Tracking & Pixel Instrumentation',
        'CPA / CAC Reduction & ROAS Scaling Systems',
      ],
      timeline: t.expertise.perfTimeline,
      iconName: 'TrendingUp',
      tags: ['META ADS', 'GOOGLE ADS', 'LEAD GEN', 'CONVERSION OPT'],
    },
    {
      id: 'creative-content',
      number: '05',
      title: t.expertise.creativeContentTitle,
      description: t.expertise.creativeContentDesc,
      deliverables: [
        'High-Engagement Short-Form Reels & Commercial Formats',
        'Bespoke Campaign Concepts & Creative Directives',
        'Promotional Graphics & Visual Storytelling Systems',
        'Motion Design & High-Converting Paid Creative Hooks',
        'High-Fidelity Audio Engineering & Editorial Pacing',
      ],
      timeline: t.expertise.creativeContentTimeline,
      iconName: 'Video',
      tags: ['REELS', 'AD CREATIVES', 'CAMPAIGNS', 'STORYTELLING'],
    },
    {
      id: 'digital-growth',
      number: '06',
      title: t.expertise.aiTitle,
      description: t.expertise.aiDesc,
      deliverables: [
        'Comprehensive Workflow & Routing Roadmap',
        'Automated Retention Loops & Customer Lifecycle Funnels',
        'Attribution Modeling & Executive ROI Intelligence',
        'Smart CRM Integrations & Real-Time Sync',
        'Continuous Performance Optimization Systems',
      ],
      timeline: t.expertise.aiTimeline,
      iconName: 'Cpu',
      tags: ['AUTOMATION', 'AI WORKFLOW', 'INTELLIGENCE', 'OPTIMIZATION'],
    },
    {
      id: 'business-systems',
      number: '07',
      category: 'BUSINESS SYSTEMS',
      title: t.expertise.crmTitle || 'CUSTOMIZED CRM DEVELOPMENT',
      description: t.expertise.crmDesc || 'Custom CRM systems built for PVT LTD companies to manage employees, customers, leads, operations, workflows and business data from one centralized platform.',
      deliverables: [
        'Centralized Employee Management, Attendance & Leave Tracking',
        'Custom Lead & Customer Pipeline Systems with Sales Workflow Automation',
        'Internal Operational Workflow Engine & Task/Project Management',
        'Granular Role-Based Access Control with Executive & Admin Dashboards',
        'Real-Time Operational Analytics, Custom Reporting & Centralized Data Hub',
      ],
      timeline: t.expertise.crmTimeline || '4 - 8 WEEKS',
      iconName: 'Building2',
      tags: ['CUSTOM CRM', 'EMPLOYEE MANAGEMENT', 'BUSINESS AUTOMATION', 'WORKFLOW SYSTEMS'],
    },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Share2': return <Share2 className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'Video': return <Video className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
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
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                {t.expertise.badge}
              </span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            {t.expertise.heroTitle}
          </h1>

          <div className="space-y-2">
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-snug uppercase">
              {t.expertise.creativeThinking}
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#B8B8B8] max-w-4xl leading-snug uppercase">
              {t.expertise.digitalExecution}
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-black tracking-tight text-[#5E0ED7] max-w-4xl leading-snug uppercase">
              {t.expertise.performanceMatters}
            </p>
          </div>

          {/* Hero Conversion CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '08', 'CONTACT')}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4d07b5] text-white text-xs font-black tracking-[0.2em] uppercase border border-[#5E0ED7] shadow-[0_4px_20px_rgba(94,14,215,0.35)]"
            >
              <span>Work With Us</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </HeavyButton>

            <a
              href="#capabilities"
              className="px-6 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-white text-xs font-bold tracking-[0.2em] uppercase border border-white/10 transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Capabilities</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive 3D Architectural Service Cards Grid */}
      <section id="capabilities" className="w-full pt-12 pb-20 sm:pb-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading bridging H1 to H3 */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-900">
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-[#5E0ED7] uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
              Core Disciplines &amp; Capabilities &bull; 07 Practices
            </h2>
            <span className="text-xs font-mono text-neutral-500 uppercase hidden sm:inline">Click to inspect specifications</span>
          </div>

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
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                        {service.number}
                      </span>
                      {service.category && (
                        <span className="text-xs font-mono font-black text-neutral-400 tracking-widest">
                          / {service.category}
                        </span>
                      )}
                    </div>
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
                    {service.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 bg-[#000000] border border-neutral-800 text-[#777777] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-black tracking-widest uppercase text-white group-hover:text-[#5E0ED7] transition-colors">
                    <span>{t.expertise.viewDetails}</span>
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
            {t.story.nextStepBadge}
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white">
            {t.story.nextStepTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold tracking-wider uppercase max-w-xl mx-auto">
            {t.story.nextStepDesc}
          </p>
          <div className="pt-4 flex justify-center">
            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '08', t.nav.contact)}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.25em] uppercase border border-[#5E0ED7]"
            >
              <span>{t.expertise.workWithUs}</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </HeavyButton>
          </div>
        </div>
      </section>

      {/* PREMIUM SERVICE VIDEO EXPLANATION MODAL */}
      <ServiceVideoModal
        service={selectedService}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
