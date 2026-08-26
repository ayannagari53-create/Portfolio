import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  FileDown,
  MessageSquare,
  Copy,
  Check,
  Zap,
  Bot,
  ArrowUp,
  X,
  Sparkles,
} from 'lucide-react';
import { DEVELOPER_INFO } from '../data';

interface QuickActionsProps {
  onOpenResume: () => void;
  onOpenKairo: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onOpenResume,
  onOpenKairo,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  const discordId = "ayannagari_110";

  // Track scroll position to reveal when scrolled past the Hero section
  useEffect(() => {
    const handleScroll = () => {
      const heroElement = document.getElementById('home');
      if (heroElement) {
        const heroBottom = heroElement.offsetTop + heroElement.offsetHeight;
        // Show when scrolled past 60% of the Hero section or > 350px
        setIsVisible(window.scrollY > Math.min(heroBottom * 0.6, 400));
      } else {
        setIsVisible(window.scrollY > 350);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = async (text: string, actionKey: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAction(actionKey);
      setTimeout(() => {
        setCopiedAction((prev) => (prev === actionKey ? null : prev));
      }, 2200);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  };

  const handleDownloadCV = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.85, x: 0.9 },
      colors: ['#D4FF00', '#22c55e', '#38bdf8'],
    });
    onOpenResume();
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="floating-quick-actions"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-auto"
        >
          {/* Action List Popup / Deck */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.92 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="glass-panel p-3 rounded-2xl border border-white/20 shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl bg-[#0b0c10]/95 flex flex-col gap-2 min-w-[230px] border-[#D4FF00]/30"
              >
                <div className="flex items-center justify-between pb-2 border-b border-white/10 px-2 pt-1">
                  <span className="text-[11px] font-mono font-bold text-[#D4FF00] uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>QUICK ACTIONS</span>
                  </span>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="Close Quick Actions"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 1. Download / View CV */}
                <button
                  id="qa-download-cv"
                  onClick={handleDownloadCV}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-[#D4FF00]/10 hover:border-[#D4FF00]/40 border border-white/5 text-left text-xs font-mono transition-all group"
                >
                  <div className="flex items-center gap-2.5 text-slate-200 group-hover:text-white">
                    <div className="p-1.5 rounded-lg bg-white/5 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-[#0b0c10] transition-colors">
                      <FileDown className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold">Download CV / Resume</span>
                      <span className="text-[10px] text-slate-400 font-sans">PDF Format</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#D4FF00] group-hover:underline">
                    VIEW
                  </span>
                </button>

                {/* 2. Copy Discord ID */}
                <button
                  id="qa-copy-discord"
                  onClick={() => handleCopy(discordId, 'discord')}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-[#D4FF00]/10 hover:border-[#D4FF00]/40 border border-white/5 text-left text-xs font-mono transition-all group"
                >
                  <div className="flex items-center gap-2.5 text-slate-200 group-hover:text-white">
                    <div className="p-1.5 rounded-lg bg-white/5 text-indigo-400 group-hover:bg-indigo-400 group-hover:text-[#0b0c10] transition-colors">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold">Copy Discord ID</span>
                      <span className="text-[10px] text-slate-400 font-sans">
                        @{discordId}
                      </span>
                    </div>
                  </div>
                  {copiedAction === 'discord' ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 animate-pulse">
                      <Check className="w-3 h-3" /> Copied!
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                  )}
                </button>

                {/* 3. Chat with Kairo AI */}
                <button
                  id="qa-open-kairo"
                  onClick={() => {
                    setIsExpanded(false);
                    onOpenKairo();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#D4FF00]/15 to-cyan-500/15 hover:from-[#D4FF00]/25 hover:to-cyan-500/25 border border-[#D4FF00]/30 text-left text-xs font-mono transition-all group"
                >
                  <div className="flex items-center gap-2.5 text-white">
                    <div className="p-1.5 rounded-lg bg-[#D4FF00] text-[#0b0c10]">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-[#D4FF00] flex items-center gap-1">
                        Kairo AI Assistant
                        <Sparkles className="w-3 h-3" />
                      </span>
                      <span className="text-[10px] text-slate-300 font-sans">
                        Ask questions about Ayan
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#D4FF00]">
                    CHAT
                  </span>
                </button>

                {/* 4. Scroll to Top */}
                <button
                  id="qa-scroll-top"
                  onClick={scrollToTop}
                  className="w-full flex items-center justify-center gap-2 py-1.5 rounded-lg text-[11px] font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-colors border-t border-white/5 mt-1"
                >
                  <ArrowUp className="w-3 h-3" />
                  <span>Scroll to Top</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Action Floating Cluster / Pill */}
          <div className="flex items-center gap-2 bg-[#0b0c10]/90 p-1.5 rounded-full border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl">
            {/* Direct Quick Download CV Button */}
            <button
              id="fab-download-cv"
              onClick={handleDownloadCV}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-all relative group"
              title="Download CV"
              aria-label="Download CV"
            >
              <FileDown className="w-4 h-4 text-emerald-400" />
              {/* Tooltip */}
              <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-2 px-2 py-1 rounded bg-black/90 text-[10px] font-mono text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
                Download CV
              </span>
            </button>

            {/* Direct Quick Copy Discord Button */}
            <button
              id="fab-copy-discord"
              onClick={() => handleCopy(discordId, 'discord')}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-all relative group"
              title="Copy Discord ID"
              aria-label="Copy Discord ID"
            >
              {copiedAction === 'discord' ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <MessageSquare className="w-4 h-4 text-indigo-400" />
              )}
              {/* Tooltip */}
              <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-2 px-2 py-1 rounded bg-black/90 text-[10px] font-mono text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
                {copiedAction === 'discord' ? 'Discord Copied!' : 'Copy Discord ID'}
              </span>
            </button>

            {/* Main Toggle / Expand Button */}
            <button
              id="fab-toggle-actions"
              onClick={() => setIsExpanded((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(212,255,0,0.3)] ${
                isExpanded
                  ? 'bg-white text-black'
                  : 'bg-[#D4FF00] text-[#0b0c10] hover:bg-lime-300 hover:scale-105'
              }`}
              aria-label="Toggle Quick Actions Menu"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">Actions</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
