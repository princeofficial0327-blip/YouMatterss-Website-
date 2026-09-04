import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxElementProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
  depth?: number;
}

export const ParallaxElement: React.FC<ParallaxElementProps> = ({
  children,
  offset = 40,
  className = '',
  depth = 0,
}) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <motion.div
      style={{
        y,
        rotateZ: depth ? rotate : 0,
        transform: depth ? `translateZ(${depth}px)` : undefined,
      }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};
