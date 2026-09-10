import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import { IMAGES_CONFIG, STORAGE_KEYS, fetchFounderProfileFromServer } from '../config/images';
import { useLanguage } from '../context/LanguageContext';

interface FounderProps {
  className?: string;
}

export const Founder: React.FC<FounderProps> = ({ className = '' }) => {
  const { t } = useLanguage();
  const [founderName, setFounderName] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(STORAGE_KEYS.FOUNDER_NAME) || 'FOUNDER & CREATIVE STRATEGIST';
    }
    return 'FOUNDER & CREATIVE STRATEGIST';
  });

  const [founderPhoto, setFounderPhoto] = useState<string | null>(() => {
    const p = IMAGES_CONFIG.founder.getPhoto();
    return p && p.trim() !== '' ? p.trim() : null;
  });

  const [objectPosition, setObjectPosition] = useState<string>(() => {
    return IMAGES_CONFIG.founder.getPosition();
  });

  const [zoomLevel, setZoomLevel] = useState<number>(() => {
    return IMAGES_CONFIG.founder.getZoom();
  });

  useEffect(() => {
    // Fetch persistent founder profile from backend
    fetchFounderProfileFromServer().then((founder) => {
      if (founder) {
        if (founder.name) setFounderName(founder.name);
        if (founder.photo && founder.photo.trim() !== '') {
          setFounderPhoto(founder.photo.trim());
        } else {
          setFounderPhoto(null);
        }
        if (founder.objectPosition) setObjectPosition(founder.objectPosition);
        if (founder.zoomLevel) setZoomLevel(founder.zoomLevel);
      }
    });

    const handleImageSync = () => {
      const p = IMAGES_CONFIG.founder.getPhoto();
      setFounderPhoto(p && p.trim() !== '' ? p.trim() : null);
      setObjectPosition(IMAGES_CONFIG.founder.getPosition());
      setZoomLevel(IMAGES_CONFIG.founder.getZoom());
      if (typeof window !== 'undefined') {
        const storedName = localStorage.getItem(STORAGE_KEYS.FOUNDER_NAME);
        if (storedName) setFounderName(storedName);
      }
    };

    window.addEventListener('youmatters-image-update', handleImageSync);
    return () => {
      window.removeEventListener('youmatters-image-update', handleImageSync);
    };
  }, []);

  return (
    <section
      id="founder-section"
      className={`w-full bg-[#000000] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-900 relative overflow-hidden text-white ${className}`}
    >
      {/* Subtle ambient lighting flares */}
      <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-[#5E0ED7]/[0.07] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#2563EB]/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
          <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
            {t.founder.badge}
          </span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase text-white mb-14 sm:mb-20 font-['Inter',sans-serif]">
          {t.founder.title}
        </h2>

        {/* 2-Column Luxury Architectural Glass Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Statements & Designation (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 p-8 sm:p-12 rounded-[32px] sm:rounded-[40px] bg-[#050505]/90 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative">
            <div className="space-y-6">
              {/* Designation Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-4 py-1.5 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7]/40 text-[#5E0ED7] text-xs font-black tracking-widest uppercase">
                  {t.founder.role || 'OWNER / FOUNDER'}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[#B8B8B8] text-xs font-black tracking-widest uppercase">
                  {t.founder.creativeStrategist || 'FOUNDER & CREATIVE STRATEGIST'}
                </span>
              </div>

              {/* Founder Statement */}
              <blockquote className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-snug border-l-2 border-[#5E0ED7] pl-6 font-['Inter',sans-serif]">
                “{t.founder.quote || 'I BUILT YOUMATTERS AROUND ONE SIMPLE BELIEF: GREAT BUSINESSES DESERVE TO BE SEEN, UNDERSTOOD AND REMEMBERED.'}”
              </blockquote>

              {/* Supporting Vision */}
              <p className="text-sm sm:text-base md:text-lg text-[#B8B8B8] font-bold leading-relaxed uppercase tracking-wide">
                {t.founder.vision || 'AT YOUMATTERS, WE ELIMINATE THE DIVISION BETWEEN LUXURY BRANDING AND HIGH-CONVERSION ENGINEERING. EVERY PIXEL, EVERY HEADLINE, AND EVERY PERFORMANCE FUNNEL IS BUILT TO MAKE YOUR BUSINESS DOMINANT.'}
              </p>
            </div>

            {/* Founder Designation Footer */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-base sm:text-lg font-black tracking-widest uppercase text-white font-mono">
                  {founderName}
                </span>
              </div>

              <span className="text-[10px] font-mono tracking-widest uppercase text-[#5E0ED7] font-bold">
                YOUMATTERS EXECUTIVE DIRECTION
              </span>
            </div>
          </div>

          {/* Right Column: High-End Photograph Canvas (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[32px] sm:rounded-[40px] bg-[#050505]/90 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-6 sm:p-8 relative overflow-hidden group">
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4 z-10">
              <span className="text-[10px] font-mono font-black tracking-widest uppercase text-neutral-400">
                {t.founder.portraitBadge}
              </span>
              <span className="text-[10px] font-mono text-[#5E0ED7] font-bold tracking-widest uppercase">
                EXECUTIVE ARCHIVE
              </span>
            </div>

            {/* Main Photograph Frame */}
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-black/80 border border-white/5 flex items-center justify-center">
              {founderPhoto && founderPhoto.trim() !== '' ? (
                <img
                  src={founderPhoto.trim()}
                  alt={founderName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300"
                  style={{
                    objectPosition: objectPosition,
                    transform: `scale(${zoomLevel})`,
                  }}
                />
              ) : (
                /* High-End Dark Luxury Architectural Placeholder Frame */
                <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-500">
                    <User className="w-8 h-8 text-[#5E0ED7]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-mono font-bold tracking-widest uppercase text-white">
                      {founderName}
                    </p>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-wider">
                      {t.founder.creativeStrategist || 'FOUNDER & CREATIVE STRATEGIST'}
                    </p>
                  </div>
                </div>
              )}

              {/* Corner Watermark */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] font-mono font-bold text-neutral-400 uppercase pointer-events-none">
                YM // ARCHIVE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
