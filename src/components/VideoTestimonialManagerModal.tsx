import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Trash2,
  Edit2,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  Upload,
  Check,
  RotateCcw,
  Sparkles,
  Link,
  Film,
  Image as ImageIcon,
  AlertCircle,
  Play,
} from 'lucide-react';
import {
  VideoTestimonialItem,
  getVideoTestimonials,
  saveVideoTestimonials,
  addVideoTestimonial,
  updateVideoTestimonial,
  deleteVideoTestimonial,
  toggleVideoTestimonialActive,
  moveVideoTestimonial,
  resetVideoTestimonials,
} from '../config/videoTestimonials';
import { DEFAULT_MEDIA } from '../config/images';

interface VideoTestimonialManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoTestimonialManagerModal: React.FC<VideoTestimonialManagerModalProps> = React.memo(({
  isOpen,
  onClose,
}) => {
  const [testimonials, setTestimonials] = useState<VideoTestimonialItem[]>(getVideoTestimonials);
  const [activeTab, setActiveTab] = useState<'list' | 'add' | 'edit'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [quote, setQuote] = useState('');
  const [metric, setMetric] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [poster, setPoster] = useState('');
  const [active, setActive] = useState(true);

  // Video input mode: 'url' | 'upload'
  const [videoSourceMode, setVideoSourceMode] = useState<'url' | 'upload'>('url');
  // Poster input mode: 'url' | 'upload'
  const [posterSourceMode, setPosterSourceMode] = useState<'url' | 'upload'>('url');

  // Drag & drop highlight state
  const [videoDragOver, setVideoDragOver] = useState(false);
  const [posterDragOver, setPosterDragOver] = useState(false);

  // Feedback states
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const posterFileInputRef = useRef<HTMLInputElement>(null);

  // Sync testimonials list
  const refreshList = () => {
    setTestimonials(getVideoTestimonials());
  };

  const resetForm = () => {
    setCustomerName('');
    setCompanyName('');
    setRole('');
    setQuote('');
    setMetric('');
    setVideoUrl(DEFAULT_MEDIA.heroVideo);
    setPoster('');
    setActive(true);
    setFormErrors({});
    setEditingId(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setActiveTab('add');
  };

  const handleOpenEdit = (item: VideoTestimonialItem) => {
    setEditingId(item.id);
    setCustomerName(item.customerName);
    setCompanyName(item.companyName);
    setRole(item.role);
    setQuote(item.quote);
    setMetric(item.metric || '');
    setVideoUrl(item.videoUrl);
    setPoster(item.poster || '');
    setActive(item.active !== false);
    setFormErrors({});
    setActiveTab('edit');
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!customerName.trim()) {
      errors.customerName = "Customer's name is required";
    }
    if (!companyName.trim()) {
      errors.companyName = 'Company/Business name is required';
    }
    if (!role.trim()) {
      errors.role = 'Designation/Role is required';
    }
    if (!quote.trim()) {
      errors.quote = 'Short testimonial/description is required';
    }
    if (!videoUrl.trim()) {
      errors.videoUrl = 'Video URL or file upload is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (activeTab === 'add') {
      addVideoTestimonial({
        customerName: customerName.trim(),
        companyName: companyName.trim(),
        role: role.trim(),
        quote: quote.trim(),
        metric: metric.trim() || 'VERIFIED CLIENT',
        videoUrl: videoUrl.trim(),
        poster: poster.trim(),
        active,
      });
      setStatusMessage('New video testimonial added successfully!');
    } else if (activeTab === 'edit' && editingId) {
      updateVideoTestimonial(editingId, {
        customerName: customerName.trim(),
        companyName: companyName.trim(),
        role: role.trim(),
        quote: quote.trim(),
        metric: metric.trim() || 'VERIFIED CLIENT',
        videoUrl: videoUrl.trim(),
        poster: poster.trim(),
        active,
      });
      setStatusMessage('Testimonial updated successfully!');
    }

    refreshList();
    setTimeout(() => {
      setStatusMessage(null);
      setActiveTab('list');
      resetForm();
    }, 900);
  };

  // Video file upload handler
  const handleVideoFileUpload = (file: File) => {
    if (!file.type.startsWith('video/')) {
      setFormErrors((prev) => ({ ...prev, videoUrl: 'Selected file must be a video (.mp4, .webm, etc.)' }));
      return;
    }

    // Read file via FileReader
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setVideoUrl(reader.result);
        setFormErrors((prev) => {
          const updated = { ...prev };
          delete updated.videoUrl;
          return updated;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  // Poster file upload handler
  const handlePosterFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setFormErrors((prev) => ({ ...prev, poster: 'Selected file must be an image (.jpg, .png, etc.)' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPoster(reader.result);
        setFormErrors((prev) => {
          const updated = { ...prev };
          delete updated.poster;
          return updated;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleToggleActive = (id: string) => {
    toggleVideoTestimonialActive(id);
    refreshList();
  };

  const handleMove = (index: number, dir: 'up' | 'down') => {
    moveVideoTestimonial(index, dir);
    refreshList();
  };

  const handleDeleteConfirm = (id: string) => {
    deleteVideoTestimonial(id);
    setDeletingId(null);
    refreshList();
    setStatusMessage('Testimonial deleted from collection');
    setTimeout(() => setStatusMessage(null), 1500);
  };

  const handleResetDefaults = () => {
    resetVideoTestimonials();
    refreshList();
    setStatusMessage('Reset to factory default video testimonials');
    setTimeout(() => setStatusMessage(null), 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-xl"
      />

      {/* Dialog Body */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-4xl bg-[#080808] border border-white/15 rounded-[32px] sm:rounded-[36px] p-6 sm:p-9 shadow-[0_30px_100px_rgba(0,0,0,0.95)] max-h-[90vh] flex flex-col text-white"
        onClick={(e) => e.stopPropagation()}
        id="video-testimonials-manager-modal"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/10 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
              <h2 className="text-sm sm:text-base md:text-lg font-black uppercase tracking-wider text-white font-['Inter',sans-serif]">
                CENTRALIZED VIDEO TESTIMONIALS MANAGER
              </h2>
            </div>
            <p className="text-xs text-neutral-400 font-medium">
              Add unlimited customer video testimonials. Updates apply dynamically across the entire website.
            </p>
          </div>

          <button
            onClick={onClose}
            id="close-video-manager-modal-btn"
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-between gap-3 pt-4 pb-2 shrink-0 border-b border-white/5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === 'list'
                  ? 'bg-[#5E0ED7] text-white shadow-md shadow-[#5E0ED7]/25'
                  : 'bg-white/[0.03] text-neutral-400 hover:text-white hover:bg-white/[0.07]'
              }`}
            >
              ALL TESTIMONIALS ({testimonials.length})
            </button>

            <button
              onClick={handleOpenAdd}
              id="add-new-video-feedback-tab-btn"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === 'add'
                  ? 'bg-[#5E0ED7] text-white shadow-md shadow-[#5E0ED7]/25'
                  : 'bg-white/[0.03] text-neutral-400 hover:text-white hover:bg-white/[0.07]'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ ADD NEW VIDEO</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-[#5E0ED7] font-bold uppercase hidden sm:inline-block">
            {testimonials.filter((t) => t.active !== false).length} ACTIVE ON SITE
          </span>
        </div>

        {/* Inline Notification Banner */}
        <AnimatePresence>
          {statusMessage && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center gap-2 text-xs font-mono text-emerald-300 uppercase tracking-wide shrink-0"
            >
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{statusMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto py-5 space-y-6 pr-1 overscroll-contain">
          {/* ========================================================================= */}
          {/* TAB 1: ALL TESTIMONIALS LIST VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'list' && (
            <div className="space-y-4">
              {testimonials.length === 0 ? (
                <div className="py-16 text-center space-y-4 border border-dashed border-white/10 rounded-2xl">
                  <Film className="w-10 h-10 text-neutral-600 mx-auto" />
                  <p className="text-sm font-bold text-neutral-400 uppercase">
                    No video testimonials yet in the collection.
                  </p>
                  <button
                    onClick={handleOpenAdd}
                    className="px-5 py-2.5 rounded-xl bg-[#5E0ED7] text-white text-xs font-mono font-bold uppercase"
                  >
                    + ADD YOUR FIRST VIDEO FEEDBACK
                  </button>
                </div>
              ) : (
                testimonials.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                      item.active !== false
                        ? 'bg-white/[0.03] border-white/10 hover:border-[#5E0ED7]/40'
                        : 'bg-black/40 border-neutral-800 opacity-60'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Left: Video Preview Thumbnail & Metadata */}
                      <div className="flex items-start gap-4">
                        {/* Mini video frame */}
                        <div className="w-24 sm:w-28 aspect-video rounded-xl bg-black border border-white/10 overflow-hidden relative shrink-0">
                          {item.videoUrl && item.videoUrl.trim() !== '' ? (
                            <video
                              src={item.videoUrl.trim()}
                              poster={item.poster && item.poster.trim() !== '' ? item.poster.trim() : undefined}
                              preload="metadata"
                              muted
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
                              <span className="text-[9px] font-mono text-neutral-600">NO MEDIA</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <Play className="w-4 h-4 text-white/80" />
                          </div>
                        </div>

                        {/* Text Information */}
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-black uppercase text-white font-['Inter',sans-serif]">
                              {item.customerName}
                            </h4>
                            <span className="text-neutral-500 text-xs">•</span>
                            <span className="text-xs font-bold text-neutral-300 uppercase">
                              {item.companyName}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#5E0ED7]/15 text-[#5E0ED7] font-bold uppercase">
                              {item.metric || 'VERIFIED'}
                            </span>
                          </div>

                          <p className="text-[11px] font-mono text-neutral-400 uppercase">
                            {item.role}
                          </p>

                          <p className="text-xs text-[#B8B8B8] line-clamp-2 italic font-sans max-w-xl pt-0.5">
                            "{item.quote}"
                          </p>
                        </div>
                      </div>

                      {/* Right: Actions & Controls */}
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        {/* Active / Inactive status toggle */}
                        <button
                          onClick={() => handleToggleActive(item.id)}
                          title={item.active !== false ? 'Mark as Inactive' : 'Mark as Active'}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
                            item.active !== false
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/[0.05] text-neutral-400 border border-white/10'
                          }`}
                        >
                          {item.active !== false ? (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span className="hidden md:inline">ACTIVE</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span className="hidden md:inline">HIDDEN</span>
                            </>
                          )}
                        </button>

                        {/* Move Up */}
                        <button
                          disabled={index === 0}
                          onClick={() => handleMove(index, 'up')}
                          title="Move up"
                          className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronUp className="w-4 h-4" />
                        </button>

                        {/* Move Down */}
                        <button
                          disabled={index === testimonials.length - 1}
                          onClick={() => handleMove(index, 'down')}
                          title="Move down"
                          className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => handleOpenEdit(item)}
                          title="Edit details"
                          className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-[#5E0ED7] hover:border-[#5E0ED7] cursor-pointer transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => setDeletingId(item.id)}
                          title="Delete testimonial"
                          className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 hover:bg-rose-500 hover:text-white cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Delete Confirmation Box */}
                    {deletingId === item.id && (
                      <div className="mt-4 pt-4 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-3 bg-rose-500/[0.06] p-3 rounded-xl">
                        <div className="flex items-center gap-2 text-xs font-mono text-rose-300">
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>Are you sure you want to permanently delete this video feedback?</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setDeletingId(null)}
                            className="px-3 py-1 rounded-lg text-xs font-mono text-neutral-400 hover:text-white cursor-pointer"
                          >
                            CANCEL
                          </button>
                          <button
                            onClick={() => handleDeleteConfirm(item.id)}
                            className="px-3.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
                          >
                            CONFIRM DELETE
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2 & 3: ADD / EDIT TESTIMONIAL FORM */}
          {/* ========================================================================= */}
          {(activeTab === 'add' || activeTab === 'edit') && (
            <form onSubmit={handleSaveForm} className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-sm font-black tracking-wider uppercase text-white font-['Inter',sans-serif]">
                  {activeTab === 'add' ? 'ADD NEW VIDEO FEEDBACK' : 'EDIT VIDEO FEEDBACK'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('list')}
                  className="text-xs font-mono text-neutral-400 hover:text-white cursor-pointer"
                >
                  ← BACK TO LIST
                </button>
              </div>

              {/* 2-Column Grid for Customer & Business Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-neutral-300 block">
                    Customer Name <span className="text-[#5E0ED7]">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. MARCUS AURELIUS / FOUNDER & CEO"
                    className={`w-full px-4 py-2.5 rounded-xl bg-black border ${
                      formErrors.customerName ? 'border-rose-500' : 'border-white/15 focus:border-[#5E0ED7]'
                    } text-xs text-white placeholder:text-neutral-600 focus:outline-none font-sans`}
                  />
                  {formErrors.customerName && (
                    <p className="text-[11px] font-mono text-rose-400">{formErrors.customerName}</p>
                  )}
                </div>

                {/* Company / Business Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-neutral-300 block">
                    Company / Business Name <span className="text-[#5E0ED7]">*</span>
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. AUTONOMOUS LOGISTICS PLATFORM"
                    className={`w-full px-4 py-2.5 rounded-xl bg-black border ${
                      formErrors.companyName ? 'border-rose-500' : 'border-white/15 focus:border-[#5E0ED7]'
                    } text-xs text-white placeholder:text-neutral-600 focus:outline-none font-sans`}
                  />
                  {formErrors.companyName && (
                    <p className="text-[11px] font-mono text-rose-400">{formErrors.companyName}</p>
                  )}
                </div>

                {/* Designation / Role */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-neutral-300 block">
                    Designation / Role <span className="text-[#5E0ED7]">*</span>
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. CHIEF EXECUTIVE OFFICER / MANAGING PARTNER"
                    className={`w-full px-4 py-2.5 rounded-xl bg-black border ${
                      formErrors.role ? 'border-rose-500' : 'border-white/15 focus:border-[#5E0ED7]'
                    } text-xs text-white placeholder:text-neutral-600 focus:outline-none font-sans`}
                  />
                  {formErrors.role && (
                    <p className="text-[11px] font-mono text-rose-400">{formErrors.role}</p>
                  )}
                </div>

                {/* Metric / Key Impact Result */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase text-neutral-300 block">
                    Key Metric / Impact Result (Optional)
                  </label>
                  <input
                    type="text"
                    value={metric}
                    onChange={(e) => setMetric(e.target.value)}
                    placeholder="e.g. 3.4X PIPELINE EXPANSION / +210% REVENUE"
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-xs text-white placeholder:text-neutral-600 focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Short Testimonial / Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-neutral-300 block">
                  Short Testimonial / Description <span className="text-[#5E0ED7]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Describe the strategic impact, positioning outcome, or review of partnering with YOUMATTERS..."
                  className={`w-full px-4 py-3 rounded-xl bg-black border ${
                    formErrors.quote ? 'border-rose-500' : 'border-white/15 focus:border-[#5E0ED7]'
                  } text-xs text-white placeholder:text-neutral-600 focus:outline-none font-sans leading-relaxed`}
                />
                {formErrors.quote && (
                  <p className="text-[11px] font-mono text-rose-400">{formErrors.quote}</p>
                )}
              </div>

              {/* Video Source Configuration (URL or File Upload) */}
              <div className="space-y-3 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold uppercase text-neutral-300 flex items-center gap-2">
                    <Film className="w-3.5 h-3.5 text-[#5E0ED7]" />
                    <span>Customer Video Source <span className="text-[#5E0ED7]">*</span></span>
                  </label>

                  {/* Mode switcher */}
                  <div className="flex items-center gap-1 bg-black p-0.5 rounded-lg border border-white/10 text-[10px] font-mono">
                    <button
                      type="button"
                      onClick={() => setVideoSourceMode('url')}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        videoSourceMode === 'url' ? 'bg-[#5E0ED7] text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      VIDEO URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setVideoSourceMode('upload')}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        videoSourceMode === 'upload' ? 'bg-[#5E0ED7] text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      FILE UPLOAD
                    </button>
                  </div>
                </div>

                {videoSourceMode === 'url' ? (
                  <div className="space-y-1.5">
                    <div className="relative">
                      <Link className="w-3.5 h-3.5 text-neutral-500 absolute left-3.5 top-3" />
                      <input
                        type="url"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="https://your-domain.com/video.mp4"
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-xs text-white placeholder:text-neutral-600 focus:outline-none font-mono"
                      />
                    </div>
                    <p className="text-[10px] font-mono text-neutral-500">
                      Supports direct .mp4, webm, or CDN streaming links.
                    </p>
                  </div>
                ) : (
                  <div>
                    {/* Drag-and-drop / manual selection zone */}
                    <input
                      type="file"
                      ref={videoFileInputRef}
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleVideoFileUpload(file);
                      }}
                    />
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setVideoDragOver(true);
                      }}
                      onDragLeave={() => setVideoDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setVideoDragOver(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) handleVideoFileUpload(file);
                      }}
                      onClick={() => videoFileInputRef.current?.click()}
                      className={`w-full py-6 px-4 rounded-xl border-2 border-dashed transition-all cursor-pointer text-center space-y-2 ${
                        videoDragOver
                          ? 'border-[#5E0ED7] bg-[#5E0ED7]/10'
                          : 'border-white/15 hover:border-white/30 bg-black/50'
                      }`}
                    >
                      <Upload className="w-6 h-6 text-neutral-400 mx-auto" />
                      <p className="text-xs font-mono font-bold text-neutral-300 uppercase">
                        Drag and drop customer video here, or <span className="text-[#5E0ED7] underline">browse</span>
                      </p>
                      <p className="text-[10px] font-mono text-neutral-500">
                        Supports MP4, WebM, MOV.
                      </p>
                    </div>

                    {videoUrl && (
                      <div className="mt-2 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 truncate">
                        <Check className="w-3 h-3" />
                        <span className="truncate">Video source loaded ({videoUrl.substring(0, 45)}...)</span>
                      </div>
                    )}
                  </div>
                )}
                {formErrors.videoUrl && (
                  <p className="text-[11px] font-mono text-rose-400">{formErrors.videoUrl}</p>
                )}
              </div>

              {/* Optional Thumbnail / Poster Image */}
              <div className="space-y-3 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono font-bold uppercase text-neutral-300 flex items-center gap-2">
                    <ImageIcon className="w-3.5 h-3.5 text-[#5E0ED7]" />
                    <span>Thumbnail / Poster Image (Optional)</span>
                  </label>

                  <div className="flex items-center gap-1 bg-black p-0.5 rounded-lg border border-white/10 text-[10px] font-mono">
                    <button
                      type="button"
                      onClick={() => setPosterSourceMode('url')}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        posterSourceMode === 'url' ? 'bg-[#5E0ED7] text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      IMAGE URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setPosterSourceMode('upload')}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        posterSourceMode === 'upload' ? 'bg-[#5E0ED7] text-white' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      FILE UPLOAD
                    </button>
                  </div>
                </div>

                {posterSourceMode === 'url' ? (
                  <input
                    type="url"
                    value={poster}
                    onChange={(e) => setPoster(e.target.value)}
                    placeholder="https://your-domain.com/poster.jpg"
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-white/15 focus:border-[#5E0ED7] text-xs text-white placeholder:text-neutral-600 focus:outline-none font-mono"
                  />
                ) : (
                  <div>
                    <input
                      type="file"
                      ref={posterFileInputRef}
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handlePosterFileUpload(file);
                      }}
                    />
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setPosterDragOver(true);
                      }}
                      onDragLeave={() => setPosterDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setPosterDragOver(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) handlePosterFileUpload(file);
                      }}
                      onClick={() => posterFileInputRef.current?.click()}
                      className={`w-full py-4 px-4 rounded-xl border-2 border-dashed transition-all cursor-pointer text-center space-y-1 ${
                        posterDragOver
                          ? 'border-[#5E0ED7] bg-[#5E0ED7]/10'
                          : 'border-white/15 hover:border-white/30 bg-black/50'
                      }`}
                    >
                      <Upload className="w-5 h-5 text-neutral-400 mx-auto" />
                      <p className="text-[11px] font-mono text-neutral-300 uppercase">
                        Drag and drop image or <span className="text-[#5E0ED7] underline">browse</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Status Toggle: Active / Published */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/10">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase text-white">
                    Publish Status
                  </h4>
                  <p className="text-[11px] text-neutral-400">
                    When active, this testimonial will immediately display on both the Homepage and Feedback page.
                  </p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={(e) => setActive(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5E0ED7]" />
                </label>
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveTab('list')}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.05] text-neutral-300 hover:text-white text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
                >
                  CANCEL
                </button>

                <button
                  type="submit"
                  id="submit-video-testimonial-btn"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#5E0ED7] hover:bg-[#5E0ED7]/90 text-white text-xs font-mono font-black tracking-wider uppercase shadow-lg shadow-[#5E0ED7]/30 transition-all cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{activeTab === 'add' ? 'ADD TO COLLECTION' : 'SAVE CHANGES'}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer Bar */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0 text-[11px] font-mono text-neutral-500">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>RESET TO DEFAULTS</span>
          </button>

          <span>CENTRALIZED DATA ARCHITECTURE // PERSISTENT TO DISK</span>
        </div>
      </motion.div>
    </div>
  );
});
