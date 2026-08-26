import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';
import { Bot, Globe, Monitor, Palette, ChevronDown, CheckCircle2, Terminal, Code2, Sparkles } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('ai-dev');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot':
        return <Bot className="w-6 h-6 text-[#D4FF00]" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-[#D4FF00]" />;
      case 'Monitor':
        return <Monitor className="w-6 h-6 text-[#D4FF00]" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#D4FF00]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#D4FF00]" />;
    }
  };

  return (
    <section id="services" className="py-24 relative bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#D4FF00] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SERVICES & CAPABILITIES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase">
            WHAT I CAN DO <span className="text-[#D4FF00]">FOR YOU</span>
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl font-sans">
            From intelligent voice assistants to custom wedding platforms and desktop software, I bring high performance and sleek designs to every project.
          </p>
        </div>

        {/* Interactive Accordion + Visual Code/Media Canvas Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Accordion List (Left Column) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {SERVICES.map((service) => {
              const isOpen = activeId === service.id;
              return (
                <div
                  key={service.id}
                  className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                    isOpen
                      ? 'bg-[#181b22] border-[#D4FF00]/50 shadow-[0_0_30px_rgba(212,255,0,0.15)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                  {/* Accordion Header */}
                  <button
                    onClick={() => setActiveId(isOpen ? service.id : service.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
                    data-cursor="pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                        {getIcon(service.icon)}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-[#D4FF00] font-semibold uppercase block mb-1">
                          {service.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black font-heading tracking-tight text-white">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className={`p-2 rounded-full transition-transform duration-300 ${
                      isOpen ? 'bg-[#D4FF00] text-[#0b0c10] rotate-180' : 'bg-white/5 text-muted'
                    }`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {/* Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-white/10 space-y-4">
                          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                            {service.description}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                            {service.features.map((feat, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-black/30 p-2.5 rounded-lg border border-white/5">
                                <CheckCircle2 className="w-4 h-4 text-[#D4FF00] shrink-0" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Interactive Dynamic Media/Code Canvas (Right Column) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass-panel p-6 rounded-3xl border border-white/15 space-y-4 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs font-mono text-muted flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-[#D4FF00]" />
                  <span>PREVIEW_ENGINE.TS</span>
                </div>
              </div>

              {/* Display code / snippet for selected service */}
              {(() => {
                const current = SERVICES.find((s) => s.id === activeId) || SERVICES[0];
                return (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-black/80 font-mono text-xs text-[#D4FF00] border border-white/10 overflow-x-auto leading-relaxed shadow-inner">
                      <div className="text-muted text-[10px] uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Code2 className="w-3.5 h-3.5" />
                        <span>// Execution Architecture</span>
                      </div>
                      <pre className="whitespace-pre-wrap">{current.codeSnippet}</pre>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <div className="text-xs font-mono text-white font-bold uppercase tracking-wider">
                        Key Deliverable
                      </div>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {current.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-muted pt-2 border-t border-white/10">
                      <span>STATUS: ACTIVE</span>
                      <span className="text-[#D4FF00]">100% PRODUCTION READY</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
