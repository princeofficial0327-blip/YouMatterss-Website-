import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface HoverArrowProps {
  className?: string;
  size?: number;
}

export const HoverArrow: React.FC<HoverArrowProps> = ({
  className = '',
  size = 16,
}) => {
  return (
    <motion.span
      className={`inline-flex items-center justify-center overflow-hidden relative ${className}`}
      whileHover="hovered"
      initial="initial"
    >
      <motion.span
        variants={{
          initial: { x: 0, y: 0 },
          hovered: { x: 3, y: -3 },
        }}
        transition={{ type: 'spring', damping: 12, stiffness: 200 }}
      >
        <ArrowUpRight size={size} />
      </motion.span>
    </motion.span>
  );
};
