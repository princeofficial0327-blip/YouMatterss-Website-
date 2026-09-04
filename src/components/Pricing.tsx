import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { PricingPlan } from '../types';
import { usePageTransition } from './PageTransitionOverlay';

const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '₹10,000',
    period: '/ MONTH',
    description: 'For businesses beginning their digital journey.',
    features: [
      'Social media strategy',
      '12 social media creatives',
      'Basic content planning',
      'Profile optimization',
      'Monthly performance review',
      'Basic creative support',
    ],
    cta: 'START WITH US ↗',
    popular: false,
  },
  {
    id: 'growth',
    name: 'GROWTH',
    price: '₹20,000',
    period: '/ MONTH',
    description: 'For businesses ready to build a consistent and stronger digital presence.',
    features: [
      'Everything in Starter',
      '20 social media creatives',
      'Reels / short-form content',
      'Content strategy',
      'Audience growth strategy',
      'Campaign creative',
      'Monthly analytics',
      'Growth consultation',
    ],
    cta: 'CHOOSE GROWTH ↗',
    popular: true,
  },
  {
    id: 'scale',
    name: 'SCALE',
    price: '₹35,000',
    period: '/ MONTH',
    description: 'For businesses serious about aggressive digital growth.',
    features: [
      'Everything in Growth',
      'Performance marketing strategy',
      'Meta Ads management',
      'Lead generation campaigns',
      'Advanced creative production',
      'Conversion optimization',
      'Funnel strategy',
      'Detailed monthly reporting',
      'Strategy consultation',
    ],
    cta: "LET'S SCALE ↗",
    popular: false,
  },
];

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const { transitionTo } = usePageTransition();

  const handleSelect = (planName: string) => {
    onSelectPlan(planName);
    transitionTo('#contact', `PLAN: ${planName}`);
  };

  return (
    <section id="pricing" className="w-full bg-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                TRANSPARENT ENGAGEMENT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase text-black">
              SIMPLE PLANS. SERIOUS GROWTH.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-semibold tracking-wider uppercase text-neutral-600 leading-relaxed">
            PREDICTABLE MONTHLY COMMITMENTS BACKED BY MEASURABLE EXECUTION AND METRICS.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14 sm:mt-20">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              id={`pricing-card-${plan.id}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className={`p-8 sm:p-10 flex flex-col justify-between relative transition-all duration-300 ${
                plan.popular
                  ? 'bg-black text-white shadow-2xl ring-2 ring-[#5E0ED7]'
                  : 'bg-[#FBFBFC] text-black border border-neutral-200 hover:border-black'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 right-8 bg-[#5E0ED7] text-white text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm">
                  MOST POPULAR
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="mb-6">
                  <span className={`text-xs font-semibold tracking-widest uppercase ${plan.popular ? 'text-purple-300' : 'text-neutral-500'}`}>
                    PACKAGE 0{idx + 1}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-wider uppercase mt-1">
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-2 normal-case font-normal ${plan.popular ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pb-8 mb-8 border-b border-neutral-200/40">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight">
                      {plan.price}
                    </span>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${plan.popular ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 mb-10">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm normal-case font-normal">
                      <span className={`mt-0.5 p-0.5 rounded-full shrink-0 ${plan.popular ? 'text-[#5E0ED7] bg-white' : 'text-white bg-[#5E0ED7]'}`}>
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className={plan.popular ? 'text-neutral-200' : 'text-neutral-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <button
                id={`choose-plan-${plan.id}`}
                onClick={() => handleSelect(`${plan.name} Plan (${plan.price})`)}
                className={`w-full py-4 px-6 text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer active:scale-98 ${
                  plan.popular
                    ? 'bg-[#5E0ED7] text-white hover:bg-[#4d0bb5]'
                    : 'bg-black text-white hover:bg-[#5E0ED7]'
                }`}
              >
                <span>{plan.cta}</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Custom Project Box */}
        <motion.div
          id="custom-project-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 sm:p-10 bg-neutral-50 border border-neutral-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#5E0ED7] uppercase block mb-1">
              CUSTOM BUILDS & SPECIAL VENTURES
            </span>
            <h4 className="text-lg sm:text-xl font-semibold uppercase tracking-wider text-black">
              NEED A WEBSITE, BRAND IDENTITY OR CUSTOM CAMPAIGN?
            </h4>
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-neutral-600 mt-1">
              TELL US WHAT YOU'RE BUILDING.
            </p>
          </div>

          <button
            id="quote-custom-btn"
            onClick={() => handleSelect('Custom Project / Campaign')}
            className="inline-flex items-center gap-2 py-3.5 px-6 bg-black text-white hover:bg-[#5E0ED7] text-xs font-semibold tracking-widest uppercase transition-colors shrink-0 cursor-pointer group"
          >
            <span>GET A CUSTOM QUOTE</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
