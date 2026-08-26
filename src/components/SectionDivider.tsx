import React, { useId } from 'react';
import { motion } from 'motion/react';

export type SectionDividerVariant = 'wave' | 'cyber-line' | 'circuit-wave' | 'gradient-beam';

interface SectionDividerProps {
  variant?: SectionDividerVariant;
  accentColor?: string;
  secondaryColor?: string;
  label?: string;
  flip?: boolean;
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  variant = 'wave',
  accentColor = '#D4FF00',
  secondaryColor = '#22d3ee',
  label,
  flip = false,
  className = '',
}) => {
  const uniqueId = useId().replace(/:/g, '');

  return (
    <div
      className={`relative w-full overflow-hidden pointer-events-none select-none my-0 py-6 sm:py-8 z-10 flex flex-col items-center justify-center ${className} ${
        flip ? 'rotate-180' : ''
      }`}
      aria-hidden="true"
    >
      {/* Wave Variant */}
      {variant === 'wave' && (
        <div className="w-full relative flex items-center justify-center">
          <svg
            className="w-full h-16 sm:h-20 lg:h-24 max-w-7xl mx-auto opacity-70"
            viewBox="0 0 1440 120"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id={`grad-wave-1-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accentColor} stopOpacity="0" />
                <stop offset="25%" stopColor={accentColor} stopOpacity="0.25" />
                <stop offset="50%" stopColor={secondaryColor} stopOpacity="0.7" />
                <stop offset="75%" stopColor={accentColor} stopOpacity="0.25" />
                <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
              </linearGradient>

              <linearGradient id={`grad-wave-2-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={secondaryColor} stopOpacity="0" />
                <stop offset="35%" stopColor={accentColor} stopOpacity="0.4" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="65%" stopColor={secondaryColor} stopOpacity="0.4" />
                <stop offset="100%" stopColor={secondaryColor} stopOpacity="0" />
              </linearGradient>

              <filter id={`glow-filter-${uniqueId}`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background ambient undulating wave */}
            <motion.path
              d="M0,60 C320,110 480,10 720,60 C960,110 1120,15 1440,60"
              stroke={`url(#grad-wave-1-${uniqueId})`}
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0.8, opacity: 0.4 }}
              animate={{
                d: [
                  "M0,60 C320,110 480,10 720,60 C960,110 1120,15 1440,60",
                  "M0,60 C360,20 520,105 720,55 C920,5 1100,100 1440,60",
                  "M0,60 C320,110 480,10 720,60 C960,110 1120,15 1440,60",
                ],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Foreground crisp resonant wave with glow */}
            <motion.path
              d="M0,60 C360,20 540,95 720,60 C900,25 1080,95 1440,60"
              stroke={`url(#grad-wave-2-${uniqueId})`}
              strokeWidth="2.5"
              filter={`url(#glow-filter-${uniqueId})`}
              fill="none"
              animate={{
                d: [
                  "M0,60 C360,20 540,95 720,60 C900,25 1080,95 1440,60",
                  "M0,60 C300,95 500,20 720,65 C940,110 1140,25 1440,60",
                  "M0,60 C360,20 540,95 720,60 C900,25 1080,95 1440,60",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Kinetic pulse particle traveling along the center */}
            <motion.circle
              r="3.5"
              fill={accentColor}
              filter={`url(#glow-filter-${uniqueId})`}
              animate={{
                cx: [200, 720, 1240, 720, 200],
                cy: [60, 60, 60, 60, 60],
                opacity: [0.2, 0.9, 0.2, 0.9, 0.2],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>
      )}

      {/* Cyber Line Variant */}
      {variant === 'cyber-line' && (
        <div className="w-full relative flex items-center justify-center max-w-7xl mx-auto px-4">
          <svg
            className="w-full h-10 sm:h-12 opacity-80"
            viewBox="0 0 1200 48"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id={`grad-cyber-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accentColor} stopOpacity="0" />
                <stop offset="20%" stopColor={accentColor} stopOpacity="0.3" />
                <stop offset="50%" stopColor={accentColor} stopOpacity="0.9" />
                <stop offset="80%" stopColor={secondaryColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor={secondaryColor} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Base hairline */}
            <line
              x1="0"
              y1="24"
              x2="1200"
              y2="24"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />

            {/* Stepped tech path */}
            <path
              d="M100,24 L480,24 L520,38 L680,38 L720,24 L1100,24"
              stroke={`url(#grad-cyber-${uniqueId})`}
              strokeWidth="1.5"
              fill="none"
            />

            {/* Animated Laser Pulse Dash */}
            <motion.path
              d="M100,24 L480,24 L520,38 L680,38 L720,24 L1100,24"
              stroke={accentColor}
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="60 300"
              animate={{
                strokeDashoffset: [400, -400],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Center diamond nodes */}
            <circle cx="520" cy="38" r="2.5" fill={accentColor} />
            <circle cx="680" cy="38" r="2.5" fill={secondaryColor} />
            <rect x="597" y="35" width="6" height="6" fill={accentColor} transform="rotate(45 600 38)" />
          </svg>
        </div>
      )}

      {/* Circuit Wave Variant */}
      {variant === 'circuit-wave' && (
        <div className="w-full relative flex items-center justify-center max-w-7xl mx-auto px-4">
          <svg
            className="w-full h-14 sm:h-16 opacity-75"
            viewBox="0 0 1200 60"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id={`grad-circ-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accentColor} stopOpacity="0" />
                <stop offset="30%" stopColor={accentColor} stopOpacity="0.4" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="70%" stopColor={accentColor} stopOpacity="0.4" />
                <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Sine oscillation with harmonic ripple */}
            <motion.path
              d="M50,30 Q300,5 600,30 T1150,30"
              stroke={`url(#grad-circ-${uniqueId})`}
              strokeWidth="1.5"
              fill="none"
              animate={{
                d: [
                  "M50,30 Q300,5 600,30 T1150,30",
                  "M50,30 Q300,55 600,30 T1150,30",
                  "M50,30 Q300,5 600,30 T1150,30",
                ],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.path
              d="M100,30 Q450,55 600,30 T1100,30"
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="1"
              strokeDasharray="4 6"
              fill="none"
              animate={{
                d: [
                  "M100,30 Q450,55 600,30 T1100,30",
                  "M100,30 Q450,5 600,30 T1100,30",
                  "M100,30 Q450,55 600,30 T1100,30",
                ],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>
      )}

      {/* Gradient Beam Variant */}
      {variant === 'gradient-beam' && (
        <div className="w-full relative flex items-center justify-center max-w-6xl mx-auto px-4">
          <div className="relative w-full flex items-center justify-center">
            {/* Soft Ambient Glow */}
            <div
              className="absolute h-8 w-3/4 rounded-full blur-xl opacity-20 pointer-events-none"
              style={{ backgroundColor: accentColor }}
            />

            {/* Tapered Neon Beam Line */}
            <div
              className="h-[1.5px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent 0%, ${accentColor}40 25%, ${accentColor} 50%, ${secondaryColor}40 75%, transparent 100%)`,
              }}
            />

            {/* Traveling Light Pulse */}
            <motion.div
              className="absolute h-[3px] w-32 rounded-full blur-[1px]"
              style={{
                background: `linear-gradient(90deg, transparent, ${accentColor}, #ffffff, ${accentColor}, transparent)`,
              }}
              animate={{
                x: ['-250%', '250%'],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </div>
      )}

      {/* Optional Central Tech Badge or Flow Indicator */}
      {label && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0b0c10]/90 backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-widest uppercase text-slate-300 shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            <span
              className="w-1.5 h-1.5 rounded-full animate-ping"
              style={{ backgroundColor: accentColor }}
            />
            <span style={{ color: accentColor }}>{label}</span>
          </div>
        </div>
      )}
    </div>
  );
};
