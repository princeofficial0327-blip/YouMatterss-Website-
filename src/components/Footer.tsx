import React, { useState, useEffect } from 'react';
import { ArrowUp, Instagram, Facebook, Linkedin } from 'lucide-react';
import { usePageTransition } from './PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { getSocialConfig, SOCIAL_UPDATE_EVENT, SocialLinksConfig } from '../config/socials';

export const Footer: React.FC = () => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();
  const [socials, setSocials] = useState<SocialLinksConfig>(() => getSocialConfig());

  useEffect(() => {
    const handleSocialUpdate = () => {
      setSocials(getSocialConfig());
    };

    window.addEventListener(SOCIAL_UPDATE_EVENT, handleSocialUpdate);
    window.addEventListener('storage', handleSocialUpdate);

    return () => {
      window.removeEventListener(SOCIAL_UPDATE_EVENT, handleSocialUpdate);
      window.removeEventListener('storage', handleSocialUpdate);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent, path: string, number: string, label: string) => {
    e.preventDefault();
    navigateWithTransition(path, number, label);
  };

  const dynamicFooterLinks = [
    { label: t.nav.story, number: '01', path: '/story' },
    { label: t.nav.expertise, number: '02', path: '/expertise' },
    { label: t.nav.work, number: '04', path: '/work' },
    { label: t.nav.feedback, number: '05', path: '/feedback' },
    { label: t.nav.pricing, number: '06', path: '/pricing' },
    { label: t.nav.about, number: '07', path: '/about' },
    { label: t.nav.contact, number: '08', path: '/contact' },
  ];

  return (
    <footer className="w-full bg-[#000000] text-white pt-20 pb-12 px-5 sm:px-8 md:px-12 border-t border-neutral-900 relative z-20">
      {/* Subtle purple ambient glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#5E0ED7]/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Top Row: Brand Statement + Direct Inquiries & Contact + Back to Top */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-neutral-900">
          <div className="space-y-3">
            <span className="text-2xl sm:text-4xl font-black tracking-[0.25em] uppercase text-white font-['Inter',sans-serif] block">
              YOUMATTERS
            </span>
            <p className="text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#5E0ED7]">
              CREATIVE. DIGITAL. PERFORMANCE.
            </p>
          </div>

          {/* Direct Inquiries & Contact Number */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-xs text-[#888888] uppercase tracking-[0.12em] block font-bold">
                DIRECT INQUIRIES
              </span>
              <a
                href="mailto:hello@youmatterss.com"
                className="text-white hover:text-[#5E0ED7] transition-colors font-medium lowercase tracking-normal text-sm sm:text-base block"
              >
                hello@youmatterss.com
              </a>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-[#888888] uppercase tracking-[0.12em] block font-bold">
                CONTACT NUMBER
              </span>
              <a
                href="tel:7042027183"
                className="text-white hover:text-[#5E0ED7] transition-colors font-medium text-sm sm:text-base block"
              >
                7042027183
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start lg:self-auto">
            <div className="flex items-center gap-2">
              <LanguageSelector compact />
            </div>

            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              className="flex items-center gap-3 text-xs font-bold tracking-[0.12em] uppercase text-[#B8B8B8] hover:text-white transition-colors cursor-pointer group"
            >
              <span>{t.common.backToTop}</span>
              <div className="w-9 h-9 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center group-hover:border-[#5E0ED7] group-hover:bg-[#5E0ED7] group-hover:text-white transition-all">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>

        {/* Middle Row: Navigation Links & Social Channels */}
        <div className="py-12 flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-neutral-900">
          {/* Navigation Items */}
          <nav className="flex flex-wrap gap-x-6 sm:gap-x-8 gap-y-3">
            {dynamicFooterLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path, link.number, link.label)}
                className="text-xs sm:text-[13px] font-bold tracking-[0.12em] uppercase text-[#CCCCCC] hover:text-[#5E0ED7] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons & Dynamic Outbound Channels */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={socials.instagram.ariaLabel || 'Instagram'}
              title={`${socials.instagram.name}: ${socials.instagram.handle}`}
              className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#B8B8B8] hover:text-white transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center group-hover:border-[#5E0ED7] group-hover:bg-[#5E0ED7]/20">
                <Instagram className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">INSTAGRAM</span>
            </a>
            <a
              href={socials.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={socials.facebook.ariaLabel || 'Facebook'}
              title={`${socials.facebook.name}: ${socials.facebook.handle}`}
              className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#B8B8B8] hover:text-white transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center group-hover:border-[#5E0ED7] group-hover:bg-[#5E0ED7]/20">
                <Facebook className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">FACEBOOK</span>
            </a>
            <a
              href={socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={socials.linkedin.ariaLabel || 'LinkedIn'}
              title={`${socials.linkedin.name}: ${socials.linkedin.handle}`}
              className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#B8B8B8] hover:text-white transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-[#080808] border border-neutral-800 flex items-center justify-center group-hover:border-[#5E0ED7] group-hover:bg-[#5E0ED7]/20">
                <Linkedin className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">LINKEDIN</span>
            </a>
          </div>
        </div>

        {/* Bottom Row: Legal & Brand Punchline */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold tracking-[0.14em] text-[#888888] uppercase">
          <div className="flex items-center gap-3">
            <p>© 2026 YOUMATTERS. ALL RIGHTS RESERVED.</p>
            <span className="text-neutral-700">•</span>
            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors tracking-wider px-2 py-0.5 rounded bg-neutral-950 border border-neutral-800 hover:border-neutral-700"
              title="Owner CMS Portal"
            >
              OWNER PORTAL
            </a>
          </div>
          <p className="text-[#CCCCCC]">WHERE LUXURY MEETS PERFORMANCE</p>
        </div>
      </div>
    </footer>
  );
};
