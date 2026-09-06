import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, CheckCircle2, Sparkles, Edit3, X, Save, RotateCcw, ShieldCheck, Tag } from 'lucide-react';
import { usePageTransition } from './PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { getOfferConfig, saveOfferConfig, isOfferActive, claimOffer, DEFAULT_OFFER_CONFIG, OfferConfig } from '../config/offer';
import { DiscountControlPanelModal } from './DiscountControlPanelModal';
import { LAYERS } from '../utils/layerManager';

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
  const [isEditing, setIsEditing] = useState(false);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);

  // Edit form state
  const [editTitle, setEditTitle] = useState(offerConfig.OFFER_TITLE);
  const [editSubtitle, setEditSubtitle] = useState(offerConfig.OFFER_SUBTITLE);
  const [editDescription, setEditDescription] = useState(offerConfig.OFFER_DESCRIPTION);
  const [editBenefitsText, setEditBenefitsText] = useState(offerConfig.OFFER_BENEFITS.join('\n'));
  const [editEndDate, setEditEndDate] = useState(offerConfig.OFFER_END_DATE.slice(0, 16));
  const [editCode, setEditCode] = useState(offerConfig.OFFER_CODE);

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

  const openEditor = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditTitle(offerConfig.OFFER_TITLE);
    setEditSubtitle(offerConfig.OFFER_SUBTITLE);
    setEditDescription(offerConfig.OFFER_DESCRIPTION);
    setEditBenefitsText(offerConfig.OFFER_BENEFITS.join('\n'));
    setEditEndDate(offerConfig.OFFER_END_DATE.slice(0, 16));
    setEditCode(offerConfig.OFFER_CODE);
    setIsEditing(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedBenefits = editBenefitsText
      .split('\n')
      .map((b) => b.trim())
      .filter((b) => b.length > 0);

    const newIso = new Date(editEndDate).toISOString();

    const updated = saveOfferConfig({
      OFFER_TITLE: editTitle.trim(),
      OFFER_SUBTITLE: editSubtitle.trim(),
      OFFER_DESCRIPTION: editDescription.trim(),
      OFFER_BENEFITS: parsedBenefits.length > 0 ? parsedBenefits : DEFAULT_OFFER_CONFIG.OFFER_BENEFITS,
      OFFER_END_DATE: isNaN(new Date(newIso).getTime()) ? offerConfig.OFFER_END_DATE : newIso,
      OFFER_CODE: editCode.trim().toUpperCase(),
    });

    setOfferConfig(updated);
    setIsEditing(false);
  };

  const handleResetToDefault = () => {
    const reset = saveOfferConfig(DEFAULT_OFFER_CONFIG);
    setOfferConfig(reset);
    setEditTitle(reset.OFFER_TITLE);
    setEditSubtitle(reset.OFFER_SUBTITLE);
    setEditDescription(reset.OFFER_DESCRIPTION);
    setEditBenefitsText(reset.OFFER_BENEFITS.join('\n'));
    setEditEndDate(reset.OFFER_END_DATE.slice(0, 16));
    setEditCode(reset.OFFER_CODE);
    setIsEditing(false);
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
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDiscountModalOpen(true);
                }}
                title="Directly edit discount amount, type and live checkout rules"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5E0ED7]/20 hover:bg-[#5E0ED7]/40 border border-[#5E0ED7]/40 text-[11px] font-mono font-bold tracking-wider text-white transition-all cursor-pointer shadow-sm"
              >
                <Tag className="w-3 h-3 text-[#5E0ED7]" />
                <span>EDIT DISCOUNT</span>
              </button>
              <button
                type="button"
                onClick={openEditor}
                title="Edit offer content, benefits and dates"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#5E0ED7]/40 text-[11px] font-mono font-bold tracking-wider text-[#B8B8B8] hover:text-white transition-all cursor-pointer"
              >
                <Edit3 className="w-3 h-3 text-[#5E0ED7]" />
                <span>EDIT OFFER</span>
              </button>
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

      {/* ========================================================================= */}
      {/* OWNER EDIT MODAL: Allows editing offer title, subtitle, description, */}
      {/* benefits, and end date directly from the UI without code changes */}
      {/* ========================================================================= */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isEditing && (
              <div
                style={{ zIndex: LAYERS.MODALS_PANELS }}
                className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
              >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl rounded-[32px] bg-[#0A0A0A] border border-white/15 p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.95)] max-h-[90vh] overflow-y-auto space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Edit3 className="w-4 h-4 text-[#5E0ED7]" />
                  <h3 className="text-lg font-black uppercase text-white tracking-wide">
                    EDIT OFFER DETAILS & BENEFITS
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/15 flex items-center justify-center text-white cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B8B8B8] block mb-1">
                    OFFER CODE
                  </label>
                  <input
                    type="text"
                    value={editCode}
                    onChange={(e) => setEditCode(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                    placeholder="e.g. YOUMATTERS10"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B8B8B8] block mb-1">
                    OFFER TITLE
                  </label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white font-bold text-xs focus:border-[#5E0ED7] outline-none"
                    placeholder="e.g. EXECUTIVE PARTNERSHIP ALLOCATION"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B8B8B8] block mb-1">
                    OFFER SUBTITLE
                  </label>
                  <input
                    type="text"
                    value={editSubtitle}
                    onChange={(e) => setEditSubtitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs focus:border-[#5E0ED7] outline-none"
                    placeholder="Sub-headline"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B8B8B8] block mb-1">
                    OFFER DESCRIPTION
                  </label>
                  <textarea
                    rows={3}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs focus:border-[#5E0ED7] outline-none resize-none leading-relaxed"
                    placeholder="Describe what the offer is and why customers should act before it expires."
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B8B8B8] block mb-1">
                    WHAT YOU GET (ONE BENEFIT PER LINE)
                  </label>
                  <textarea
                    rows={4}
                    value={editBenefitsText}
                    onChange={(e) => setEditBenefitsText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-xs focus:border-[#5E0ED7] outline-none resize-none leading-relaxed font-mono"
                    placeholder="Benefit 1&#10;Benefit 2&#10;Benefit 3"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B8B8B8] block mb-1">
                    OFFER VALID UNTIL (LOCAL DATE / TIME)
                  </label>
                  <input
                    type="datetime-local"
                    value={editEndDate}
                    onChange={(e) => setEditEndDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                    required
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleResetToDefault}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono font-bold text-[#B8B8B8] hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>RESET DEFAULTS</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono font-bold text-white transition-colors cursor-pointer"
                    >
                      CANCEL
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-[#5E0ED7] hover:bg-[#4e09b5] text-xs font-mono font-black uppercase text-white transition-colors cursor-pointer shadow-lg"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>SAVE CHANGES</span>
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    )}
      {/* Owner Discount Edit Panel Modal */}
      <DiscountControlPanelModal
        isOpen={isDiscountModalOpen}
        onClose={() => setIsDiscountModalOpen(false)}
      />
    </section>
  );
};
