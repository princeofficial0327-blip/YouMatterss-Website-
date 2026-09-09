import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { usePageTransition } from './PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { getOfferConfig, saveOfferConfig, isOfferActive, claimOffer, DEFAULT_OFFER_CONFIG, OfferConfig } from '../config/offer';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

interface OfferCountdownProps {
  className?: string;
}

interface SmoothRollingDigitProps {
  digit: string;
  textColor?: string;
  accentGlow?: boolean;
}

/**
 * Luxury digital rolling digit transition:
 * - Subtle vertical roll with soft gradient mask
 * - Outgoing digit glides down and fades with a subtle optical motion blur
 * - Incoming digit enters smoothly from top with luxury cubic-bezier deceleration
 * - Fixed proportional width and height, completely preventing any layout shifting or jitter
 */
const SmoothRollingDigit: React.FC<SmoothRollingDigitProps> = React.memo(({
  digit,
  textColor = 'text-white',
  accentGlow = false,
}) => {
  return (
    <div
      className="relative inline-flex items-center justify-center overflow-hidden h-[1.18em] w-[0.62em] sm:w-[0.64em] font-mono font-black select-none"
      style={{
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
      }}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={digit}
          initial={{ y: '-72%', opacity: 0, filter: 'blur(1.5px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '72%', opacity: 0, filter: 'blur(1.5px)' }}
          transition={{
            duration: 0.38,
            ease: [0.16, 1, 0.3, 1], // Luxury cubic-bezier deceleration curve
          }}
          className={`absolute inset-0 flex items-center justify-center leading-none ${textColor} ${
            accentGlow ? 'drop-shadow-[0_0_10px_rgba(94,14,215,0.45)]' : ''
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </div>
  );
});

interface SmoothCountdownNumberProps {
  value: number;
  textColor?: string;
  accentGlow?: boolean;
}

/**
 * Pairs digits into a fixed-width container. Each digit transitions independently,
 * ensuring that when tens don't change (e.g., 59 -> 58), the tens digit remains
 * perfectly stationary, while both roll seamlessly on wraps (e.g., 00 -> 59, 10 -> 09).
 */
const SmoothCountdownNumber: React.FC<SmoothCountdownNumberProps> = React.memo(({
  value,
  textColor = 'text-white',
  accentGlow = false,
}) => {
  const formatted = Math.max(0, value).toString().padStart(2, '0');
  const digits = formatted.split('');

  return (
    <div className="flex items-center justify-center tracking-tight leading-none text-xl sm:text-3xl md:text-4xl tabular-nums select-none">
      {digits.map((digit, index) => (
        <SmoothRollingDigit
          key={index}
          digit={digit}
          textColor={textColor}
          accentGlow={accentGlow}
        />
      ))}
    </div>
  );
});

export const OfferCountdown: React.FC<OfferCountdownProps> = ({ className = '' }) => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();
  const [offerConfig, setOfferConfig] = useState<OfferConfig>(() => getOfferConfig());

  const calculateTimeLeft = (targetIso: string, enabled: boolean): TimeLeft => {
    if (!enabled) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }
    const target = new Date(targetIso).getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0 || isNaN(difference)) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds, isExpired: false };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(offerConfig.OFFER_END_DATE, offerConfig.OFFER_ENABLED)
  );

  useEffect(() => {
    fetch('/api/discounts/config')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.config) {
          saveOfferConfig({
            OFFER_TYPE: data.config.discountType,
            OFFER_VALUE: data.config.discountValue,
            OFFER_CODE: data.config.code,
            OFFER_ENABLED: data.config.enabled,
            OFFER_ELIGIBLE_PLANS: data.config.eligiblePlans,
          });
          const updated = getOfferConfig();
          setOfferConfig(updated);
          setTimeLeft(calculateTimeLeft(updated.OFFER_END_DATE, updated.OFFER_ENABLED));
        }
      })
      .catch(() => {});

    const handleUpdate = () => {
      const updated = getOfferConfig();
      setOfferConfig(updated);
      setTimeLeft(calculateTimeLeft(updated.OFFER_END_DATE, updated.OFFER_ENABLED));
    };

    window.addEventListener('youmatters-offer-update', handleUpdate);
    window.addEventListener('youmatters-discount-config-updated', handleUpdate);

    const interval = setInterval(() => {
      const currentConf = getOfferConfig();
      setTimeLeft(calculateTimeLeft(currentConf.OFFER_END_DATE, currentConf.OFFER_ENABLED));
    }, 1000);

    return () => {
      window.removeEventListener('youmatters-offer-update', handleUpdate);
      window.removeEventListener('youmatters-discount-config-updated', handleUpdate);
      clearInterval(interval);
    };
  }, []);

  const handleClaim = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    claimOffer();
    navigateWithTransition('/pricing?offer=active', '05', t.nav.pricing);
  };

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <section className={`w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 relative overflow-hidden bg-[#000000] ${className}`}>
      {/* Subtle purple ambient lighting & spatial flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[550px] bg-[#5E0ED7]/[0.07] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#2563EB]/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-10 sm:space-y-12">
        {/* ========================================================================= */}
        {/* SECTION HEADER AS SPECIFIED: */}
        {/* LIMITED-TIME SIGN-UP OFFER */}
        {/* HURRY UP. */}
        {/* YOUR OFFER WON'T WAIT FOREVER. */}
        {/* Get access to the currently available YOUMATTERS offer before the countdown expires. */}
        {/* ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 text-[#5E0ED7]">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span className="text-[11px] font-mono font-black tracking-[0.28em] uppercase">
              LIMITED-TIME SIGN-UP OFFER
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif] leading-[0.95]">
            HURRY UP.
          </h2>

          <p className="text-lg sm:text-2xl font-bold tracking-wider uppercase text-white font-['Inter',sans-serif]">
            YOUR OFFER WON'T WAIT FOREVER.
          </p>

          <p className="text-xs sm:text-sm text-[#888888] font-medium leading-relaxed uppercase tracking-widest max-w-xl mx-auto">
            Get access to the currently available YOUMATTERS offer before the countdown expires.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* TRUE GLASSMORPHISM INTERACTIVE OFFER BOX: */}
        {/* dark translucent glass, backdrop blur, subtle border, deep shadow, */}
        {/* curved corners, layered depth, subtle purple lighting, premium typography */}
        {/* ========================================================================= */}
        <motion.div
          whileHover={{ borderColor: 'rgba(94, 14, 215, 0.45)' }}
          transition={{ duration: 0.3 }}
          className="relative rounded-[32px] sm:rounded-[40px] bg-white/[0.035] backdrop-blur-2xl border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.95)] p-6 sm:p-10 md:p-14 overflow-hidden transition-colors group"
        >
          {/* Subtle interior specular highlight gradient */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#5E0ED7]/40 to-transparent pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#5E0ED7]/[0.08] rounded-full blur-3xl pointer-events-none" />

          {/* Top Bar inside the box: Sub-tags and Owner Edit Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div className="flex items-center gap-3">
              {offerConfig.OFFER_ENABLED ? (
                <>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono font-black tracking-[0.2em] text-emerald-400 uppercase">
                    🟢 DISCOUNT ACTIVE
                  </span>
                </>
              ) : (
                <>
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="text-xs font-mono font-bold tracking-[0.2em] text-red-400 uppercase">
                    🔴 DISCOUNT DISABLED
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[11px] font-mono font-bold tracking-wider text-white">
                CODE: <span className="text-[#5E0ED7]">{offerConfig.OFFER_CODE}</span>
              </div>
            </div>
          </div>

          {/* Grid Layout: OFFER DETAILS + VALID UNTIL + WHAT YOU GET */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 items-start">
            {/* Left Column (7 cols): OFFER DETAILS & WHAT YOU GET */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. OFFER DETAILS */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#777777]">
                    01 // OFFER DETAILS
                  </span>
                  <span className="w-8 h-[1px] bg-white/10" />
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-white tracking-tight font-['Inter',sans-serif] leading-tight">
                  {offerConfig.OFFER_TITLE}
                </h3>

                <p className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#5E0ED7]">
                  {offerConfig.OFFER_SUBTITLE}
                </p>

                <p className="text-xs sm:text-sm md:text-base text-[#CCCCCC] font-normal leading-relaxed">
                  {offerConfig.OFFER_DESCRIPTION}
                </p>
              </div>

              {/* 2. WHAT YOU GET */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#777777]">
                    02 // WHAT YOU GET
                  </span>
                  <span className="w-8 h-[1px] bg-white/10" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {offerConfig.OFFER_BENEFITS.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 rounded-[20px] bg-black/50 border border-white/10 backdrop-blur-xl flex items-start gap-3 transition-colors hover:border-[#5E0ED7]/40"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-white font-medium leading-snug">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): VALID UNTIL (COUNTDOWN) + CLAIM CTA */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              {/* 3. VALID UNTIL [COUNTDOWN] */}
              <div className="p-6 sm:p-8 rounded-[28px] bg-black/60 border border-white/10 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.8)] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-black tracking-[0.25em] uppercase text-[#777777]">
                    03 // VALID UNTIL
                  </span>
                  {!timeLeft.isExpired && (
                    <span className="text-[10px] font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                      TICKING LIVE
                    </span>
                  )}
                </div>

                {!timeLeft.isExpired ? (
                  <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                    {/* DAYS */}
                    <div className="flex flex-col items-center justify-center p-3 rounded-[20px] bg-white/[0.03] border border-white/10">
                      <SmoothCountdownNumber
                        value={timeLeft.days}
                        textColor="text-white"
                      />
                      <span className="text-[9px] font-mono font-black tracking-[0.15em] text-[#777777] uppercase mt-1.5">
                        {t.common.days}
                      </span>
                    </div>

                    {/* HOURS */}
                    <div className="flex flex-col items-center justify-center p-3 rounded-[20px] bg-white/[0.03] border border-white/10">
                      <SmoothCountdownNumber
                        value={timeLeft.hours}
                        textColor="text-white"
                      />
                      <span className="text-[9px] font-mono font-black tracking-[0.15em] text-[#777777] uppercase mt-1.5">
                        {t.common.hours}
                      </span>
                    </div>

                    {/* MINUTES */}
                    <div className="flex flex-col items-center justify-center p-3 rounded-[20px] bg-white/[0.03] border border-white/10">
                      <SmoothCountdownNumber
                        value={timeLeft.minutes}
                        textColor="text-white"
                      />
                      <span className="text-[9px] font-mono font-black tracking-[0.15em] text-[#777777] uppercase mt-1.5">
                        {t.common.minutes}
                      </span>
                    </div>

                    {/* SECONDS */}
                    <div className="flex flex-col items-center justify-center p-3 rounded-[20px] bg-white/[0.03] border border-white/10">
                      <SmoothCountdownNumber
                        value={timeLeft.seconds}
                        textColor="text-[#5E0ED7]"
                        accentGlow={true}
                      />
                      <span className="text-[9px] font-mono font-black tracking-[0.15em] text-[#777777] uppercase mt-1.5">
                        {t.common.seconds}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-[20px] bg-black/80 border border-[#5E0ED7]/40 text-center space-y-1">
                    <span className="text-base font-black tracking-tight text-white uppercase block">
                      {t.offer.offerEnded}
                    </span>
                    <p className="text-[11px] font-mono font-bold text-[#777777] uppercase">
                      {t.offer.newOfferSoon}
                    </p>
                  </div>
                )}

                <div className="pt-2">
                  <div className="flex items-center gap-2 text-[11px] text-[#B8B8B8] font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#5E0ED7]" />
                    <span>Allocations reserved strictly on priority queue basis.</span>
                  </div>
                </div>
              </div>

              {/* 4. CLAIM THE OFFER ↗ BUTTON */}
              <motion.button
                id="claim-the-offer-cta"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ y: 1, scale: 0.98 }}
                onClick={handleClaim}
                className="w-full py-4 sm:py-5 px-8 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs sm:text-sm font-black tracking-[0.25em] uppercase border border-[#5E0ED7] shadow-[0_12px_40px_rgba(94,14,215,0.45)] flex items-center justify-center gap-3 cursor-pointer transition-all duration-200 group"
              >
                <span>CLAIM THE OFFER ↗</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.button>

              <p className="text-[10px] text-center font-mono text-[#777777] uppercase tracking-wider">
                Clicking activates eligible allocation discount & redirects directly to plan selection.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
