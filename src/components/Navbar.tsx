import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePageTransition } from './PageTransitionOverlay';

interface NavbarProps {
  onOpenMenu: () => void;
  darkTheme?: boolean;
}

export const navLinks = [
  { label: 'STORY', number: '00', path: '/story' },
  { label: '01 EXPERTISE', number: '01', path: '/expertise' },
  { label: '02 STUDIOS', number: '02', path: '/studios' },
  { label: '03 WORK', number: '03', path: '/work' },
  { label: '04 FEEDBACK', number: '04', path: '/feedback' },
  { label: '05 PRICING', number: '05', path: '/pricing' },
  { label: '06 ABOUT', number: '06', path: '/about' },
  { label: '07 CONTACT', number: '07', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenMenu }) => {
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();

  const handleNavClick = (e: React.MouseEvent, path: string, number: string, label: string) => {
    e.preventDefault();
    navigateWithTransition(path, number, label);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateWithTransition('/', '00', 'HOME');
  };

  return (
    <header className="w-full z-40 px-5 sm:px-8 md:px-12 py-5 bg-black/60 backdrop-blur-xl border-b border-white/10 sticky top-0 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: YOUMATTERS Pure Typography Logo (NO BLUE CIRCLE, COMPLETELY SEPARATE FROM STORY) */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2 group cursor-pointer"
          aria-label="YOUMATTERS Home"
          id="nav-brand-logo"
        >
          <span className="text-base sm:text-lg md:text-xl font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif] group-hover:text-[#5E0ED7] transition-colors duration-300">
            YOUMATTERS
          </span>
        </a>

        {/* Center: Desktop Navigation Links (STORY is its own independent navigation item) */}
        <nav className="hidden xl:flex items-center gap-6 2xl:gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <a
                id={`nav-${link.path.replace('/', '') || 'home'}`}
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path, link.number, link.label)}
                className={`relative text-xs font-extrabold tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer py-1.5 ${
                  isActive
                    ? 'text-[#5E0ED7]'
                    : 'text-white hover:text-[#5E0ED7]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#5E0ED7]"
                    transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Hamburger button with physical weighting */}
        <div className="flex items-center gap-3">
          <button
            id="nav-hamburger-btn"
            onClick={onOpenMenu}
            aria-label="Open Navigation Menu"
            className="w-10 h-10 rounded-full bg-white/[0.04] backdrop-blur-md text-white flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-[#5E0ED7] active:scale-95 shadow-md group border border-white/10 hover:border-[#5E0ED7]"
          >
            <div className="w-4 h-3 flex flex-col justify-between items-center pointer-events-none">
              <span className="w-full h-[1.5px] bg-white transition-all duration-200 group-hover:w-3" />
              <span className="w-full h-[1.5px] bg-white transition-all duration-200" />
              <span className="w-full h-[1.5px] bg-white transition-all duration-200 group-hover:w-3" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
