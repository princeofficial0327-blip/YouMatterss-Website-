import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePageTransition } from './PageTransitionOverlay';
import { useMenu } from '../context/MenuContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { CountryCurrencySelector } from './CountryCurrencySelector';

interface NavbarProps {
  onOpenMenu?: () => void;
  darkTheme?: boolean;
}

export interface NavLinkItem {
  label: string;
  number: string;
  path: string;
}

export const navLinks: NavLinkItem[] = [
  { label: 'STORY', number: '01', path: '/story' },
  { label: '01 EXPERTISE', number: '02', path: '/expertise' },
  { label: '02 STUDIOS', number: '03', path: '/studios' },
  { label: '03 WORK', number: '04', path: '/work' },
  { label: '04 FEEDBACK', number: '05', path: '/feedback' },
  { label: '05 PRICING', number: '06', path: '/pricing' },
  { label: '06 ABOUT', number: '07', path: '/about' },
  { label: '07 CONTACT', number: '08', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenMenu }) => {
  const location = useLocation();
  const { navigateWithTransition } = usePageTransition();
  const { openMenu } = useMenu();
  const { t } = useLanguage();

  const handleHamburgerClick = () => {
    if (onOpenMenu) {
      onOpenMenu();
    }
    openMenu();
  };

  const dynamicNavLinks = [
    { label: t.nav.story, number: '00', path: '/story' },
    { label: t.nav.expertise, number: '01', path: '/expertise' },
    { label: t.nav.studios, number: '02', path: '/studios' },
    { label: t.nav.work, number: '03', path: '/work' },
    { label: t.nav.feedback, number: '04', path: '/feedback' },
    { label: t.nav.pricing, number: '05', path: '/pricing' },
    { label: t.nav.about, number: '06', path: '/about' },
    { label: t.nav.contact, number: '07', path: '/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, path: string, number: string, label: string) => {
    e.preventDefault();
    navigateWithTransition(path, number, label);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigateWithTransition('/', '00', 'HOME');
  };

  return (
    <header className="w-full z-40 px-4 sm:px-8 md:px-12 py-4 sm:py-5 bg-black/85 backdrop-blur-2xl border-b border-white/10 sticky top-0 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: YOUMATTERS Pure Typography Logo */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2 group cursor-pointer shrink-0"
          aria-label="YOUMATTERS Home"
          id="nav-brand-logo"
        >
          <span className="text-base sm:text-lg md:text-xl font-black tracking-[0.22em] uppercase text-white font-['Inter',sans-serif] group-hover:text-[#5E0ED7] transition-colors duration-300">
            YOUMATTERS
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {dynamicNavLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <a
                id={`nav-${link.path.replace('/', '') || 'home'}`}
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path, link.number, link.label)}
                className={`relative text-xs font-extrabold tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer py-1.5 whitespace-nowrap ${
                  isActive
                    ? 'text-[#5E0ED7]'
                    : 'text-white/90 hover:text-[#5E0ED7]'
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

        {/* Right: Language + Country/Currency + WORK WITH US CTA + Hamburger Button */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Country / Currency Selector (Visible on tablet & desktop) */}
          <div className="hidden md:block">
            <CountryCurrencySelector compact />
          </div>

          {/* Language Selector (Visible on small screens as compact, larger screens as normal) */}
          <div className="hidden sm:block">
            <LanguageSelector compact />
          </div>

          {/* Hamburger button with physical weighting — available on all viewports */}
          <button
            id="nav-hamburger-btn"
            onClick={handleHamburgerClick}
            aria-label="Open Navigation Menu"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/[0.05] hover:bg-[#5E0ED7] backdrop-blur-md text-white flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95 shadow-lg group border border-white/15 hover:border-[#5E0ED7] shrink-0"
          >
            <div className="w-5 h-3.5 flex flex-col justify-between items-center pointer-events-none">
              <span className="w-full h-[2px] bg-white transition-all duration-200 group-hover:w-3" />
              <span className="w-full h-[2px] bg-white transition-all duration-200" />
              <span className="w-full h-[2px] bg-white transition-all duration-200 group-hover:w-3" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
