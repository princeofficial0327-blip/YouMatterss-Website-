import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CountryCurrencySelector } from './CountryCurrencySelector';
import { LAYERS } from '../utils/layerManager';
import {
  X,
  Tag,
  Percent,
  IndianRupee,
  Calendar,
  Save,
  RotateCcw,
  Check,
  Power,
  PowerOff,
  AlertTriangle,
  Sparkles,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  Info,
  Loader2,
  Trash2,
  Sliders,
} from 'lucide-react';
import {
  DiscountSettings,
  ALL_ELIGIBLE_PLANS,
  getDiscountSettings,
  updateDiscountSettingsOnServer,
  enableDiscountOnServer,
  disableDiscountOnServer,
  resetDiscountOnServer,
  formatIndianCurrency,
  getDiscountStatus,
} from '../config/discountConfig';
import { saveOfferConfig } from '../config/offer';

interface DiscountControlPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DiscountControlPanelModal: React.FC<DiscountControlPanelModalProps> = React.memo(({
  isOpen,
  onClose,
}) => {
  const [settings, setSettings] = useState<DiscountSettings>(() => getDiscountSettings());
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  // Modals for confirmation
  const [showDisableConfirm, setShowDisableConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<'settings' | 'preview'>('settings');
  const [showAdvancedRules, setShowAdvancedRules] = useState(false);

  // 1. FIRST LOAD the saved discount configuration from the database whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setFeedbackToast(null);
      setShowDisableConfirm(false);
      setShowResetConfirm(false);

      fetch('/api/discounts/config')
        .then((res) => {
          if (!res.ok) throw new Error('Network error');
          return res.json();
        })
        .then((data) => {
          if (data && data.config) {
            setSettings(data.config);
          } else {
            setSettings(getDiscountSettings());
          }
        })
        .catch(() => {
          setSettings(getDiscountSettings());
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !showDisableConfirm && !showResetConfirm) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, showDisableConfirm, showResetConfirm]);

  const discountStatus = getDiscountStatus(settings);

  // Toggles and input handlers
  const handleToggleEnabled = () => {
    setSettings((prev) => ({ ...prev, enabled: !prev.enabled }));
  };

  const handleToggleFeedbackRequired = () => {
    setSettings((prev) => ({ ...prev, feedbackRequired: !prev.feedbackRequired }));
  };

  const handleToggleOneUsePerCustomer = () => {
    setSettings((prev) => ({ ...prev, oneUsePerCustomer: !prev.oneUsePerCustomer }));
  };

  const handlePlanToggle = (planId: string) => {
    setSettings((prev) => {
      if (planId === 'all') {
        const isAllSelected = prev.eligiblePlans.includes('all');
        return {
          ...prev,
          eligiblePlans: isAllSelected
            ? ['welcome']
            : ['all', ...ALL_ELIGIBLE_PLANS.map((p) => p.id)],
        };
      }

      const current = prev.eligiblePlans.filter((p) => p !== 'all');
      let updated: string[];
      if (current.includes(planId)) {
        updated = current.filter((p) => p !== planId);
        if (updated.length === 0) updated = ['all'];
      } else {
        updated = [...current, planId];
      }

      const individualPlans = ALL_ELIGIBLE_PLANS.filter((p) => p.id !== 'all').map((p) => p.id);
      const allSelected = individualPlans.every((id) => updated.includes(id));
      if (allSelected && !updated.includes('all')) {
        updated.push('all');
      }

      return { ...prev, eligiblePlans: updated };
    });
  };

  // SAVE DISCOUNT
  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);
    setFeedbackToast(null);

    try {
      const updated = await updateDiscountSettingsOnServer(settings);
      setSettings(updated);

      // Sync offerConfig
      saveOfferConfig({
        OFFER_TYPE: updated.discountType,
        OFFER_VALUE: updated.discountValue,
        OFFER_CODE: updated.code,
        OFFER_ENABLED: updated.enabled,
        OFFER_ELIGIBLE_PLANS: updated.eligiblePlans,
      });

      // Dispatch real-time events
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('youmatters-discount-config-updated', { detail: updated })
        );
        window.dispatchEvent(
          new CustomEvent('youmatters-offer-update', { detail: updated })
        );
      }

      setFeedbackToast({
        type: 'success',
        message: 'DISCOUNT SETTINGS SAVED',
      });

      setTimeout(() => {
        setIsSaving(false);
      }, 500);
    } catch {
      setIsSaving(false);
      setFeedbackToast({
        type: 'error',
        message: 'FAILED TO SAVE DISCOUNT SETTINGS',
      });
    }
  };

  // DISABLE DISCOUNT (Explicit with confirmation)
  const handleConfirmDisable = async () => {
    setShowDisableConfirm(false);
    setIsSaving(true);
    try {
      const res = await disableDiscountOnServer();
      if (res.success && res.config) {
        setSettings(res.config);
        saveOfferConfig({
          OFFER_ENABLED: false,
          OFFER_TYPE: res.config.discountType,
          OFFER_VALUE: res.config.discountValue,
          OFFER_CODE: res.config.code,
          OFFER_ELIGIBLE_PLANS: res.config.eligiblePlans,
        });
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('youmatters-discount-config-updated', { detail: res.config })
          );
          window.dispatchEvent(
            new CustomEvent('youmatters-offer-update', { detail: res.config })
          );
        }
        setFeedbackToast({
          type: 'info',
          message: 'DISCOUNT DISABLED',
        });
      } else {
        setFeedbackToast({
          type: 'error',
          message: res.error || 'FAILED TO DISABLE DISCOUNT',
        });
      }
    } catch {
      setFeedbackToast({
        type: 'error',
        message: 'FAILED TO DISABLE DISCOUNT',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // ENABLE DISCOUNT
  const handleEnableDiscount = async () => {
    const today = new Date().toISOString().slice(0, 10);
    if (settings.validUntil && today > settings.validUntil) {
      setFeedbackToast({
        type: 'error',
        message: 'Cannot enable: discount expiration date has passed. Please update the Valid Until date first.',
      });
      return;
    }

    setIsSaving(true);
    try {
      const res = await enableDiscountOnServer();
      if (res.success && res.config) {
        setSettings(res.config);
        saveOfferConfig({
          OFFER_ENABLED: true,
          OFFER_TYPE: res.config.discountType,
          OFFER_VALUE: res.config.discountValue,
          OFFER_CODE: res.config.code,
          OFFER_ELIGIBLE_PLANS: res.config.eligiblePlans,
        });
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('youmatters-discount-config-updated', { detail: res.config })
          );
          window.dispatchEvent(
            new CustomEvent('youmatters-offer-update', { detail: res.config })
          );
        }
        setFeedbackToast({
          type: 'success',
          message: 'DISCOUNT ACTIVE',
        });
      } else {
        setFeedbackToast({
          type: 'error',
          message: res.error || 'FAILED TO ENABLE DISCOUNT',
        });
      }
    } catch {
      setFeedbackToast({
        type: 'error',
        message: 'FAILED TO ENABLE DISCOUNT',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // RESET / DELETE TO DEFAULT
  const handleConfirmReset = async () => {
    setShowResetConfirm(false);
    setIsSaving(true);
    try {
      const res = await resetDiscountOnServer();
      if (res.success && res.config) {
        setSettings(res.config);
        saveOfferConfig({
          OFFER_ENABLED: true,
          OFFER_TYPE: res.config.discountType,
          OFFER_VALUE: res.config.discountValue,
          OFFER_CODE: res.config.code,
          OFFER_ELIGIBLE_PLANS: res.config.eligiblePlans,
        });
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent('youmatters-discount-config-updated', { detail: res.config })
          );
          window.dispatchEvent(
            new CustomEvent('youmatters-offer-update', { detail: res.config })
          );
        }
        setFeedbackToast({
          type: 'success',
          message: 'DISCOUNT RESET TO DEFAULT CONFIGURATION',
        });
      }
    } catch {
      setFeedbackToast({
        type: 'error',
        message: 'FAILED TO RESET DISCOUNT',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Live Plan Deduction Calculator for Preview Table
  const calculatePlanDeduction = (rawPrice: number) => {
    if (!settings.enabled || discountStatus === 'expired') {
      return { discountAmount: 0, finalPrice: rawPrice };
    }
    let discountAmount = 0;
    if (settings.discountType === 'percentage') {
      discountAmount = (rawPrice * settings.discountValue) / 100;
      if (settings.maxDiscount > 0) {
        discountAmount = Math.min(discountAmount, settings.maxDiscount);
      }
    } else {
      discountAmount = Math.min(rawPrice, settings.discountValue);
    }
    discountAmount = Math.round(discountAmount * 100) / 100;
    const finalPrice = Math.max(0, Math.round((rawPrice - discountAmount) * 100) / 100);
    return { discountAmount, finalPrice };
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          style={{ zIndex: LAYERS.MODALS_PANELS }}
          className="fixed inset-0 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-4xl bg-[#080808] border border-white/15 rounded-3xl shadow-[0_25px_90px_rgba(0,0,0,0.98)] overflow-hidden z-10 my-4 max-h-[92vh] flex flex-col"
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10 bg-[#050505] shrink-0">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#5E0ED7] animate-pulse" />
                  <span className="text-[10px] font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                    OWNER CONTROL PANEL • SINGLE SOURCE OF TRUTH
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-black tracking-tight text-white uppercase font-['Inter',sans-serif] flex items-center gap-2">
                  <Tag className="w-5 h-5 text-[#5E0ED7]" />
                  DISCOUNT MANAGEMENT SYSTEM
                </h2>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3">
                {/* Navigation Tabs */}
                <div className="hidden sm:flex items-center rounded-xl bg-white/[0.04] p-1 border border-white/10 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'settings'
                        ? 'bg-[#5E0ED7] text-white font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    CONFIG PANEL
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'preview'
                        ? 'bg-[#5E0ED7] text-white font-bold'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    TIER PRICING PREVIEW
                  </button>
                </div>

                {/* Country & Currency Selector inside the Offer Panel Header */}
                <CountryCurrencySelector compact id="offer-modal-currency-btn" />

                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#5E0ED7] transition-all cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
              {isLoading ? (
                <div className="py-24 flex flex-col items-center justify-center gap-3 text-neutral-400">
                  <Loader2 className="w-8 h-8 animate-spin text-[#5E0ED7]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">
                    Loading Authoritative Discount Database...
                  </span>
                </div>
              ) : (
                <>
                  {/* ========================================================================= */}
                  {/* 11. OWNER PANEL LIVE SUMMARY CARD */}
                  {/* ========================================================================= */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#5E0ED7]/15 via-white/[0.03] to-[#2563EB]/10 border border-[#5E0ED7]/40 shadow-[0_10px_35px_rgba(94,14,215,0.15)] relative overflow-hidden space-y-4">
                    {/* Header Row: Status Badge & Quick Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-[10px] font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                          LIVE SYSTEM SUMMARY
                        </span>

                        {discountStatus === 'active' ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            <span className="text-xs font-mono font-black tracking-wider uppercase">
                              🟢 DISCOUNT ACTIVE
                            </span>
                          </div>
                        ) : discountStatus === 'expired' ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/50 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                            <span className="w-2 h-2 rounded-full bg-red-400" />
                            <span className="text-xs font-mono font-black tracking-wider uppercase">
                              🔴 DISCOUNT EXPIRED
                            </span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-neutral-300">
                            <span className="w-2 h-2 rounded-full bg-red-500" />
                            <span className="text-xs font-mono font-bold tracking-wider uppercase">
                              🔴 DISCOUNT DISABLED
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Quick Action Buttons on Summary Card */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {settings.enabled ? (
                          <button
                            type="button"
                            onClick={() => setShowDisableConfirm(true)}
                            className="px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/40 text-red-300 text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer"
                          >
                            <PowerOff className="w-3.5 h-3.5" />
                            <span>DISABLE DISCOUNT</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleEnableDiscount}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                          >
                            <Power className="w-3.5 h-3.5" />
                            <span>ENABLE DISCOUNT</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setShowResetConfirm(true)}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-neutral-400 hover:text-white text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer"
                          title="Reset to default initial discount"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>RESET</span>
                        </button>
                      </div>
                    </div>

                    {/* Summary Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                      {/* Metric 1: CODE */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase block">CODE</span>
                        <span className="text-sm sm:text-base font-mono font-black text-white select-all">
                          {settings.code || 'None'}
                        </span>
                      </div>

                      {/* Metric 2: DISCOUNT */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase block">DISCOUNT</span>
                        <span className="text-sm sm:text-base font-mono font-black text-[#5E0ED7]">
                          {settings.discountType === 'percentage'
                            ? `${settings.discountValue}% OFF`
                            : `${formatIndianCurrency(settings.discountValue)} OFF`}
                        </span>
                      </div>

                      {/* Metric 3: VALID UNTIL */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase block">VALID UNTIL</span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-white">
                          {settings.validUntil || 'No limit'}
                        </span>
                      </div>

                      {/* Metric 4: ELIGIBLE PLANS */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase block">ELIGIBLE PLANS</span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-white truncate block">
                          {settings.eligiblePlans.includes('all')
                            ? 'All 6 Plans'
                            : `${settings.eligiblePlans.length} Plans`}
                        </span>
                      </div>

                      {/* Metric 5: USAGE */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10 col-span-2 sm:col-span-1">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase block">USAGE</span>
                        <span className="text-xs sm:text-sm font-mono font-bold text-white">
                          {settings.usageCount || settings.totalUsesCount || 0} /{' '}
                          {settings.maxUses > 0 ? settings.maxUses : 'Unlimited'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Real-time Toast Feedback */}
                  <AnimatePresence>
                    {feedbackToast && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`p-4 rounded-xl border font-mono text-xs font-black uppercase tracking-wider flex items-center justify-between gap-3 ${
                          feedbackToast.type === 'success'
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                            : feedbackToast.type === 'error'
                            ? 'bg-red-500/15 border-red-500/40 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                            : 'bg-[#5E0ED7]/15 border-[#5E0ED7]/40 text-[#5E0ED7]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {feedbackToast.type === 'success' ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <AlertTriangle className="w-4 h-4" />
                          )}
                          <span>{feedbackToast.message}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFeedbackToast(null)}
                          className="text-neutral-400 hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* ========================================================================= */}
                  {/* TAB 1: FULL EDITABLE DISCOUNT CONFIGURATION PANEL */}
                  {/* ========================================================================= */}
                  {activeTab === 'settings' && (
                    <form onSubmit={handleSave} className="space-y-6">
                      {/* Field 1: DISCOUNT STATUS TOGGLE */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-mono font-bold tracking-widest text-white uppercase flex items-center gap-2">
                            <span>DISCOUNT STATUS</span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-mono font-black ${
                                settings.enabled
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
                              }`}
                            >
                              {settings.enabled ? '🟢 ON' : '🔴 OFF'}
                            </span>
                          </label>
                          <p className="text-[11px] text-neutral-400">
                            {settings.enabled
                              ? 'Active across the entire site. Pricing page and checkout will apply this discount.'
                              : 'Disabled. No discount will be applied, and checkout will notify customers discount is paused.'}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleToggleEnabled}
                          className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors cursor-pointer border ${
                            settings.enabled
                              ? 'bg-emerald-600 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                              : 'bg-neutral-800 border-neutral-700'
                          }`}
                        >
                          <span
                            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                              settings.enabled ? 'translate-x-9' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Field 2 & 3: DISCOUNT CODE & DISCOUNT TYPE */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* DISCOUNT CODE */}
                        <div className="space-y-2">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            DISCOUNT CODE <span className="text-[#5E0ED7]">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              value={settings.code}
                              onChange={(e) =>
                                setSettings((prev) => ({
                                  ...prev,
                                  code: e.target.value.toUpperCase().trim(),
                                }))
                              }
                              placeholder="e.g. YOUMATTERS20"
                              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white font-mono font-bold text-sm tracking-wider uppercase focus:outline-none focus:border-[#5E0ED7] transition-all"
                              required
                            />
                            <Tag className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                          <p className="text-[10px] text-neutral-400 font-mono">
                            Customers can enter this code at checkout to claim the discount.
                          </p>
                        </div>

                        {/* DISCOUNT TYPE SELECTOR */}
                        <div className="space-y-2">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            DISCOUNT TYPE <span className="text-[#5E0ED7]">*</span>
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setSettings((prev) => ({
                                  ...prev,
                                  discountType: 'percentage',
                                  discountValue: prev.discountType === 'fixed' ? 20 : prev.discountValue,
                                }))
                              }
                              className={`p-3 rounded-xl border text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                settings.discountType === 'percentage'
                                  ? 'bg-[#5E0ED7] border-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                                  : 'bg-black/40 border-white/10 text-neutral-400 hover:border-white/20'
                              }`}
                            >
                              <Percent className="w-3.5 h-3.5" />
                              <span>PERCENTAGE (%)</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setSettings((prev) => ({
                                  ...prev,
                                  discountType: 'fixed',
                                  discountValue: prev.discountType === 'percentage' ? 5000 : prev.discountValue,
                                }))
                              }
                              className={`p-3 rounded-xl border text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                settings.discountType === 'fixed'
                                  ? 'bg-[#5E0ED7] border-[#5E0ED7] text-white shadow-[0_0_20px_rgba(94,14,215,0.4)]'
                                  : 'bg-black/40 border-white/10 text-neutral-400 hover:border-white/20'
                              }`}
                            >
                              <IndianRupee className="w-3.5 h-3.5" />
                              <span>FIXED AMOUNT (₹)</span>
                            </button>
                          </div>
                          <p className="text-[10px] text-neutral-400 font-mono">
                            Deducts a percentage or a direct flat rupee amount.
                          </p>
                        </div>
                      </div>

                      {/* Field 4: DISCOUNT VALUE with PRESET QUICK BUTTONS */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <label className="text-xs font-mono font-bold tracking-wider text-white uppercase">
                            DISCOUNT VALUE / AMOUNT <span className="text-[#5E0ED7]">*</span>
                          </label>
                          <span className="text-xs font-mono text-[#5E0ED7] font-bold">
                            Current: {settings.discountType === 'percentage' ? `${settings.discountValue}% OFF` : `${formatIndianCurrency(settings.discountValue)} OFF`}
                          </span>
                        </div>

                        <div className="relative">
                          <input
                            type="number"
                            min="0"
                            max={settings.discountType === 'percentage' ? 100 : 1000000}
                            step={settings.discountType === 'percentage' ? '1' : '100'}
                            value={settings.discountValue || ''}
                            onChange={(e) =>
                              setSettings((prev) => ({
                                ...prev,
                                discountValue: Number(e.target.value) || 0,
                              }))
                            }
                            placeholder={settings.discountType === 'percentage' ? 'e.g. 20' : 'e.g. 5000'}
                            className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white font-mono font-black text-lg focus:outline-none focus:border-[#5E0ED7] transition-all"
                            required
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm text-neutral-400 font-bold">
                            {settings.discountType === 'percentage' ? '%' : '₹ INR'}
                          </span>
                        </div>

                        {/* Quick Presets */}
                        <div className="flex items-center gap-2 flex-wrap pt-1">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase">Quick Presets:</span>
                          {settings.discountType === 'percentage' ? (
                            <>
                              {[10, 20, 25, 50].map((pct) => (
                                <button
                                  key={pct}
                                  type="button"
                                  onClick={() => setSettings((prev) => ({ ...prev, discountValue: pct }))}
                                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                                    settings.discountValue === pct
                                      ? 'bg-[#5E0ED7] text-white border border-[#5E0ED7]'
                                      : 'bg-white/[0.05] text-neutral-300 hover:bg-white/10 border border-white/10'
                                  }`}
                                >
                                  {pct}%
                                </button>
                              ))}
                            </>
                          ) : (
                            <>
                              {[2000, 5000, 10000, 15000].map((amt) => (
                                <button
                                  key={amt}
                                  type="button"
                                  onClick={() => setSettings((prev) => ({ ...prev, discountValue: amt }))}
                                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                                    settings.discountValue === amt
                                      ? 'bg-[#5E0ED7] text-white border border-[#5E0ED7]'
                                      : 'bg-white/[0.05] text-neutral-300 hover:bg-white/10 border border-white/10'
                                  }`}
                                >
                                  {formatIndianCurrency(amt)}
                                </button>
                              ))}
                            </>
                          )}
                        </div>
                      </div>

                      {/* Fields 5 & 6: MINIMUM ORDER VALUE & MAXIMUM DISCOUNT */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            MINIMUM ORDER VALUE (₹)
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="1000"
                            value={settings.minOrderValue || ''}
                            onChange={(e) =>
                              setSettings((prev) => ({
                                ...prev,
                                minOrderValue: Number(e.target.value) || 0,
                              }))
                            }
                            placeholder="0 = No minimum"
                            className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-[#5E0ED7] transition-all"
                          />
                          <p className="text-[10px] text-neutral-400 font-mono">
                            Orders below this price cannot use the code. (0 = unrestricted)
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            MAXIMUM DISCOUNT CAP (₹)
                          </label>
                          <input
                            type="number"
                            min="0"
                            step="500"
                            value={settings.maxDiscount || ''}
                            onChange={(e) =>
                              setSettings((prev) => ({
                                ...prev,
                                maxDiscount: Number(e.target.value) || 0,
                              }))
                            }
                            placeholder="0 = No cap"
                            className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-[#5E0ED7] transition-all"
                          />
                          <p className="text-[10px] text-neutral-400 font-mono">
                            Caps maximum percentage deduction. (0 = no cap)
                          </p>
                        </div>
                      </div>

                      {/* Fields 7 & 8: VALID FROM & VALID UNTIL */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            VALID FROM (DATE)
                          </label>
                          <div className="relative">
                            <input
                              type="date"
                              value={settings.validFrom}
                              onChange={(e) =>
                                setSettings((prev) => ({ ...prev, validFrom: e.target.value }))
                              }
                              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-[#5E0ED7] transition-all"
                            />
                            <Calendar className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            VALID UNTIL (DATE)
                          </label>
                          <div className="relative">
                            <input
                              type="date"
                              value={settings.validUntil}
                              onChange={(e) =>
                                setSettings((prev) => ({ ...prev, validUntil: e.target.value }))
                              }
                              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-[#5E0ED7] transition-all"
                            />
                            <Calendar className="w-4 h-4 text-neutral-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Fields 9 & 10: MAXIMUM USES & ONE USE PER CUSTOMER */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono font-bold tracking-wider text-neutral-300 uppercase block">
                            MAXIMUM USES TOTAL
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={settings.maxUses || ''}
                            onChange={(e) =>
                              setSettings((prev) => ({
                                ...prev,
                                maxUses: Number(e.target.value) || 0,
                              }))
                            }
                            placeholder="0 = Unlimited uses"
                            className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white font-mono text-sm focus:outline-none focus:border-[#5E0ED7] transition-all"
                          />
                          <p className="text-[10px] text-neutral-400 font-mono">
                            Total times this discount can be redeemed.
                          </p>
                        </div>

                        {/* ONE USE PER CUSTOMER TOGGLE */}
                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <span className="text-xs font-mono font-bold text-white uppercase block">
                              ONE USE PER CUSTOMER
                            </span>
                            <span className="text-[10px] text-neutral-400 font-mono block">
                              Limits discount to 1 redemption per customer email.
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={handleToggleOneUsePerCustomer}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer border ${
                              settings.oneUsePerCustomer
                                ? 'bg-[#5E0ED7] border-[#5E0ED7]'
                                : 'bg-neutral-800 border-neutral-700'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                settings.oneUsePerCustomer ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Field 11: ELIGIBLE PLANS */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-mono font-bold tracking-wider text-white uppercase">
                            ELIGIBLE PLANS
                          </label>
                          <span className="text-xs font-mono text-[#5E0ED7] font-bold">
                            {settings.eligiblePlans.includes('all')
                              ? 'All 6 Flagship Plans'
                              : `${settings.eligiblePlans.length} plans selected`}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {/* ALL PLANS TOGGLE */}
                          <button
                            type="button"
                            onClick={() => handlePlanToggle('all')}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                              settings.eligiblePlans.includes('all')
                                ? 'bg-[#5E0ED7]/20 border-[#5E0ED7] text-white shadow-[0_0_15px_rgba(94,14,215,0.25)]'
                                : 'bg-black/40 border-white/10 text-neutral-400 hover:border-white/20'
                            }`}
                          >
                            <span className="text-xs font-mono font-bold uppercase">All Plans</span>
                            {settings.eligiblePlans.includes('all') ? (
                              <CheckSquare className="w-4 h-4 text-[#5E0ED7]" />
                            ) : (
                              <Square className="w-4 h-4 text-neutral-600" />
                            )}
                          </button>

                          {/* INDIVIDUAL PLANS */}
                          {ALL_ELIGIBLE_PLANS.filter((p) => p.id !== 'all').map((plan) => {
                            const isSelected =
                              settings.eligiblePlans.includes('all') ||
                              settings.eligiblePlans.includes(plan.id);
                            return (
                              <button
                                key={plan.id}
                                type="button"
                                onClick={() => handlePlanToggle(plan.id)}
                                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                                  isSelected
                                    ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] text-white'
                                    : 'bg-black/40 border-white/10 text-neutral-400 hover:border-white/20'
                                }`}
                              >
                                <div className="truncate pr-1">
                                  <span className="text-xs font-mono font-bold block truncate">
                                    {plan.label}
                                  </span>
                                  <span className="text-[10px] font-mono text-neutral-400">
                                    {formatIndianCurrency(plan.priceInr)}
                                  </span>
                                </div>
                                {isSelected ? (
                                  <CheckSquare className="w-4 h-4 text-[#5E0ED7] shrink-0" />
                                ) : (
                                  <Square className="w-4 h-4 text-neutral-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Field 12: FEEDBACK REQUIRED TOGGLE */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <span className="text-xs font-mono font-bold text-white uppercase block">
                            FEEDBACK REQUIRED TO CLAIM
                          </span>
                          <span className="text-[11px] text-neutral-400 font-mono block">
                            When ON, code activates only after customer submits feedback. Any rating (1–5 stars) earns the code.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleToggleFeedbackRequired}
                          className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors cursor-pointer border ${
                            settings.feedbackRequired
                              ? 'bg-[#5E0ED7] border-[#5E0ED7]'
                              : 'bg-neutral-800 border-neutral-700'
                          }`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                              settings.feedbackRequired ? 'translate-x-8' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Modal Footer Controls */}
                      <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="text-[11px] text-neutral-400 font-mono">
                          Saved configuration permanently persists across refreshes, devices, and checkout.
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-neutral-300 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
                          >
                            CANCEL
                          </button>

                          <button
                            type="submit"
                            disabled={isSaving}
                            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-mono font-black tracking-widest uppercase transition-all cursor-pointer shadow-[0_0_30px_rgba(94,14,215,0.4)] flex items-center justify-center gap-2"
                          >
                            {isSaving ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>SAVING...</span>
                              </>
                            ) : (
                              <>
                                <Save className="w-4 h-4" />
                                <span>SAVE DISCOUNT</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}

                  {/* ========================================================================= */}
                  {/* TAB 2: LIVE MULTI-TIER PRICING PREVIEW TABLE */}
                  {/* ========================================================================= */}
                  {activeTab === 'preview' && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                        <span className="text-xs font-mono font-bold text-[#5E0ED7] uppercase block mb-1">
                          LIVE MULTI-TIER PRICING PREVIEW
                        </span>
                        <p className="text-[11px] text-neutral-400 font-mono">
                          Here is the exact final price calculated for each tier based on your current settings (
                          {settings.discountType === 'percentage'
                            ? `${settings.discountValue}% OFF`
                            : `${formatIndianCurrency(settings.discountValue)} OFF`}
                          ).
                        </p>
                      </div>

                      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-white/[0.04] text-neutral-400 uppercase border-b border-white/10">
                            <tr>
                              <th className="py-3 px-4">Plan Name</th>
                              <th className="py-3 px-4">Original Price</th>
                              <th className="py-3 px-4 text-[#5E0ED7]">Discount Applied</th>
                              <th className="py-3 px-4 text-white">Final Price</th>
                              <th className="py-3 px-4 text-right">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {ALL_ELIGIBLE_PLANS.filter((p) => p.id !== 'all').map((plan) => {
                              const isEligible =
                                settings.eligiblePlans.includes('all') ||
                                settings.eligiblePlans.includes(plan.id);
                              const { discountAmount, finalPrice } = calculatePlanDeduction(plan.priceInr);

                              return (
                                <tr key={plan.id} className="hover:bg-white/[0.02] transition-colors">
                                  <td className="py-3 px-4 font-bold text-white uppercase">{plan.label}</td>
                                  <td className="py-3 px-4 text-neutral-400">{formatIndianCurrency(plan.priceInr)}</td>
                                  <td className="py-3 px-4 font-bold text-[#5E0ED7]">
                                    {isEligible && discountAmount > 0 ? `−${formatIndianCurrency(discountAmount)}` : '₹0'}
                                  </td>
                                  <td className="py-3 px-4 font-black text-white text-sm">
                                    {isEligible ? formatIndianCurrency(finalPrice) : formatIndianCurrency(plan.priceInr)}
                                  </td>
                                  <td className="py-3 px-4 text-right">
                                    {isEligible && settings.enabled ? (
                                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                        ELIGIBLE
                                      </span>
                                    ) : (
                                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-800 text-neutral-500">
                                        NO DISCOUNT
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* 12. DISABLE DISCOUNT CONFIRMATION DIALOG */}
          {/* ========================================================================= */}
          <AnimatePresence>
            {showDisableConfirm && (
              <div
                style={{ zIndex: LAYERS.MODALS_PANELS + 20 }}
                className="fixed inset-0 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-md bg-[#0e0e0e] border border-red-500/40 rounded-2xl p-6 space-y-4 shadow-[0_20px_60px_rgba(239,68,68,0.2)]"
                >
                  <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                    <PowerOff className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-white uppercase font-mono">
                      Disable this discount?
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-mono">
                      Customers will no longer be able to use this offer. Checkout and pricing pages will immediately mark the discount as disabled.
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowDisableConfirm(false)}
                      className="px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/10 text-neutral-300 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
                    >
                      CANCEL
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmDisable}
                      className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-black tracking-wider uppercase transition-all cursor-pointer shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                    >
                      DISABLE
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* ========================================================================= */}
          {/* RESET DISCOUNT CONFIRMATION DIALOG */}
          {/* ========================================================================= */}
          <AnimatePresence>
            {showResetConfirm && (
              <div
                style={{ zIndex: LAYERS.MODALS_PANELS + 20 }}
                className="fixed inset-0 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-md bg-[#0e0e0e] border border-white/20 rounded-2xl p-6 space-y-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
                >
                  <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/20 flex items-center justify-center text-white">
                    <RotateCcw className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-black text-white uppercase font-mono">
                      Reset Discount Settings?
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-mono">
                      This will reset the active discount to default values (YOUMATTERS20 • 20% OFF across all plans).
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowResetConfirm(false)}
                      className="px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/10 text-neutral-300 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
                    >
                      CANCEL
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmReset}
                      className="px-5 py-2.5 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-mono font-black tracking-wider uppercase transition-all cursor-pointer shadow-[0_0_20px_rgba(94,14,215,0.4)]"
                    >
                      RESET TO DEFAULT
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
});
