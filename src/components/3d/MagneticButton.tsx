import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Heavy, physical luxury interface control.
 * Follows strict physical weighted rules:
 * - NO mouse coordinate tracking
 * - On hover: slight elevation, slight scale (1.015), subtle depth
 * - On click: brief physical compression, slight scale-down (0.975), subtle depth change
 */
export const HeavyButton: React.FC<ButtonProps> = ({
  children,
  className = '',
  onClick,
  ...props
}) => {
  return (
    <motion.button
      whileHover={{
        y: -2,
        scale: 1.015,
        transition: { type: 'spring', damping: 25, stiffness: 350, mass: 0.8 },
      }}
      whileTap={{
        y: 1,
        scale: 0.975,
        transition: { duration: 0.1, ease: 'easeOut' },
      }}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer select-none group border border-transparent shadow-[0_4px_20px_rgba(0,0,0,0.8)] hover:shadow-[0_8px_30px_rgba(94,14,215,0.25)] active:shadow-[0_2px_10px_rgba(0,0,0,0.9)] ${className}`}
      {...(props as any)}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute inset-0 bg-[#5E0ED7]/0 group-hover:bg-[#5E0ED7]/15 transition-colors duration-300 pointer-events-none" />
    </motion.button>
  );
};

// Aliased as MagneticButton for backwards compatibility, completely devoid of cursor tracking
export const MagneticButton = HeavyButton;
