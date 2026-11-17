import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverText, setHoverText] = useState('');

  useEffect(() => {
    // Check if device supports fine pointer (mouse/trackpad)
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest('a, button, input, select, textarea, [data-cursor="pointer"], [role="button"]');
      if (interactiveEl) {
        setIsHovered(true);
        const customText = interactiveEl.getAttribute('data-cursor-text');
        setHoverText(customText || '');
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Glow Ring */}
      <motion.div
        aria-hidden="true"
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-[#D4FF00] mix-blend-difference flex items-center justify-center font-mono text-[10px] uppercase font-bold text-[#0b0c10] bg-[#D4FF00]/10"
        animate={{
          x: position.x - (isHovered ? 28 : 14),
          y: position.y - (isHovered ? 28 : 14),
          width: isHovered ? 56 : 28,
          height: isHovered ? 56 : 28,
          scale: isClicked ? 0.8 : 1,
          backgroundColor: isHovered ? 'rgba(212, 255, 0, 0.85)' : 'rgba(212, 255, 0, 0.15)',
        }}
        transition={{
          type: 'spring',
          damping: 25,
          stiffness: 300,
          mass: 0.3,
        }}
      >
        {hoverText && (
          <span className="text-black font-bold tracking-tight text-[9px] truncate max-w-[48px] px-1">
            {hoverText}
          </span>
        )}
      </motion.div>

      {/* Center Precise Dot */}
      <motion.div
        aria-hidden="true"
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[10000] w-2 h-2 rounded-full bg-[#D4FF00] shadow-[0_0_8px_#D4FF00]"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: isHovered ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 400,
        }}
      />
    </>
  );
};
