import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  CheckCircle,
  Send,
  Upload,
  X,
  ShieldCheck,
  Lock,
  Copy,
  Check,
  ArrowUpRight,
  ArrowRight,
  Tag,
  Settings2,
  Sparkles,
  Gift,
  AlertCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TestimonialItem } from '../types';
import { maskEmail } from '../utils/feedbackHelper';
import { CustomerAvatar } from './CustomerAvatar';
import {
  claimFeedbackReward,
  getDiscountSettings,
  formatIndianCurrency,
} from '../config/discountConfig';
import { DiscountControlPanelModal } from './DiscountControlPanelModal';

interface FeedbackFormProps {
  onReviewSubmitted?: (review: TestimonialItem) => void;
  className?: string;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({
  onReviewSubmitted,
  className = '',
}) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewText, setReviewText] = useState('');
  const [publicConsent, setPublicConsent] = useState(true);

  // Discount reward state
  const [discountCode, setDiscountCode] = useState('WELCOME10');
  const [codeCopied, setCodeCopied] = useState(false);
  const [alreadyClaimedNotice, setAlreadyClaimedNotice] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    reviewText?: string;
    rating?: string;
    photo?: string;
  }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSubmittedReview, setLastSubmittedReview] = useState<TestimonialItem | null>(null);

  // Load current active code from settings and sync with server
  useEffect(() => {
    fetch('/api/discounts/config')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.config && data.config.code) {
          setDiscountCode(data.config.code);
        }
      })
      .catch(() => {
        const settings = getDiscountSettings();
        if (settings && settings.code) {
          setDiscountCode(settings.code);
        }
      });

    const handleUpdate = () => {
      const settings = getDiscountSettings();
      if (settings && settings.code) {
        setDiscountCode(settings.code);
      }
    };

    window.addEventListener('youmatters-discount-config-updated', handleUpdate);
    window.addEventListener('youmatters-offer-update', handleUpdate);

    return () => {
      window.removeEventListener('youmatters-discount-config-updated', handleUpdate);
      window.removeEventListener('youmatters-offer-update', handleUpdate);
    };
  }, []);

  // Live masked email computation for real-time customer privacy reassurance
  const liveMaskedEmail = email.trim() ? maskEmail(email) : '';

  // File upload handler (supports drag-and-drop and manual file picker)
  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Please upload a valid image file (PNG, JPG, WebP).',
      }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Image size exceeds 5MB. Please choose a smaller image.',
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, photo: undefined }));
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleRemovePhoto = () => {
    setAvatarUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = () => {
    const errs: { name?: string; email?: string; reviewText?: string; rating?: string } = {};
    if (!name.trim()) {
      errs.name = t.feedback.clientNameRequired;
    }
    if (!email.trim()) {
      errs.email = 'Valid corporate or personal email is required to claim your discount.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!reviewText.trim()) {
      errs.reviewText = t.feedback.reviewTextRequired;
    }
    // Any rating 1-5 is valid (do NOT require a positive rating)
    if (rating < 1 || rating > 5) {
      errs.rating = t.feedback.ratingRequired;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      // Automatic email masking: Keep initial letters, obscure rest with ****
      const computedMaskedEmail = email.trim() ? maskEmail(email) : '';

      // 1. Claim/activate the discount reward on the server
      const claimResult = await claimFeedbackReward({
        email: email.trim(),
        name: name.trim(),
        rating,
        reviewText: reviewText.trim(),
        publicConsent,
      });

      setDiscountCode(claimResult.discountCode || 'WELCOME10');
      setAlreadyClaimedNotice(Boolean(claimResult.alreadyClaimed));

      // 2. Prepare review item
      const newReview: TestimonialItem = {
        id: `user-review-${Date.now()}`,
        quote: reviewText.trim().toUpperCase(),
        attribution: name.trim().toUpperCase(),
        role: company.trim() ? company.trim().toUpperCase() : t.feedback.verifiedClient,
        metric: `${rating} / 5 ${t.feedback.starRating}`,
        email: email.trim(), // Stored internally for customer records only
        maskedEmail: computedMaskedEmail, // Protected display version
        avatarUrl: avatarUrl || undefined,
        rating,
        date: new Date().toISOString(),
      };

      // 3. Only publish publicly if customer has given explicit consent
      if (publicConsent) {
        try {
          const existing = JSON.parse(localStorage.getItem('youmatters_user_reviews') || '[]');
          localStorage.setItem('youmatters_user_reviews', JSON.stringify([newReview, ...existing]));
        } catch {
          // ignore storage errors
        }

        if (onReviewSubmitted) {
          onReviewSubmitted(newReview);
        }
      }

      setLastSubmittedReview(newReview);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(discountCode);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2500);
    }
  };

  const handleApplyAtCheckout = () => {
    navigate(`/checkout?promo=${encodeURIComponent(discountCode)}&email=${encodeURIComponent(email.trim())}`);
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setAvatarUrl('');
    setRating(5);
    setReviewText('');
    setPublicConsent(true);
    setErrors({});
    setIsSubmitted(false);
    setLastSubmittedReview(null);
    setCodeCopied(false);
    setAlreadyClaimedNotice(false);
  };

  const activeSettings = getDiscountSettings();

  return (
    <div
      id="submit-review"
      className={`rounded-[32px] sm:rounded-[36px] bg-[#050505]/90 border border-white/10 backdrop-blur-2xl p-8 sm:p-12 md:p-16 shadow-[0_24px_80px_rgba(0,0,0,0.95)] relative overflow-hidden text-white ${className}`}
    >
      {/* Subtle top edge highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#5E0ED7]/40 to-transparent pointer-events-none" />

      {/* Admin Quick Control Trigger */}
      <div className="absolute top-6 right-6 z-20">
        <button
          type="button"
          onClick={() => setIsConfigModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#5E0ED7]/20 border border-white/10 hover:border-[#5E0ED7] text-[10px] font-mono font-bold text-neutral-400 hover:text-white uppercase tracking-wider transition-all cursor-pointer"
          title="Open Discount Control Panel"
        >
          <Settings2 className="w-3 h-3 text-[#5E0ED7]" />
          <span className="hidden sm:inline">DISCOUNT SETTINGS</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isSubmitted && lastSubmittedReview ? (
          /* =======================================================
             SUBMISSION SUCCESS & DISCOUNT CODE PRESENTATION
             Exact prompt flow requirement:
             - THANK YOU FOR YOUR FEEDBACK.
             - YOUR DISCOUNT CODE
             - WELCOME10
             - COPY DISCOUNT CODE ↗ (switches to CODE COPIED ✓)
             ======================================================= */
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="py-6 sm:py-10 flex flex-col items-center text-center space-y-8 max-w-xl mx-auto"
          >
            {/* Top Success Badge */}
            <div className="w-16 h-16 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7] flex items-center justify-center text-[#5E0ED7] shadow-[0_0_30px_rgba(94,14,215,0.4)]">
              <CheckCircle className="w-8 h-8" />
            </div>

            {/* FEEDBACK RECEIVED — YOUR DISCOUNT IS NOW ACTIVE */}
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                FEEDBACK RECEIVED — YOUR DISCOUNT IS NOW ACTIVE
              </h3>
              <p className="text-xs sm:text-sm font-bold tracking-widest text-[#5E0ED7] uppercase">
                YOUR VOICE SHAPES OUR CRAFT & DIGITAL RIGOR
              </p>
              {alreadyClaimedNotice && (
                <p className="text-[11px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl inline-block mt-2">
                  Notice: A discount was previously generated for this email. Your active code is ready below.
                </p>
              )}
            </div>

            {/* =======================================================
                YOUR DISCOUNT CODE CARD
                ======================================================= */}
            <div className="w-full p-6 sm:p-8 rounded-[28px] bg-gradient-to-b from-[#0c051a] to-[#050505] border-2 border-[#5E0ED7]/50 shadow-[0_20px_60px_rgba(94,14,215,0.3)] space-y-5 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#5E0ED7]/15 blur-2xl pointer-events-none rounded-full" />

              <div className="space-y-1">
                <span className="text-[10px] font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase block">
                  YOUR DISCOUNT CODE
                </span>
                <span className="text-[11px] text-neutral-400">
                  {activeSettings.discountType === 'percentage'
                    ? `Eligible for ${activeSettings.discountValue}% OFF across luxury agency & web tiers`
                    : `Eligible for ${formatIndianCurrency(activeSettings.discountValue)} OFF your partnership package`}
                </span>
              </div>

              {/* Code Banner */}
              <div className="py-4 px-6 rounded-2xl bg-black/80 border border-[#5E0ED7]/40 flex items-center justify-center gap-3">
                <Tag className="w-5 h-5 text-[#5E0ED7]" />
                <span className="text-2xl sm:text-3xl md:text-4xl font-mono font-black tracking-wider text-white select-all">
                  {discountCode}
                </span>
              </div>

              {/* Action Buttons: COPY DISCOUNT CODE ↗ / CODE COPIED ✓ & PROCEED TO CHECKOUT */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  id="copy-discount-code-btn"
                  onClick={handleCopyCode}
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-full font-mono text-xs font-black tracking-widest uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                    codeCopied
                      ? 'bg-emerald-500 text-black shadow-[0_0_25px_rgba(16,185,129,0.5)]'
                      : 'bg-[#5E0ED7] hover:bg-[#4e09b5] text-white shadow-[0_0_25px_rgba(94,14,215,0.4)]'
                  }`}
                >
                  {codeCopied ? (
                    <>
                      <span>CODE COPIED</span>
                      <Check className="w-4 h-4 stroke-[3]" />
                    </>
                  ) : (
                    <>
                      <span>COPY DISCOUNT CODE</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  id="proceed-to-checkout-btn"
                  onClick={handleApplyAtCheckout}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-mono text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(94,14,215,0.2)]"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-4 h-4 text-[#5E0ED7]" />
                </button>
              </div>
            </div>

            {/* Public Card Preview IF Consent Granted */}
            {publicConsent ? (
              <div className="w-full text-left p-6 sm:p-7 rounded-[24px] bg-black/80 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-black text-[#5E0ED7] tracking-widest uppercase">
                    PUBLIC FEEDBACK DISPLAY PREVIEW
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> PRIVACY PROTECTED
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-bold uppercase text-[#E0E0E0] leading-relaxed">
                  “{lastSubmittedReview.quote}”
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center gap-3.5">
                  <CustomerAvatar
                    name={lastSubmittedReview.attribution}
                    avatarUrl={lastSubmittedReview.avatarUrl}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black text-white uppercase tracking-wider truncate">
                      — {lastSubmittedReview.attribution}
                    </div>
                    {lastSubmittedReview.maskedEmail && (
                      <div className="text-[11px] font-mono font-bold text-[#5E0ED7] tracking-wider truncate">
                        {lastSubmittedReview.maskedEmail}
                      </div>
                    )}
                    <div className="text-[10px] font-mono text-[#777777] uppercase truncate">
                      {lastSubmittedReview.role}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full text-left p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-neutral-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5E0ED7] shrink-0" />
                <span>
                  As requested, your feedback remains completely confidential and will not be displayed on the public dossier. Your discount reward is fully active!
                </span>
              </div>
            )}

            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-black tracking-[0.2em] uppercase transition-colors cursor-pointer"
            >
              {t.feedback.submitAnother}
            </button>
          </motion.div>
        ) : (
          /* =======================================================
             FEEDBACK INPUT FORM
             ======================================================= */
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Form Header with Reward Announcement */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#5E0ED7] animate-pulse" />
                  <span className="text-[11px] font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                    {t.feedback.dossierBadge}
                  </span>
                </div>

                {/* Reward Callout Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/40 text-[#5E0ED7] text-[10px] font-mono font-black uppercase tracking-wider">
                  <Gift className="w-3 h-3" />
                  <span>
                    RECEIVE {activeSettings.discountType === 'percentage' ? `${activeSettings.discountValue}%` : formatIndianCurrency(activeSettings.discountValue)} DISCOUNT UPON SUBMISSION
                  </span>
                </div>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                {t.feedback.formTitle}
              </h3>

              <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wider">
                Share your experience to receive your exclusive client discount code.
              </p>
            </div>

            {/* Profile Photo Upload Section */}
            <div className="p-6 rounded-[24px] bg-black/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                    {t.feedback.profilePhotoLabel}
                  </label>
                  <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider mt-0.5">
                    Optional: Upload your real portrait or corporate avatar
                  </p>
                </div>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-1 text-[10px] font-mono text-neutral-400 hover:text-red-400 uppercase tracking-wider cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    Remove
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-5">
                <CustomerAvatar
                  name={name || 'Customer'}
                  avatarUrl={avatarUrl}
                  size="xl"
                  className="shrink-0"
                />

                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex-1 w-full border-2 border-dashed rounded-[20px] p-5 text-center cursor-pointer transition-colors ${
                    isDragging
                      ? 'border-[#5E0ED7] bg-[#5E0ED7]/10'
                      : 'border-white/10 hover:border-[#5E0ED7]/60 bg-black/40'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) processImageFile(file);
                    }}
                    className="hidden"
                  />
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#5E0ED7]">
                      <Upload className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-mono font-bold tracking-wider uppercase text-neutral-300">
                      Drag and drop your photo or{' '}
                      <span className="text-[#5E0ED7] underline">browse files</span>
                    </p>
                    <p className="text-[10px] font-mono text-neutral-500">
                      PNG, JPG, WebP up to 5MB
                    </p>
                  </div>
                </div>
              </div>
              {errors.photo && (
                <p className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider">
                  {errors.photo}
                </p>
              )}
            </div>

            {/* Input Grid: Name, Company, Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* CLIENT FULL NAME */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                  {t.feedback.clientName} <span className="text-[#5E0ED7]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.G. PRINCE SHARMA"
                  className="w-full px-5 py-4 rounded-[20px] bg-black/80 border border-white/10 text-white placeholder-neutral-600 text-xs sm:text-sm font-semibold tracking-wider uppercase focus:outline-none focus:border-[#5E0ED7] transition-colors"
                />
                {errors.name && (
                  <p className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* COMPANY / BRAND */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                  {t.contact.companyLabel}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="E.G. AUTONOMOUS DIGITAL CORP"
                  className="w-full px-5 py-4 rounded-[20px] bg-black/80 border border-white/10 text-white placeholder-neutral-600 text-xs sm:text-sm font-semibold tracking-wider uppercase focus:outline-none focus:border-[#5E0ED7] transition-colors"
                />
              </div>

              {/* EMAIL (WITH AUTOMATIC PRIVACY MASKING) */}
              <div className="space-y-2 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                    {t.contact.emailLabel} <span className="text-[#5E0ED7]">*</span>
                  </label>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#5E0ED7] font-bold uppercase tracking-wider">
                    <Lock className="w-3 h-3" />
                    AUTOMATICALLY MASKED FOR PRIVACY
                  </span>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E.G. PRINCE@GMAIL.COM"
                  className="w-full px-5 py-4 rounded-[20px] bg-black/80 border border-white/10 text-white placeholder-neutral-600 text-xs sm:text-sm font-semibold tracking-wider uppercase focus:outline-none focus:border-[#5E0ED7] transition-colors"
                />
                {errors.email && (
                  <p className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider">
                    {errors.email}
                  </p>
                )}

                {/* Real-Time Live Privacy Preview */}
                {liveMaskedEmail ? (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-[#5E0ED7]/10 border border-[#5E0ED7]/30 text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#5E0ED7] shrink-0" />
                    <div className="min-w-0">
                      <span className="text-neutral-400 font-medium">Public Display: </span>
                      <span className="font-mono font-bold text-[#5E0ED7] tracking-wider">
                        {liveMaskedEmail}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500 ml-2">
                        (Your complete email is never published)
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                    E.g. princeofficial@gmail.com is displayed as princeofficial****@gmail.com
                  </p>
                )}
              </div>
            </div>

            {/* INTERACTIVE STAR RATING (Accepts 1 to 5 Stars) */}
            <div className="space-y-3 p-5 rounded-[24px] bg-black/60 border border-white/5">
              <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                {t.feedback.rating} <span className="text-[#5E0ED7]">*</span>
              </label>

              <div className="flex items-center gap-3">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = (hoverRating !== null ? hoverRating : rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      className="p-1 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                      aria-label={`${star} Stars`}
                    >
                      <Star
                        className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                          isFilled
                            ? 'text-[#5E0ED7] fill-[#5E0ED7] drop-shadow-[0_0_8px_rgba(94,14,215,0.6)]'
                            : 'text-neutral-700'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="text-xs font-mono font-black tracking-widest text-[#5E0ED7] ml-2">
                  {hoverRating !== null ? `${hoverRating} / 5` : `${rating} / 5`}{' '}
                  {t.feedback.starRating}
                </span>
              </div>
              {errors.rating && (
                <p className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider">
                  {errors.rating}
                </p>
              )}
            </div>

            {/* FEEDBACK / REVIEW TEXT */}
            <div className="space-y-2">
              <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                {t.feedback.shareReview} <span className="text-[#5E0ED7]">*</span>
              </label>
              <textarea
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="DESCRIBE THE OUTCOME OF OUR PARTNERSHIP, BUSINESS PERFORMANCE IMPROVEMENTS, OR DESIGN RIGOR..."
                className="w-full px-5 py-4 rounded-[24px] bg-black/80 border border-white/10 text-white placeholder-neutral-600 text-xs sm:text-sm font-medium tracking-wide uppercase focus:outline-none focus:border-[#5E0ED7] transition-colors resize-none leading-relaxed"
              />
              {errors.reviewText && (
                <p className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider">
                  {errors.reviewText}
                </p>
              )}
            </div>

            {/* CONSENT CHECKBOX (Do not publish without consent) */}
            <div className="p-5 rounded-[20px] bg-white/[0.02] border border-white/10 flex items-start gap-3">
              <input
                type="checkbox"
                id="feedback-public-consent"
                checked={publicConsent}
                onChange={(e) => setPublicConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-white/20 accent-[#5E0ED7] cursor-pointer"
              />
              <label
                htmlFor="feedback-public-consent"
                className="text-xs text-neutral-300 leading-relaxed cursor-pointer select-none"
              >
                <span className="font-bold text-white uppercase block">
                  Allow review display in client dossier (with email automatically masked)
                </span>
                <span className="text-neutral-400 text-[11px] block mt-0.5">
                  Your feedback helps prospective partners. Unchecking will keep your feedback strictly private while still qualifying you for the discount reward.
                </span>
              </label>
            </div>

            {/* SUBMIT BUTTON */}
            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ y: 1, scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-10 py-5 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] disabled:bg-neutral-800 text-white text-xs sm:text-sm font-black tracking-[0.25em] uppercase border border-[#5E0ED7] shadow-[0_10px_35px_rgba(94,14,215,0.4)] flex items-center justify-center gap-3 cursor-pointer transition-all duration-200"
            >
              <span>{isSubmitting ? 'SUBMITTING...' : 'SUBMIT FEEDBACK & CLAIM DISCOUNT'}</span>
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Discount Settings Control Panel Modal for Admin */}
      <DiscountControlPanelModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
      />
    </div>
  );
};
