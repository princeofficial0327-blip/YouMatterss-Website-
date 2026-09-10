import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Globe, 
  Share2, 
  TrendingUp, 
  Film, 
  Rocket, 
  Building2,
  ArrowUpRight 
} from 'lucide-react';
import { ServiceItem } from '../types';
import { usePageTransition } from './PageTransitionOverlay';

const services: ServiceItem[] = [
  {
    id: 'branding',
    number: '01',
    title: 'BRANDING',
    description: 'Brand identity, positioning, visual identity, logo systems, brand guidelines, messaging, and creative direction.',
    iconName: 'Sparkles',
    tags: ['Visual Identity', 'Positioning', 'Logo Systems', 'Guidelines'],
  },
  {
    id: 'web-dev',
    number: '02',
    title: 'WEBSITE DEVELOPMENT',
    description: 'Modern, responsive, conversion-focused websites built with contemporary technologies and designed around the business goal.',
    iconName: 'Globe',
    tags: ['Interactive UX', 'Modern Stack', 'Conversion Focused', 'High Speed'],
  },
  {
    id: 'social-media',
    number: '03',
    title: 'SOCIAL MEDIA MARKETING',
    description: 'Content strategy, creative design, social media management, campaign planning, audience growth, and engagement.',
    iconName: 'Share2',
    tags: ['Content Strategy', 'Community Growth', 'Engagement', 'Brand Voice'],
  },
  {
    id: 'performance-marketing',
    number: '04',
    title: 'PERFORMANCE MARKETING',
    description: 'Meta Ads, Google Ads, lead generation campaigns, conversion optimization, retargeting, and campaign strategy.',
    iconName: 'TrendingUp',
    tags: ['Meta Ads', 'Google Ads', 'Lead Generation', 'Conversion Rate'],
  },
  {
    id: 'creative-content',
    number: '05',
    title: 'CREATIVE CONTENT',
    description: 'Reels, social creatives, advertising creatives, campaign concepts, promotional graphics, thumbnails, and visual storytelling.',
    iconName: 'Film',
    tags: ['Viral Reels', 'Ad Creatives', 'Visual Storytelling', 'Motion Graphics'],
  },
  {
    id: 'digital-growth',
    number: '06',
    title: 'AI INTEGRATION & AUTOMATION',
    description: 'Custom AI workflows, lead routing, CRM integration, business automation, and intelligent brand operations.',
    iconName: 'Rocket',
    tags: ['AI Workflows', 'Lead Routing', 'CRM Sync', 'Automations'],
  },
  {
    id: 'business-systems',
    number: '07',
    category: 'BUSINESS SYSTEMS',
    title: 'CUSTOMIZED CRM DEVELOPMENT',
    description: 'Custom CRM systems built for PVT LTD companies to manage employees, customers, leads, operations, workflows and business data from one centralized platform.',
    iconName: 'Building2',
    tags: ['CUSTOM CRM', 'EMPLOYEE MANAGEMENT', 'BUSINESS AUTOMATION', 'WORKFLOW SYSTEMS'],
  },
];

const renderIcon = (name: string) => {
  const iconProps = { className: 'w-6 h-6 text-black group-hover:text-[#5E0ED7] transition-colors duration-300' };
  switch (name) {
    case 'Sparkles': return <Sparkles {...iconProps} />;
    case 'Globe': return <Globe {...iconProps} />;
    case 'Share2': return <Share2 {...iconProps} />;
    case 'TrendingUp': return <TrendingUp {...iconProps} />;
    case 'Film': return <Film {...iconProps} />;
    case 'Rocket': return <Rocket {...iconProps} />;
    case 'Building2': return <Building2 {...iconProps} />;
    default: return <Sparkles {...iconProps} />;
  }
};

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { transitionTo } = usePageTransition();

  return (
    <section id="expertise" className="w-full bg-[#FBFBFC] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-bold tracking-[0.14em] uppercase text-neutral-500">
                CAPABILITIES & EXPERTISE
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight uppercase text-black">
              WHAT WE DO
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-bold tracking-[0.1em] uppercase text-neutral-800 leading-relaxed">
            WE TURN IDEAS INTO BRANDS, BRANDS INTO EXPERIENCES, AND EXPERIENCES INTO BUSINESS GROWTH.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200 mt-12 sm:mt-16 border border-neutral-200 overflow-hidden">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#FBFBFC] p-8 sm:p-10 flex flex-col justify-between group transition-all duration-300 hover:bg-white hover:shadow-xl relative"
            >
              {/* Top Row: Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-mono font-bold tracking-widest text-neutral-400 group-hover:text-[#5E0ED7] transition-colors">
                    {service.number}
                  </span>
                  <div className="p-2.5 rounded-full bg-neutral-100 group-hover:bg-purple-50 transition-colors">
                    {renderIcon(service.iconName)}
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-black tracking-tight uppercase text-black mb-4 group-hover:text-[#5E0ED7] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-neutral-700 font-medium leading-[1.6] mb-8">
                  {service.description}
                </p>
              </div>

              {/* Tags and CTA */}
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs uppercase tracking-wider font-semibold px-2.5 py-1 bg-neutral-100 text-neutral-800 rounded-sm border border-neutral-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onSelectService) {
                      onSelectService(service.title);
                    }
                    transitionTo('#contact', service.title);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] uppercase text-black group-hover:text-[#5E0ED7] transition-colors"
                >
                  <span>Inquire Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
