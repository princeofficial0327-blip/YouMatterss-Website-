import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, Star } from 'lucide-react';
import { usePageTransition } from './PageTransitionOverlay';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';

interface PricingProps {
  onSelectPlan?: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const { navigateWithTransition } = usePageTransition();
  const { planPrices, countryConfig } = useCurrency();
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'marketing' | 'websites'>('marketing');

  const handlePlanClick = (planId: string, name: string, price: string) => {
    if (onSelectPlan) {
      onSelectPlan(`${name} (${price})`);
    } else {
      sessionStorage.setItem('selectedPlan', `${name} (${price})`);
      navigateWithTransition(`/checkout?plan=${planId}`, '05', name);
    }
  };

  const marketingPlans = [
    {
      id: 'welcome',
      number: '01',
      name: 'WELCOME PLAN',
      badge: t.pricing.entryBadge,
      price: planPrices.welcome.formatted,
      description: t.pricing.welcomeSubtitle,
      features: t.pricing.welcomeServices,
      cta: 'SELECT WELCOME PLAN ↗',
      popular: false,
      flagship: false,
    },
    {
      id: 'saga',
      number: '02',
      name: 'SAGA PLAN',
      badge: t.pricing.popularBadge,
      price: planPrices.saga.formatted,
      description: t.pricing.sagaSubtitle,
      features: t.pricing.sagaServices,
      cta: 'CHOOSE SAGA PLAN ↗',
      popular: true,
      flagship: false,
    },
    {
      id: 'pro-max',
      number: '03',
      name: 'PRO MAX PLAN',
      badge: t.pricing.flagshipBadge,
      price: planPrices.proMax.formatted,
      description: t.pricing.proMaxSubtitle,
      features: t.pricing.proMaxServices,
      cta: 'SELECT PRO MAX PLAN ↗',
      popular: false,
      flagship: true,
    },
  ];

  const websitePlans = [
    {
      id: 'basic-website',
      number: '01',
      name: 'BASIC WEBSITE',
      badge: t.pricing.entryBadge,
      price: planPrices.basicWeb.formatted,
      description: 'Single-page luxury landing architecture engineered for maximum conversion speed.',
      features: [
        'Single-page luxury landing architecture',
        'Mobile, tablet and desktop responsive',
        'Smooth micro-interactions & entrance physics',
        'Contact form + WhatsApp direct CTA',
        'Fast CDN cloud hosting configuration',
        'Essential on-page meta tags & SEO',
      ],
      cta: 'SELECT BASIC WEBSITE ↗',
      popular: false,
      flagship: false,
    },
    {
      id: 'business-website',
      number: '02',
      name: 'BUSINESS WEBSITE',
      badge: t.pricing.popularBadge,
      price: planPrices.businessWeb.formatted,
      description: '4-6 page bespoke brand infrastructure engineered for established presence.',
      features: [
        '4-6 bespoke designed corporate pages',
        'True glassmorphism & 3D tilt interactions',
        'Custom corporate inquiry funnel',
        'Advanced performance optimization (95+ PageSpeed)',
        'Domain setup + SSL certification',
        'CMS readiness for effortless updates',
      ],
      cta: 'SELECT BUSINESS WEBSITE ↗',
      popular: true,
      flagship: false,
    },
    {
      id: 'ecommerce-website',
      number: '03',
      name: 'E-COMMERCE WEBSITE',
      badge: t.pricing.flagshipBadge,
      price: planPrices.ecommerceWeb.formatted,
      description: 'Full-scale luxury digital flagship store with seamless international checkout.',
      features: [
        'Full catalog management & payment gateway',
        'Cart, checkout, and inventory synchronization',
        'Multi-currency support architecture',
        'International checkout & tax calculations',
        'Automated customer email dispatches',
        'Security hardening & SSL infrastructure',
      ],
      cta: 'SELECT E-COMMERCE WEBSITE ↗',
      popular: false,
      flagship: true,
    },
  ];

  const currentPlans = activeCategory === 'marketing' ? marketingPlans : websitePlans;

  return (
    <section id="pricing-section" className="w-full bg-[#000000] py-24 sm:py-32 px-5 sm:px-8 md:px-12 relative overflow-hidden border-b border-white/10">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#5E0ED7]/[0.08] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                {t.pricing.badge}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
              {t.pricing.title}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-[#B8B8B8] uppercase tracking-wider">
              {t.pricing.countryNotice} {countryConfig.countryName} ({countryConfig.currency} {countryConfig.symbol})
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Category Toggle Tabs */}
            <div className="p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl flex items-center gap-1">
              <button
                type="button"
                id="toggle-marketing-plans"
                onClick={() => setActiveCategory('marketing')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'marketing'
                    ? 'bg-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                MARKETING PLANS (3)
              </button>
              <button
                type="button"
                id="toggle-website-plans"
                onClick={() => setActiveCategory('websites')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'websites'
                    ? 'bg-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                WEBSITES (3)
              </button>
            </div>

            <button
              onClick={() => navigateWithTransition('/pricing', '06', 'PRICING')}
              className="px-6 py-3 rounded-full bg-white/[0.04] hover:bg-[#5E0ED7] text-white text-xs font-black tracking-[0.2em] uppercase border border-white/10 cursor-pointer transition-colors whitespace-nowrap"
            >
              <span>VIEW FULL SPECS</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 inline-block text-[#5E0ED7]" />
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {currentPlans.map((plan) => (
            <motion.div
              key={`${activeCategory}-${plan.id}`}
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className={`p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 relative group cursor-default select-none ${
                plan.flagship
                  ? 'bg-[rgba(255,255,255,0.045)] border-2 border-[#5E0ED7] shadow-[0_20px_60px_rgba(94,14,215,0.3)] rounded-[32px]'
                  : plan.popular
                  ? 'bg-[rgba(255,255,255,0.038)] border border-[#5E0ED7]/80 hover:border-[#5E0ED7] shadow-[0_20px_60px_rgba(0,0,0,0.40)] rounded-[28px]'
                  : 'bg-[rgba(255,255,255,0.035)] border border-white/10 hover:border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.40)] rounded-[24px]'
              }`}
              style={{
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
            >
              {plan.flagship && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-[#5E0ED7] text-white text-[10px] font-mono font-black tracking-[0.25em] uppercase rounded-full shadow-lg flex items-center gap-1.5">
                  <Star className="w-3 h-3 fill-white" />
                  <span>{plan.badge}</span>
                </div>
              )}

              {plan.popular && !plan.flagship && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-white/[0.08] text-white text-[10px] font-mono font-black tracking-[0.2em] uppercase rounded-full backdrop-blur-md border border-[#5E0ED7] shadow-lg">
                  <span>{plan.badge}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                    PACKAGE #{plan.number}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#B8B8B8] uppercase tracking-wider px-3 py-1 bg-white/[0.04] rounded-full border border-white/10">
                    {plan.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-white mb-2 font-['Inter',sans-serif]">
                  {plan.name}
                </h3>
                <p className="text-xs font-semibold text-[#A879FF] mb-6 tracking-wide leading-relaxed">
                  {plan.description}
                </p>

                <div className="flex flex-col mb-8 pb-6 border-b border-white/10">
                  <span className="text-4xl sm:text-5xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                    {plan.price}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-[#777777] uppercase tracking-widest mt-1">
                    PRICE CONFIGURED FOR {countryConfig.countryName.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-3 mb-10">
                  <span className="text-[10px] font-mono font-black tracking-widest text-[#777777] uppercase block">
                    SERVICES INCLUDED ({plan.features.length}):
                  </span>
                  {plan.features.map((feature, fIdx) => {
                    const parts = feature.split('→');
                    const hasArrow = parts.length > 1;
                    const featureTitle = parts[0]?.trim();
                    const featureDesc = parts.slice(1).join('→').trim();

                    return (
                      <div key={fIdx} className="flex items-start gap-3 text-xs">
                        <Check className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                        <div className="leading-snug">
                          {hasArrow ? (
                            <>
                              <strong className="text-white font-bold tracking-wide">{featureTitle}</strong>
                              <span className="text-[#5E0ED7] mx-1.5 font-bold">→</span>
                              <span className="text-[#B8B8B8] font-normal leading-relaxed">{featureDesc}</span>
                            </>
                          ) : (
                            <span className="text-[#B8B8B8] font-bold uppercase tracking-wide leading-snug">
                              {feature}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <button
                  id={`btn-select-plan-${plan.id}`}
                  onClick={() => handlePlanClick(plan.id, plan.name, plan.price)}
                  className={`w-full py-4 text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-all rounded-full border cursor-pointer active:scale-95 ${
                    plan.flagship
                      ? 'bg-[#5E0ED7] hover:bg-[#4e09b5] text-white border-[#5E0ED7] shadow-[0_8px_25px_rgba(94,14,215,0.4)]'
                      : plan.popular
                      ? 'bg-[#5E0ED7]/90 hover:bg-[#5E0ED7] text-white border-[#5E0ED7]'
                      : 'bg-white/[0.04] hover:bg-[#5E0ED7] hover:border-[#5E0ED7] text-white border-white/10'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

