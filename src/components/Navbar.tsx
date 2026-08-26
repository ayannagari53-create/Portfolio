import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, Bot, Sparkles, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onOpenKairo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, onOpenKairo }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'services', 'about', 'tech-stack', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Tech Stack', href: '#tech-stack', id: 'tech-stack' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel py-3 px-5 sm:px-6 shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/10'
            : 'bg-transparent py-4 px-2'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF00] rounded-lg p-1"
            data-cursor="pointer"
            data-cursor-text="AYAN"
          >
            <div className="w-9 h-9 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-black flex items-center justify-center text-lg font-heading shadow-[0_0_15px_rgba(212,255,0,0.4)] group-hover:scale-105 transition-transform duration-300">
              AN
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight leading-none text-var(--text-primary) flex items-center gap-1">
                AYAN NAGARI
                <span className="inline-block w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
              </span>
              <span className="text-[10px] font-mono text-muted tracking-wider uppercase">
                AI & Web Dev
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-black/20 dark:bg-black/40 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'text-[#0b0c10] font-bold'
                      : 'text-muted hover:text-white dark:hover:text-white'
                  }`}
                  data-cursor="pointer"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#D4FF00] rounded-full shadow-[0_0_12px_rgba(212,255,0,0.5)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Availability Status Badge */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="truncate max-w-[150px]">Available for work</span>
            </div>

            {/* Ask Kairo AI Button */}
            <button
              onClick={onOpenKairo}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#181b22] dark:bg-white/10 hover:bg-[#D4FF00]/20 hover:border-[#D4FF00] border border-white/15 text-xs font-medium text-white transition-all duration-300 shadow-sm"
              aria-label="Ask Kairo AI assistant"
              data-cursor="pointer"
              data-cursor-text="KAIRO"
            >
              <Bot className="w-3.5 h-3.5 text-[#D4FF00] animate-bounce" />
              <span className="hidden sm:inline font-mono">Ask Kairo AI</span>
              <Sparkles className="w-3 h-3 text-[#D4FF00]" />
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#D4FF00] hover:text-[#D4FF00] transition-colors focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              data-cursor="pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#D4FF00]" />
              ) : (
                <Moon className="w-4 h-4 text-slate-800" />
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:text-[#D4FF00] focus-visible:ring-2 focus-visible:ring-[#D4FF00]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-3 max-w-7xl mx-auto glass-panel p-5 rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available for new projects
                </div>
                <span className="text-xs font-mono text-muted">MENU</span>
              </div>

              <div className="grid grid-cols-1 gap-1 py-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-[#D4FF00]/10 hover:text-[#D4FF00] text-sm font-semibold transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-muted" />
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenKairo();
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#D4FF00] text-[#0b0c10] font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Bot className="w-4 h-4" />
                  Chat with Kairo AI
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
