import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Quote, 
  Sliders, 
  Plus, 
  X, 
  Film,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { 
  getActiveVideoTestimonials, 
  VIDEO_TESTIMONIALS_UPDATE_EVENT, 
  VideoTestimonialItem 
} from '../config/videoTestimonials';
import { VideoTestimonialManagerModal } from './VideoTestimonialManagerModal';

interface VideoTestimonialsProps {
  className?: string;
  badge?: string;
  showManageButton?: boolean;
}

interface VideoTrainCardProps {
  item: VideoTestimonialItem;
  index: number;
  onSelect: (item: VideoTestimonialItem) => void;
}

/**
 * Individual Card moving in the continuous right-to-left marquee train.
 * Designed to not pause on hover, but immediately trigger selection & pause on click/tap.
 */
const VideoTrainCard: React.FC<VideoTrainCardProps> = React.memo(({ item, index, onSelect }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const displayName = item.customerName || 'VERIFIED CLIENT';
  const displayCompany = item.companyName || 'COMMERCIAL PARTNER';
  const displayRole = item.role || 'EXECUTIVE';

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    let isIntersecting = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry ? entry.isIntersecting : false;
        if (isIntersecting && typeof document !== 'undefined' && !document.hidden) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(card);

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else if (isIntersecting) {
        video.play().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      id={`marquee-video-card-${item.id}-${index}`}
      onClick={() => onSelect(item)}
      className="group w-[320px] sm:w-[380px] md:w-[420px] shrink-0 rounded-[28px] sm:rounded-[32px] bg-[#050505]/95 border border-white/10 hover:border-[#5E0ED7] backdrop-blur-2xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between cursor-pointer select-none transition-all duration-300 hover:shadow-[0_25px_60px_rgba(94,14,215,0.25)] active:scale-[0.99]"
    >
      <div className="space-y-4 sm:space-y-5">
        {/* Top Header Row: Metric Badge & Verified Tag */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] sm:text-[11px] font-mono font-black text-[#5E0ED7] uppercase tracking-widest px-3 py-1 rounded-full bg-[#5E0ED7]/10 border border-[#5E0ED7]/30">
            {item.metric || 'VERIFIED IMPACT'}
          </span>
          <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            VERIFIED CLIENT
          </span>
        </div>

        {/* Video Preview Box */}
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-inner group/videoContainer">
          {/* Muted auto-looping teaser video */}
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.poster}
            playsInline
            muted
            autoPlay
            loop
            preload="metadata"
            className="w-full h-full object-cover transition-transform duration-500 group-hover/videoContainer:scale-105"
          />

          {/* Vignette Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none" />

          {/* Prominent Center Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#050505]/85 group-hover:bg-[#5E0ED7] border border-white/20 group-hover:border-[#5E0ED7] text-white flex items-center justify-center transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.8)] group-hover:scale-110">
              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white translate-x-0.5 fill-white" />
            </div>
          </div>

          {/* Bottom Callout Overlay */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono font-black tracking-wider uppercase text-neutral-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
            <span className="text-[#5E0ED7] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7] animate-ping inline-block" />
              WATCH STORY
            </span>
            <span className="text-white/80 group-hover:text-white transition-colors">
              CLICK TO PLAY ↗
            </span>
          </div>
        </div>

        {/* Quote Excerpt */}
        <div className="pt-1">
          <p className="text-xs sm:text-sm font-bold uppercase text-[#E0E0E0] leading-relaxed line-clamp-3 font-['Inter',sans-serif]">
            “{item.quote}”
          </p>
        </div>
      </div>

      {/* Attribution & Organization Footer */}
      <div className="pt-4 mt-4 sm:pt-5 sm:mt-5 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider font-['Inter',sans-serif] truncate">
            — {displayName}
          </h4>
          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-neutral-400 uppercase mt-0.5 truncate">
            <span className="truncate">{displayCompany}</span>
            <span>•</span>
            <span className="text-[#888888] shrink-0">{displayRole}</span>
          </div>
        </div>

        <div className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#5E0ED7]/80 shrink-0 group-hover:border-[#5E0ED7]/50 group-hover:text-white transition-colors">
          <Quote className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
});

interface TheaterPlayerModalProps {
  item: VideoTestimonialItem | null;
  onClose: () => void;
}

/**
 * Modal Theater that opens when a user clicks/taps any video feedback card.
 * Plays the full testimonial with full audio and custom playback controls,
 * with clear and obvious ways to close and resume the continuous carousel.
 */
const TheaterPlayerModal: React.FC<TheaterPlayerModalProps> = React.memo(({ item, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Auto-play when opened
  useEffect(() => {
    if (!item) return;
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {
        // Fallback to muted if browser auto-play with sound is restricted
        video.muted = true;
        setIsMuted(true);
        video.play().catch((err) => console.warn('Playback notice:', err));
      });
    }
  }, [item]);

  // Handle ESC key to dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().then(() => setIsPlaying(true)).catch((e) => console.warn(e));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    setCurrentTime(video.currentTime);
    setProgress((video.currentTime / (video.duration || 1)) * 100);
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) {
      setDuration(video.duration);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const displayName = item.customerName || 'VERIFIED CLIENT';
  const displayCompany = item.companyName || 'COMMERCIAL PARTNER';
  const displayRole = item.role || 'EXECUTIVE';

  return (
    <AnimatePresence>
      <motion.div
        key="theater-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        id="video-theater-overlay"
        className="fixed inset-0 z-[999999] bg-black/92 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto"
      >
        {/* Ambient violet spotlight glow behind modal */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#5E0ED7]/20 rounded-full blur-[160px] pointer-events-none" />

        <motion.div
          key="theater-content"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-[28px] sm:rounded-[36px] bg-[#070707] border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col my-auto z-10"
        >
          {/* Modal Header Bar */}
          <div className="px-5 sm:px-8 py-4 sm:py-5 border-b border-white/10 bg-[#0c0c0c] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7] animate-pulse" />
              <div className="space-y-0.5">
                <span className="text-[10px] sm:text-xs font-mono font-black text-[#5E0ED7] uppercase tracking-widest block">
                  ACTIVE TESTIMONIAL DISPATCH // CAROUSEL PAUSED
                </span>
                <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block">
                  {displayName} — {displayCompany}
                </span>
              </div>
            </div>

            {/* Obvious Close Button */}
            <button
              id="close-theater-video-btn"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-[#5E0ED7] border border-white/15 hover:border-[#5E0ED7] text-white text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-95 shadow-lg shrink-0"
              aria-label="Close video and resume carousel"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">CLOSE & RESUME</span>
            </button>
          </div>

          {/* Large Video Box */}
          <div 
            className="relative aspect-video w-full bg-black cursor-pointer group/videoPlayer overflow-hidden"
            onClick={togglePlay}
          >
            <video
              ref={videoRef}
              src={item.videoUrl}
              poster={item.poster}
              playsInline
              muted={isMuted}
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />

            {/* Play/Pause Overlay indicator */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#5E0ED7] text-white flex items-center justify-center shadow-[0_10px_40px_rgba(94,14,215,0.6)]">
                  <Play className="w-8 h-8 text-white translate-x-0.5 fill-white" />
                </div>
              </div>
            )}

            {/* Controls Bar at Bottom */}
            <div 
              className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black/95 via-black/70 to-transparent flex flex-col gap-2 z-20 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Scrub Progress Bar */}
              <div 
                className="w-full h-2 rounded-full bg-white/20 cursor-pointer overflow-hidden relative group/bar"
                onClick={handleProgressClick}
              >
                <div 
                  className="h-full bg-[#5E0ED7] transition-all duration-100 rounded-full relative"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controls row */}
              <div className="flex items-center justify-between text-xs font-mono font-bold text-neutral-300 pt-1">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="p-1.5 rounded text-white hover:text-[#5E0ED7] transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  </button>
                  <span>
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    className="p-1.5 rounded text-neutral-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4 text-neutral-400" />
                        <span className="text-[10px] hidden sm:inline">MUTED</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-[#5E0ED7]" />
                        <span className="text-[10px] text-white hidden sm:inline">AUDIO ON</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleFullscreen}
                    aria-label="Fullscreen"
                    className="p-1.5 rounded text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Quote & Metadata Details */}
          <div className="p-5 sm:p-8 space-y-6 bg-[#0a0a0a]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/40">
                {item.metric || 'VERIFIED BUSINESS IMPACT'}
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                AUTHENTIC COMMERCIAL PARTNERSHIP
              </span>
            </div>

            <p className="text-sm sm:text-lg md:text-xl font-bold uppercase text-white leading-relaxed font-['Inter',sans-serif]">
              “{item.quote}”
            </p>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm sm:text-base font-black text-white uppercase tracking-wider font-['Inter',sans-serif]">
                  — {displayName}
                </h4>
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-400 uppercase mt-0.5">
                  <span className="text-neutral-300">{displayCompany}</span>
                  <span>•</span>
                  <span className="text-[#888888]">{displayRole}</span>
                </div>
              </div>

              <button
                id="theater-resume-carousel-btn"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#5E0ED7] hover:bg-[#5E0ED7]/90 text-white text-xs font-mono font-bold tracking-wider uppercase shadow-lg shadow-[#5E0ED7]/30 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <span>CLOSE & RESUME MOVEMENT</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
});

export const VideoTestimonials: React.FC<VideoTestimonialsProps> = ({
  className = '',
  badge = 'TESTIMONIALS // VIDEO DISPATCHES',
  showManageButton = true,
}) => {
  const [activeItems, setActiveItems] = useState<VideoTestimonialItem[]>(getActiveVideoTestimonials);
  const [selectedVideo, setSelectedVideo] = useState<VideoTestimonialItem | null>(null);
  const [isManagerOpen, setIsManagerOpen] = useState(false);

  // Sync with global updates from localStorage / event bus
  useEffect(() => {
    const handleUpdate = () => {
      setActiveItems(getActiveVideoTestimonials());
    };
    window.addEventListener(VIDEO_TESTIMONIALS_UPDATE_EVENT, handleUpdate);
    return () => {
      window.removeEventListener(VIDEO_TESTIMONIALS_UPDATE_EVENT, handleUpdate);
    };
  }, []);

  /**
   * The carousel pauses ONLY when a customer clicks/taps a video card,
   * or when the admin opens the manager modal.
   * Crucially, it does NOT pause on hover or automatically between slides.
   */
  const isPaused = Boolean(selectedVideo || isManagerOpen);

  /**
   * Seamless infinite marquee calculation:
   * 1. Build a base sequence of at least 5-6 items.
   * 2. Duplicate it into two exact halves: [baseSequence, baseSequence].
   * 3. Moving from 0% to -50% translateX loops infinitely with ZERO visual jump or gap.
   */
  const { marqueeList, durationSeconds } = useMemo(() => {
    if (activeItems.length === 0) {
      return { marqueeList: [], durationSeconds: 60 };
    }

    let base: VideoTestimonialItem[] = [];
    while (base.length < 5) {
      base = [...base, ...activeItems];
    }

    // Two identical sets create a 100% seamless infinite loop from 0% to -50%
    const combined = [...base, ...base];
    // Speed: ~12-14 seconds per base item creates a slow, steady, readable luxury glide
    const duration = Math.max(50, base.length * 13);

    return {
      marqueeList: combined,
      durationSeconds: duration,
    };
  }, [activeItems]);

  const handleSelectVideo = useCallback((item: VideoTestimonialItem) => {
    // Immediately pause movement and display the selected testimonial
    setSelectedVideo(item);
  }, []);

  const handleCloseVideo = useCallback(() => {
    // Smoothly resume movement
    setSelectedVideo(null);
  }, []);

  return (
    <section 
      id="video-testimonials"
      className={`w-full py-20 sm:py-28 bg-[#000000] border-b border-neutral-900 relative overflow-hidden ${className}`}
    >
      {/* Scoped CSS Keyframe for constant linear right-to-left marquee without pauses */}
      <style>{`
        @keyframes youmattersVideoTrainLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .youmatters-video-train-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation-name: youmattersVideoTrainLeft;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>

      {/* Ambient subtle violet lighting glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#5E0ED7]/[0.06] rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative z-10 w-full mb-12 sm:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                {badge}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono font-bold text-neutral-400 uppercase">
                <span className={`w-1.5 h-1.5 rounded-full ${isPaused ? 'bg-amber-400' : 'bg-[#5E0ED7] animate-pulse'}`} />
                {isPaused ? 'MOTION PAUSED' : 'CONTINUOUS STREAM'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
              REAL VOICES. REAL IMPACT.
            </h2>

            <p className="text-sm sm:text-lg md:text-xl font-bold tracking-tight text-[#B8B8B8] leading-relaxed uppercase">
              Hear directly from the businesses and people who experienced YOUMATTERS.
            </p>
          </div>

          {/* Centralized CMS / Video Feedback Management Triggers */}
          {showManageButton && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => setIsManagerOpen(true)}
                id="manage-video-testimonials-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] hover:bg-[#5E0ED7]/20 border border-white/10 hover:border-[#5E0ED7]/50 text-neutral-300 hover:text-white text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-sm active:scale-95"
              >
                <Sliders className="w-3.5 h-3.5 text-[#5E0ED7]" />
                <span>MANAGE VIDEOS ({activeItems.length})</span>
              </button>

              <button
                onClick={() => setIsManagerOpen(true)}
                id="add-video-feedback-quick-btn"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#5E0ED7] hover:bg-[#5E0ED7]/90 text-white text-xs font-mono font-bold tracking-wider uppercase shadow-md shadow-[#5E0ED7]/25 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ ADD VIDEO</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CONTINUOUS HORIZONTAL MARQUEE TRAIN */}
      {activeItems.length === 0 ? (
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="py-20 text-center space-y-4 border border-dashed border-white/10 rounded-3xl bg-[#050505]/60 backdrop-blur-xl">
            <Film className="w-12 h-12 text-neutral-600 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-sm font-mono font-bold text-white uppercase">
                NO ACTIVE VIDEO TESTIMONIALS PUBLISHED
              </h3>
              <p className="text-xs text-neutral-400 font-sans">
                Open the video manager above to enable or add customer video feedback.
              </p>
            </div>
            <button
              onClick={() => setIsManagerOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#5E0ED7] text-white text-xs font-mono font-bold uppercase"
            >
              OPEN MANAGER
            </button>
          </div>
        </div>
      ) : (
        <div className="relative w-full overflow-hidden select-none">
          {/* Subtle Left & Right Edge Vignette Gradients for Seamless Depth */}
          <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-28 md:w-40 bg-gradient-to-r from-black via-black/85 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-28 md:w-40 bg-gradient-to-l from-black via-black/85 to-transparent z-20 pointer-events-none" />

          {/* Continuous Moving Track Container */}
          <div 
            id="video-testimonials-train-track"
            className="youmatters-video-train-track flex items-stretch gap-5 sm:gap-7 py-4"
            style={{
              animationDuration: `${durationSeconds}s`,
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {marqueeList.map((item, idx) => (
              <VideoTrainCard
                key={`${item.id}-${idx}`}
                item={item}
                index={idx}
                onSelect={handleSelectVideo}
              />
            ))}
          </div>
        </div>
      )}

      {/* Selected Video Theater / Spotlight Modal (Pauses carousel while open, resumes on close) */}
      <TheaterPlayerModal
        item={selectedVideo}
        onClose={handleCloseVideo}
      />

      {/* Centralized Video Testimonials CMS / Manager Modal */}
      <VideoTestimonialManagerModal
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
      />
    </section>
  );
};
