import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Globe, X, Search } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { getNextTopmostZIndex, LAYERS } from '../utils/layerManager';

interface CountryCurrencySelectorProps {
  compact?: boolean;
  className?: string;
  id?: string;
}

export const CountryCurrencySelector: React.FC<CountryCurrencySelectorProps> = ({
  compact = false,
  className = '',
  id = 'country-currency-selector-btn',
}) => {
  const { selectedCountry, countryConfig, setCountry, availableCountries } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentZIndex, setCurrentZIndex] = useState<number>(LAYERS.ACTIVE_TOPMOST);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [panelStyle, setPanelStyle] = useState<{
    top: number;
    left: number;
    width: number;
    isMobile: boolean;
  }>({
    top: 0,
    left: 0,
    width: 320,
    isMobile: false,
  });

  // Calculate coordinates in window viewport space for absolute precision
  const updatePosition = useCallback(() => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;

    if (isMobile) {
      const width = Math.min(360, window.innerWidth - 24);
      const left = Math.max(12, Math.round((window.innerWidth - width) / 2));
      // Anchor near trigger if in view, otherwise center
      let top = Math.round(rect.bottom + 8);
      if (top + 420 > window.innerHeight) {
        top = Math.max(16, window.innerHeight - 440);
      }
      setPanelStyle({ top, left, width, isMobile: true });
    } else {
      const width = 340;
      let left = Math.round(rect.right - width);
      if (left < 16) left = 16;
      if (left + width > window.innerWidth - 16) {
        left = window.innerWidth - width - 16;
      }

      let top = Math.round(rect.bottom + 8);
      // Flip upward if close to bottom of screen
      if (top + 460 > window.innerHeight && rect.top > 460) {
        top = Math.round(rect.top - 460 - 8);
      }

      setPanelStyle({ top, left, width, isMobile: false });
    }
  }, []);

  const handleOpen = useCallback(() => {
    // Elevate to topmost layer dynamically
    const nextZ = getNextTopmostZIndex();
    setCurrentZIndex(nextZ);
    updatePosition();
    setIsOpen(true);
    setSearchQuery('');
  }, [updatePosition]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setSearchQuery('');
  }, []);

  const handleToggle = useCallback(() => {
    if (isOpen) {
      handleClose();
    } else {
      handleOpen();
    }
  }, [isOpen, handleClose, handleOpen]);

  // Listen to global open event
  useEffect(() => {
    const handleGlobalOpen = () => {
      handleOpen();
    };
    window.addEventListener('youmatters-open-currency-selector', handleGlobalOpen);
    return () => {
      window.removeEventListener('youmatters-open-currency-selector', handleGlobalOpen);
    };
  }, [handleOpen]);

  // Reposition on scroll / resize while open with requestAnimationFrame throttle
  useEffect(() => {
    if (!isOpen) return;
    updatePosition();

    let rafId: number | null = null;
    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updatePosition();
        rafId = null;
      });
    };

    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, updatePosition, handleClose]);

  // Order countries: Top 5 priority (IN, US, GB, AE, EU) followed by the rest
  const priorityOrder = useMemo(() => ['IN', 'US', 'GB', 'AE', 'EU'], []);
  const sortedCountries = useMemo(() => {
    return [...availableCountries].sort((a, b) => {
      const indexA = priorityOrder.indexOf(a.countryCode);
      const indexB = priorityOrder.indexOf(b.countryCode);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return a.countryName.localeCompare(b.countryName);
    });
  }, [availableCountries, priorityOrder]);

  const filteredCountries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return sortedCountries;
    return sortedCountries.filter(
      (c) =>
        c.countryName.toLowerCase().includes(query) ||
        c.currency.toLowerCase().includes(query) ||
        c.countryCode.toLowerCase().includes(query)
    );
  }, [sortedCountries, searchQuery]);

  return (
    <>
      {/* Trigger Button inside container */}
      <button
        ref={buttonRef}
        id={id}
        type="button"
        onClick={handleToggle}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label="Select Country and Currency"
        className={`relative inline-flex items-center gap-2 rounded-full border transition-all duration-200 cursor-pointer text-white focus:outline-none select-none ${
          isOpen
            ? 'bg-[#5E0ED7]/30 border-[#5E0ED7] shadow-[0_0_25px_rgba(94,14,215,0.45)]'
            : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/25 shadow-sm'
        } ${compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs font-bold'} ${className}`}
      >
        <span className="text-sm leading-none">{countryConfig.flag}</span>
        <span className="font-mono tracking-wider font-black">
          {countryConfig.currency} {countryConfig.symbol}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-[#B8B8B8] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-white' : ''
          }`}
        />
      </button>

      {/* PORTAL OVERLAY: Attached to document.body to break free of any parent stacking context */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <>
                {/* Backdrop Layer to catch clicks outside and guarantee dismissal */}
                <motion.div
                  key="currency-selector-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={handleClose}
                  style={{ zIndex: currentZIndex }}
                  className="fixed inset-0 bg-black/50 backdrop-blur-[2px] cursor-pointer"
                  aria-hidden="true"
                />

                {/* Floating Currency Panel: TOPMOST ACTIVE LAYER */}
                <motion.div
                  key="currency-selector-panel"
                  id="currency-selection-panel"
                  role="dialog"
                  aria-label="Select Region and Currency"
                  initial={{ opacity: 0, scale: 0.95, y: panelStyle.isMobile ? 12 : 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: panelStyle.isMobile ? 12 : 6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'fixed',
                    top: `${panelStyle.top}px`,
                    left: `${panelStyle.left}px`,
                    width: `${panelStyle.width}px`,
                    zIndex: currentZIndex + 1,
                  }}
                  className="rounded-3xl bg-[#090909] border-2 border-white/20 shadow-[0_25px_90px_rgba(0,0,0,0.98)] overflow-hidden flex flex-col max-h-[88vh]"
                >
                  {/* Panel Header */}
                  <div className="p-4 border-b border-white/10 bg-white/[0.02] flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-xl bg-[#5E0ED7]/20 border border-[#5E0ED7]/40 flex items-center justify-center">
                        <Globe className="w-3.5 h-3.5 text-[#5E0ED7]" />
                      </div>
                      <div>
                        <h3 className="text-xs font-black tracking-widest text-white uppercase font-mono leading-none">
                          REGION & CURRENCY
                        </h3>
                        <p className="text-[10px] text-neutral-400 font-medium tracking-wide mt-0.5">
                          Select your active billing standard
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-7 h-7 rounded-full bg-white/[0.05] hover:bg-white/15 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      aria-label="Close currency panel"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="p-3 border-b border-white/5 bg-black/40 shrink-0">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search country or currency..."
                        className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#5E0ED7]"
                      />
                    </div>
                  </div>

                  {/* Primary 5 Featured Badge Row */}
                  {!searchQuery && (
                    <div className="px-3 pt-2 pb-1 border-b border-white/5 bg-white/[0.01]">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-neutral-400">
                          FREQUENT CURRENCIES
                        </span>
                        <span className="text-[9px] font-mono text-[#5E0ED7] font-bold">
                          5 PRIMARY
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-1">
                        {['IN', 'US', 'GB', 'AE', 'EU'].map((code) => {
                          const item = availableCountries.find((c) => c.countryCode === code);
                          if (!item) return null;
                          const isActive = item.countryCode === selectedCountry;
                          return (
                            <button
                              key={`chip-${code}`}
                              type="button"
                              onClick={() => {
                                setCountry(item.countryCode);
                                handleClose();
                              }}
                              className={`py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer border flex flex-col items-center gap-0.5 ${
                                isActive
                                  ? 'bg-[#5E0ED7] border-[#5E0ED7] text-white shadow-[0_0_12px_rgba(94,14,215,0.5)]'
                                  : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/5 text-neutral-300'
                              }`}
                            >
                              <span className="text-xs">{item.flag}</span>
                              <span className="text-[9px] font-mono font-black">{item.currency}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Scrollable Country List */}
                  <div className="overflow-y-auto overscroll-contain p-2 space-y-1 divide-y divide-white/5 flex-1">
                    {filteredCountries.map((item) => {
                      const isActive = item.countryCode === selectedCountry;
                      return (
                        <button
                          key={item.countryCode}
                          id={`country-opt-${item.countryCode}`}
                          type="button"
                          onClick={() => {
                            setCountry(item.countryCode);
                            handleClose();
                          }}
                          className={`w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between text-xs transition-all cursor-pointer group ${
                            isActive
                              ? 'bg-[#5E0ED7]/25 border border-[#5E0ED7]/50 text-white font-bold shadow-[0_0_20px_rgba(94,14,215,0.25)]'
                              : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl leading-none">{item.flag}</span>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white text-xs">
                                  {item.countryName}
                                </span>
                                {item.countryCode === 'IN' && (
                                  <span className="text-[8px] font-mono px-1.5 py-0.5 bg-[#5E0ED7]/30 text-white rounded border border-[#5E0ED7]/60 font-black">
                                    PRIMARY BASE
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] font-mono text-neutral-400 block mt-0.5">
                                {item.currency} ({item.symbol})
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {isActive ? (
                              <div className="flex items-center gap-1 text-[#5E0ED7]">
                                <span className="text-[9px] font-mono font-black uppercase">ACTIVE</span>
                                <Check className="w-4 h-4" />
                              </div>
                            ) : (
                              <span className="text-[10px] font-mono text-neutral-500 group-hover:text-white">
                                {item.symbol}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}

                    {filteredCountries.length === 0 && (
                      <div className="py-8 text-center text-neutral-500 text-xs font-mono">
                        No matching country or currency found.
                      </div>
                    )}
                  </div>

                  {/* Panel Footer */}
                  <div className="p-3 bg-black/60 border-t border-white/5 text-[10px] font-mono text-neutral-400 flex items-center justify-between shrink-0">
                    <span>
                      ACTIVE: <strong className="text-white">{countryConfig.countryName} ({countryConfig.currency})</strong>
                    </span>
                    <span className="text-[9px] text-[#5E0ED7] font-bold">
                      INSTANT LIVE SYNC
                    </span>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
