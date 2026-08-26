import React from 'react';
import { DEVELOPER_INFO } from '../data';
import { ArrowUp, Instagram, Linkedin, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#08090c] pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-black flex items-center justify-center font-heading text-sm shadow-[0_0_15px_#D4FF00]">
                AN
              </div>
              <span className="text-2xl font-black font-heading tracking-tight text-white">
                AYAN NAGARI
              </span>
            </div>
            <p className="text-xs font-mono text-[#D4FF00] font-bold tracking-widest uppercase">
              CODE. CREATE. INNOVATE.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_INFO.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-[#D4FF00] hover:text-[#0b0c10] text-white transition-colors border border-white/10"
              aria-label="Instagram Profile"
              data-cursor="pointer"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href={DEVELOPER_INFO.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 hover:bg-[#D4FF00] hover:text-[#0b0c10] text-white transition-colors border border-white/10"
              aria-label="LinkedIn Profile"
              data-cursor="pointer"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-bold hover:bg-lime-300 transition-colors shadow-[0_0_15px_#D4FF00]"
              aria-label="Scroll back to top"
              data-cursor="pointer"
              data-cursor-text="TOP"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div>
            © 2026 Ayan Nagari. All rights reserved.
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <span>Built with React 19, Tailwind, & Gemini AI</span>
            <Sparkles className="w-3.5 h-3.5 text-[#D4FF00]" />
          </div>
        </div>

      </div>
    </footer>
  );
};
