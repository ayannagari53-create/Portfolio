import React from 'react';
import { motion } from 'motion/react';
import { DEVELOPER_INFO, TIMELINE, PORTRAIT_IMAGE } from '../data';
import { TiltCard } from './TiltCard';
import { Sparkles, Calendar, Lightbulb, Compass, Award, CheckCircle } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#D4FF00] uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" />
            <span>BACKGROUND & JOURNEY</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase">
            ABOUT ME & <span className="text-[#D4FF00]">MY STORY</span>
          </h2>
        </div>

        {/* Top Grid: Bio & Portrait Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <TiltCard className="w-full max-w-md rounded-3xl p-3 glass-panel border border-white/20 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-900">
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Ayan Nagari"
                  className="w-full h-full object-cover object-center filter saturate-105 contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                
                <div className="absolute bottom-5 left-5 right-5 space-y-2">
                  <span className="text-xs font-mono text-[#D4FF00] uppercase font-bold tracking-widest block">
                    BCA STUDENT • DEVELOPER
                  </span>
                  <h3 className="text-2xl font-black font-heading text-white">
                    AYAN NAGARI
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {DEVELOPER_INFO.currentlyExploring.map((tag, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Bio Text & Currently Exploring */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="space-y-4">
              <h3 className="text-3xl sm:text-4xl font-black font-heading text-white flex items-center gap-2">
                {DEVELOPER_INFO.bioHeader}
              </h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans">
                {DEVELOPER_INFO.bioText}
              </p>
            </div>

            {/* Currently Exploring Tags */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="text-xs font-mono text-[#D4FF00] uppercase font-bold tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4FF00]" />
                <span>Currently Exploring</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {DEVELOPER_INFO.currentlyExploring.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3.5 py-2 rounded-xl bg-black/40 border border-[#D4FF00]/40 text-xs font-mono text-white font-semibold flex items-center gap-2 hover:bg-[#D4FF00] hover:text-[#0b0c10] transition-colors"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-[#D4FF00]" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Philosophy Card */}
            <div className="p-6 rounded-2xl bg-[#181b22] border-2 border-[#D4FF00]/40 shadow-[0_0_25px_rgba(212,255,0,0.1)] relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#D4FF00] text-[#0b0c10] shrink-0">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#D4FF00] font-extrabold uppercase tracking-widest block">
                    CORE PHILOSOPHY
                  </span>
                  <p className="text-base sm:text-lg font-bold font-heading text-white italic">
                    "{DEVELOPER_INFO.corePhilosophy}"
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Timeline Grid / Stats Cards */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="w-5 h-5 text-[#D4FF00]" />
            <h3 className="text-2xl font-black font-heading text-white uppercase tracking-tight">
              DEVELOPMENT TIMELINE
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className={`p-6 rounded-2xl border transition-all duration-300 relative flex flex-col justify-between ${
                  item.isCurrent
                    ? 'bg-[#181b22] border-[#D4FF00] shadow-[0_0_25px_rgba(212,255,0,0.2)]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black font-mono text-[#D4FF00]">
                      {item.year}
                    </span>
                    {item.isCurrent && (
                      <span className="px-2.5 py-1 rounded-full bg-[#D4FF00] text-[#0b0c10] text-[10px] font-mono font-bold uppercase animate-pulse">
                        CURRENT FOCUS
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold font-heading text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {item.tags.map((t, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
