import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Download, X, FileText, CheckCircle2, GraduationCap, Award, Linkedin, Instagram, ExternalLink } from 'lucide-react';
import { DEVELOPER_INFO } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4FF00', '#ffffff', '#22c55e']
    });
  };

  const handleDownload = () => {
    triggerConfetti();
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-3xl bg-[#12141a] border border-[#D4FF00]/40 rounded-3xl shadow-[0_0_60px_rgba(212,255,0,0.2)] overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="p-5 bg-[#181b22] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#D4FF00] text-[#0b0c10]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-black text-white text-lg tracking-tight">
                  AYAN NAGARI — RESUME
                </h3>
                <p className="text-xs text-muted font-mono">
                  BCA Student & Full-Stack AI Developer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors font-mono text-xs flex items-center gap-1.5 border border-white/10"
                aria-label="Back to Portfolio"
              >
                <span>← Back</span>
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-bold font-mono text-xs flex items-center gap-2 hover:bg-lime-300 transition-colors shadow-[0_0_15px_#D4FF00]"
              >
                <Download className="w-4 h-4" />
                <span>Save / Print PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label="Close Resume Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div id="printable-resume" className="p-6 sm:p-8 space-y-8 bg-grid-pattern text-slate-200">
            {/* Header Info */}
            <div className="pb-6 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black font-heading text-white">AYAN NAGARI</h1>
                <p className="text-xs font-mono text-[#D4FF00] mt-1 font-bold uppercase">
                  BCA Student • AI Developer • Web Specialist
                </p>
              </div>
              <div className="text-xs font-mono text-slate-400 space-y-1">
                <div>
                  <a
                    href={DEVELOPER_INFO.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4FF00] transition-colors"
                  >
                    Instagram: @{DEVELOPER_INFO.socialLinks.instagramHandle}
                  </a>
                </div>
                <div>
                  <a
                    href={DEVELOPER_INFO.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4FF00] transition-colors"
                  >
                    LinkedIn: {DEVELOPER_INFO.socialLinks.linkedinHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono text-[#D4FF00] font-extrabold uppercase tracking-widest">
                // PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                Passionate BCA student and developer dedicated to building AI-powered applications, system automation tools, and responsive modern web experiences. Hands-on experience with Gemini API, Python automation, React 19, and full-stack systems.
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono text-[#D4FF00] font-extrabold uppercase tracking-widest flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#D4FF00]" />
                <span>EDUCATION</span>
              </h2>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white font-heading">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Focus on Computer Science, AI Software, Database Systems, & Web Architecture
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[#D4FF00]">2025 - PRESENT</span>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono text-[#D4FF00] font-extrabold uppercase tracking-widest flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4FF00]" />
                <span>KEY PROJECTS</span>
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white font-heading">AZI — Personal AI Assistant</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4FF00]/20 text-[#D4FF00]">Kotlin, Python & Gemini API</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans">
                    Advanced Zenith Intelligence: portfolio technical representative with dynamic RAG retrieval plus a native Android assistant engineered with Kotlin & Jetpack Compose.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white font-heading">WEDDING WEBSITES — Custom Digital Experiences</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">React & Tailwind</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans">
                    Custom wedding platforms featuring RSVP manager, event timelines, venue maps, photo galleries, and audio ambience.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white font-heading">GROWGEN — Digital Growth Platform</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400">HTML, CSS & JavaScript</span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans">
                    Modern digital growth platform concept focusing on innovation, clean interactive interfaces, animated sections, and user engagement metrics.
                  </p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono text-[#D4FF00] font-extrabold uppercase tracking-widest">
                // TECHNICAL SKILLS
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-muted block text-[10px]">LANGUAGES</span>
                  <span className="text-white font-bold">Python, Java, JS, HTML5, CSS3</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-muted block text-[10px]">WEB & UI</span>
                  <span className="text-white font-bold">React, Tailwind CSS, Node.js</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-muted block text-[10px]">AI & APIS</span>
                  <span className="text-white font-bold">Gemini API, OpenAI API, REST APIs</span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                  <span className="text-muted block text-[10px]">DB & TOOLS</span>
                  <span className="text-white font-bold">PostgreSQL, Supabase, Git & GitHub, Vercel</span>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Action */}
          <div className="p-4 bg-[#181b22] border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider font-heading transition-colors border border-white/15"
            >
              ← Back to Portfolio
            </button>
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-black text-xs uppercase tracking-wider font-heading hover:bg-lime-300 transition-colors shadow-[0_0_20px_#D4FF00]"
            >
              Download PDF Version Now
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
