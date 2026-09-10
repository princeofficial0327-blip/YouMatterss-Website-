import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Send, Mail, PhoneCall, Globe, Clock, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';

interface ContactPageProps {
  onOpenMenu: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenMenu }) => {
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '01 BRANDING',
    budget: '₹30,000 - ₹45,000',
    message: '',
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Atmospheric ambient glow */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#5E0ED7] uppercase">
              {t.contact.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            {t.contact.heroTitle}
          </h1>

          <p className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight text-neutral-300 max-w-4xl leading-relaxed uppercase">
            {t.contact.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Interactive Contact & Inquiry Section */}
      <section className="w-full py-20 sm:py-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Ingestion Info & Commitments */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-[0.14em] text-[#5E0ED7] uppercase">
                {t.contact.directIntake}
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white">
                {t.contact.workWithUs}
              </h2>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-neutral-400">
                {t.contact.initiateConversation}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-semibold uppercase tracking-wide">
              Whether you are an established brand preparing for aggressive market scaling or an ambitious venture building from the ground up, senior partners evaluate all incoming briefs.
            </p>

            {/* Direct Contact Points */}
            <div className="space-y-4 pt-4 border-t border-neutral-900">
              <div className="flex items-start gap-4 p-5 bg-[#050505] border border-neutral-900">
                <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold tracking-[0.12em] text-[#888888] uppercase block">
                    {t.contact.directInquiries}
                  </span>
                  <a
                    href="mailto:hello@youmatterss.com"
                    className="text-sm sm:text-base font-bold uppercase text-white hover:text-[#5E0ED7] tracking-wider transition-colors block"
                  >
                    hello@youmatterss.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-[#050505] border border-neutral-900">
                <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold tracking-[0.12em] text-[#888888] uppercase block">
                    CONTACT NUMBER
                  </span>
                  <a
                    href="tel:7042027183"
                    className="text-sm sm:text-base font-bold uppercase text-white hover:text-[#5E0ED7] tracking-wider transition-colors block"
                  >
                    7042027183
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-[#050505] border border-neutral-900">
                <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold tracking-[0.12em] text-[#888888] uppercase block">
                    RESPONSE COMMITMENT
                  </span>
                  <p className="text-sm font-bold uppercase text-white tracking-wider">
                    WITHIN 24 BUSINESS HOURS
                  </p>
                  <p className="text-xs font-mono font-medium text-neutral-400 uppercase mt-0.5 tracking-wide">
                    DIRECT ACCESS TO STRATEGY PARTNERS
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-[#050505] border border-neutral-900">
                <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-black tracking-widest text-[#777777] uppercase block">
                    OPERATING MODEL & HUBS
                  </span>
                  <p className="text-sm font-black uppercase text-white tracking-wider">
                    REMOTE-FIRST • GLOBALLY ACTIVE
                  </p>
                  <p className="text-xs font-mono text-[#777777] uppercase mt-0.5">
                    BANGALORE • MUMBAI • WORLDWIDE
                  </p>
                </div>
              </div>
            </div>

            {/* Core Philosophy Pledge */}
            <div className="p-6 bg-[#050505] border border-neutral-800 space-y-2">
              <span className="text-[10px] font-mono font-black tracking-widest text-[#5E0ED7] uppercase block">
                YOUMATTERS COMMITMENT
              </span>
              <p className="text-sm font-black uppercase leading-snug text-white">
                YOU MATTER. YOUR BRAND MATTERS. YOUR PERFORMANCE MATTERS.
              </p>
            </div>
          </div>

          {/* Right Column: Physical Heavy Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#050505] border border-neutral-800 p-8 sm:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.95)] relative">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-16 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#5E0ED7] text-white flex items-center justify-center mx-auto shadow-xl shadow-[#5E0ED7]/40">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white">
                        INQUIRY RECEIVED.
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8B8B8] max-w-md mx-auto leading-relaxed font-bold uppercase tracking-wide">
                        {t.contact.success}
                      </p>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 bg-[#080808] border border-neutral-800 text-white text-xs font-black tracking-widest uppercase cursor-pointer hover:border-[#5E0ED7]"
                    >
                      SUBMIT ANOTHER BRIEF
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-neutral-900">
                      <span className="text-xs font-mono font-bold tracking-[0.14em] text-[#5E0ED7] uppercase">
                        PROPOSAL INTAKE SPECIFICATION
                      </span>
                      <span className="text-xs font-mono font-semibold text-[#888888] uppercase tracking-wider">
                        * CONFIDENTIAL & DIRECT
                      </span>
                    </div>

                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="relative">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-1.5"
                        >
                          {t.contact.nameLabel} *
                        </label>
                        <input
                          id="contact-name"
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="ALEXANDER VANCE"
                          className="w-full py-3.5 px-4 bg-[#080808] border border-neutral-900 text-sm font-semibold uppercase text-white outline-none focus:border-[#5E0ED7] focus:ring-1 focus:ring-[#5E0ED7] transition-all"
                        />
                      </div>

                      <div className="relative">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-1.5"
                        >
                          {t.contact.emailLabel} *
                        </label>
                        <input
                          id="contact-email"
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="ALEX@COMPANY.COM"
                          className="w-full py-3.5 px-4 bg-[#080808] border border-neutral-900 text-sm font-semibold uppercase text-white outline-none focus:border-[#5E0ED7] focus:ring-1 focus:ring-[#5E0ED7] transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone/WhatsApp & Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="relative">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-1.5"
                        >
                          {t.contact.phoneLabel} *
                        </label>
                        <input
                          id="contact-phone"
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full py-3.5 px-4 bg-[#080808] border border-neutral-900 text-sm font-semibold uppercase text-white outline-none focus:border-[#5E0ED7] focus:ring-1 focus:ring-[#5E0ED7] transition-all"
                        />
                      </div>

                      <div className="relative">
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-1.5"
                        >
                          {t.contact.companyLabel} *
                        </label>
                        <input
                          id="contact-company"
                          required
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="ENTERPRISE LABS"
                          className="w-full py-3.5 px-4 bg-[#080808] border border-neutral-900 text-sm font-semibold uppercase text-white outline-none focus:border-[#5E0ED7] focus:ring-1 focus:ring-[#5E0ED7] transition-all"
                        />
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-1.5"
                      >
                        {t.contact.serviceLabel} *
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full py-3.5 px-4 bg-[#080808] border border-neutral-900 text-xs sm:text-sm font-bold uppercase tracking-wider text-white outline-none focus:border-[#5E0ED7]"
                      >
                        <option value="01 BRANDING">01 BRANDING (STRATEGY, LOGO & IDENTITY SYSTEMS)</option>
                        <option value="02 WEBSITES">02 WEBSITE DEVELOPMENT (REACT & 3D EXPERIENCES)</option>
                        <option value="03 SOCIAL">03 SOCIAL MEDIA MARKETING & AUDIENCE PRODUCTION</option>
                        <option value="04 PERFORMANCE">04 PERFORMANCE MARKETING (META & GOOGLE ADS)</option>
                        <option value="05 CONTENT">05 CREATIVE CONTENT (REELS & VISUAL STORYTELLING)</option>
                        <option value="06 DIGITAL GROWTH">06 DIGITAL GROWTH (CONVERSION & FUNNELS)</option>
                        <option value="07 BUSINESS SYSTEMS">07 BUSINESS SYSTEMS (CUSTOMIZED CRM DEVELOPMENT)</option>
                        <option value="MULTI-STUDIO MANDATE">MULTI-STUDIO FULL-STACK MANDATE</option>
                      </select>
                    </div>

                    {/* Budget Selection */}
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-2">
                        {t.contact.budgetLabel}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['₹30,000 - ₹45,000', '₹45,000 - ₹60,000', '₹60,000 - ₹1,00,000', '₹1,00,000+'].map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            onClick={() => setFormData({ ...formData, budget: tier })}
                            className={`p-2.5 text-xs font-mono font-bold uppercase tracking-wider border text-center transition-all cursor-pointer ${
                              formData.budget === tier
                                ? 'bg-[#5E0ED7] text-white border-[#5E0ED7]'
                                : 'bg-[#080808] text-[#B8B8B8] border-neutral-900 hover:border-neutral-700'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-mono font-bold uppercase text-neutral-400 tracking-[0.12em] mb-1.5"
                      >
                        {t.contact.messageLabel} *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="OUTLINE YOUR TIMELINE, CORE AUDIENCE, AND PRIMARY BUSINESS OBJECTIVE..."
                        className="w-full py-3.5 px-4 bg-[#080808] border border-neutral-900 text-sm font-semibold uppercase text-white outline-none focus:border-[#5E0ED7] focus:ring-1 focus:ring-[#5E0ED7] transition-all"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <HeavyButton
                        type="submit"
                        className="w-full py-4 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase shadow-xl border border-[#5E0ED7]"
                      >
                        <span>{t.contact.submit}</span>
                        <ArrowUpRight className="w-4 h-4 ml-1" />
                      </HeavyButton>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
