import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TiltCard } from '../components/3d/TiltCard';
import { HeavyButton } from '../components/3d/MagneticButton';
import { usePageTransition } from '../components/PageTransitionOverlay';
import { useLanguage } from '../context/LanguageContext';
import { ProjectItem } from '../types';

interface WorkPageProps {
  onOpenMenu: () => void;
}

const projectsData: ProjectItem[] = [
  {
    id: 'lumina-dynamics',
    title: 'LUMINA DYNAMICS',
    client: 'AUTONOMOUS LOGISTICS',
    category: 'Branding',
    description: 'A sovereign brand identity and modular design language for a next-generation robotics platform.',
    challenge: 'Unify disparate product sub-brands into a singular, high-precision visual authority that instills investor and enterprise customer confidence.',
    solution: 'Engineered a monolithic typographic system, high-contrast dark visual guidelines, and mathematical grid foundations.',
    year: '2025',
    metrics: 'FLAGSHIP IDENTITY',
    tags: ['STRATEGY', 'LOGOTYPE', 'GUIDELINES', 'ART DIRECTION'],
    accentGradient: 'from-[#5E0ED7]/30 via-black to-[#080808]',
    shapeType: 'geometry',
  },
  {
    id: 'hyperion-cloud',
    title: 'HYPERION CLOUD',
    client: 'DEV INFRASTRUCTURE',
    category: 'Websites',
    description: 'High-speed conversion architecture and cinematic interactive portal for distributed developer tools.',
    challenge: 'Transform dense technical infrastructure documentation into a visceral, fast-loading narrative that converts technical directors.',
    solution: 'Built with modern React and custom GPU-accelerated micro-interactions delivering a sub-second Time to Interactive.',
    year: '2025',
    metrics: 'WEB PRODUCT',
    tags: ['REACT', 'HIGH PERFORMANCE', 'UI/UX', 'INTERACTION'],
    accentGradient: 'from-blue-900/20 via-black to-[#050505]',
    shapeType: 'matrix',
  },
  {
    id: 'velocity-media',
    title: 'VELOCITY MEDIA',
    client: 'CONTEMPORARY COMMERCE',
    category: 'Social',
    description: 'Audience growth engine and high-retention short-form motion design system.',
    challenge: 'Overcome organic algorithmic stagnation and establish a distinctive aesthetic presence across key visual channels.',
    solution: 'Devised an episodic content framework, bespoke typography templates, and motion-heavy video pacing.',
    year: '2026',
    metrics: 'ORGANIC GROWTH',
    tags: ['REELS', 'MOTION', 'STRATEGY', 'PRODUCTION'],
    accentGradient: 'from-[#5E0ED7]/25 via-black to-[#050505]',
    shapeType: 'waves',
  },
  {
    id: 'aegis-ventures',
    title: 'AEGIS VENTURES',
    client: 'INVESTMENT PARTNERS',
    category: 'Campaigns',
    description: 'Flagship brand launch campaign orchestrated across search, performance media, and private placements.',
    challenge: 'Position a premium technology investment fund with uncompromising credibility within a concentrated 4-week window.',
    solution: 'Crafted a cinematic brand video, multi-channel billboard graphics, and an interactive digital investor dossier.',
    year: '2025',
    metrics: 'OMNICHANNEL LAUNCH',
    tags: ['META ADS', 'GOOGLE', 'CREATIVE HOOKS', 'CAMPAIGN'],
    accentGradient: 'from-purple-950/40 via-black to-[#080808]',
    shapeType: 'blocks',
  },
  {
    id: 'strata-systems',
    title: 'STRATA SYSTEMS',
    client: 'COMPUTATIONAL ARCHITECTURE',
    category: 'Websites',
    description: 'Editorial web experience highlighting proprietary enterprise data models with spatial depth.',
    challenge: 'Communicate complex technical capabilities in an elevated, consumer-grade visual narrative.',
    solution: 'Developed an interactive digital canvas with custom shader effects and responsive multi-touch controls.',
    year: '2026',
    metrics: 'SPATIAL WEB',
    tags: ['REACT', 'SPATIAL UI', 'ARCHITECTURE', 'SPEED'],
    accentGradient: 'from-[#050505] via-[#080808] to-[#5E0ED7]/30',
    shapeType: 'spheres',
  },
  {
    id: 'vertex-collective',
    title: 'VERTEX COLLECTIVE',
    client: 'DESIGN CONSULTANCY',
    category: 'Branding',
    description: 'Monochromatic corporate identity and kinetic typography suite for an architectural consultancy.',
    challenge: 'Express radical minimalism without feeling sterile, empty, or forgettable.',
    solution: 'Formulated a bespoke grid with variable font weight pairings and custom physical print guidelines.',
    year: '2025',
    metrics: 'IDENTITY & SYSTEM',
    tags: ['PRINT', 'SYSTEMS', 'IDENTITY', 'POSITIONING'],
    accentGradient: 'from-[#080808] via-[#5E0ED7]/20 to-black',
    shapeType: 'geometry',
  },
];

const categories = ['ALL', 'BRANDING', 'WEBSITES', 'SOCIAL', 'CAMPAIGNS'];

export const WorkPage: React.FC<WorkPageProps> = ({ onOpenMenu }) => {
  const { projectId } = useParams();
  const { navigateWithTransition } = usePageTransition();
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() => {
    if (projectId) {
      return projectsData.find((p) => p.id === projectId) || null;
    }
    return null;
  });

  const categories = [
    { key: 'ALL', label: t.work.filterAll },
    { key: 'BRANDING', label: t.work.filterBranding },
    { key: 'WEBSITES', label: t.work.filterWebsites },
    { key: 'SOCIAL', label: t.work.filterSocial },
    { key: 'CAMPAIGNS', label: t.work.filterCampaigns },
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === 'ALL') return true;
    return project.category.toUpperCase() === activeCategory;
  });

  const handleOpenProject = (project: ProjectItem) => {
    setActiveProject(project);
  };

  const handleCloseProject = () => {
    setActiveProject(null);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-hidden selection:bg-[#5E0ED7] selection:text-white">
      {/* Top Navbar */}
      <div className="sticky top-0 z-30">
        <Navbar onOpenMenu={onOpenMenu} darkTheme={true} />
      </div>

      {/* Page Hero */}
      <section className="w-full pt-20 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 border-b border-neutral-900 bg-[#000000] relative overflow-hidden">
        {/* Subtle atmospheric ambient glow */}
        <div className="absolute top-10 right-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5E0ED7]" />
            <span className="text-xs font-mono font-black tracking-[0.3em] text-[#5E0ED7] uppercase">
              {t.work.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mb-6 font-['Inter',sans-serif]">
            {t.work.heroTitle}
          </h1>

          <p className="text-lg sm:text-2xl font-medium tracking-tight text-[#B8B8B8] max-w-4xl leading-relaxed">
            {t.work.heroSubtitle}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2.5 pt-8">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-6 py-2.5 text-xs font-black tracking-[0.25em] uppercase transition-all duration-200 cursor-pointer border ${
                  activeCategory === cat.key
                    ? 'bg-[#5E0ED7] text-white border-[#5E0ED7] shadow-[0_4px_20px_rgba(94,14,215,0.4)]'
                    : 'bg-[#050505] text-[#B8B8B8] border-neutral-900 hover:border-neutral-700 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-4 flex items-center gap-2 text-xs font-mono text-neutral-500 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7] animate-pulse" />
            <span>Viewing {filteredProjects.length} projects &bull; Click card to inspect case study</span>
          </div>
        </div>
      </section>

      {/* Dark Gallery Portfolio Grid */}
      <section className="w-full pt-10 pb-20 sm:pb-28 px-5 sm:px-8 md:px-12 bg-[#030303] border-b border-neutral-900" id="portfolio-grid">
        <div className="max-w-7xl mx-auto">
          {/* Semantic H2 heading restoring document outline */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-900">
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-[#5E0ED7] uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E0ED7]" />
              Portfolio Index &bull; {filteredProjects.length} Engagements
            </h2>
            <span className="text-xs font-mono text-neutral-500 uppercase hidden sm:inline">Active Commercial Deployments</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <TiltCard
                key={project.id}
                className="bg-[#050505] border border-neutral-900 hover:border-[#5E0ED7] shadow-[0_8px_30px_rgba(0,0,0,0.8)] transition-all cursor-pointer group flex flex-col justify-between overflow-hidden"
                onClick={() => handleOpenProject(project)}
              >
                {/* Visual Abstract Preview Stage */}
                <div className={`w-full h-64 bg-gradient-to-br ${project.accentGradient} relative flex items-center justify-center p-6 overflow-hidden border-b border-neutral-900`}>
                  {/* Abstract Graphic Vector Shapes */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-75 transition-opacity duration-400 pointer-events-none">
                    {project.shapeType === 'geometry' && (
                      <div className="w-32 h-32 border-2 border-[#5E0ED7] rotate-12 transition-transform duration-500 group-hover:rotate-45" />
                    )}
                    {project.shapeType === 'matrix' && (
                      <div className="grid grid-cols-3 gap-3">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <div key={i} className="w-6 h-6 border border-white/40" />
                        ))}
                      </div>
                    )}
                    {project.shapeType === 'waves' && (
                      <div className="w-40 h-40 rounded-full border border-dashed border-[#5E0ED7] flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full border border-white/40" />
                      </div>
                    )}
                    {project.shapeType === 'blocks' && (
                      <div className="flex gap-2">
                        <div className="w-8 h-24 border border-white/40" />
                        <div className="w-8 h-32 border border-[#5E0ED7]" />
                        <div className="w-8 h-16 border border-white/20" />
                      </div>
                    )}
                    {project.shapeType === 'spheres' && (
                      <div className="w-28 h-28 rounded-full border border-white/60 transition-transform duration-500 group-hover:scale-110" />
                    )}
                  </div>

                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[10px] font-mono font-black tracking-widest px-3 py-1 bg-black/80 text-[#B8B8B8] border border-neutral-800 uppercase backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 right-4 z-10">
                    <div className="w-9 h-9 rounded-full bg-[#080808] border border-neutral-800 text-white flex items-center justify-center group-hover:bg-[#5E0ED7] group-hover:border-[#5E0ED7] transition-all shadow-md">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Project Details Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-[#777777] mb-2">
                      <span>{project.year}</span>
                      <span className="text-[#5E0ED7]">{project.metrics}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white group-hover:text-[#5E0ED7] transition-colors mb-3">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-bold uppercase tracking-wide mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags and CTA Action */}
                  <div className="pt-4 border-t border-neutral-900 space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-mono font-medium tracking-wider px-2 py-0.5 bg-[#000000] border border-neutral-800 text-neutral-400 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#5E0ED7] transition-colors">
                      <span className="flex items-center gap-1">
                        View Case Study
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                      <span className="text-xs font-mono text-neutral-500">SPEC: ARCH-0{project.id}</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#050505] border border-neutral-800 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-[0_20px_60px_rgba(0,0,0,0.95)] relative text-white"
            >
              {/* Top Banner Abstract Preview */}
              <div className={`w-full h-56 bg-gradient-to-br ${activeProject.accentGradient} p-8 flex flex-col justify-between relative border-b border-neutral-900`}>
                <button
                  onClick={handleCloseProject}
                  className="self-end w-9 h-9 rounded-full bg-[#080808] hover:bg-[#5E0ED7] text-white flex items-center justify-center transition-all cursor-pointer border border-neutral-800"
                  aria-label={t.work.closeCaseStudy}
                >
                  <X className="w-4 h-4" />
                </button>

                <div>
                  <span className="text-xs font-mono font-black tracking-widest px-3 py-1 bg-black text-[#5E0ED7] border border-neutral-800 uppercase">
                    {t.work.badge} / {activeProject.category}
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-white mt-3">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-8 sm:p-12 space-y-8">
                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-[#080808] border border-neutral-900">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase">
                      {t.work.challengeLabel}
                    </span>
                    <p className="text-xs sm:text-sm text-[#B8B8B8] mt-2.5 leading-relaxed font-bold uppercase tracking-wide">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div className="p-6 bg-[#080808] border border-neutral-900">
                    <span className="text-xs font-mono font-black text-[#5E0ED7] uppercase">
                      {t.work.solutionLabel}
                    </span>
                    <p className="text-xs sm:text-sm text-[#B8B8B8] mt-2.5 leading-relaxed font-bold uppercase tracking-wide">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                {/* System Specifications */}
                <div>
                  <h4 className="text-xs font-mono font-black tracking-widest text-[#777777] uppercase mb-3">
                    {t.work.deliverablesLabel}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono font-bold px-3 py-1 bg-[#000000] text-white border border-neutral-800 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs font-mono text-[#777777] uppercase font-bold">
                    DEPLOYED IN PRODUCTION • {activeProject.year}
                  </div>

                  <HeavyButton
                    onClick={() => {
                      handleCloseProject();
                      navigateWithTransition('/contact', '08', `PROJECT: ${activeProject.title}`);
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-[#5E0ED7] hover:bg-[#4e09b5] text-white text-xs font-black tracking-[0.2em] uppercase border border-[#5E0ED7]"
                  >
                    <span>{t.work.ctaButton}</span>
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </HeavyButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
