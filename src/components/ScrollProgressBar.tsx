import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#D4FF00] origin-left z-[100] shadow-[0_0_12px_#D4FF00,0_0_24px_rgba(212,255,0,0.8)] pointer-events-none"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
};
