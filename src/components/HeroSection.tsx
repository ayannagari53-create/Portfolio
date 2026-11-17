import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Download, Sparkles, Terminal, Cpu, Code2, ShieldCheck, Flame } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { DEVELOPER_INFO, PORTRAIT_IMAGE } from '../data';

interface HeroSectionProps {
  onOpenResume: () => void;
  onOpenAzi: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume, onOpenAzi }) => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Background Decorative Glow Spheres (Blur-Free Radial Gradients) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(212,255,0,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start gap-6 text-left"
          >
            {/* Status / Subheadline Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-[#D4FF00]/40 text-[#D4FF00] text-xs sm:text-sm font-mono font-semibold shadow-[0_0_20px_rgba(212,255,0,0.15)]">
              <Sparkles className="w-4 h-4 text-[#D4FF00] animate-spin" style={{ animationDuration: '6s' }} />
              <span>{DEVELOPER_INFO.title}</span>
            </div>

            {/* Main Name Heading */}
            <div className="space-y-2">
              <span className="text-xs sm:text-sm font-mono text-muted tracking-widest uppercase block">
                PORTFOLIO 2026
              </span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-heading tracking-tight leading-[0.95] text-white">
                AYAN <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4FF00] via-lime-200 to-emerald-400 drop-shadow-[0_0_35px_rgba(212,255,0,0.3)]">
                  NAGARI
                </span>
              </h1>
            </div>

            {/* Headline */}
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-200 tracking-wide max-w-2xl">
              {DEVELOPER_INFO.headline}
            </h2>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-slate-400 font-sans leading-relaxed max-w-xl">
              {DEVELOPER_INFO.tagline}
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#D4FF00] text-[#0b0c10] font-black text-sm uppercase tracking-wider font-heading hover:bg-lime-300 transition-all duration-300 shadow-[0_0_25px_rgba(212,255,0,0.4)] hover:shadow-[0_0_35px_rgba(212,255,0,0.6)] hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto text-center"
                data-cursor="pointer"
                data-cursor-text="WORK"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#D4FF00] text-white text-sm font-bold font-heading uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,255,0,0.2)] w-full sm:w-auto"
                data-cursor="pointer"
                data-cursor-text="RESUME"
              >
                <Download className="w-4 h-4 text-[#D4FF00]" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Micro Stats Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-6 w-full max-w-lg">
              <div>
                <span className="text-2xl sm:text-3xl font-black font-heading text-white flex items-center gap-1">
                  AI <span className="text-[#D4FF00]">+</span>
                </span>
                <span className="text-xs text-muted font-mono">Specialist</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-heading text-white flex items-center gap-1">
                  100<span className="text-[#D4FF00]">%</span>
                </span>
                <span className="text-xs text-muted font-mono">Real Code</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black font-heading text-white flex items-center gap-1">
                  2026<span className="text-[#D4FF00]">⚡</span>
                </span>
                <span className="text-xs text-muted font-mono">BCA Student</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Floating Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <TiltCard maxTilt={15} className="rounded-3xl p-3 glass-panel border border-white/20 shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-square">
                  {/* Portrait Image */}
                  <img
                    src={PORTRAIT_IMAGE}
                    alt="Ayan Nagari - Developer Portrait"
                    className="w-full h-full object-cover object-center filter saturate-105 contrast-105 transform hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-transparent opacity-80" />

                  {/* Floating Badges inside frame */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/85 border border-white/20 text-xs font-mono text-white">
                    <Terminal className="w-3.5 h-3.5 text-[#D4FF00]" />
                    <span>Ayan Nagari</span>
                  </div>

                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D4FF00] text-[#0b0c10] font-mono text-[11px] font-bold shadow-lg">
                    <Flame className="w-3.5 h-3.5" />
                    <span>AI Dev</span>
                  </div>

                  {/* Bottom Text inside frame */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/90 border border-white/10 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#D4FF00] uppercase font-semibold">
                        Gemini Live API & Full-Stack
                      </span>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-xs text-slate-300 font-sans line-clamp-2">
                      Passionate about turning ideas into real-world AI software & web products.
                    </p>
                  </div>
                </div>
              </TiltCard>

              {/* Floating Orbiting Tech Badges outside card */}
              <motion.button
                type="button"
                onClick={onOpenAzi}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 z-20 hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel border border-[#D4FF00]/50 hover:border-[#D4FF00] text-xs font-mono text-white shadow-xl text-left transition-colors"
                data-cursor="pointer"
                data-cursor-text="AZI"
                aria-label="Open AZI AI Assistant"
              >
                <Cpu className="w-4 h-4 text-[#D4FF00]" />
                <div>
                  <div className="font-bold">AZI AI Assistant</div>
                  <div className="text-[10px] text-muted">Advanced Zenith Intelligence</div>
                </div>
              </motion.button>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                className="absolute -top-6 -right-4 z-20 hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#181b22] border border-white/15 text-xs font-mono text-slate-200 shadow-xl"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>React 19 & Python</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
