import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  ArrowUpRight, 
  X, 
  Check, 
  Clock, 
  Sliders, 
  Film,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';
import { ServiceItem } from '../types';
import { 
  ServiceVideoItem, 
  getVideosForService, 
  SERVICE_VIDEOS_UPDATE_EVENT 
} from '../config/servicesVideos';
import { parseVideoSource } from '../utils/videoPlayerHelper';
import { usePageTransition } from './PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';

interface ServiceVideoModalProps {
  service: ServiceItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenManager?: (serviceId: string) => void;
}

export const ServiceVideoModal: React.FC<ServiceVideoModalProps> = ({
  service,
  isOpen,
  onClose,
  onOpenManager,
}) => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [serviceVideos, setServiceVideos] = useState<ServiceVideoItem[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  // Player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load videos for this service
  useEffect(() => {
    if (!service) return;

    const loadVideos = () => {
      const videos = getVideosForService(service.id);
      setServiceVideos(videos);
      const active = videos.find((v) => v.active) || videos[0];
      if (active) {
        setSelectedVideoId(active.id);
      }
    };

    loadVideos();

    const handleUpdate = () => {
      loadVideos();
    };

    window.addEventListener(SERVICE_VIDEOS_UPDATE_EVENT, handleUpdate);
    return () => {
      window.removeEventListener(SERVICE_VIDEOS_UPDATE_EVENT, handleUpdate);
    };
  }, [service]);

  const currentVideo = serviceVideos.find((v) => v.id === selectedVideoId) || serviceVideos[0];

  // Pause and reset playback when modal closes or video changes
  useEffect(() => {
    if (!isOpen) {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      setIsPlaying(false);
      setHasStarted(false);
      setCurrentTime(0);
    }
  }, [isOpen, selectedVideoId]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Video time update listener
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (!duration && videoRef.current.duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setHasStarted(true);
      }).catch((err) => {
        console.warn('Playback prevented:', err);
      });
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen().catch((err) => console.warn(err));
      }
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Auto-hide controls when playing
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    }
  };

  if (!isOpen || !service) return null;

  const parsedSource = currentVideo ? parseVideoSource(currentVideo.videoUrl) : { type: 'html5' as const, src: '' };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/90 backdrop-blur-2xl overflow-y-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#050505] border border-white/15 w-full max-w-5xl rounded-2xl sm:rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] relative text-white my-auto overflow-hidden flex flex-col max-h-[94vh]"
        >
          {/* Ambient Glow Background Accent */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#5E0ED7]/15 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

          {/* ========================================================================= */}
          {/* MODAL TOP BAR */}
          {/* ========================================================================= */}
          <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 border-b border-white/10 bg-[#080808]/80 backdrop-blur-md">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-xs sm:text-sm font-mono font-black text-[#5E0ED7] tracking-widest px-2.5 py-1 rounded-md bg-[#5E0ED7]/10 border border-[#5E0ED7]/25">
                {service.number} // {service.title}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono text-neutral-400 uppercase tracking-wider font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                OFFICIAL SERVICE PRESENTATION
              </span>
            </div>

            <div className="flex items-center gap-3">
              {onOpenManager && (
                <button
                  type="button"
                  onClick={() => onOpenManager(service.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#5E0ED7]/20 border border-white/15 hover:border-[#5E0ED7] text-neutral-300 hover:text-white text-[11px] font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
                  title="Edit or replace this service video"
                >
                  <Sliders className="w-3.5 h-3.5 text-[#5E0ED7]" />
                  <span className="hidden sm:inline">EDIT VIDEO</span>
                </button>
              )}

              {/* PROMINENT CLOSE ↗ BUTTON */}
              <button
                type="button"
                onClick={onClose}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#5E0ED7] border border-white/20 hover:border-[#5E0ED7] text-white text-xs font-black tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.6)] active:scale-95"
                aria-label="Close video presentation"
              >
                <span>CLOSE</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SCROLLABLE BODY (VIDEO + EXPLANATION + DELIVERABLES) */}
          {/* ========================================================================= */}
          <div className="relative z-10 overflow-y-auto flex-1 p-5 sm:p-8 md:p-10 space-y-8 custom-scrollbar">
            
            {/* If there are multiple videos for this service, allow switching */}
            {serviceVideos.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-[10px] font-mono font-black text-neutral-400 uppercase tracking-widest shrink-0">
                  AVAILABLE BRIEFINGS:
                </span>
                {serviceVideos.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVideoId(v.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                      selectedVideoId === v.id
                        ? 'bg-[#5E0ED7] text-white border border-[#5E0ED7]'
                        : 'bg-white/[0.04] text-neutral-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {idx + 1}. {v.videoTitle || `VIDEO ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}

            {/* ===================================================================== */}
            {/* 1. CINEMATIC VIDEO PLAYER STAGE */}
            {/* ===================================================================== */}
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-[0_15px_45px_rgba(0,0,0,0.9)] group/player select-none"
            >
              {/* Backlight reflection */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#5E0ED7]/20 via-blue-600/10 to-[#5E0ED7]/20 blur-xl opacity-60 pointer-events-none -z-10" />

              {parsedSource.type === 'html5' ? (
                <>
                  <video
                    ref={videoRef}
                    src={parsedSource.src}
                    poster={currentVideo?.poster}
                    playsInline
                    preload="metadata"
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={togglePlay}
                  />

                  {/* Poster / Play Overlay when not playing */}
                  {(!hasStarted || !isPlaying) && (
                    <div 
                      onClick={togglePlay}
                      className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center cursor-pointer transition-opacity duration-300"
                    >
                      {/* Big Luxury Play Button */}
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-[#5E0ED7] hover:bg-[#4d07b5] text-white flex items-center justify-center shadow-[0_10px_35px_rgba(94,14,215,0.7)] transition-all border border-white/20"
                      >
                        <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-white translate-x-0.5" />
                      </motion.div>

                      <span className="mt-4 text-xs sm:text-sm font-mono font-black uppercase tracking-[0.25em] text-white drop-shadow-md">
                        PLAY SERVICE BRIEFING // {currentVideo?.duration || '03:00'}
                      </span>
                    </div>
                  )}

                  {/* Sleek Custom Controls Bar */}
                  <div 
                    className={`absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black/95 via-black/70 to-transparent transition-opacity duration-300 flex flex-col gap-2 ${
                      showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    {/* Scrub Timeline */}
                    <div className="w-full flex items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={duration || 100}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#5E0ED7]"
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono font-bold text-neutral-300">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={togglePlay}
                          className="hover:text-white p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
                          aria-label={isPlaying ? 'Pause' : 'Play'}
                        >
                          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                        </button>

                        <button
                          type="button"
                          onClick={toggleMute}
                          className="hover:text-white p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </button>

                        <span className="text-[11px] text-neutral-400 tabular-nums">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden sm:inline text-[10px] uppercase text-[#5E0ED7] font-black tracking-widest">
                          YOUMATTERS 4K MASTER
                        </span>
                        <button
                          type="button"
                          onClick={handleFullscreen}
                          className="hover:text-white p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
                          aria-label="Toggle fullscreen"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                /* YouTube or Vimeo Embed */
                <iframe
                  src={parsedSource.src}
                  title={currentVideo?.videoTitle || service.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {/* ===================================================================== */}
            {/* 2. VIDEO EXPLANATION & VALUE PROPOSITION */}
            {/* ===================================================================== */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                  <span className="text-[11px] font-mono font-black uppercase tracking-[0.25em] text-[#5E0ED7]">
                    {currentVideo?.badge || 'OFFICIAL SERVICE BRIEFING'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight uppercase text-white font-['Inter',sans-serif]">
                  {currentVideo?.videoTitle || service.title}
                </h2>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-medium">
                  {currentVideo?.shortDescription || service.description}
                </p>
              </div>

              {/* =================================================================== */}
              {/* 3. KEY TOPICS EXPLAINED IN THIS VIDEO (SPECIFIC TOPICS FROM PROMPT) */}
              {/* =================================================================== */}
              {currentVideo?.topicsCovered && currentVideo.topicsCovered.length > 0 && (
                <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase tracking-[0.2em]">
                      KEY TOPICS COVERED IN THIS BRIEFING
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase">
                      {currentVideo.topicsCovered.length} CORE DOMAINS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
                    {currentVideo.topicsCovered.map((topic, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#080808] border border-white/10 text-xs font-bold uppercase tracking-wider text-neutral-200"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7] shrink-0" />
                        <span className="truncate">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* =================================================================== */}
              {/* 4. DELIVERABLES & DETAILED SPECIFICATIONS (PRESERVES EXISTING CONTENT) */}
              {/* =================================================================== */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#5E0ED7]" />
                    <h3 className="text-xs sm:text-sm font-mono font-black tracking-widest text-white uppercase">
                      {t.expertise.deliverablesLabel || 'ARCHITECTURE & DELIVERABLES'}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase">
                    YOUMATTERS COMMERCIAL STANDARDS
                  </span>
                </div>

                <div className="space-y-2.5">
                  {service.deliverables.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#080808] border border-white/10 hover:border-white/20 transition-colors"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] mt-0.5 shrink-0 border border-[#5E0ED7]/30">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs sm:text-sm text-[#CCCCCC] font-bold uppercase tracking-wide">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ===================================================================== */}
            {/* 5. TIMELINE & BOTTOM ACTION BAR */}
            {/* ===================================================================== */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-400 uppercase">
                <Clock className="w-4 h-4 text-[#5E0ED7]" />
                <span>
                  {t.expertise.timelineLabel || 'DEPLOYMENT TIMELINE'}: <strong className="text-white">{service.timeline}</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigateWithTransition('/contact', '08', t.nav.contact);
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#5E0ED7] hover:bg-[#4d07b5] text-white text-xs font-black tracking-[0.25em] uppercase border border-[#5E0ED7] flex items-center justify-center gap-2 shadow-[0_8px_25px_rgba(94,14,215,0.45)] transition-all cursor-pointer active:scale-95"
                >
                  <span>{t.expertise.workWithUs || 'INQUIRE THIS SERVICE'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-mono font-black tracking-widest uppercase border border-white/15 transition-all cursor-pointer"
                >
                  CLOSE ↗
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
