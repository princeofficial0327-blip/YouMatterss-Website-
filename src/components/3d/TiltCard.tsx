import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  perspective?: number;
  scaleOnHover?: number;
  onClick?: () => void;
}

/**
 * 3D Architectural Surface Card.
 * Adheres strictly to the NO CURSOR TRACKING mandate:
 * - Completely devoid of mouse tracking, mouse coordinates, and cursor detection.
 * - Uses physical depth elevation, subtle automatic perspective shift, and luxury dark glass styling.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  perspective = 1200,
  scaleOnHover = 1.015,
  onClick,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{ perspective: `${perspective}px` }}
      className="relative transform-gpu"
    >
      <motion.div
        animate={{
          y: isHovered ? -4 : 0,
          scale: isHovered ? scaleOnHover : 1,
          rotateX: isHovered ? 1.5 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 24,
          stiffness: 220,
          mass: 0.9,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        className={`relative overflow-hidden transition-all duration-300 transform-gpu rounded-[28px] sm:rounded-[32px] ${className}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}

        {/* Very subtle blue/purple atmospheric ambient edge glow (0.04-0.06 opacity) */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(94,14,215,0.12) 0%, rgba(37,99,235,0.04) 50%, transparent 80%)',
          }}
        />
      </motion.div>
    </div>
  );
};
