import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit3, Check } from 'lucide-react';

export const Founder: React.FC = () => {
  const [founderName, setFounderName] = useState('FOUNDER NAME');
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState('FOUNDER NAME');

  const handleSave = () => {
    if (tempName.trim()) {
      setFounderName(tempName.trim().toUpperCase());
    }
    setIsEditing(false);
  };

  return (
    <section id="about" className="w-full bg-[#FBFBFC] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
            LEADERSHIP & ETHOS
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase text-black mb-14 sm:mb-20">
          THE PERSON BEHIND YOUMATTERSS
        </h2>

        {/* 2-Column Layout: Typography + Abstract Graphic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Statement & Editable Info (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Designation */}
            <div className="inline-block px-3.5 py-1.5 bg-black text-white text-xs font-semibold tracking-widest uppercase">
              FOUNDER & CREATIVE STRATEGIST
            </div>

            {/* Main Founder Quote */}
            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-tight text-black leading-snug border-l-2 border-[#5E0ED7] pl-6">
              “I BUILT YOUMATTERSS AROUND ONE SIMPLE BELIEF: GREAT BUSINESSES DESERVE TO BE SEEN, UNDERSTOOD AND REMEMBERED.”
            </blockquote>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base md:text-lg text-neutral-700 font-normal leading-relaxed">
              YOUMATTERSS WAS CREATED TO BRING CREATIVE THINKING, DIGITAL EXECUTION AND BUSINESS GROWTH TOGETHER UNDER ONE ROOF.
            </p>

            {/* Editable Founder Name Field */}
            <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3">
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      placeholder="ENTER FOUNDER NAME"
                      className="px-3 py-1.5 text-sm font-semibold tracking-widest uppercase border-2 border-[#5E0ED7] bg-white outline-none"
                      autoFocus
                    />
                    <button
                      onClick={handleSave}
                      className="p-2 bg-[#5E0ED7] text-white hover:bg-[#4a0ba8] transition-colors"
                      title="Save Name"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold tracking-widest uppercase text-black">
                      {founderName}
                    </span>
                    <button
                      onClick={() => {
                        setTempName(founderName);
                        setIsEditing(true);
                      }}
                      className="p-1.5 text-neutral-400 hover:text-[#5E0ED7] transition-colors cursor-pointer"
                      title="Edit Founder Name"
                      aria-label="Edit Founder Name"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[11px] font-mono tracking-wider uppercase text-neutral-400">
                [EDITABLE FOUNDER FIELD]
              </span>
            </div>
          </div>

          {/* Right Column: Abstract Visual Composition (5 cols) */}
          <div className="lg:col-span-5 h-[380px] sm:h-[420px] bg-neutral-950 p-8 flex flex-col justify-between relative overflow-hidden text-white border border-neutral-800">
            {/* Ambient Purple Gradient */}
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#5E0ED7]/30 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between z-10">
              <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500">
                PORTFOLIO // ARCHETYPE
              </span>
              <div className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            </div>

            {/* Geometric Monogram Composition */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center">
              <div className="w-40 h-40 border border-neutral-800 relative flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-2 border border-neutral-800/80"
                />
                <div className="w-20 h-20 border-2 border-[#5E0ED7] flex items-center justify-center">
                  <span className="text-3xl font-semibold tracking-tighter text-white">
                    YM
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold tracking-widest uppercase text-neutral-400 mt-6">
                VISION • CRAFT • OUTCOME
              </span>
            </div>

            <div className="z-10 flex items-center justify-between pt-4 border-t border-neutral-800/80 text-[9px] font-mono tracking-widest uppercase text-neutral-500">
              <span>EST. 2026</span>
              <span>STUDIO DIRECTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
