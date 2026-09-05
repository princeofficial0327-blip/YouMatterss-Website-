import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle, Send, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TestimonialItem } from '../types';

interface FeedbackFormProps {
  onReviewSubmitted?: (review: TestimonialItem) => void;
  className?: string;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({ onReviewSubmitted, className = '' }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewText, setReviewText] = useState('');

  const [errors, setErrors] = useState<{ name?: string; reviewText?: string; rating?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: { name?: string; reviewText?: string; rating?: string } = {};
    if (!name.trim()) {
      errs.name = t.feedback.clientNameRequired;
    }
    if (!reviewText.trim()) {
      errs.reviewText = t.feedback.reviewTextRequired;
    }
    if (rating < 1 || rating > 5) {
      errs.rating = t.feedback.ratingRequired;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newReview: TestimonialItem = {
      id: `user-review-${Date.now()}`,
      quote: reviewText.trim().toUpperCase(),
      attribution: name.trim().toUpperCase(),
      role: company.trim() ? company.trim().toUpperCase() : t.feedback.verifiedClient,
      metric: `${rating} / 5 ${t.feedback.starRating}`,
    };

    // Save in localStorage for persistence across reloads
    try {
      const existing = JSON.parse(localStorage.getItem('youmatters_user_reviews') || '[]');
      localStorage.setItem('youmatters_user_reviews', JSON.stringify([newReview, ...existing]));
    } catch {
      // ignore storage errors
    }

    if (onReviewSubmitted) {
      onReviewSubmitted(newReview);
    }

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setRating(5);
    setReviewText('');
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div
      className={`rounded-[32px] sm:rounded-[36px] bg-[#050505]/90 border border-white/10 backdrop-blur-2xl p-8 sm:p-12 md:p-16 shadow-[0_24px_80px_rgba(0,0,0,0.95)] relative overflow-hidden text-white ${className}`}
    >
      {/* Subtle top edge highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#5E0ED7]/40 to-transparent pointer-events-none" />

      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="py-12 flex flex-col items-center text-center space-y-6 max-w-xl mx-auto"
          >
            <div className="w-16 h-16 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7] flex items-center justify-center text-[#5E0ED7]">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                {t.feedback.thankYouTitle}
              </h3>
              <p className="text-xs sm:text-sm font-bold tracking-widest text-[#5E0ED7] uppercase">
                {t.feedback.thankYouSubtitle}
              </p>
              <p className="text-xs text-[#777777] font-medium uppercase tracking-wider leading-relaxed">
                {t.feedback.thankYouDesc}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="mt-6 px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-black tracking-[0.2em] uppercase transition-colors cursor-pointer"
            >
              {t.feedback.submitAnother}
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Form Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-[11px] font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                  {t.feedback.dossierBadge}
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                {t.feedback.formTitle}
              </h3>

              <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase tracking-wider">
                {t.feedback.formSubtitle}
              </p>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CLIENT NAME */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                  {t.contact.nameLabel} <span className="text-[#5E0ED7]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.G. ALEXANDER VANCE"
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
                  placeholder="E.G. AUTONOMOUS ROBOTICS CORP"
                  className="w-full px-5 py-4 rounded-[20px] bg-black/80 border border-white/10 text-white placeholder-neutral-600 text-xs sm:text-sm font-semibold tracking-wider uppercase focus:outline-none focus:border-[#5E0ED7] transition-colors"
                />
              </div>

              {/* EMAIL (PRIVATE) */}
              <div className="space-y-2 sm:col-span-2">
                <label className="block text-xs font-mono font-black tracking-widest uppercase text-[#B8B8B8]">
                  {t.contact.emailLabel} <span className="text-neutral-500 font-normal">({t.common.confidential} / {t.common.optional})</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="NAME@ENTERPRISE.COM"
                  className="w-full px-5 py-4 rounded-[20px] bg-black/80 border border-white/10 text-white placeholder-neutral-600 text-xs sm:text-sm font-semibold tracking-wider uppercase focus:outline-none focus:border-[#5E0ED7] transition-colors"
                />
              </div>
            </div>

            {/* INTERACTIVE PURPLE STAR RATING */}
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
                  {hoverRating !== null ? `${hoverRating} / 5` : `${rating} / 5`} {t.feedback.starRating}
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

            {/* HEAVY SUBMIT BUTTON */}
            <motion.button
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ y: 1, scale: 0.98 }}
              type="submit"
              className="w-full sm:w-auto px-10 py-5 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs sm:text-sm font-black tracking-[0.25em] uppercase border border-[#5E0ED7] shadow-[0_10px_35px_rgba(94,14,215,0.4)] flex items-center justify-center gap-3 cursor-pointer transition-all duration-200"
            >
              <span>{t.feedback.submitReview}</span>
              <Send className="w-4 h-4" />
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
