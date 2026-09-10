import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Upload, 
  Plus, 
  Trash2, 
  Check, 
  Play, 
  RotateCcw, 
  Video, 
  Image as ImageIcon, 
  Sparkles, 
  Eye, 
  EyeOff, 
  Layers, 
  Film,
  ExternalLink
} from 'lucide-react';
import { 
  ServiceVideoItem, 
  getServiceVideos, 
  saveServiceVideos, 
  resetServiceVideosToDefault,
  addServiceVideo,
  updateServiceVideo,
  deleteServiceVideo,
  toggleServiceVideo,
  SERVICE_VIDEOS_UPDATE_EVENT,
  DEFAULT_SERVICE_VIDEOS
} from '../config/servicesVideos';
import { parseVideoSource } from '../utils/videoPlayerHelper';

interface ServiceVideoManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

const SERVICES_LIST = [
  { id: 'branding', number: '01', title: 'BRANDING' },
  { id: 'web-dev', number: '02', title: 'WEBSITE DEVELOPMENT' },
  { id: 'social-media', number: '03', title: 'SOCIAL MEDIA MARKETING' },
  { id: 'performance-marketing', number: '04', title: 'PERFORMANCE MARKETING' },
  { id: 'creative-content', number: '05', title: 'CREATIVE CONTENT' },
  { id: 'digital-growth', number: '06', title: 'AI INTEGRATION & AUTOMATION' },
  { id: 'business-systems', number: '07', title: 'BUSINESS SYSTEMS' },
] as const;

export const ServiceVideoManagerModal: React.FC<ServiceVideoManagerModalProps> = ({
  isOpen,
  onClose,
  initialServiceId = 'branding',
}) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(initialServiceId);
  const [allVideos, setAllVideos] = useState<ServiceVideoItem[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  // Form State
  const [videoTitle, setVideoTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [poster, setPoster] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [duration, setDuration] = useState('03:00');
  const [topicsString, setTopicsString] = useState('');
  const [active, setActive] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const posterFileInputRef = useRef<HTMLInputElement>(null);

  // Synchronize when initialServiceId changes
  useEffect(() => {
    if (initialServiceId) {
      setActiveServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  // Load all videos
  const reloadVideos = () => {
    const list = getServiceVideos();
    setAllVideos(list);
  };

  useEffect(() => {
    if (isOpen) {
      reloadVideos();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleUpdate = () => reloadVideos();
    window.addEventListener(SERVICE_VIDEOS_UPDATE_EVENT, handleUpdate);
    return () => window.removeEventListener(SERVICE_VIDEOS_UPDATE_EVENT, handleUpdate);
  }, []);

  // Filter videos for the current active service
  const serviceVideos = allVideos.filter((v) => v.serviceId === activeServiceId);

  // Select first video when service tab changes
  useEffect(() => {
    if (serviceVideos.length > 0) {
      loadVideoIntoForm(serviceVideos[0]);
    } else {
      resetForm();
    }
  }, [activeServiceId, allVideos.length]);

  const loadVideoIntoForm = (video: ServiceVideoItem) => {
    setSelectedVideoId(video.id);
    setVideoTitle(video.videoTitle || '');
    setVideoUrl(video.videoUrl || '');
    setPoster(video.poster || '');
    setShortDescription(video.shortDescription || '');
    setDuration(video.duration || '03:00');
    setTopicsString((video.topicsCovered || []).join(', '));
    setActive(video.active);
    setErrorMessage(null);
  };

  const resetForm = () => {
    setSelectedVideoId(null);
    const serviceInfo = SERVICES_LIST.find((s) => s.id === activeServiceId);
    setVideoTitle(`${serviceInfo?.title || 'SERVICE'} // EXECUTIVE BRIEFING`);
    setVideoUrl('');
    setPoster('');
    setShortDescription('');
    setDuration('03:00');
    setTopicsString('');
    setActive(true);
    setErrorMessage(null);
  };

  // Upload handlers
  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setErrorMessage('Please select a valid video file (.mp4, .webm, etc.)');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setVideoUrl(reader.result);
        setStatusMessage('Video file loaded successfully into memory.');
        setTimeout(() => setStatusMessage(null), 3000);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read video file.');
    };
    reader.readAsDataURL(file);
  };

  const handlePosterFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file (.jpg, .png, .webp)');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPoster(reader.result);
        setStatusMessage('Poster image loaded successfully.');
        setTimeout(() => setStatusMessage(null), 3000);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read poster image.');
    };
    reader.readAsDataURL(file);
  };

  // Save changes
  const handleSave = () => {
    if (!videoTitle.trim()) {
      setErrorMessage('Please provide a Video Title.');
      return;
    }
    if (!videoUrl.trim()) {
      setErrorMessage('Please provide a Video URL or upload a video file.');
      return;
    }

    const serviceInfo = SERVICES_LIST.find((s) => s.id === activeServiceId);
    const topicsArray = topicsString
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    if (selectedVideoId) {
      // Update existing video
      updateServiceVideo(selectedVideoId, {
        videoTitle: videoTitle.trim(),
        videoUrl: videoUrl.trim(),
        poster: poster.trim(),
        shortDescription: shortDescription.trim(),
        duration: duration.trim(),
        topicsCovered: topicsArray,
        active,
      });
      setStatusMessage('Service video updated successfully!');
    } else {
      // Add new video
      const added = addServiceVideo({
        serviceId: activeServiceId as any,
        serviceNumber: serviceInfo?.number || '01',
        serviceTitle: serviceInfo?.title || 'SERVICE',
        videoTitle: videoTitle.trim(),
        videoUrl: videoUrl.trim(),
        poster: poster.trim(),
        shortDescription: shortDescription.trim(),
        duration: duration.trim(),
        topicsCovered: topicsArray,
        badge: 'OFFICIAL SERVICE BRIEFING',
        active,
      });
      setSelectedVideoId(added.id);
      setStatusMessage('New video briefing created successfully!');
    }

    reloadVideos();
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this video briefing?')) {
      deleteServiceVideo(id);
      reloadVideos();
      setStatusMessage('Video removed.');
      setTimeout(() => setStatusMessage(null), 3000);
    }
  };

  const handleResetDefaults = () => {
    if (confirm('Reset all service videos to the official YOUMATTERS agency defaults?')) {
      resetServiceVideosToDefault();
      reloadVideos();
      setStatusMessage('All service videos reset to agency defaults.');
      setTimeout(() => setStatusMessage(null), 3500);
    }
  };

  if (!isOpen) return null;

  const currentPreviewSource = parseVideoSource(videoUrl);

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl overflow-y-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#080808] border border-white/15 w-full max-w-5xl rounded-2xl sm:rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] relative text-white my-auto overflow-hidden flex flex-col max-h-[94vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#0c0c0c]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
                <span className="text-xs font-mono font-black tracking-[0.25em] text-[#5E0ED7] uppercase">
                  CENTRALIZED VIDEO MANAGEMENT SYSTEM
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white font-['Inter',sans-serif]">
                SERVICE VIDEO SPECIFICATIONS
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-red-500/20 text-neutral-400 hover:text-red-400 border border-white/10 hover:border-red-500/40 text-[11px] font-mono font-bold tracking-wider uppercase transition-colors cursor-pointer"
                title="Reset all videos to initial presets"
              >
                <RotateCcw className="w-3 h-3" />
                <span>RESET PRESETS</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#5E0ED7] flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Close manager"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Status Message Notification */}
          {statusMessage && (
            <div className="bg-[#5E0ED7]/20 border-b border-[#5E0ED7]/40 px-6 py-2.5 flex items-center gap-2 text-xs font-mono font-bold text-white">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Error Message Notification */}
          {errorMessage && (
            <div className="bg-red-500/20 border-b border-red-500/40 px-6 py-2.5 flex items-center gap-2 text-xs font-mono font-bold text-red-300">
              <X className="w-4 h-4 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* 6 Services Navigation Tabs */}
          <div className="flex items-center overflow-x-auto px-4 sm:px-6 py-3 border-b border-white/10 bg-[#050505] gap-2">
            {SERVICES_LIST.map((srv) => {
              const count = allVideos.filter((v) => v.serviceId === srv.id).length;
              const isActive = activeServiceId === srv.id;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setActiveServiceId(srv.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-[#5E0ED7] text-white shadow-[0_4px_15px_rgba(94,14,215,0.4)]'
                      : 'bg-white/[0.03] text-neutral-400 hover:text-white hover:bg-white/[0.07] border border-white/5'
                  }`}
                >
                  <span className="opacity-70">{srv.number}</span>
                  <span>{srv.title}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-neutral-400'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Modal Content: Split View (Videos List & Video Editor Form) */}
          <div className="overflow-y-auto flex-1 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 custom-scrollbar">
            
            {/* Left Column (5 Cols): Video List for this Service */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider">
                  VIDEOS FOR THIS SERVICE ({serviceVideos.length})
                </span>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-[#5E0ED7] hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ADD NEW VIDEO</span>
                </button>
              </div>

              <div className="space-y-3">
                {serviceVideos.map((video, index) => {
                  const isSelected = selectedVideoId === video.id;
                  return (
                    <div
                      key={video.id}
                      onClick={() => loadVideoIntoForm(video)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                        isSelected
                          ? 'bg-[#5E0ED7]/15 border-[#5E0ED7] shadow-[0_4px_20px_rgba(94,14,215,0.2)]'
                          : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-black text-[#5E0ED7]">
                              VIDEO 0{index + 1}
                            </span>
                            <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${video.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-800 text-neutral-400'}`}>
                              {video.active ? 'ACTIVE' : 'DISABLED'}
                            </span>
                          </div>
                          <h4 className="text-sm font-black uppercase text-white leading-snug line-clamp-2">
                            {video.videoTitle}
                          </h4>
                          <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed">
                            {video.shortDescription}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleServiceVideo(video.id);
                              reloadVideos();
                            }}
                            className="text-neutral-400 hover:text-white p-1"
                            title={video.active ? 'Disable video' : 'Enable video'}
                          >
                            {video.active ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4" />}
                          </button>

                          {serviceVideos.length > 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(video.id);
                              }}
                              className="text-neutral-500 hover:text-red-400 p-1"
                              title="Delete video"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Video source snippet */}
                      <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                        <span className="truncate max-w-[180px]">{video.videoUrl}</span>
                        <span>{video.duration || '03:00'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column (7 Cols): Video Editor Form */}
            <div className="lg:col-span-7 space-y-5 bg-[#050505] p-5 sm:p-7 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-sm font-mono font-black uppercase tracking-wider text-white flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#5E0ED7]" />
                  {selectedVideoId ? 'EDIT SERVICE VIDEO' : 'ADD NEW SERVICE VIDEO'}
                </h3>

                <label className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={(e) => setActive(e.target.checked)}
                    className="accent-[#5E0ED7] w-4 h-4"
                  />
                  <span>VIDEO ENABLED</span>
                </label>
              </div>

              {/* Video Title */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider block">
                  VIDEO TITLE
                </label>
                <input
                  type="text"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="e.g. EXECUTIVE OVERVIEW // BRAND IDENTITY & STRATEGY"
                  className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-medium focus:outline-none transition-colors uppercase"
                />
              </div>

              {/* Video URL & File Upload */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider">
                    VIDEO SOURCE URL (OR UPLOAD)
                  </label>
                  <span className="text-[10px] font-mono text-neutral-500">
                    Supports .mp4, webm, YouTube, Vimeo
                  </span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://... or data:video..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono focus:outline-none transition-colors"
                  />

                  {/* Hidden file input */}
                  <input
                    ref={videoFileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleVideoFileUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => videoFileInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#5E0ED7] text-white text-xs font-mono font-black uppercase flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>UPLOAD</span>
                  </button>
                </div>
              </div>

              {/* Poster Image URL & Upload */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider">
                    THUMBNAIL / POSTER IMAGE
                  </label>
                  <span className="text-[10px] font-mono text-neutral-500">
                    Optional preview poster
                  </span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={poster}
                    onChange={(e) => setPoster(e.target.value)}
                    placeholder="https://images.unsplash.com/... or upload"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono focus:outline-none transition-colors"
                  />

                  <input
                    ref={posterFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePosterFileUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => posterFileInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#5E0ED7] text-white text-xs font-mono font-black uppercase flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>UPLOAD</span>
                  </button>
                </div>
              </div>

              {/* Short Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider block">
                  SHORT VIDEO EXPLANATION
                </label>
                <textarea
                  rows={3}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Explain what this service means and what YOUMATTERS provides..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-medium leading-relaxed focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Topics Covered */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider">
                    TOPICS COVERED (COMMA-SEPARATED)
                  </label>
                  <span className="text-[10px] font-mono text-neutral-500">
                    e.g. Brand identity, Positioning, Logo systems
                  </span>
                </div>
                <input
                  type="text"
                  value={topicsString}
                  onChange={(e) => setTopicsString(e.target.value)}
                  placeholder="Brand identity, Positioning, Visual identity, Logo systems..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-medium focus:outline-none transition-colors"
                />
              </div>

              {/* Duration */}
              <div className="w-1/2 space-y-1.5">
                <label className="text-xs font-mono font-black text-neutral-400 uppercase tracking-wider block">
                  DURATION
                </label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="03:00"
                  className="w-full px-4 py-2 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-white text-xs font-mono focus:outline-none"
                />
              </div>

              {/* Live Preview Card */}
              {currentPreviewSource.src && currentPreviewSource.src.trim() !== '' ? (
                <div className="pt-2">
                  <span className="text-[10px] font-mono font-black text-[#5E0ED7] uppercase tracking-wider block mb-2">
                    LIVE VIDEO PLAYER PREVIEW
                  </span>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10 relative">
                    {currentPreviewSource.type === 'html5' ? (
                      <video
                        src={currentPreviewSource.src.trim()}
                        poster={poster && poster.trim() !== '' ? poster.trim() : undefined}
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <iframe
                        src={currentPreviewSource.src.trim()}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      />
                    )}
                  </div>
                </div>
              ) : null}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                {selectedVideoId && (
                  <button
                    type="button"
                    onClick={() => handleDelete(selectedVideoId)}
                    className="text-xs font-mono font-black text-red-400 hover:text-red-300 transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>DELETE THIS VIDEO</span>
                  </button>
                )}

                <div className="ml-auto flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-7 py-3 rounded-full bg-[#5E0ED7] hover:bg-[#4d07b5] text-white text-xs font-mono font-black tracking-widest uppercase transition-all shadow-[0_4px_20px_rgba(94,14,215,0.4)] cursor-pointer flex items-center gap-2 active:scale-95"
                  >
                    <Check className="w-4 h-4" />
                    <span>SAVE VIDEO SPECIFICATIONS</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
