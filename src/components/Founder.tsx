import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Edit3, Check, Upload, Trash2, Move, ZoomIn, ZoomOut, User } from 'lucide-react';
import { IMAGES_CONFIG, STORAGE_KEYS } from '../config/images';
import { useLanguage } from '../context/LanguageContext';

interface FounderProps {
  className?: string;
  showControlsByDefault?: boolean;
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
    return IMAGES_CONFIG.founder.getPhoto();
  });

  const [objectPosition, setObjectPosition] = useState<string>(() => {
    return IMAGES_CONFIG.founder.getPosition();
  });

  const [zoomLevel, setZoomLevel] = useState<number>(() => {
    return IMAGES_CONFIG.founder.getZoom();
  });

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(founderName);
  const [showImageControls, setShowImageControls] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleImageSync = () => {
      setFounderPhoto(IMAGES_CONFIG.founder.getPhoto());
      setObjectPosition(IMAGES_CONFIG.founder.getPosition());
      setZoomLevel(IMAGES_CONFIG.founder.getZoom());
    };
    window.addEventListener('youmatters-image-update', handleImageSync);
    return () => {
      window.removeEventListener('youmatters-image-update', handleImageSync);
    };
  }, []);

  const handleSaveName = () => {
    if (tempName.trim()) {
      const updated = tempName.trim().toUpperCase();
      setFounderName(updated);
      localStorage.setItem(STORAGE_KEYS.FOUNDER_NAME, updated);
    }
    setIsEditingName(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result as string;
        if (result) {
          setFounderPhoto(result);
          IMAGES_CONFIG.founder.setPhoto(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setFounderPhoto(null);
    IMAGES_CONFIG.founder.removePhoto();
  };

  const handlePositionChange = (pos: string) => {
    setObjectPosition(pos);
    IMAGES_CONFIG.founder.setPosition(pos);
  };

  const handleZoomChange = (delta: number) => {
    const newZoom = Math.min(Math.max(1, +(zoomLevel + delta).toFixed(2)), 2.0);
    setZoomLevel(newZoom);
    IMAGES_CONFIG.founder.setZoom(newZoom);
  };

  return (
    <section
      id="founder-section"
      className={`w-full bg-[#000000] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-900 relative overflow-hidden text-white ${className}`}
    >
      {/* Subtle ambient lighting flares (0.03-0.05 opacity) */}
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
          {/* Left Column: Statements, Designation & Editable Credentials (7 cols) */}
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

            {/* Editable Founder Name Controls */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      placeholder="ENTER FOUNDER NAME"
                      className="px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase border border-[#5E0ED7] bg-black text-white outline-none"
                      autoFocus
                    />
                    <button
                      onClick={handleSaveName}
                      className="w-8 h-8 rounded-full bg-[#5E0ED7] text-white flex items-center justify-center hover:bg-[#4e09b5] transition-colors cursor-pointer"
                      title="Save Name"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <span className="text-base sm:text-lg font-black tracking-widest uppercase text-white font-mono">
                      {founderName}
                    </span>
                    <button
                      onClick={() => {
                        setTempName(founderName);
                        setIsEditingName(true);
                      }}
                      className="p-1.5 text-neutral-500 hover:text-[#5E0ED7] transition-colors cursor-pointer"
                      title="Edit Founder Name"
                      aria-label="Edit Founder Name"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-600">
                [EDITABLE FOUNDER FIELD]
              </span>
            </div>
          </div>

          {/* Right Column: High-End Photograph Canvas & Controls (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[32px] sm:rounded-[40px] bg-[#050505]/90 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] p-6 sm:p-8 relative overflow-hidden group">
            {/* Top Bar with Image Management Toggle */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4 z-10">
              <span className="text-[10px] font-mono font-black tracking-widest uppercase text-neutral-500">
                {t.founder.portraitBadge}
              </span>

              <button
                onClick={() => setShowImageControls((prev) => !prev)}
                className="px-3 py-1 rounded-full text-[10px] font-mono font-black tracking-widest uppercase bg-white/[0.04] hover:bg-[#5E0ED7] border border-white/10 text-white transition-colors cursor-pointer"
              >
                {showImageControls ? t.founder.hideControls : t.founder.managePhoto}
              </button>
            </div>

            {/* Main Photograph Frame */}
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-black/80 border border-white/5 flex items-center justify-center">
              {founderPhoto ? (
                <img
                  src={founderPhoto}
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
                  <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-500 group-hover:border-[#5E0ED7] group-hover:text-[#5E0ED7] transition-all">
                    <User className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-mono font-bold tracking-widest uppercase text-white">
                      {t.founder.portraitBadge}
                    </p>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-wider">
                      {t.founder.portraitDesc}
                    </p>
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7] text-[#5E0ED7] text-[10px] font-black tracking-widest uppercase hover:bg-[#5E0ED7] hover:text-white transition-all cursor-pointer"
                  >
                    {t.founder.uploadPhoto}
                  </button>
                </div>
              )}

              {/* Corner Watermark */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[9px] font-mono font-bold text-neutral-400 uppercase pointer-events-none">
                YM // ARCHIVE
              </div>
            </div>

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />

            {/* Interactive Photo Controls Panel (Collapsible / Expandable) */}
            {showImageControls && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-white/10 space-y-3 z-10"
              >
                {/* Upload & Replace & Remove Buttons */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 py-2 px-3 rounded-full bg-white/[0.05] hover:bg-[#5E0ED7] border border-white/10 text-white text-[10px] font-black tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    <span>{founderPhoto ? 'REPLACE' : 'UPLOAD'}</span>
                  </button>

                  {founderPhoto && (
                    <button
                      onClick={handleRemovePhoto}
                      className="py-2 px-3 rounded-full bg-red-950/30 hover:bg-red-900/60 border border-red-800/40 text-red-300 text-[10px] font-black tracking-widest uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>REMOVE</span>
                    </button>
                  )}
                </div>

                {/* Position & Zoom Controls */}
                {founderPhoto && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">POS:</span>
                      {['top', 'center', 'bottom'].map((pos) => (
                        <button
                          key={pos}
                          onClick={() => handlePositionChange(pos)}
                          className={`px-2 py-1 rounded text-[9px] font-mono uppercase transition-colors ${
                            objectPosition === pos
                              ? 'bg-[#5E0ED7] text-white'
                              : 'bg-white/[0.04] text-neutral-400 hover:text-white'
                          }`}
                        >
                          {pos}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-end gap-1.5">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">ZOOM:</span>
                      <button
                        onClick={() => handleZoomChange(-0.1)}
                        className="w-6 h-6 rounded bg-white/[0.04] text-white flex items-center justify-center hover:bg-[#5E0ED7] transition-colors"
                        title="Zoom out"
                      >
                        <ZoomOut className="w-3 h-3" />
                      </button>
                      <span className="text-[9px] font-mono text-neutral-300">{zoomLevel.toFixed(1)}x</span>
                      <button
                        onClick={() => handleZoomChange(0.1)}
                        className="w-6 h-6 rounded bg-white/[0.04] text-white flex items-center justify-center hover:bg-[#5E0ED7] transition-colors"
                        title="Zoom in"
                      >
                        <ZoomIn className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
