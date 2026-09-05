import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HomepageOptionsProps {
  navigateWithTransition: (path: string, number: string, label: string) => void;
}

export const HomepageOptions: React.FC<HomepageOptionsProps> = ({ navigateWithTransition }) => {
  const { t } = useLanguage();

  const options = [
    {
      number: '00',
      title: t.nav?.story || 'STORY',
      desc: 'Why YOUMATTERS exists & our core philosophy.',
      cta: `ENTER ${t.nav?.story || 'STORY'}`,
      path: '/story',
    },
    {
      number: '01',
      title: t.nav?.expertise || 'EXPERTISE',
      desc: 'What we do: Branding, Web Dev, Performance & Growth.',
      cta: `ENTER ${t.nav?.expertise || 'EXPERTISE'}`,
      path: '/expertise',
    },
    {
      number: '02',
      title: t.nav?.studios || 'STUDIOS',
      desc: 'Brand Studio, Digital Studio & Growth Studio.',
      cta: `ENTER ${t.nav?.studios || 'STUDIOS'}`,
      path: '/studios',
    },
    {
      number: '03',
      title: t.nav?.work || 'WORK',
      desc: 'Built to be seen. Curated portfolio cases.',
      cta: `ENTER ${t.nav?.work || 'WORK'}`,
      path: '/work',
    },
    {
      number: '04',
      title: t.nav?.feedback || 'FEEDBACK',
      desc: 'Client stories, real feedback & business impact.',
      cta: `ENTER ${t.nav?.feedback || 'FEEDBACK'}`,
      path: '/feedback',
    },
    {
      number: '05',
      title: t.nav?.pricing || 'PRICING',
      desc: 'Digital growth & website development packages.',
      cta: `ENTER ${t.nav?.pricing || 'PRICING'}`,
      path: '/pricing',
    },
    {
      number: '06',
      title: t.nav?.about || 'ABOUT',
      desc: 'Our ethos, non-negotiables & leadership.',
      cta: `ENTER ${t.nav?.about || 'ABOUT'}`,
      path: '/about',
    },
    {
      number: '07',
      title: t.nav?.contact || 'CONTACT',
      desc: 'Direct inquiry & collaborative project brief.',
      cta: `ENTER ${t.nav?.contact || 'CONTACT'}`,
      path: '/contact',
    },
  ];

  return (
    <section
      id="homepage-options-section"
      className="w-full bg-[#000000] py-20 sm:py-28 md:py-32 px-4 sm:px-8 md:px-12 relative overflow-hidden border-b border-neutral-900"
    >
      {/* Ambient background flares for depth */}
      <div className="absolute -top-32 left-1/4 w-[600px] h-[500px] bg-[#5E0ED7]/[0.08] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 w-[500px] h-[500px] bg-[#2563EB]/[0.05] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
                DIRECT PLATFORM ACCESS
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-tight font-['Inter',sans-serif]">
              EXPLORE YOUMATTERS
            </h2>
          </div>

          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#B8B8B8] max-w-md">
            Direct access to all agency divisions, strategic frameworks, client dispatches, and investment tiers.
          </p>
        </div>

        {/* 8 Glassmorphic Option Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {options.map((option, idx) => (
            <motion.div
              key={option.number}
              id={`homepage-option-${option.number}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              onClick={() => navigateWithTransition(option.path, option.number, option.title)}
              className="group relative cursor-pointer flex flex-col justify-between p-6 sm:p-7 md:p-8 transition-all duration-300 min-h-[260px] sm:min-h-[280px]"
              style={{
                background: 'rgba(255, 255, 255, 0.035)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.10)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.40)',
                borderRadius: '28px',
              }}
            >
              {/* Subtle top light reflection sheen line */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none rounded-t-[28px]" />

              {/* Hover highlight border glow */}
              <div className="absolute inset-0 rounded-[28px] border border-[#5E0ED7]/0 group-hover:border-[#5E0ED7]/50 transition-colors duration-300 pointer-events-none" />

              {/* Top Content: Number & Title & Description */}
              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-mono font-black text-[#5E0ED7] tracking-widest">
                    {option.number}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[#5E0ED7] transition-colors" />
                </div>

                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white group-hover:text-[#5E0ED7] transition-colors font-['Inter',sans-serif]">
                  {option.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#B8B8B8] font-bold uppercase leading-relaxed tracking-wide">
                  {option.desc}
                </p>
              </div>

              {/* Bottom Content: Interactive CTA */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-black tracking-[0.2em] uppercase text-white group-hover:text-[#5E0ED7] transition-colors relative z-10 mt-6">
                <span>{option.cta} ↗</span>
                <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white group-hover:bg-[#5E0ED7] group-hover:border-[#5E0ED7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
