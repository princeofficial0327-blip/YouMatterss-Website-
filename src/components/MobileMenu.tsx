import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { useMenu } from '../context/MenuContext';
import { useLanguage } from '../context/LanguageContext';
import { usePageTransition } from './PageTransitionOverlay';
import { LanguageSelector } from './LanguageSelector';
import { CountryCurrencySelector } from './CountryCurrencySelector';
import { LAYERS } from '../utils/layerManager';

interface MobileMenuProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export interface MenuItemConfig {
  label: string;
  number: string;
  path: string;
  subtitle?: string;
  isCta?: boolean;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen: propIsOpen, onClose: propOnClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMenuOpen: contextIsOpen, closeMenu } = useMenu();
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();

  const isVisible = Boolean(propIsOpen ?? contextIsOpen);

  const handleClose = () => {
    if (propOnClose) propOnClose();
    closeMenu();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isVisible) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isVisible]);

  const handleItemClick = (path: string, number: string, label: string) => {
    handleClose();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (navigateWithTransition) {
      navigateWithTransition(path, number, label.replace(' ↗', ''));
    } else {
      navigate(path);
    }
  };

  const handleLogoClick = () => {
    handleClose();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (navigateWithTransition) {
      navigateWithTransition('/', '00', 'HOME');
    } else {
      navigate('/');
    }
  };

  const dynamicMenuItems: MenuItemConfig[] = [
    { label: t.nav.story, number: '', path: '/story', subtitle: 'Why YOUMATTERS exists & our core philosophy' },
    { label: t.nav.expertise, number: '', path: '/expertise', subtitle: 'Branding, Web Dev, Performance & Growth' },
    { label: t.nav.work, number: '', path: '/work', subtitle: 'Built to be seen. Curated portfolio cases' },
    { label: t.nav.feedback, number: '', path: '/feedback', subtitle: 'Client stories, reviews & business impact' },
    { label: t.nav.pricing, number: '', path: '/pricing', subtitle: 'Digital growth & website development packages' },
    { label: t.nav.about, number: '', path: '/about', subtitle: 'Our ethos, no compromise standards & founder' },
    { label: t.nav.contact, number: '', path: '/contact', subtitle: 'Commission new work & partner with us' },
  ];

  if (typeof document === 'undefined') return null;

  const content = (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="full-screen-navigation-menu"
          key="full-screen-menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            zIndex: LAYERS.MODALS_PANELS,
            width: '100vw',
            height: '100vh',
            margin: 0,
            padding: 0,
          }}
          className="fixed inset-0 bg-[#020202]/96 backdrop-blur-3xl text-white flex flex-col justify-between overflow-hidden selection:bg-[#5E0ED7] selection:text-white"
        >
          {/* Ambient Glow Lights */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#5E0ED7]/15 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Sticky Header */}
          <header className="relative z-20 w-full px-5 sm:px-8 md:px-12 py-4 sm:py-5 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md flex items-center justify-between shrink-0">
            <button
              id="menu-brand-btn"
              onClick={handleLogoClick}
              className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
              aria-label="YOUMATTERS Home"
            >
              <span className="text-lg sm:text-xl font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif] group-hover:text-[#5E0ED7] transition-colors">
                YOUMATTERS
              </span>
            </button>

            <div className="flex items-center gap-3 sm:gap-4">
              <span className="hidden md:inline-block text-[11px] font-mono font-bold tracking-widest text-[#777777] uppercase">
                {t.nav.escToClose}
              </span>

              <button
                id="close-navigation-menu-btn"
                onClick={handleClose}
                aria-label="Close navigation menu"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/15 bg-white/[0.06] hover:bg-[#5E0ED7] hover:border-[#5E0ED7] text-white flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg active:scale-95 group focus:outline-none"
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
              </button>
            </div>
          </header>

          {/* Scrollable Navigation Body */}
          <main className="relative z-10 flex-1 w-full overflow-y-auto overflow-x-hidden px-4 sm:px-8 md:px-12 py-6 sm:py-8 overscroll-contain">
            <div className="max-w-4xl mx-auto w-full flex flex-col space-y-3 sm:space-y-4">
              
              {/* Multilingual Access Box inside Menu (Crucial for Mobile/Tablet) */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-mono text-[#888888] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                  <span>{t.nav.preferences}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CountryCurrencySelector compact id="mobile-menu-currency-selector-btn" />
                  <LanguageSelector compact />
                </div>
              </div>

              {/* Direct Access Section Header */}
              <div className="flex items-center justify-between pb-2 border-b border-white/5 pt-2">
                <span className="text-[10px] sm:text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                  {t.common.directAccess}
                </span>
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-[#777777] uppercase">
                  {t.nav.destinations}
                </span>
              </div>

              {/* Nav Items List */}
              {dynamicMenuItems.map((item, idx) => {
                const isActive = location.pathname === item.path && !item.isCta;

                if (item.isCta) {
                  return (
                    <motion.button
                      key={item.label}
                      id="menu-item-work-with-us"
                      onClick={() => handleItemClick(item.path, item.number, item.label)}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.02 * idx, duration: 0.25 }}
                      className="w-full text-left p-4 sm:p-5 rounded-[22px] sm:rounded-[26px] bg-[#5E0ED7] hover:bg-[#4e09b5] text-white border border-[#5E0ED7] shadow-[0_8px_30px_rgba(94,14,215,0.4)] flex items-center justify-between cursor-pointer transition-all duration-200 active:scale-[0.99] group mt-3 sm:mt-4"
                    >
                      <div className="flex items-center gap-3 sm:gap-5">
                        <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                        <div>
                          <h3 className="text-lg sm:text-2xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                            {item.label}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-white/80 font-bold uppercase tracking-wider hidden sm:block mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/20 border border-white/20 flex items-center justify-center text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </motion.button>
                  );
                }

                return (
                  <motion.button
                    key={item.label}
                    id={`menu-item-${item.number}`}
                    onClick={() => handleItemClick(item.path, item.number, item.label)}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.02 * idx, duration: 0.25 }}
                    className={`w-full text-left p-3.5 sm:p-4 md:p-5 rounded-[20px] sm:rounded-[24px] border transition-all duration-200 flex items-center justify-between cursor-pointer group shadow-sm active:scale-[0.99] ${
                      isActive
                        ? 'bg-[#5E0ED7]/25 border-[#5E0ED7] shadow-[0_4px_25px_rgba(94,14,215,0.3)]'
                        : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/10 hover:border-[#5E0ED7]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-5">
                      {item.number ? (
                        <span
                          className={`text-xs sm:text-sm font-mono font-black tracking-widest shrink-0 transition-colors ${
                            isActive ? 'text-white' : 'text-[#5E0ED7]'
                          }`}
                        >
                          {item.number}
                        </span>
                      ) : null}

                      <div>
                        <h3
                          className={`text-base sm:text-xl md:text-2xl font-black tracking-tight uppercase transition-colors font-['Inter',sans-serif] ${
                            isActive
                              ? 'text-white'
                              : 'text-white group-hover:text-[#5E0ED7]'
                          }`}
                        >
                          {item.label}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs text-[#A0A0A0] group-hover:text-[#E0E0E0] font-medium tracking-normal hidden sm:block mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                        isActive
                          ? 'bg-[#5E0ED7] border-[#5E0ED7] text-white'
                          : 'bg-white/[0.04] border-white/10 text-[#777777] group-hover:text-white group-hover:bg-[#5E0ED7] group-hover:border-[#5E0ED7]'
                      }`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </motion.button>
                );
              })}

              {/* Direct Inquiries & Contact Number Card inside Menu */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono mt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#A0A0A0] uppercase tracking-[0.14em] block font-bold">
                      DIRECT INQUIRIES
                    </span>
                    <a
                      href="mailto:hello@youmatterss.com"
                      className="text-white hover:text-[#5E0ED7] transition-colors font-extrabold uppercase tracking-wide text-xs sm:text-sm"
                    >
                      hello@youmatterss.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#A0A0A0] uppercase tracking-[0.14em] block font-bold">
                      CONTACT NUMBER
                    </span>
                    <a
                      href="tel:7042027183"
                      className="text-white hover:text-[#5E0ED7] transition-colors font-extrabold uppercase tracking-wide text-xs sm:text-sm"
                    >
                      7042027183
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* Bottom Luxury Footer Bar */}
          <footer className="relative z-20 w-full px-5 sm:px-8 md:px-12 py-3.5 sm:py-4 border-t border-white/10 bg-[#050505]/90 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-[#777777] uppercase tracking-wider shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
              <span>YOUMATTERS // WHERE LUXURY MEETS PERFORMANCE</span>
            </div>
            <span className="text-white/60">{t.common.confidential}</span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(content, document.body);
};
