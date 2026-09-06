import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Instagram, Facebook, Linkedin, ExternalLink, Save, RotateCcw, Check } from 'lucide-react';
import {
  SocialLinksConfig,
  getSocialConfig,
  saveSocialConfig,
  resetSocialConfig,
  DEFAULT_SOCIAL_CONFIG,
} from '../config/socials';

interface SocialConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SocialConfigModal: React.FC<SocialConfigModalProps> = React.memo(({ isOpen, onClose }) => {
  const [config, setConfig] = useState<SocialLinksConfig>(() => getSocialConfig());
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfig(getSocialConfig());
      setSavedToast(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleChange = (
    platform: keyof SocialLinksConfig,
    field: 'handle' | 'url',
    value: string
  ) => {
    setConfig((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        [field]: value,
      },
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveSocialConfig(config);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 900);
  };

  const handleReset = () => {
    const reset = resetSocialConfig();
    setConfig(reset);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-2xl bg-[#080808] border border-white/15 rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden z-10 my-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-6 border-b border-white/10 bg-[#050505]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                  <span className="text-[10px] font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                    CENTRALIZED CONFIGURATION
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white font-['Inter',sans-serif]">
                  Social Media Settings
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#5E0ED7] transition-all cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Description note */}
            <div className="px-6 sm:px-8 pt-5 pb-3">
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Configure your brand handles and destination URLs below. All changes will
                automatically update the Instagram, Facebook, and LinkedIn links across the footer in real time without touching code.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="px-6 sm:px-8 py-4 space-y-6">
              {/* 1. INSTAGRAM */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0c0c] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7]/50 flex items-center justify-center text-[#5E0ED7]">
                      <Instagram className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-black tracking-[0.2em] text-white uppercase font-mono">
                      INSTAGRAM
                    </span>
                  </div>
                  {config.instagram.url && (
                    <a
                      href={config.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5E0ED7] hover:underline"
                    >
                      <span>Test Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5 space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      value={config.instagram.handle}
                      onChange={(e) => handleChange('instagram', 'handle', e.target.value)}
                      placeholder="@yourhandle"
                      className="w-full px-3 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5E0ED7] font-mono transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={config.instagram.url}
                      onChange={(e) => handleChange('instagram', 'url', e.target.value)}
                      placeholder="https://instagram.com/yourhandle"
                      className="w-full px-3 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5E0ED7] font-mono transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* 2. FACEBOOK */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0c0c] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7]/50 flex items-center justify-center text-[#5E0ED7]">
                      <Facebook className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-black tracking-[0.2em] text-white uppercase font-mono">
                      FACEBOOK
                    </span>
                  </div>
                  {config.facebook.url && (
                    <a
                      href={config.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5E0ED7] hover:underline"
                    >
                      <span>Test Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5 space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      Facebook Handle
                    </label>
                    <input
                      type="text"
                      value={config.facebook.handle}
                      onChange={(e) => handleChange('facebook', 'handle', e.target.value)}
                      placeholder="yourhandle"
                      className="w-full px-3 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5E0ED7] font-mono transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      Facebook URL
                    </label>
                    <input
                      type="url"
                      value={config.facebook.url}
                      onChange={(e) => handleChange('facebook', 'url', e.target.value)}
                      placeholder="https://facebook.com/yourhandle"
                      className="w-full px-3 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5E0ED7] font-mono transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* 3. LINKEDIN */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0c0c] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7]/50 flex items-center justify-center text-[#5E0ED7]">
                      <Linkedin className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-black tracking-[0.2em] text-white uppercase font-mono">
                      LINKEDIN
                    </span>
                  </div>
                  {config.linkedin.url && (
                    <a
                      href={config.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#5E0ED7] hover:underline"
                    >
                      <span>Test Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-5 space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      LinkedIn Handle
                    </label>
                    <input
                      type="text"
                      value={config.linkedin.handle}
                      onChange={(e) => handleChange('linkedin', 'handle', e.target.value)}
                      placeholder="yourhandle"
                      className="w-full px-3 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5E0ED7] font-mono transition-colors"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-1">
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={config.linkedin.url}
                      onChange={(e) => handleChange('linkedin', 'url', e.target.value)}
                      placeholder="https://linkedin.com/company/yourhandle"
                      className="w-full px-3 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5E0ED7] font-mono transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Status Toast */}
              {savedToast && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#5E0ED7]/20 border border-[#5E0ED7] text-white text-xs font-mono">
                  <Check className="w-4 h-4 text-[#5E0ED7]" />
                  <span>Configuration saved successfully! Footer links updated.</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer border border-white/5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Defaults</span>
                </button>

                <div className="w-full sm:w-auto flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-transparent hover:bg-white/5 text-neutral-400 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-[0_4px_16px_rgba(94,14,215,0.4)] border border-[#5E0ED7]"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Configuration</span>
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
