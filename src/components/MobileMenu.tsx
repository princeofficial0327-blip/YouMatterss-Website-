import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { usePageTransition } from './PageTransitionOverlay';
import { navLinks } from './Navbar';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();

  // Prevent background scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (path: string, number: string, label: string) => {
    onClose();
    setTimeout(() => {
      navigateWithTransition(path, number, label);
    }, 180);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu-overlay"
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col justify-between p-6 sm:p-10 md:p-12 overflow-y-auto"
        >
          {/* Subtle Blue/Purple Ambient Light */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(94,14,215,0.18)_0%,rgba(37,99,235,0.05)_50%,transparent_75%)] pointer-events-none" />

          {/* Top Bar: Brand + Close Button */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-base sm:text-lg font-black tracking-[0.25em] uppercase font-['Inter',sans-serif] text-white">
              YOUMATTERS
            </span>

            <button
              id="close-mobile-menu-btn"
              onClick={onClose}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md flex items-center justify-center text-white hover:bg-[#5E0ED7] hover:border-[#5E0ED7] transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links with Staggered Heavy Animations */}
          <nav className="relative z-10 my-auto py-8 flex flex-col space-y-3 sm:space-y-4">
            {navLinks.map((link, idx) => {
              const isActive = location.pathname === link.path;
              return (
                <motion.button
                  key={link.path}
                  id={`mobile-nav-${link.path.replace('/', '') || 'home'}`}
                  onClick={() => handleLinkClick(link.path, link.number, link.label)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35, ease: 'easeOut' }}
                  className="flex items-baseline justify-between text-left group cursor-pointer py-2.5 px-4 rounded-[20px] hover:bg-white/[0.035] transition-all border-b border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-black text-[#5E0ED7]">
                      {link.number}
                    </span>
                    <span
                      className={`text-2xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase transition-colors ${
                        isActive ? 'text-[#5E0ED7]' : 'text-white group-hover:text-[#5E0ED7]'
                      }`}
                    >
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                      isActive ? 'text-[#5E0ED7]' : 'text-neutral-500 group-hover:text-[#5E0ED7]'
                    }`}
                  />
                </motion.button>
              );
            })}
          </nav>

          {/* Bottom Bar: Work With Us CTA + Company Philosophy */}
          <div className="relative z-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <button
              id="mobile-work-with-us-btn"
              onClick={() => handleLinkClick('/contact', '07', 'CONTACT')}
              className="inline-flex items-center gap-2 text-base sm:text-lg font-black tracking-widest uppercase text-[#5E0ED7] hover:text-white transition-colors cursor-pointer group"
            >
              <span>WORK WITH US</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            <div className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#B8B8B8]">
              CREATIVE. DIGITAL. PERFORMANCE.
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
