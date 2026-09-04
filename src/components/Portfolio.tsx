import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types';

const projects: ProjectItem[] = [
  {
    id: 'kroma-identity',
    title: 'KROMA ARCHITECTURE',
    category: 'Branding',
    objective: 'Complete visual identity system, brand guidelines, and spatial typography.',
    year: '2025',
    accentGradient: 'from-neutral-900 to-neutral-800',
    shapeType: 'geometry',
  },
  {
    id: 'nexus-portal',
    title: 'NEXUS CLOUD PLATFORM',
    category: 'Website',
    objective: 'High-conversion interactive web experience engineered for developer adoption.',
    year: '2025',
    accentGradient: 'from-neutral-900 to-[#120427]',
    shapeType: 'matrix',
  },
  {
    id: 'solaris-content',
    title: 'SOLARIS AUDIO LAB',
    category: 'Creative Campaigns',
    objective: 'Cross-platform short-form creative series amplifying new hardware drop.',
    year: '2026',
    accentGradient: 'from-[#1b0838] to-neutral-900',
    shapeType: 'waves',
  },
  {
    id: 'vanguard-meta',
    title: 'VANGUARD VENTURE HUB',
    category: 'Performance Marketing',
    objective: 'Precision lead-generation funnels and targeted algorithmic customer acquisition.',
    year: '2025',
    accentGradient: 'from-neutral-900 to-neutral-800',
    shapeType: 'blocks',
  },
  {
    id: 'aeris-social',
    title: 'AERIS SUSTAINABLE',
    category: 'Social Media',
    objective: 'Editorial storytelling, community growth architecture, and recurring weekly formats.',
    year: '2026',
    accentGradient: 'from-[#0b0314] to-neutral-900',
    shapeType: 'spheres',
  },
  {
    id: 'lumina-studios',
    title: 'LUMINA LIGHTWORKS',
    category: 'Branding',
    objective: 'Brand positioning, packaging design language, and premium art direction.',
    year: '2025',
    accentGradient: 'from-neutral-900 to-[#220745]',
    shapeType: 'geometry',
  },
];

const categories = ['All', 'Branding', 'Website', 'Social Media', 'Performance Marketing', 'Creative Campaigns'];

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const renderAbstractVisual = (type: string, title: string) => {
    switch (type) {
      case 'geometry':
        return (
          <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-neutral-950 p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#5E0ED7_0%,transparent_60%)] opacity-30" />
            <svg className="w-3/4 h-3/4 max-w-[240px] text-white/40" viewBox="0 0 100 100" fill="none">
              <polygon points="50,10 90,80 10,80" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="50" cy="55" r="22" stroke="#5E0ED7" strokeWidth="2" />
              <line x1="50" y1="10" x2="50" y2="80" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
            <div className="absolute bottom-4 right-4 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              SYSTEM // {title.slice(0, 4)}
            </div>
          </div>
        );
      case 'matrix':
        return (
          <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-neutral-950 p-6">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#5E0ED715_1px,transparent_1px),linear-gradient(to_bottom,#5E0ED715_1px,transparent_1px)] bg-[size:16px_16px]" />
            <div className="relative z-10 w-32 h-32 border border-[#5E0ED7]/50 flex items-center justify-center rotate-12 transition-transform duration-500 group-hover:rotate-0">
              <div className="w-20 h-20 border border-white/40 flex items-center justify-center">
                <div className="w-3 h-3 bg-[#5E0ED7] rounded-full" />
              </div>
            </div>
            <div className="absolute bottom-4 right-4 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              GRID // STACK
            </div>
          </div>
        );
      case 'waves':
        return (
          <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-neutral-950 p-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,#5E0ED7_0%,transparent_70%)] opacity-40" />
            <svg className="w-full h-3/4 text-white/50" viewBox="0 0 200 100" fill="none">
              <path d="M0 20 Q 50 80, 100 20 T 200 20" stroke="currentColor" strokeWidth="1.5" />
              <path d="M0 40 Q 50 100, 100 40 T 200 40" stroke="#5E0ED7" strokeWidth="2" />
              <path d="M0 60 Q 50 120, 100 60 T 200 60" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <div className="absolute bottom-4 right-4 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              HARMONIC // FREQ
            </div>
          </div>
        );
      case 'blocks':
        return (
          <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-neutral-950 p-6">
            <div className="grid grid-cols-3 gap-2 w-36 h-36">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className={`border border-neutral-800 transition-colors duration-300 ${
                    i === 4 ? 'bg-[#5E0ED7] border-[#5E0ED7]' : i % 2 === 0 ? 'bg-white/5' : 'bg-transparent'
                  }`}
                />
              ))}
            </div>
            <div className="absolute bottom-4 right-4 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              MATRIX // FUNNEL
            </div>
          </div>
        );
      case 'spheres':
      default:
        return (
          <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-neutral-950 p-6">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/20 animate-pulse" />
              <div className="w-24 h-24 rounded-full border border-[#5E0ED7] flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#5E0ED7] to-neutral-800" />
              </div>
            </div>
            <div className="absolute bottom-4 right-4 text-[9px] font-mono text-neutral-500 uppercase tracking-widest">
              ORBIT // REACH
            </div>
          </div>
        );
    }
  };

  return (
    <section id="work" className="w-full bg-[#FBFBFC] py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-neutral-300">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#5E0ED7]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
                PROVEN EXECUTION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight uppercase text-black">
              SELECTED WORK
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm font-semibold tracking-wider uppercase text-neutral-600 leading-relaxed">
            REPRESENTATIVE WORK IN DIGITAL COMMERCE, BRAND IDENTITY SYSTEMS, AND SCALED ACQUISITION.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 sm:gap-3 my-10 sm:my-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase rounded-none transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-black text-white'
                  : 'bg-white text-neutral-600 border border-neutral-300 hover:border-black hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Work Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-neutral-200 flex flex-col justify-between group overflow-hidden hover:border-black hover:shadow-xl transition-all duration-300"
              >
                {/* Visual Area */}
                <div className="h-64 sm:h-72 w-full overflow-hidden relative">
                  {renderAbstractVisual(project.shapeType, project.title)}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 bg-black/80 text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <span className="text-[10px] font-semibold tracking-widest uppercase px-2 py-1 bg-white/90 text-black">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Details Area */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 border-t border-neutral-100">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-wider uppercase text-black group-hover:text-[#5E0ED7] transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-normal normal-case leading-relaxed">
                      {project.objective}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-neutral-100 flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-widest uppercase text-neutral-400">
                      CATEGORY // {project.category}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-black group-hover:text-[#5E0ED7] transition-colors"
                    >
                      <span>DISCUSS</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
