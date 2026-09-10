import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  LogOut,
  ExternalLink,
  Tag,
  DollarSign,
  Film,
  Video,
  User,
  Building2,
  Share2,
  FileText,
  Settings,
  Check,
  AlertCircle,
  Plus,
  Trash2,
  Edit2,
  Save,
  RotateCcw,
  Upload,
  Play,
  Clock,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  Sliders,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { adminApi, AdminUser } from '../../services/adminApi';

interface AdminDashboardProps {
  user: AdminUser;
  onLogout: () => void;
}

type TabType =
  | 'overview'
  | 'discounts'
  | 'pricing'
  | 'services'
  | 'testimonials'
  | 'founder'
  | 'business'
  | 'socials'
  | 'website'
  | 'security';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Loaded CMS data states
  const [discountData, setDiscountData] = useState<any>(null);
  const [pricingData, setPricingData] = useState<any>({});
  const [serviceVideos, setServiceVideos] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [founderProfile, setFounderProfile] = useState<any>(null);
  const [businessInfo, setBusinessInfo] = useState<any>(null);
  const [socialLinks, setSocialLinks] = useState<any>(null);
  const [websiteContent, setWebsiteContent] = useState<any>(null);

  // Sub-editors modal / active editing items
  const [editingVideo, setEditingVideo] = useState<any | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<any | null>(null);
  const [benefitsText, setBenefitsText] = useState('');

  // Initial data load
  const loadAllData = async () => {
    setIsLoading(true);
    const res = await adminApi.getAllContent();
    if (res.success && res.data) {
      const d = res.data;
      setDiscountData(d.discounts || {});
      setPricingData(d.pricing || {});
      setServiceVideos(d.serviceVideos || []);
      setTestimonials(d.videoTestimonials || []);
      setFounderProfile(d.founder || {});
      setBusinessInfo(d.businessInfo || {});
      setSocialLinks(d.socialLinks || {});
      setWebsiteContent(d.websiteContent || {});

      if (d.discounts?.offerBenefits) {
        setBenefitsText(d.discounts.offerBenefits.join('\n'));
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setSaveStatus({ type, message });
    setTimeout(() => {
      setSaveStatus(null);
    }, 4000);
  };

  // --- Actions ---

  // 1. Discounts Save
  const handleSaveDiscounts = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const benefits = benefitsText
      .split('\n')
      .map((b) => b.trim())
      .filter(Boolean);

    const payload = {
      ...discountData,
      offerBenefits: benefits.length > 0 ? benefits : discountData.offerBenefits,
    };

    const res = await adminApi.updateDiscounts(payload);
    if (res.success) {
      setDiscountData(res.data.config);
      showNotification('success', 'Discount configuration saved successfully to server.');
    } else {
      showNotification('error', res.error || 'Failed to save discount settings.');
    }
  };

  const handleToggleDiscountStatus = async () => {
    if (discountData?.enabled) {
      const res = await adminApi.disableDiscount();
      if (res.success) {
        setDiscountData(res.data.config);
        showNotification('success', 'Discount deactivated.');
      }
    } else {
      const res = await adminApi.enableDiscount();
      if (res.success) {
        setDiscountData(res.data.config);
        showNotification('success', 'Discount activated.');
      } else {
        showNotification('error', res.error || 'Could not enable discount.');
      }
    }
  };

  const handleResetDiscounts = async () => {
    if (confirm('Are you sure you want to reset discount parameters to official defaults?')) {
      const res = await adminApi.resetDiscount();
      if (res.success) {
        setDiscountData(res.data.config);
        if (res.data.config.offerBenefits) {
          setBenefitsText(res.data.config.offerBenefits.join('\n'));
        }
        showNotification('success', 'Discount settings reset to defaults.');
      }
    }
  };

  // 2. Founder Profile Save
  const handleSaveFounder = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminApi.updateFounder(founderProfile);
    if (res.success) {
      setFounderProfile(res.data.founder);
      showNotification('success', 'Founder credentials and portrait saved successfully.');
    } else {
      showNotification('error', res.error || 'Failed to save founder profile.');
    }
  };

  const handleUploadFounderPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      // Upload to server
      const res = await adminApi.uploadMedia(base64, file.name);
      if (res.success && res.data?.url) {
        setFounderProfile((prev: any) => ({ ...prev, photo: res.data.url }));
        showNotification('success', 'Portrait uploaded to server.');
      } else {
        // Fallback store base64 directly
        setFounderProfile((prev: any) => ({ ...prev, photo: base64 }));
      }
    };
    reader.readAsDataURL(file);
  };

  // 3. Service Videos Save
  const handleSaveServiceVideo = async (videoItem: any) => {
    const res = await adminApi.saveServiceVideo(videoItem);
    if (res.success) {
      setServiceVideos(res.data.videos);
      setEditingVideo(null);
      showNotification('success', 'Service briefing video saved.');
    } else {
      showNotification('error', res.error || 'Failed to save service video.');
    }
  };

  const handleDeleteServiceVideo = async (id: string) => {
    if (confirm('Delete this service video presentation?')) {
      const res = await adminApi.deleteServiceVideo(id);
      if (res.success) {
        setServiceVideos(res.data.videos);
        showNotification('success', 'Service video removed.');
      }
    }
  };

  // 4. Testimonials Save
  const handleSaveTestimonial = async (item: any) => {
    const res = await adminApi.saveVideoTestimonial(item);
    if (res.success) {
      setTestimonials(res.data.testimonials);
      setEditingTestimonial(null);
      showNotification('success', 'Video testimonial saved.');
    } else {
      showNotification('error', res.error || 'Failed to save testimonial.');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (confirm('Delete this testimonial?')) {
      const res = await adminApi.deleteVideoTestimonial(id);
      if (res.success) {
        setTestimonials(res.data.testimonials);
        showNotification('success', 'Testimonial removed.');
      }
    }
  };

  // 5. Business Info Save
  const handleSaveBusinessInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminApi.updateBusinessInfo(businessInfo);
    if (res.success) {
      setBusinessInfo(res.data.businessInfo);
      showNotification('success', 'Business contact details saved.');
    } else {
      showNotification('error', res.error || 'Failed to save business info.');
    }
  };

  // 6. Social Links Save
  const handleSaveSocialLinks = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminApi.updateSocialLinks(socialLinks);
    if (res.success) {
      setSocialLinks(res.data.socials);
      showNotification('success', 'Social media URLs and handles saved.');
    } else {
      showNotification('error', res.error || 'Failed to save social links.');
    }
  };

  // 7. Website Content Save
  const handleSaveWebsiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminApi.updateWebsiteContent(websiteContent);
    if (res.success) {
      setWebsiteContent(res.data.content);
      showNotification('success', 'Website tickers and copy saved.');
    } else {
      showNotification('error', res.error || 'Failed to save website content.');
    }
  };

  const navItems = [
    { id: 'overview', label: 'OVERVIEW', icon: TrendingUp },
    { id: 'discounts', label: 'OFFERS & DISCOUNTS', icon: Tag },
    { id: 'pricing', label: 'PRICING TIERS', icon: DollarSign },
    { id: 'services', label: 'SERVICE VIDEOS', icon: Film },
    { id: 'testimonials', label: 'TESTIMONIALS', icon: Video },
    { id: 'founder', label: 'FOUNDER PROFILE', icon: User },
    { id: 'business', label: 'BUSINESS INFO', icon: Building2 },
    { id: 'socials', label: 'SOCIAL LINKS', icon: Share2 },
    { id: 'website', label: 'WEBSITE COPY', icon: FileText },
    { id: 'security', label: 'SECURITY & SETTINGS', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans select-none">
      {/* Top Bar Navigation */}
      <header className="sticky top-0 z-40 bg-[#080808]/95 border-b border-white/10 backdrop-blur-xl px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#5E0ED7] text-white flex items-center justify-center font-mono font-black text-sm shadow-md shadow-[#5E0ED7]/30">
              YM
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-[0.2em] uppercase font-mono text-white">
                  YOUMATTERS
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#5E0ED7]/20 border border-[#5E0ED7]/40 text-[9px] font-mono font-bold text-[#5E0ED7] uppercase">
                  EXECUTIVE CMS
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                AUTHENTICATED AS: {user.username}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* View Live Website in New Tab */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white text-xs font-mono font-bold tracking-wider uppercase transition-all"
            >
              <span>VIEW PUBLIC SITE</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/30 hover:bg-red-950/60 border border-red-500/30 text-red-300 hover:text-red-100 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
              title="End Secure Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">LOGOUT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Save Notification Toast */}
      {saveStatus && (
        <div
          className={`fixed top-20 right-6 z-50 px-4 py-3 rounded-xl border text-xs font-mono font-bold shadow-2xl flex items-center gap-3 transition-all ${
            saveStatus.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
              : 'bg-red-950/90 border-red-500/50 text-red-200'
          }`}
        >
          {saveStatus.type === 'success' ? (
            <Check className="w-4 h-4 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400" />
          )}
          <span>{saveStatus.message}</span>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 sm:p-8 flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar Navigation */}
        <aside className="lg:w-64 shrink-0">
          <div className="sticky top-28 space-y-1">
            <div className="text-[10px] font-mono font-black tracking-widest uppercase text-neutral-500 px-3 py-2">
              COMMAND MODULES
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as TabType)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-[#5E0ED7] text-white shadow-lg shadow-[#5E0ED7]/25'
                      : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Quick Status Pill */}
            <div className="pt-6 px-3">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
                  <span>DISCOUNT STATUS</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      discountData?.enabled ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'
                    }`}
                  />
                </div>
                <div className="text-xs font-mono font-black text-white">
                  {discountData?.enabled ? `${discountData.discountValue}% ACTIVE` : 'DISABLED'}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content Area */}
        <main className="flex-1 min-w-0">
          {isLoading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-8 h-8 border-2 border-[#5E0ED7] border-t-transparent rounded-full animate-spin mx-auto" />
              <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                LOADING OWNER DATA REPOSITORY...
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* ========================================================= */}
              {/* TAB 1: OVERVIEW */}
              {/* ========================================================= */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight font-mono">
                      CMS EXECUTIVE DASHBOARD
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Welcome to the YOUMATTERS Owner Content Management System. Changes saved here persist to the server database and instantly reflect on the public website.
                    </p>
                  </div>

                  {/* Stat Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase text-neutral-400">
                        <span>ACTIVE DISCOUNT</span>
                        <Tag className="w-3.5 h-3.5 text-[#5E0ED7]" />
                      </div>
                      <div className="text-2xl font-black font-mono text-white">
                        {discountData?.enabled ? `${discountData.discountValue}% OFF` : 'DISABLED'}
                      </div>
                      <div className="text-[11px] font-mono text-neutral-500">
                        CODE: <span className="text-[#5E0ED7]">{discountData?.code}</span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase text-neutral-400">
                        <span>SERVICE BRIEFING VIDEOS</span>
                        <Film className="w-3.5 h-3.5 text-[#5E0ED7]" />
                      </div>
                      <div className="text-2xl font-black font-mono text-white">
                        {serviceVideos.length} PUBLISHED
                      </div>
                      <div className="text-[11px] font-mono text-neutral-500">
                        6 OF 6 CORE PILLARS ACTIVE
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase text-neutral-400">
                        <span>TESTIMONIALS PUBLISHED</span>
                        <Video className="w-3.5 h-3.5 text-[#5E0ED7]" />
                      </div>
                      <div className="text-2xl font-black font-mono text-white">
                        {testimonials.filter((t) => t.active).length} / {testimonials.length}
                      </div>
                      <div className="text-[11px] font-mono text-neutral-500">
                        CONTINUOUS TRAIN MARQUEE
                      </div>
                    </div>
                  </div>

                  {/* Quick Controls Section */}
                  <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div>
                        <h3 className="text-sm font-mono font-bold uppercase text-white">
                          QUICK DISCOUNT TOGGLE
                        </h3>
                        <p className="text-xs text-neutral-400 font-sans">
                          Instant global activation or deactivation of all discount deductions across the public site.
                        </p>
                      </div>
                      <button
                        onClick={handleToggleDiscountStatus}
                        className={`px-4 py-2 rounded-xl text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                          discountData?.enabled
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-300'
                        }`}
                      >
                        {discountData?.enabled ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                        <span>{discountData?.enabled ? 'ACTIVE (CLICK TO DISABLE)' : 'DISABLED (CLICK TO ACTIVATE)'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <button
                        onClick={() => setActiveTab('discounts')}
                        className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-left cursor-pointer transition-all"
                      >
                        <div className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
                          <Tag className="w-3.5 h-3.5 text-[#5E0ED7]" />
                          EDIT OFFER HEADLINE & BENEFITS
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-1">
                          Configure countdown text, validity dates, and tier allocations.
                        </p>
                      </button>

                      <button
                        onClick={() => setActiveTab('founder')}
                        className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-left cursor-pointer transition-all"
                      >
                        <div className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-[#5E0ED7]" />
                          EDIT FOUNDER CREDENTIALS & PHOTO
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-1">
                          Update founder name, portrait photography, zoom, and vision statement.
                        </p>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 2: OFFERS & DISCOUNTS */}
              {/* ========================================================= */}
              {activeTab === 'discounts' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                        DYNAMIC DISCOUNT & OFFER ENGINE
                      </h2>
                      <p className="text-xs text-neutral-400 font-sans mt-1">
                        Control discount rules, promo codes, offer copy, countdown parameters, and live checkout deductions.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleResetDiscounts}
                        className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono font-bold text-neutral-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>RESET</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveDiscounts}
                        className="px-5 py-2 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-white text-xs font-mono font-black uppercase tracking-wider transition-all shadow-lg shadow-[#5E0ED7]/30 flex items-center gap-2 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>SAVE ALL CHANGES</span>
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleSaveDiscounts} className="space-y-6">
                    {/* Basic Engine Parameters */}
                    <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                      <h3 className="text-xs font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                        01 // CORE DISCOUNT RULES
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            PROMO / OFFER CODE
                          </label>
                          <input
                            type="text"
                            value={discountData?.code || ''}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                code: e.target.value.toUpperCase(),
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            DISCOUNT TYPE
                          </label>
                          <select
                            value={discountData?.discountType || 'percentage'}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                discountType: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-[#0f0f0f] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          >
                            <option value="percentage">PERCENTAGE (%)</option>
                            <option value="fixed">FIXED AMOUNT (₹)</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            DISCOUNT VALUE ({discountData?.discountType === 'percentage' ? '%' : '₹'})
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={discountData?.discountValue || 0}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                discountValue: Number(e.target.value),
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            VALID FROM (YYYY-MM-DD)
                          </label>
                          <input
                            type="date"
                            value={discountData?.validFrom?.slice(0, 10) || ''}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                validFrom: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            VALID UNTIL (YYYY-MM-DD)
                          </label>
                          <input
                            type="date"
                            value={discountData?.validUntil?.slice(0, 10) || ''}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                validUntil: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          />
                        </div>
                      </div>

                      {/* Toggles */}
                      <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-white/10">
                        <label className="flex items-center gap-2 text-xs font-mono text-neutral-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(discountData?.enabled)}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                enabled: e.target.checked,
                              }))
                            }
                            className="w-4 h-4 rounded accent-[#5E0ED7]"
                          />
                          <span>DISCOUNT ACTIVE & ENABLED GLOBALLY</span>
                        </label>

                        <label className="flex items-center gap-2 text-xs font-mono text-neutral-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(discountData?.feedbackRequired)}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                feedbackRequired: e.target.checked,
                              }))
                            }
                            className="w-4 h-4 rounded accent-[#5E0ED7]"
                          />
                          <span>FEEDBACK REQUIRED TO CLAIM</span>
                        </label>

                        <label className="flex items-center gap-2 text-xs font-mono text-neutral-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(discountData?.oneUsePerCustomer)}
                            onChange={(e) =>
                              setDiscountData((prev: any) => ({
                                ...prev,
                                oneUsePerCustomer: e.target.checked,
                              }))
                            }
                            className="w-4 h-4 rounded accent-[#5E0ED7]"
                          />
                          <span>ONE USE PER CUSTOMER</span>
                        </label>
                      </div>
                    </div>

                    {/* Offer Presentation & Countdown Copy */}
                    <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                      <h3 className="text-xs font-mono font-black tracking-widest text-[#5E0ED7] uppercase">
                        02 // OFFER BANNER & COUNTDOWN PRESENTATION
                      </h3>

                      <div>
                        <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                          OFFER TITLE / HEADLINE
                        </label>
                        <input
                          type="text"
                          value={discountData?.offerTitle || ''}
                          onChange={(e) =>
                            setDiscountData((prev: any) => ({
                              ...prev,
                              offerTitle: e.target.value,
                            }))
                          }
                          placeholder="EXECUTIVE PARTNERSHIP ALLOCATION"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                          OFFER SUBTITLE / PUNCHLINE
                        </label>
                        <input
                          type="text"
                          value={discountData?.offerSubtitle || ''}
                          onChange={(e) =>
                            setDiscountData((prev: any) => ({
                              ...prev,
                              offerSubtitle: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                          OFFER DESCRIPTION
                        </label>
                        <textarea
                          rows={3}
                          value={discountData?.offerDescription || ''}
                          onChange={(e) =>
                            setDiscountData((prev: any) => ({
                              ...prev,
                              offerDescription: e.target.value,
                            }))
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                          WHAT YOU GET / OFFER BENEFITS (ONE PER LINE)
                        </label>
                        <textarea
                          rows={4}
                          value={benefitsText}
                          onChange={(e) => setBenefitsText(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                        />
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 3: PRICING TIERS */}
              {/* ========================================================= */}
              {activeTab === 'pricing' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                      FLAGSHIP PRICING ARCHITECTURE
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Official base rates for Marketing Sprints and Digital Website Architecture tiers.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Marketing Sprints */}
                    <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase">
                          CATEGORY 01 // MARKETING & BRAND SPRINTS
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">RECURRING / SPRINTS</span>
                      </div>

                      <div className="space-y-3">
                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-mono font-bold text-white">01 // WELCOME TIER</div>
                            <div className="text-[10px] font-mono text-neutral-400">Foundation Brand Launch</div>
                          </div>
                          <div className="text-base font-mono font-black text-white">₹39,999</div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-mono font-bold text-white">02 // SAGA TIER</div>
                            <div className="text-[10px] font-mono text-neutral-400">Aggressive Category Scale</div>
                          </div>
                          <div className="text-base font-mono font-black text-white">₹49,999</div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-mono font-bold text-white">03 // PRO MAX TIER</div>
                            <div className="text-[10px] font-mono text-neutral-400">Complete Full-Stack Retainer</div>
                          </div>
                          <div className="text-base font-mono font-black text-[#5E0ED7]">₹59,999</div>
                        </div>
                      </div>
                    </div>

                    {/* Website Development */}
                    <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase">
                          CATEGORY 02 // WEB DEVELOPMENT & PLATFORMS
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">ONE-TIME DEPLOYMENT</span>
                      </div>

                      <div className="space-y-3">
                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-mono font-bold text-white">01 // BASIC DIGITAL WEBSITE</div>
                            <div className="text-[10px] font-mono text-neutral-400">High-Conversion Showcase</div>
                          </div>
                          <div className="text-base font-mono font-black text-white">₹30,000</div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-mono font-bold text-white">02 // BUSINESS PLATFORM</div>
                            <div className="text-[10px] font-mono text-neutral-400">Enterprise Interactive Architecture</div>
                          </div>
                          <div className="text-base font-mono font-black text-white">₹45,000</div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                          <div>
                            <div className="text-xs font-mono font-bold text-white">03 // E-COMMERCE ENGINE</div>
                            <div className="text-[10px] font-mono text-neutral-400">Full Headless Storefront</div>
                          </div>
                          <div className="text-base font-mono font-black text-[#5E0ED7]">₹60,000</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 4: SERVICE VIDEOS */}
              {/* ========================================================= */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                        SERVICE BRIEFING VIDEOS
                      </h2>
                      <p className="text-xs text-neutral-400 font-sans mt-1">
                        Manage high-definition video presentations for the core agency disciplines.
                      </p>
                    </div>
                  </div>

                  {/* Video List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {serviceVideos.map((video) => (
                      <div
                        key={video.id}
                        className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-3 relative overflow-hidden group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono font-black text-[#5E0ED7] uppercase">
                            {video.serviceNumber} // {video.serviceTitle}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white/[0.04] text-[10px] font-mono text-neutral-400">
                            {video.duration || '03:15'}
                          </span>
                        </div>

                        <h4 className="text-sm font-mono font-bold text-white uppercase line-clamp-1">
                          {video.videoTitle}
                        </h4>

                        <p className="text-xs text-neutral-400 font-sans line-clamp-2">
                          {video.shortDescription}
                        </p>

                        <div className="text-[10px] font-mono text-neutral-500 truncate">
                          URL: {video.videoUrl}
                        </div>

                        <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                video.active ? 'bg-emerald-500' : 'bg-neutral-600'
                              }`}
                            />
                            <span className="text-[10px] font-mono text-neutral-400 uppercase">
                              {video.active ? 'PUBLISHED' : 'HIDDEN'}
                            </span>
                          </div>

                          <button
                            onClick={() => setEditingVideo(video)}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/[0.04] hover:bg-[#5E0ED7] text-white text-xs font-mono font-bold uppercase transition-all cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3" />
                            <span>EDIT</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Service Video Edit Modal */}
                  {editingVideo && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                      <div className="w-full max-w-lg rounded-3xl bg-[#0a0a0a] border border-white/15 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase">
                            EDIT SERVICE VIDEO // {editingVideo.serviceTitle}
                          </span>
                          <button
                            onClick={() => setEditingVideo(null)}
                            className="text-neutral-400 hover:text-white font-mono text-xs cursor-pointer"
                          >
                            CLOSE
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                              VIDEO TITLE
                            </label>
                            <input
                              type="text"
                              value={editingVideo.videoTitle || ''}
                              onChange={(e) =>
                                setEditingVideo({ ...editingVideo, videoTitle: e.target.value })
                              }
                              className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                              VIDEO MP4 / STREAM URL
                            </label>
                            <input
                              type="text"
                              value={editingVideo.videoUrl || ''}
                              onChange={(e) =>
                                setEditingVideo({ ...editingVideo, videoUrl: e.target.value })
                              }
                              className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                              POSTER IMAGE URL
                            </label>
                            <input
                              type="text"
                              value={editingVideo.poster || ''}
                              onChange={(e) =>
                                setEditingVideo({ ...editingVideo, poster: e.target.value })
                              }
                              className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                              DESCRIPTION
                            </label>
                            <textarea
                              rows={3}
                              value={editingVideo.shortDescription || ''}
                              onChange={(e) =>
                                setEditingVideo({ ...editingVideo, shortDescription: e.target.value })
                              }
                              className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            />
                          </div>

                          <div className="flex items-center gap-2 pt-2">
                            <input
                              type="checkbox"
                              id="sv-active"
                              checked={Boolean(editingVideo.active)}
                              onChange={(e) =>
                                setEditingVideo({ ...editingVideo, active: e.target.checked })
                              }
                              className="w-4 h-4 rounded accent-[#5E0ED7]"
                            />
                            <label htmlFor="sv-active" className="text-xs font-mono text-neutral-300">
                              PUBLISHED ON PUBLIC WEBSITE
                            </label>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-white/10">
                          <button
                            onClick={() => setEditingVideo(null)}
                            className="px-4 py-2 rounded-xl bg-white/[0.04] text-xs font-mono text-neutral-300 hover:text-white cursor-pointer"
                          >
                            CANCEL
                          </button>
                          <button
                            onClick={() => handleSaveServiceVideo(editingVideo)}
                            className="px-5 py-2 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-xs font-mono font-bold text-white uppercase cursor-pointer"
                          >
                            SAVE VIDEO
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 5: VIDEO TESTIMONIALS */}
              {/* ========================================================= */}
              {activeTab === 'testimonials' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                        CLIENT VIDEO TESTIMONIALS
                      </h2>
                      <p className="text-xs text-neutral-400 font-sans mt-1">
                        Executive testimonials featured on the continuous marquee feedback train.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        setEditingTestimonial({
                          customerName: '',
                          role: '',
                          companyName: '',
                          quote: '',
                          metric: 'EXPANSION',
                          tag: 'RESULTS',
                          active: true,
                        })
                      }
                      className="px-4 py-2 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>ADD TESTIMONIAL</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {testimonials.map((item) => (
                      <div
                        key={item.id}
                        className="p-5 rounded-2xl bg-[#0a0a0a] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-black text-white uppercase">
                              {item.customerName}
                            </span>
                            <span className="text-[10px] font-mono text-neutral-400 uppercase">
                              // {item.role}, {item.companyName}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#5E0ED7]/20 text-[9px] font-mono font-bold text-[#5E0ED7]">
                              {item.metric}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-300 font-sans italic line-clamp-1">
                            "{item.quote}"
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => setEditingTestimonial(item)}
                            className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-neutral-300 hover:text-white cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTestimonial(item.id)}
                            className="p-2 rounded-lg bg-red-950/30 hover:bg-red-950/60 text-red-400 hover:text-red-200 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Testimonial Edit Modal */}
                  {editingTestimonial && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                      <div className="w-full max-w-lg rounded-3xl bg-[#0a0a0a] border border-white/15 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase">
                            {editingTestimonial.id ? 'EDIT TESTIMONIAL' : 'NEW TESTIMONIAL'}
                          </span>
                          <button
                            onClick={() => setEditingTestimonial(null)}
                            className="text-neutral-400 hover:text-white font-mono text-xs cursor-pointer"
                          >
                            CLOSE
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                                CUSTOMER / EXECUTIVE NAME
                              </label>
                              <input
                                type="text"
                                value={editingTestimonial.customerName || ''}
                                onChange={(e) =>
                                  setEditingTestimonial({
                                    ...editingTestimonial,
                                    customerName: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                                required
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                                ROLE / DESIGNATION
                              </label>
                              <input
                                type="text"
                                value={editingTestimonial.role || ''}
                                onChange={(e) =>
                                  setEditingTestimonial({
                                    ...editingTestimonial,
                                    role: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                              COMPANY NAME
                            </label>
                            <input
                              type="text"
                              value={editingTestimonial.companyName || ''}
                              onChange={(e) =>
                                setEditingTestimonial({
                                  ...editingTestimonial,
                                  companyName: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                              TESTIMONIAL QUOTE
                            </label>
                            <textarea
                              rows={3}
                              value={editingTestimonial.quote || ''}
                              onChange={(e) =>
                                setEditingTestimonial({
                                  ...editingTestimonial,
                                  quote: e.target.value,
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                              required
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                                PERFORMANCE METRIC (e.g. 3.4X PIPELINE)
                              </label>
                              <input
                                type="text"
                                value={editingTestimonial.metric || ''}
                                onChange={(e) =>
                                  setEditingTestimonial({
                                    ...editingTestimonial,
                                    metric: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                                TAG
                              </label>
                              <input
                                type="text"
                                value={editingTestimonial.tag || ''}
                                onChange={(e) =>
                                  setEditingTestimonial({
                                    ...editingTestimonial,
                                    tag: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-4 border-t border-white/10">
                          <button
                            onClick={() => setEditingTestimonial(null)}
                            className="px-4 py-2 rounded-xl bg-white/[0.04] text-xs font-mono text-neutral-300 hover:text-white cursor-pointer"
                          >
                            CANCEL
                          </button>
                          <button
                            onClick={() => handleSaveTestimonial(editingTestimonial)}
                            className="px-5 py-2 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-xs font-mono font-bold text-white uppercase cursor-pointer"
                          >
                            SAVE TESTIMONIAL
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 6: FOUNDER PROFILE */}
              {/* ========================================================= */}
              {activeTab === 'founder' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                      FOUNDER & LEADERSHIP PROFILE
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Manage official founder credentials, leadership vision quote, and photograph framing.
                    </p>
                  </div>

                  <form onSubmit={handleSaveFounder} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Left: Fields */}
                      <div className="lg:col-span-7 p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4">
                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            FOUNDER NAME & DESIGNATION
                          </label>
                          <input
                            type="text"
                            value={founderProfile?.name || ''}
                            onChange={(e) =>
                              setFounderProfile((prev: any) => ({
                                ...prev,
                                name: e.target.value.toUpperCase(),
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none font-bold"
                            required
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            LEADERSHIP VISION STATEMENT
                          </label>
                          <textarea
                            rows={4}
                            value={founderProfile?.vision || ''}
                            onChange={(e) =>
                              setFounderProfile((prev: any) => ({
                                ...prev,
                                vision: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                            EXECUTIVE BIO
                          </label>
                          <textarea
                            rows={3}
                            value={founderProfile?.bio || ''}
                            onChange={(e) =>
                              setFounderProfile((prev: any) => ({
                                ...prev,
                                bio: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          />
                        </div>

                        {/* Image Framing Controls */}
                        <div className="pt-2 border-t border-white/10 space-y-3">
                          <span className="text-[11px] font-mono font-bold text-neutral-300 block uppercase">
                            PORTRAIT FRAMING & POSITION
                          </span>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-[10px] font-mono text-neutral-500 block mb-1">
                                FOCAL POSITION
                              </label>
                              <select
                                value={founderProfile?.objectPosition || 'center'}
                                onChange={(e) =>
                                  setFounderProfile((prev: any) => ({
                                    ...prev,
                                    objectPosition: e.target.value,
                                  }))
                                }
                                className="w-full px-3 py-2 rounded-xl bg-[#0f0f0f] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                              >
                                <option value="top">TOP</option>
                                <option value="center">CENTER</option>
                                <option value="bottom">BOTTOM</option>
                              </select>
                            </div>

                            <div>
                              <label className="text-[10px] font-mono text-neutral-500 block mb-1">
                                ZOOM LEVEL ({founderProfile?.zoomLevel || 1.0}x)
                              </label>
                              <input
                                type="range"
                                min="1.0"
                                max="2.0"
                                step="0.05"
                                value={founderProfile?.zoomLevel || 1.0}
                                onChange={(e) =>
                                  setFounderProfile((prev: any) => ({
                                    ...prev,
                                    zoomLevel: parseFloat(e.target.value),
                                  }))
                                }
                                className="w-full accent-[#5E0ED7]"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="pt-3">
                          <button
                            type="submit"
                            className="px-6 py-2.5 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-lg shadow-[#5E0ED7]/25"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>SAVE FOUNDER CREDENTIALS</span>
                          </button>
                        </div>
                      </div>

                      {/* Right: Live Portrait Preview & Upload */}
                      <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 flex flex-col justify-between space-y-4">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <span className="text-xs font-mono font-bold text-white uppercase">
                            LIVE PORTRAIT PREVIEW
                          </span>
                          <label className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-mono font-bold text-white uppercase cursor-pointer flex items-center gap-1.5 transition-all">
                            <Upload className="w-3.5 h-3.5 text-[#5E0ED7]" />
                            <span>UPLOAD PHOTO</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleUploadFounderPhoto}
                              className="hidden"
                            />
                          </label>
                        </div>

                        <div className="relative w-full h-80 rounded-2xl bg-black border border-white/10 overflow-hidden flex items-center justify-center">
                          {founderProfile?.photo && typeof founderProfile.photo === 'string' && founderProfile.photo.trim() !== '' ? (
                            <img
                              src={founderProfile.photo.trim()}
                              alt="Founder Portrait Preview"
                              className="w-full h-full object-cover transition-transform duration-300"
                              style={{
                                objectPosition: founderProfile.objectPosition || 'center',
                                transform: `scale(${founderProfile.zoomLevel || 1.0})`,
                              }}
                            />
                          ) : (
                            <div className="text-center space-y-2 text-neutral-500">
                              <User className="w-12 h-12 mx-auto stroke-1" />
                              <div className="text-xs font-mono uppercase">NO PHOTO UPLOADED</div>
                            </div>
                          )}
                        </div>

                        <div className="text-[10px] font-mono text-neutral-500 text-center">
                          Portrait renders with sub-pixel crispness across all displays.
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 7: BUSINESS INFO */}
              {/* ========================================================= */}
              {activeTab === 'business' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                      BUSINESS & CONTACT INFORMATION
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Official enterprise coordinates, booking URL, WhatsApp line, and studio address.
                    </p>
                  </div>

                  <form onSubmit={handleSaveBusinessInfo} className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4 max-w-2xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                          OFFICIAL CONTACT EMAIL
                        </label>
                        <input
                          type="email"
                          value={businessInfo?.email || ''}
                          onChange={(e) =>
                            setBusinessInfo({ ...businessInfo, email: e.target.value })
                          }
                          className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                          OFFICIAL PHONE / WHATSAPP
                        </label>
                        <input
                          type="text"
                          value={businessInfo?.phone || ''}
                          onChange={(e) =>
                            setBusinessInfo({ ...businessInfo, phone: e.target.value })
                          }
                          className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                        FLAGSHIP STUDIO ADDRESS
                      </label>
                      <input
                        type="text"
                        value={businessInfo?.address || ''}
                        onChange={(e) =>
                          setBusinessInfo({ ...businessInfo, address: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                        CONSULTATION BOOKING URL
                      </label>
                      <input
                        type="url"
                        value={businessInfo?.bookingUrl || ''}
                        onChange={(e) =>
                          setBusinessInfo({ ...businessInfo, bookingUrl: e.target.value })
                        }
                        className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>SAVE BUSINESS INFO</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 8: SOCIAL LINKS */}
              {/* ========================================================= */}
              {activeTab === 'socials' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                      OFFICIAL SOCIAL MEDIA CHANNELS
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Update hyperlinks and handles for footer social icons and contact triggers.
                    </p>
                  </div>

                  <form onSubmit={handleSaveSocialLinks} className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4 max-w-2xl">
                    {/* Instagram */}
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                      <span className="text-xs font-mono font-bold text-white uppercase block">
                        INSTAGRAM
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Handle e.g. @youmatters.agency"
                          value={socialLinks?.instagram?.handle || ''}
                          onChange={(e) =>
                            setSocialLinks({
                              ...socialLinks,
                              instagram: { ...socialLinks.instagram, handle: e.target.value },
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none"
                        />
                        <input
                          type="url"
                          placeholder="https://instagram.com/..."
                          value={socialLinks?.instagram?.url || ''}
                          onChange={(e) =>
                            setSocialLinks({
                              ...socialLinks,
                              instagram: { ...socialLinks.instagram, url: e.target.value },
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none"
                        />
                      </div>
                    </div>

                    {/* LinkedIn */}
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                      <span className="text-xs font-mono font-bold text-white uppercase block">
                        LINKEDIN
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Handle e.g. youmatters-agency"
                          value={socialLinks?.linkedin?.handle || ''}
                          onChange={(e) =>
                            setSocialLinks({
                              ...socialLinks,
                              linkedin: { ...socialLinks.linkedin, handle: e.target.value },
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none"
                        />
                        <input
                          type="url"
                          placeholder="https://linkedin.com/..."
                          value={socialLinks?.linkedin?.url || ''}
                          onChange={(e) =>
                            setSocialLinks({
                              ...socialLinks,
                              linkedin: { ...socialLinks.linkedin, url: e.target.value },
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none"
                        />
                      </div>
                    </div>

                    {/* Facebook */}
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                      <span className="text-xs font-mono font-bold text-white uppercase block">
                        FACEBOOK
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Handle e.g. youmattersagency"
                          value={socialLinks?.facebook?.handle || ''}
                          onChange={(e) =>
                            setSocialLinks({
                              ...socialLinks,
                              facebook: { ...socialLinks.facebook, handle: e.target.value },
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none"
                        />
                        <input
                          type="url"
                          placeholder="https://facebook.com/..."
                          value={socialLinks?.facebook?.url || ''}
                          onChange={(e) =>
                            setSocialLinks({
                              ...socialLinks,
                              facebook: { ...socialLinks.facebook, url: e.target.value },
                            })
                          }
                          className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white font-mono text-xs outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>SAVE SOCIAL LINKS</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 9: WEBSITE COPY */}
              {/* ========================================================= */}
              {activeTab === 'website' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                      WEBSITE TICKERS & ANNOUNCEMENTS
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Update the high-impact announcements and continuous marquee headlines.
                    </p>
                  </div>

                  <form onSubmit={handleSaveWebsiteContent} className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4 max-w-2xl">
                    <div>
                      <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                        TOP ANNOUNCEMENT TICKER TEXT
                      </label>
                      <textarea
                        rows={3}
                        value={websiteContent?.announcementTicker || ''}
                        onChange={(e) =>
                          setWebsiteContent({
                            ...websiteContent,
                            announcementTicker: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-mono text-neutral-400 block mb-1">
                        HERO PUNCHLINE
                      </label>
                      <input
                        type="text"
                        value={websiteContent?.heroHeadline || ''}
                        onChange={(e) =>
                          setWebsiteContent({
                            ...websiteContent,
                            heroHeadline: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-mono text-xs focus:border-[#5E0ED7] outline-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#5E0ED7] hover:bg-[#4d0bb3] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>SAVE WEBSITE COPY</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB 10: SECURITY & SETTINGS */}
              {/* ========================================================= */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-black uppercase text-white tracking-tight font-mono">
                      SYSTEM SECURITY & CREDENTIALS
                    </h2>
                    <p className="text-xs text-neutral-400 font-sans mt-1">
                      Server-side authentication enforcement status and environment variables.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3 text-emerald-400 text-xs font-mono font-bold">
                      <ShieldCheck className="w-5 h-5" />
                      <span>SERVER-SIDE AUTHORIZATION ACTIVE</span>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-neutral-500">CURRENT OPERATOR:</span>
                        <span className="text-white font-bold">{user.username}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500">SESSION AUTH TOKEN:</span>
                        <span className="text-neutral-300">HttpOnly Secure Cookie</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500">DURATION:</span>
                        <span className="text-neutral-300">24 Hours (Rolling Expiry)</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-neutral-400 font-sans">
                      <h4 className="font-mono font-bold uppercase text-white text-xs">
                        HOW TO UPDATE OWNER CREDENTIALS
                      </h4>
                      <p>
                        Your owner authentication credentials are securely managed on the server. You can change them anytime by setting the following server-side environment variables in your deployment environment or project settings:
                      </p>
                      <pre className="p-3 rounded-xl bg-black/60 border border-white/10 text-[11px] font-mono text-[#5E0ED7]">
                        ADMIN_USERNAME=your_username{'\n'}
                        ADMIN_PASSWORD=your_secure_password{'\n'}
                        ADMIN_SESSION_SECRET=your_random_secret
                      </pre>
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <button
                        onClick={onLogout}
                        className="px-5 py-2.5 rounded-xl bg-red-950/40 hover:bg-red-950/70 border border-red-500/40 text-red-300 hover:text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>TERMINATE SESSION & SIGN OUT</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
