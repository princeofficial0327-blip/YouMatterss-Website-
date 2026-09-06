import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';
import { ContactFormData } from '../types';

interface ContactProps {
  prefilledService?: string;
}

export const Contact: React.FC<ContactProps> = ({ prefilledService }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: prefilledService || 'Branding & Identity',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate instantaneous smooth submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const serviceOptions = [
    'Branding & Identity',
    'Website Development',
    'Social Media Marketing',
    'Performance Marketing (Meta / Google Ads)',
    'Creative Content & Reels',
    'Digital Growth & Funnels',
    'WELCOME PLAN (₹39,999)',
    'SAGA PLAN (₹49,999)',
    'PRO MAX PLAN (₹59,999)',
    'BASIC WEBSITE (₹30,000)',
    'BUSINESS WEBSITE (₹45,000)',
    'E-COMMERCE WEBSITE (₹60,000)',
    'Custom Venture / Multi-Service',
  ];

  return (
    <section id="contact" className="w-full bg-black text-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 relative overflow-hidden">
      {/* Background Deep Purple Glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#5E0ED7]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#5E0ED7]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Block */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-neutral-400">
              INITIATE COLLABORATION
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold uppercase tracking-tight text-white leading-tight mb-6">
            READY TO MAKE YOUR BUSINESS MATTER?
          </h2>

          <p className="text-base sm:text-xl font-semibold uppercase tracking-wider text-[#5E0ED7]">
            LET'S BUILD SOMETHING PEOPLE REMEMBER.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#5E0ED7] hover:bg-[#4d0bb5] text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-lg shadow-[#5E0ED7]/30"
            >
              <span>WORK WITH US</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="mailto:contact@youmatterss.com"
              className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-700 hover:border-white text-white text-xs font-semibold tracking-widest uppercase transition-colors"
            >
              <span>START A CONVERSATION</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 2-Column: Form + Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Contact Form (8 cols) */}
          <div className="lg:col-span-8 bg-neutral-950 border border-neutral-800 p-8 sm:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="w-14 h-14 bg-[#5E0ED7]/20 border border-[#5E0ED7] rounded-full flex items-center justify-center mx-auto text-[#5E0ED7]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold uppercase tracking-wider text-white">
                  INQUIRY RECEIVED
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto normal-case">
                  Thank you, {formData.name}. Our strategy team will review your project requirements and connect within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest border border-neutral-700 hover:border-white text-white transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="YOUR NAME"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#5E0ED7] px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors font-medium"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="YOU@COMPANY.COM"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#5E0ED7] px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#5E0ED7] px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors font-medium"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                      Company / Brand Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="YOUR BRAND"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#5E0ED7] px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors font-medium"
                    />
                  </div>
                </div>

                {/* Service Needed */}
                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                    Service Needed *
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#5E0ED7] px-4 py-3 text-sm text-white outline-none transition-colors font-medium"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-neutral-900 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                    Project Goals / Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="DESCRIBE YOUR CURRENT STAGE, CHALLENGES, AND GOALS..."
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#5E0ED7] px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors font-medium resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  id="submit-inquiry-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-8 bg-[#5E0ED7] hover:bg-[#4d0bb5] text-white text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <span>DISPATCHING INQUIRY...</span>
                  ) : (
                    <>
                      <span>SEND INQUIRY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right: Studio Details (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <span className="text-xs font-semibold tracking-widest text-[#5E0ED7] uppercase block">
                DIRECT CHANNELS
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold uppercase tracking-wider text-white">
                WE COLLABORATE GLOBALLY.
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 normal-case leading-relaxed font-normal">
                Whether you need complete creative direction or precision performance marketing, we architect systems tailored to your growth trajectory.
              </p>
            </div>

            <div className="space-y-6 border-t border-neutral-800 pt-8">
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <Mail className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold tracking-widest uppercase text-white">INQUIRIES</div>
                  <a href="mailto:contact@youmatterss.com" className="text-neutral-400 hover:text-white transition-colors">
                    contact@youmatterss.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <MessageSquare className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold tracking-widest uppercase text-white">RESPONSE TIME</div>
                  <div className="text-neutral-400">Within 24 business hours</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#5E0ED7] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold tracking-widest uppercase text-white">STUDIO PRESENCE</div>
                  <div className="text-neutral-400">Bangalore • Mumbai • Remote Worldwide</div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-neutral-900/60 border border-neutral-800">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-neutral-300">
                YOUMATTERSS CREATIVE STUDIO
              </div>
              <div className="text-[10px] text-neutral-500 tracking-wider mt-1 uppercase">
                YOU MATTER. YOUR BRAND MATTERS. YOUR GROWTH MATTERS.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
