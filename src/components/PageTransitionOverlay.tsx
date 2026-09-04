import React, { createContext, useContext, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export interface RouteMeta {
  path: string;
  number: string;
  name: string;
  tagline: string;
}

export const ROUTES_REGISTRY: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    number: '00',
    name: 'HOME',
    tagline: 'WHERE LUXURY MEETS PERFORMANCE',
  },
  '/story': {
    path: '/story',
    number: '01',
    name: 'STORY',
    tagline: 'EVERY BUSINESS HAS A STORY',
  },
  '/expertise': {
    path: '/expertise',
    number: '02',
    name: 'EXPERTISE',
    tagline: 'WHAT WE DO • CREATIVE. DIGITAL. PERFORMANCE.',
  },
  '/studios': {
    path: '/studios',
    number: '03',
    name: 'STUDIOS',
    tagline: 'ONE STUDIO. MANY WAYS TO BUILD.',
  },
  '/work': {
    path: '/work',
    number: '04',
    name: 'WORK',
    tagline: 'BUILT TO BE SEEN.',
  },
  '/feedback': {
    path: '/feedback',
    number: '05',
    name: 'FEEDBACK',
    tagline: 'PEOPLE WHO MATTER.',
  },
  '/pricing': {
    path: '/pricing',
    number: '06',
    name: 'PRICING',
    tagline: 'SIMPLE PLANS. SERIOUS PERFORMANCE.',
  },
  '/about': {
    path: '/about',
    number: '07',
    name: 'ABOUT',
    tagline: 'WE BELIEVE YOU MATTER.',
  },
  '/contact': {
    path: '/contact',
    number: '08',
    name: 'CONTACT',
    tagline: "LET'S BUILD SOMETHING THAT MATTERS.",
  },
};

interface TransitionContextType {
  isTransitioning: boolean;
  targetMeta: RouteMeta | null;
  navigateWithTransition: (path: string, customNumber?: string, customLabel?: string) => void;
}

const PageTransitionContext = createContext<TransitionContextType>({
  isTransitioning: false,
  targetMeta: null,
  navigateWithTransition: () => {},
});

export const usePageTransition = () => useContext(PageTransitionContext);

export const PageTransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetMeta, setTargetMeta] = useState<RouteMeta | null>(null);

  const navigateWithTransition = useCallback(
    (path: string, customNumber?: string, customLabel?: string) => {
      // If already on the same path, skip
      if (location.pathname === path && !customLabel) return;

      const baseRoute = ROUTES_REGISTRY[path] || {
        path,
        number: customNumber || '00',
        name: customLabel || path.replace('/', '').toUpperCase() || 'EXPLORE',
        tagline: 'WHERE LUXURY MEETS PERFORMANCE',
      };

      setTargetMeta(baseRoute);
      setIsTransitioning(true);

      // Phase 1: Heavy physical transition layer sweeps in (controlled deceleration)
      const navTimer = setTimeout(() => {
        navigate(path);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, 480);

      // Phase 2: Staggered smooth physical release (total duration ~1.0s)
      const finishTimer = setTimeout(() => {
        setIsTransitioning(false);
      }, 1050);

      return () => {
        clearTimeout(navTimer);
        clearTimeout(finishTimer);
      };
    },
    [navigate, location.pathname]
  );

  return (
    <PageTransitionContext.Provider
      value={{
        isTransitioning,
        targetMeta,
        navigateWithTransition,
      }}
    >
      {/* Content wrapper with physical compression / depth-shift on transition */}
      <motion.div
        animate={{
          scale: isTransitioning ? 0.975 : 1,
          filter: isTransitioning ? 'blur(2px) brightness(0.7)' : 'blur(0px) brightness(1)',
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen bg-black"
      >
        {children}
      </motion.div>

      <PageTransition3DOverlay
        isVisible={isTransitioning}
        meta={targetMeta}
      />
    </PageTransitionContext.Provider>
  );
};

interface PageTransition3DOverlayProps {
  isVisible: boolean;
  meta: RouteMeta | null;
}

export const PageTransition3DOverlay: React.FC<PageTransition3DOverlayProps> = ({
  isVisible,
  meta,
}) => {
  return (
    <AnimatePresence mode="wait">
      {isVisible && meta && (
        <motion.div
          id="heavy-room-transition"
          key="heavy-3d-overlay"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 0.98,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] bg-[#000000] text-white flex flex-col items-center justify-center select-none overflow-hidden"
          style={{ perspective: '1400px' }}
        >
          {/* Subtle Blue & Purple Atmospheric Ambient Lighting (0.05-0.08 max) */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(94,14,215,0.25)_0%,rgba(37,99,235,0.05)_45%,rgba(0,0,0,0.95)_75%)] pointer-events-none" />

          {/* Architectural Stage Border Frame */}
          <div className="absolute inset-6 sm:inset-12 border border-neutral-900 pointer-events-none" />

          {/* Central 3D Physical Typography & Room Entry */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.04 }}
            transition={{
              type: 'spring',
              damping: 26,
              stiffness: 180,
              mass: 1.2,
            }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Top Brand Identifier */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs sm:text-sm font-black tracking-[0.35em] text-[#B8B8B8] uppercase">
                YOUMATTERS
              </span>
            </div>

            {/* Destination Number — Heavy, Massive, Purple Accent */}
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl sm:text-9xl md:text-[11rem] font-black tracking-tighter text-[#5E0ED7] leading-none select-none font-['Inter',sans-serif] drop-shadow-[0_10px_40px_rgba(94,14,215,0.35)]"
            >
              {meta.number}
            </motion.span>

            {/* Destination Name — Extremely Large, Heavy Bold White Typography */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white mt-1 mb-4 leading-none"
            >
              {meta.name}
            </motion.h2>

            {/* Destination Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.26, duration: 0.4 }}
              className="text-xs sm:text-sm md:text-base font-bold tracking-[0.3em] uppercase text-[#B8B8B8]"
            >
              {meta.tagline}
            </motion.p>

            {/* Controlled Physical Progress Indicator */}
            <div className="w-24 sm:w-36 h-[2px] bg-neutral-900 overflow-hidden mt-8">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  repeat: Infinity,
                  duration: 0.9,
                  ease: 'easeInOut',
                }}
                className="w-full h-full bg-[#5E0ED7]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
