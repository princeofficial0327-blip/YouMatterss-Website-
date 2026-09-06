import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, Sparkles, Globe, ShieldCheck, Star, Clock, Tag } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { CountryCurrencySelector } from '../components/CountryCurrencySelector';
import { isOfferActive, isOfferClaimed, calculateDiscount, claimOffer } from '../config/offer';
import {
  calculateDynamicDiscount,
  getDiscountSettings,
  fetchDiscountSettings,
  getDiscountStatus,
  formatIndianCurrency,
} from '../config/discountConfig';
import { formatPrice } from '../config/pricing';
import { DiscountControlPanelModal } from '../components/DiscountControlPanelModal';

interface PricingPageProps {
  onOpenMenu: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onOpenMenu }) => {
  const [searchParams] = useSearchParams();
  const { navigateWithTransition } = usePageTransition();
  const { selectedCountry, countryConfig, planPrices, availableCountries, setCountry } = useCurrency();
  const { t } = useLanguage();
  const [discountSettings, setDiscountSettings] = useState(() => getDiscountSettings());
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);

  // Check if user claimed offer or query param ?offer=active is passed
  const [offerActive, setOfferActive] = useState(() => {
    return isOfferClaimed() || searchParams.get('offer') === 'active' || isOfferActive();
  });
  const [activeCategory, setActiveCategory] = useState<'all' | 'growth' | 'websites'>('all');

  useEffect(() => {
    fetchDiscountSettings().then((fresh) => {
      setDiscountSettings(fresh);
      setOfferActive(isOfferActive());
    });

    const handleDiscountUpdate = () => {
      setDiscountSettings(getDiscountSettings());
      setOfferActive(isOfferActive());
    };

    window.addEventListener('youmatters-discount-config-updated', handleDiscountUpdate);
    window.addEventListener('youmatters-offer-update', handleDiscountUpdate);

    return () => {
      window.removeEventListener('youmatters-discount-config-updated', handleDiscountUpdate);
      window.removeEventListener('youmatters-offer-update', handleDiscountUpdate);
    };
  }, []);

  useEffect(() => {
    if (searchParams.get('offer') === 'active') {
      claimOffer();
      setOfferActive(true);
    }
  }, [searchParams]);

  const handleSelectPlan = (planId: string) => {
    navigateWithTransition(`/checkout?plan=${planId}`, '05', t.checkout.orderSummary);
  };

  // Primary Main Plans Configuration
  const primaryPlans = [
    {
      id: 'welcome',
      number: '01',
      name: t.pricing.welcomeName,
      badge: t.pricing.entryBadge,
      rawPrice: planPrices.welcome.raw,
      priceFormatted: planPrices.welcome.formatted,
      positioning: t.pricing.welcomeSubtitle,
      services: t.pricing.welcomeServices,
      cta: t.pricing.selectWelcome,
      popular: false,
      flagship: false,
      accentGlow: 'from-white/[0.04] to-transparent',
    },
    {
      id: 'saga',
      number: '02',
      name: t.pricing.sagaName,
      badge: t.pricing.popularBadge,
      rawPrice: planPrices.saga.raw,
      priceFormatted: planPrices.saga.formatted,
      positioning: t.pricing.sagaSubtitle,
      services: t.pricing.sagaServices,
      cta: t.pricing.chooseSaga,
      popular: true,
      flagship: false,
      accentGlow: 'from-[#5E0ED7]/[0.12] to-transparent',
    },
    {
      id: 'pro-max',
      number: '03',
      name: t.pricing.proMaxName,
      badge: t.pricing.flagshipBadge,
      rawPrice: planPrices.proMax.raw,
      priceFormatted: planPrices.proMax.formatted,
      positioning: t.pricing.proMaxSubtitle,
      services: t.pricing.proMaxServices,
      cta: t.pricing.commissionProMax,
      popular: false,
      flagship: true,
      accentGlow: 'from-[#5E0ED7]/[0.22] via-[#2563EB]/[0.08] to-transparent',
    },
  ];

  // Dedicated Website Plans
  const websitePlans = [
    {
      id: 'basic-website',
      number: '01',
      name: t.pricing.basicWebName,
      subtitle: t.pricing.basicWebSubtitle,
      rawPrice: planPrices.basicWeb.raw,
      priceFormatted: planPrices.basicWeb.formatted,
      specialityLabel: t.pricing.entryBadge,
      popular: false,
      cta: t.pricing.commissionBasic,
      deliverables: [
        'Single-page luxury landing architecture',
        'Mobile, tablet and desktop responsive',
        'Smooth micro-interactions & entrance physics',
        'Contact form + WhatsApp direct CTA',
        'Fast CDN cloud hosting configuration',
        'Essential on-page meta tags & SEO',
      ],
    },
    {
      id: 'business-website',
      number: '02',
      name: t.pricing.businessWebName,
      subtitle: t.pricing.businessWebSubtitle,
      rawPrice: planPrices.businessWeb.raw,
      priceFormatted: planPrices.businessWeb.formatted,
      specialityLabel: t.pricing.popularBadge,
      popular: true,
      cta: t.pricing.buildBusiness,
      deliverables: [
        '4-6 bespoke designed pages (Home, About, Services, Case Studies, Contact)',
        'True glassmorphism & 3D tilt interactions',
        'Custom corporate inquiry funnel',
        'Advanced performance optimization (95+ Google PageSpeed)',
        'Domain setup + SSL certification',
        'CMS readiness for effortless updates',
      ],
    },
    {
      id: 'ecommerce-website',
      number: '03',
      name: t.pricing.ecommerceWebName,
      subtitle: t.pricing.ecommerceWebSubtitle,
      rawPrice: planPrices.ecommerceWeb.raw,
      priceFormatted: planPrices.ecommerceWeb.formatted,
      specialityLabel: t.pricing.flagshipBadge,
      popular: false,
      cta: t.pricing.launchCommerce,
      deliverables: [
        'Full catalog management & secure payment gateway',
        'Cart, checkout, and inventory synchronization',
        'Multi-currency support architecture',
        'International checkout & tax calculations',
        'Automated customer email dispatches',
        'Security hardening & SSL infrastructure',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenMenu={onOpenMenu} />

      {/* ========================================================================= */}
      {/* SECTION 1: HERO & THREE PRIMARY PLANS (WELCOME, SAGA, PRO MAX PLAN) */}
      {/* ========================================================================= */}
      <section className="w-full pt-16 sm:pt-24 pb-20 sm:pb-32 px-4 sm:px-8 md:px-12 relative overflow-hidden border-b border-white/10">
        {/* Environmental luxury lighting */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#5E0ED7]/[0.12] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/2 -right-48 w-96 h-96 bg-[#2563EB]/[0.06] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header & Tagline */}
          <div className="text-center max-w-4xl mx-auto space-y-4 mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.25em] text-[#B8B8B8] uppercase">
                {t.pricing.badge}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
              {t.pricing.title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#B8B8B8] font-bold uppercase tracking-wider max-w-2xl mx-auto leading-relaxed">
              {t.pricing.subtitle}
            </p>

            {/* Dynamic discount offer active indicator banner & Owner edit button */}
            {(() => {
              const status = getDiscountStatus(discountSettings);
              return (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  {status === 'active' ? (
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7] text-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.35)]">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="text-xs font-mono font-black tracking-[0.15em] uppercase">
                        🟢 DISCOUNT ACTIVE • {discountSettings.discountType === 'percentage'
                          ? `${discountSettings.discountValue}% ALLOCATION DISCOUNT`
                          : `${formatIndianCurrency(discountSettings.discountValue)} ALLOCATION DISCOUNT`} • CODE: {discountSettings.code}
                      </span>
                    </div>
                  ) : status === 'expired' ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/15 border border-red-500/30 text-red-300">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="text-xs font-mono font-bold tracking-wider uppercase">
                        🔴 DISCOUNT EXPIRED
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-400">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <span className="text-xs font-mono font-bold tracking-wider uppercase">
                        🔴 DISCOUNT DISABLED
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsDiscountModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-[#5E0ED7]/30 border border-white/15 hover:border-[#5E0ED7] text-white text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer shadow-sm"
                    title="Edit active discount settings"
                  >
                    <Tag className="w-3.5 h-3.5 text-[#5E0ED7]" />
                    <span>EDIT DISCOUNT</span>
                  </button>
                </div>
              );
            })()}
          </div>

          {/* ===================================================================== */}
          {/* COUNTRY & CURRENCY SELECTION CONTROL BAR */}
          {/* ===================================================================== */}
          <div className="mb-14 sm:mb-20 p-4 sm:p-6 rounded-[28px] bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.40)] flex flex-col md:flex-row items-center justify-between gap-5">
            <button
              type="button"
              id="select-region-currency-banner-btn"
              onClick={() => window.dispatchEvent(new CustomEvent('youmatters-open-currency-selector'))}
              className="flex items-center gap-3 text-left w-full md:w-auto cursor-pointer group p-1 -m-1 rounded-2xl hover:bg-white/[0.02] transition-colors focus:outline-none"
              title="Click to open Region & Currency selector"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#5E0ED7]/20 border border-[#5E0ED7]/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Globe className="w-5 h-5 text-[#5E0ED7]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-black tracking-widest text-white uppercase">
                    {t.pricing.countryNotice}
                  </span>
                  <span className="text-xs font-black text-[#5E0ED7] uppercase flex items-center gap-1.5">
                    <span>{countryConfig.flag}</span>
                    <span>{countryConfig.countryName}</span>
                    <span>({countryConfig.currency} {countryConfig.symbol})</span>
                  </span>
                </div>
                <p className="text-[11px] text-[#777777] group-hover:text-white font-medium tracking-wide transition-colors">
                  {t.common.selectCountry}
                </p>
              </div>
            </button>

            {/* Quick Country Switcher Chips */}
            <div className="flex flex-wrap items-center gap-2 justify-start md:justify-end w-full md:w-auto">
              {availableCountries.slice(0, 5).map((item) => {
                const isActive = item.countryCode === selectedCountry;
                return (
                  <button
                    key={item.countryCode}
                    id={`quick-country-${item.countryCode}`}
                    onClick={() => setCountry(item.countryCode)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#5E0ED7] text-white border-[#5E0ED7] shadow-[0_0_15px_rgba(94,14,215,0.4)]'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] text-white/80 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <span>{item.flag}</span>
                    <span>{item.currency}</span>
                  </button>
                );
              })}

              <CountryCurrencySelector />
            </div>
          </div>

          {/* ===================================================================== */}
          {/* CATEGORY SWITCH TOGGLE (ALL 6 PLANS / DIGITAL GROWTH / WEBSITES) */}
          {/* ===================================================================== */}
          <div className="mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <button
                type="button"
                id="filter-all-plans"
                onClick={() => setActiveCategory('all')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                    : 'bg-transparent text-[#B8B8B8] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                ALL 6 PLANS (6)
              </button>
              <button
                type="button"
                id="filter-growth-plans"
                onClick={() => setActiveCategory('growth')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'growth'
                    ? 'bg-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                    : 'bg-transparent text-[#B8B8B8] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                DIGITAL GROWTH (3)
              </button>
              <button
                type="button"
                id="filter-website-plans"
                onClick={() => setActiveCategory('websites')}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === 'websites'
                    ? 'bg-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                    : 'bg-transparent text-[#B8B8B8] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                WEBSITE DEVELOPMENT (3)
              </button>
            </div>

            <div className="text-[11px] font-mono font-bold text-[#888888] uppercase tracking-wider text-center sm:text-right">
              {activeCategory === 'all' && '6 OF 6 PACKAGES VISIBLE'}
              {activeCategory === 'growth' && '3 DIGITAL GROWTH PACKAGES'}
              {activeCategory === 'websites' && '3 WEBSITE PACKAGES'}
            </div>
          </div>

          {/* ===================================================================== */}
          {/* CATEGORY 01: DIGITAL GROWTH (WELCOME, SAGA, PRO MAX PLAN) */}
          {/* ===================================================================== */}
          {activeCategory !== 'websites' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                    <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                      CATEGORY 01 // DIGITAL GROWTH
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white font-['Inter',sans-serif]">
                    STRATEGIC GROWTH & MOMENTUM
                  </h2>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B8B8B8] max-w-sm sm:text-right">
                  Foundational branding, continuous brand presence & enterprise growth engineering.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 items-stretch">
            {primaryPlans.map((tier) => {
              const discount = calculateDynamicDiscount(tier.id, tier.rawPrice, countryConfig.symbol, countryConfig.currency);

              return (
                <motion.div
                  key={tier.id}
                  id={`pricing-card-${tier.id}`}
                  whileHover={{
                    y: -8,
                    scale: 1.015,
                    boxShadow: tier.flagship
                      ? '0 30px 80px rgba(94,14,215,0.35)'
                      : '0 25px 70px rgba(0,0,0,0.60)',
                  }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className={`p-7 sm:p-9 md:p-10 flex flex-col justify-between transition-all duration-300 relative group cursor-default select-none ${
                    tier.flagship
                      ? 'bg-[rgba(255,255,255,0.045)] border-2 border-[#5E0ED7] shadow-[0_20px_60px_rgba(94,14,215,0.28)] rounded-[32px] sm:rounded-[40px]'
                      : tier.popular
                      ? 'bg-[rgba(255,255,255,0.038)] border border-[#5E0ED7]/80 hover:border-[#5E0ED7] shadow-[0_20px_60px_rgba(0,0,0,0.40)] rounded-[28px] sm:rounded-[36px]'
                      : 'bg-[rgba(255,255,255,0.035)] border border-white/10 hover:border-white/25 shadow-[0_20px_60px_rgba(0,0,0,0.40)] rounded-[24px] sm:rounded-[32px]'
                  }`}
                  style={{
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                  }}
                >
                  {/* Flagship Ambient Gradient Header Light */}
                  <div
                    className={`absolute inset-0 rounded-[inherit] bg-gradient-to-b ${tier.accentGlow} pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity`}
                  />

                  {/* Top Badge: Flagship or Popular */}
                  {tier.flagship && (
                    <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-[#5E0ED7] text-white text-[10px] font-mono font-black tracking-[0.25em] uppercase rounded-full shadow-[0_4px_20px_rgba(94,14,215,0.6)] flex items-center gap-1.5 border border-white/20">
                      <Star className="w-3 h-3 fill-white" />
                      <span>{tier.badge}</span>
                    </div>
                  )}
                  {tier.popular && !tier.flagship && (
                    <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1.5 bg-white/[0.08] text-white text-[10px] font-mono font-black tracking-[0.2em] uppercase rounded-full backdrop-blur-md border border-[#5E0ED7] shadow-lg">
                      <span>{tier.badge}</span>
                    </div>
                  )}

                  <div className="relative z-10">
                    {/* Tier Number & Hierarchy Category */}
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                      <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                        PACKAGE #{tier.number}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#B8B8B8] uppercase tracking-wider px-3 py-1 bg-white/[0.04] rounded-full border border-white/10">
                        {tier.badge}
                      </span>
                    </div>

                    {/* Plan Name & Positioning */}
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase text-white mb-2 font-['Inter',sans-serif]">
                      {tier.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#A879FF] mb-4 tracking-wide leading-relaxed">
                      {tier.positioning}
                    </p>

                    {/* Investment Amount Display */}
                    <div className="flex flex-col mb-8 pb-6 border-b border-white/10">
                      {discount.hasDiscount ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xl sm:text-2xl font-bold line-through text-neutral-500 font-['Inter',sans-serif]">
                              {tier.priceFormatted}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7] text-[#5E0ED7] text-[10px] font-mono font-black uppercase tracking-wider">
                              SAVE {discount.formattedDiscount}
                            </span>
                          </div>
                          <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                            {discount.formattedFinal}
                          </span>
                        </div>
                      ) : (
                        <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                          {tier.priceFormatted}
                        </span>
                      )}
                      <span className="text-[10px] font-mono font-bold text-[#777777] uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#5E0ED7]" />
                        <span>{t.pricing.priceConfiguredFor} {countryConfig.countryName.toUpperCase()}</span>
                      </span>
                    </div>

                    {/* Services Included List */}
                    <div className="space-y-3 mb-10">
                      <span className="text-[10px] font-mono font-black tracking-widest text-[#777777] uppercase block mb-3">
                        {t.pricing.servicesIncluded} ({tier.services.length}):
                      </span>

                      {tier.services.map((service, idx) => {
                        const parts = service.split('→');
                        const hasArrow = parts.length > 1;
                        const serviceTitle = parts[0]?.trim();
                        const serviceDesc = parts.slice(1).join('→').trim();

                        return (
                          <div
                            key={idx}
                            className="flex items-start gap-3 text-xs p-1.5 rounded-lg transition-colors hover:bg-white/[0.02]"
                          >
                            <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#5E0ED7]" />
                            <div className="leading-snug">
                              {hasArrow ? (
                                <>
                                  <strong className="text-white font-bold tracking-wide">{serviceTitle}</strong>
                                  <span className="text-[#5E0ED7] mx-1.5 font-bold">→</span>
                                  <span className="text-[#B8B8B8] font-normal leading-relaxed">{serviceDesc}</span>
                                </>
                              ) : (
                                <span className="text-[#B8B8B8] font-bold uppercase tracking-wide leading-snug">
                                  {service}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Button Action -> Leads to Checkout */}
                  <div className="pt-6 border-t border-white/10 relative z-10">
                    <button
                      id={`btn-select-${tier.id}`}
                      onClick={() => handleSelectPlan(tier.id)}
                      className={`w-full py-4 text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-2 transition-all duration-200 rounded-full border cursor-pointer active:scale-[0.98] ${
                        tier.flagship
                          ? 'bg-[#5E0ED7] hover:bg-[#4e09b5] text-white border-[#5E0ED7] shadow-[0_8px_30px_rgba(94,14,215,0.5)]'
                          : tier.popular
                          ? 'bg-[#5E0ED7]/90 hover:bg-[#5E0ED7] text-white border-[#5E0ED7] shadow-[0_4px_20px_rgba(94,14,215,0.3)]'
                          : 'bg-white/[0.05] hover:bg-[#5E0ED7] hover:border-[#5E0ED7] text-white border-white/15'
                      }`}
                    >
                      <span>{tier.cta}</span>
                      <ArrowUpRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick link banner if viewing only website packages */}
      {activeCategory === 'websites' && (
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2">
          <p className="text-xs font-bold text-[#B8B8B8] uppercase">
            Viewing Website Development packages. Want brand momentum and performance marketing?
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('growth')}
            className="text-xs font-mono font-black text-[#5E0ED7] hover:underline uppercase tracking-wider cursor-pointer"
          >
            SWITCH TO DIGITAL GROWTH (3) →
          </button>
        </div>
      )}
    </div>
  </section>

  {/* ========================================================================= */}
  {/* SECTION 2: DEDICATED WEBSITES CATEGORY */}
  {/* ========================================================================= */}
  {activeCategory !== 'growth' && (
    <section id="website-development-section" className="w-full py-20 sm:py-28 px-4 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-10 border-b border-white/10">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  {t.pricing.categoryWebsites}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
                {t.pricing.websitesTitle}
              </h2>
              <p className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-[#5E0ED7] leading-relaxed">
                {t.pricing.websitesSubtitle}
              </p>
            </div>

            <div className="p-5 rounded-[22px] bg-white/[0.035] border border-white/10 backdrop-blur-xl max-w-sm">
              <span className="text-[10px] font-mono font-black tracking-widest text-[#B8B8B8] uppercase block mb-1">
                ENGINEERING STANDARD
              </span>
              <p className="text-xs font-bold text-white uppercase tracking-wide">
                100% RESPONSIVE • SPEED OPTIMIZED • MODERN UX • WHATSAPP & LEAD INTEGRATIONS
              </p>
            </div>
          </div>

          {/* 3 Dedicated Website Plans */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {websitePlans.map((plan) => {
              const discount = calculateDynamicDiscount(plan.id, plan.rawPrice, countryConfig.symbol, countryConfig.currency);

              return (
                <div
                  key={plan.id}
                  className={`p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 relative backdrop-blur-xl rounded-[28px] sm:rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
                    plan.popular
                      ? 'bg-white/[0.05] border-2 border-[#5E0ED7] shadow-[0_20px_50px_rgba(94,14,215,0.25)]'
                      : 'bg-white/[0.035] border border-white/10 hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                      <span className="text-xs font-mono font-black text-[#5E0ED7] tracking-widest">
                        TIER #{plan.number}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#B8B8B8] uppercase tracking-wider px-3 py-1 bg-white/[0.04] rounded-full border border-white/10">
                        {plan.specialityLabel}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-white mb-2 font-['Inter',sans-serif]">
                      {plan.name}
                    </h3>
                    <p className="text-xs font-black tracking-wider text-[#5E0ED7] uppercase mb-4">
                      {plan.subtitle}
                    </p>

                    <div className="flex flex-col mb-8 pb-6 border-b border-white/10">
                      {discount.hasDiscount ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xl sm:text-2xl font-bold line-through text-neutral-500 font-['Inter',sans-serif]">
                              {plan.priceFormatted}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7] text-[#5E0ED7] text-[10px] font-mono font-black uppercase tracking-wider">
                              SAVE {discount.formattedDiscount}
                            </span>
                          </div>
                          <span className="text-4xl sm:text-5xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                            {discount.formattedFinal}
                          </span>
                        </div>
                      ) : (
                        <span className="text-4xl sm:text-5xl font-black tracking-tight text-white font-['Inter',sans-serif]">
                          {plan.priceFormatted}
                        </span>
                      )}
                      <span className="text-[10px] font-mono font-bold text-[#777777] uppercase tracking-widest mt-1">
                        ONE-TIME PROJECT PRICE
                      </span>
                    </div>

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

                  <div className="pt-6 border-t border-white/10">
                    <HeavyButton
                      onClick={() => handleSelectPlan(plan.id)}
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
                </div>
              );
            })}
          </div>

          {/* Bespoke Enterprise Mandates Banner */}
          <div className="mt-16 sm:mt-20 p-8 sm:p-12 bg-white/[0.035] border border-white/10 backdrop-blur-xl rounded-[32px] shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
            <div className="space-y-3 max-w-2xl relative z-10">
              <span className="text-xs font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                {t.pricing.bespokeTitle}
              </span>
              <h3 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                {t.pricing.bespokeHeading}
              </h3>
              <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wide leading-relaxed">
                {t.pricing.bespokeDesc}
              </p>
            </div>

            <HeavyButton
              onClick={() => navigateWithTransition('/contact', '07', t.nav.contact)}
              className="px-8 py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.2em] uppercase whitespace-nowrap shadow-xl border border-[#5E0ED7] rounded-full relative z-10"
            >
              <span>{t.pricing.discussCustomScope}</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </HeavyButton>
          </div>
        </div>
      </section>
    )}

    {/* Quick link banner if viewing only growth packages */}
    {activeCategory === 'growth' && (
      <section className="w-full py-12 px-4 sm:px-8 md:px-12 bg-[#000000] border-b border-white/10">
        <div className="max-w-7xl mx-auto p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center space-y-2">
          <p className="text-xs font-bold text-[#B8B8B8] uppercase">
            Viewing Digital Growth packages. Need a dedicated custom website or e-commerce platform?
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory('websites')}
            className="text-xs font-mono font-black text-[#5E0ED7] hover:underline uppercase tracking-wider cursor-pointer"
          >
            SWITCH TO WEBSITE DEVELOPMENT (3) →
          </button>
        </div>
      </section>
    )}

      {/* Owner Discount Edit Panel Modal */}
      <DiscountControlPanelModal
        isOpen={isDiscountModalOpen}
        onClose={() => setIsDiscountModalOpen(false)}
      />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
