import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

interface CountryCurrencySelectorProps {
  compact?: boolean;
  className?: string;
}

export const CountryCurrencySelector: React.FC<CountryCurrencySelectorProps> = ({
  compact = false,
  className = '',
}) => {
  const { selectedCountry, countryConfig, setCountry, availableCountries } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
      <button
        id="country-currency-selector-btn"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select Country and Currency"
        className={`flex items-center gap-2 rounded-full border transition-all duration-200 cursor-pointer text-white focus:outline-none ${
          isOpen
            ? 'bg-[#5E0ED7]/30 border-[#5E0ED7] shadow-[0_0_20px_rgba(94,14,215,0.4)]'
            : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/25'
        } ${compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs font-bold'}`}
      >
        <span className="text-sm">{countryConfig.flag}</span>
        <span className="font-mono tracking-wider font-bold">
          {countryConfig.currency} {countryConfig.symbol}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-[#777777] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-white' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#080808]/95 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] py-2 z-[9999] overflow-hidden"
          >
            <div className="px-3.5 py-1.5 border-b border-white/10 mb-1 flex items-center justify-between">
              <span className="text-[10px] font-mono font-black tracking-widest text-[#777777] uppercase">
                COUNTRY & CURRENCY
              </span>
              <span className="text-[9px] font-mono text-[#5E0ED7] font-bold">
                AUTO DETECTED
              </span>
            </div>

            <div className="max-h-72 overflow-y-auto overscroll-contain py-1">
              {availableCountries.map((item) => {
                const isActive = item.countryCode === selectedCountry;
                return (
                  <button
                    key={item.countryCode}
                    id={`country-opt-${item.countryCode}`}
                    type="button"
                    onClick={() => {
                      setCountry(item.countryCode);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center justify-between text-xs transition-colors cursor-pointer group ${
                      isActive
                        ? 'bg-[#5E0ED7]/25 text-white font-bold'
                        : 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{item.flag}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-white">{item.countryName}</span>
                          {item.countryCode === 'IN' && (
                            <span className="text-[8px] font-mono px-1 py-0.2 bg-[#5E0ED7]/40 text-[#B8B8B8] rounded border border-[#5E0ED7]/60">
                              BASE
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-mono text-[#777777]">
                          {item.currency} ({item.symbol})
                        </span>
                      </div>
                    </div>

                    {isActive && <Check className="w-3.5 h-3.5 text-[#5E0ED7]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
