import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { TiltCard } from './TiltCard';
import { 
  Rocket, 
  Heart, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  TrendingUp, 
  Layers,
  Briefcase,
  Zap,
  Code2,
  Cpu,
  BarChart3,
  Activity,
  Bot,
  Shield,
  GraduationCap,
  School,
  LineChart,
  Sprout,
  Github,
  SlidersHorizontal,
  Trophy,
  Gamepad2
} from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  onOpenAzi: () => void;
}

const KEY_METRICS = [
  {
    label: 'PROJECTS COMPLETED',
    value: '10+',
    detail: 'Web Apps, AI Tools & Platforms',
    icon: Briefcase,
    accent: '#D4FF00',
    border: 'border-[#D4FF00]/30',
    badge: 'DELIVERED',
    badgeClass: 'bg-[#D4FF00]/10 text-[#D4FF00] border-[#D4FF00]/30',
  },
  {
    label: 'YEARS OF EXPERIENCE',
    value: '2+ YRS',
    detail: 'Active Full-Stack Development',
    icon: Zap,
    accent: '#34d399',
    border: 'border-emerald-500/30',
    badge: '2024 - 2026',
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  },
  {
    label: 'TECH STACK MASTERY',
    value: '12+',
    detail: 'Frameworks, APIs & Modern UI',
    icon: Code2,
    accent: '#22d3ee',
    border: 'border-cyan-500/30',
    badge: 'CORE TOOLS',
    badgeClass: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  },
  {
    label: 'AI & SYSTEM AUTOMATION',
    value: '100%',
    detail: 'Interactive Demos & Live LLMs',
    icon: Cpu,
    accent: '#c084fc',
    border: 'border-purple-500/30',
    badge: 'TESTABLE',
    badgeClass: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  },
];

// Framer Motion Staggered Entrance Variants
const cardsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardItemVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.93,
    rotateX: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      type: 'spring',
      damping: 22,
      stiffness: 240,
      mass: 0.8,
    },
  },
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject, onOpenAzi }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [filterCategory, setFilterCategory] = useState<'all' | 'ai' | 'fintech' | 'agritech' | 'web'>('all');
  const metricsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Key Metrics Cards Entrance Animation
      if (metricsGridRef.current) {
        const metricCards = metricsGridRef.current.querySelectorAll('.metric-card-item');
        if (metricCards.length > 0) {
          gsap.fromTo(
            metricCards,
            {
              opacity: 0,
              y: 40,
              scale: 0.95,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: metricsGridRef.current,
                start: 'top 88%',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }
    });

    return () => ctx.revert();
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const currentProject = PROJECTS[activeIndex];

  // GSAP 3D Tilt & Interactive Hover Handlers for Project Cards
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    // Responsive 3D tilt angles (up to ±18deg for high-impact realism)
    const rotateY = x * 18;
    const rotateX = -y * 18;

    // Update specular glare coordinates
    const px = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const py = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    card.style.setProperty('--mouse-x', `${px}%`);
    card.style.setProperty('--mouse-y', `${py}%`);

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 1200,
      transformOrigin: 'center center',
      scale: 1.035,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleCardMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const img = card.querySelector('.project-card-img');
    const badge = card.querySelector('.project-card-badge');
    const glare = card.querySelector('.project-card-glare');
    const ctaArrow = card.querySelector('.project-card-arrow');

    gsap.to(card, {
      borderColor: '#D4FF00',
      boxShadow: '0 0 35px rgba(212, 255, 0, 0.35), 0 25px 50px rgba(0, 0, 0, 0.75)',
      transformPerspective: 1200,
      duration: 0.3,
      ease: 'power2.out',
    });

    if (glare) {
      gsap.to(glare, { opacity: 1, duration: 0.2 });
    }

    if (img) {
      gsap.to(img, {
        scale: 1.1,
        duration: 0.4,
        ease: 'power2.out',
      });
    }

    if (badge) {
      gsap.to(badge, {
        scale: 1.06,
        backgroundColor: '#D4FF00',
        color: '#0b0c10',
        duration: 0.25,
      });
    }

    if (ctaArrow) {
      gsap.to(ctaArrow, {
        x: 4,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const img = card.querySelector('.project-card-img');
    const badge = card.querySelector('.project-card-badge');
    const glare = card.querySelector('.project-card-glare');
    const ctaArrow = card.querySelector('.project-card-arrow');

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transformPerspective: 1200,
      borderColor: 'rgba(255, 255, 255, 0.15)',
      boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      duration: 0.65,
      ease: 'power3.out',
      overwrite: 'auto',
    });

    if (glare) {
      gsap.to(glare, { opacity: 0, duration: 0.4 });
    }

    if (img) {
      gsap.to(img, {
        scale: 1,
        duration: 0.5,
        ease: 'power2.out',
      });
    }

    if (badge) {
      gsap.to(badge, {
        scale: 1,
        backgroundColor: 'rgba(212, 255, 0, 0.1)',
        color: '#D4FF00',
        duration: 0.3,
      });
    }

    if (ctaArrow) {
      gsap.to(ctaArrow, {
        x: 0,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#D4FF00] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FEATURED SHOWCASE</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase">
            SELECTED <span className="text-[#D4FF00]">PROJECTS</span>
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl font-sans">
            Real-world applications built with voice AI, full-stack frameworks, and interactive designs.
          </p>
        </div>

        {/* Carousel / Slider Navigator Tabs */}
        <div className="flex items-center justify-between gap-3 mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-300 flex items-center gap-2 ${
                  activeIndex === idx
                    ? 'bg-[#D4FF00] text-[#0b0c10] shadow-[0_0_15px_rgba(212,255,0,0.4)]'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
                data-cursor="pointer"
              >
                <span>{String(idx + 1).padStart(2, '0')}.</span>
                <span className="hidden sm:inline">{proj.title.split('—')[0]}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-white/5 hover:bg-[#D4FF00] hover:text-[#0b0c10] text-white transition-colors border border-white/10"
              aria-label="Previous Project"
              data-cursor="pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-white/5 hover:bg-[#D4FF00] hover:text-[#0b0c10] text-white transition-colors border border-white/10"
              aria-label="Next Project"
              data-cursor="pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic Featured Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl relative overflow-hidden transition-colors hover:border-[#D4FF00]/60"
          >
            {/* Left Info Column */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="space-y-2">
                <div className="project-card-badge inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#D4FF00]/10 border border-[#D4FF00]/30 text-[#D4FF00] font-mono text-xs font-bold uppercase transition-all">
                  {currentProject.demoType === 'ai-trade-helper' ? (
                    <LineChart className="w-3.5 h-3.5 text-cyan-400" />
                  ) : currentProject.demoType === 'agrione' ? (
                    <Sprout className="w-3.5 h-3.5 text-emerald-400" />
                  ) : currentProject.demoType === 'azi' ? (
                    <Rocket className="w-3.5 h-3.5" />
                  ) : currentProject.demoType === 'growgen' ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : currentProject.demoType === 'shadow' ? (
                    <Bot className="w-3.5 h-3.5" />
                  ) : currentProject.demoType === 'cybershield' ? (
                    <Shield className="w-3.5 h-3.5" />
                  ) : currentProject.demoType === 'hackverse' ? (
                    <GraduationCap className="w-3.5 h-3.5" />
                  ) : currentProject.demoType === 'edutrack' ? (
                    <School className="w-3.5 h-3.5" />
                  ) : currentProject.demoType === 'athletix' ? (
                    <Trophy className="w-3.5 h-3.5 text-[#D4FF00]" />
                  ) : currentProject.demoType === 'fruit-elemental-shift' ? (
                    <Gamepad2 className="w-3.5 h-3.5 text-[#D4FF00]" />
                  ) : (
                    <Heart className="w-3.5 h-3.5" />
                  )}
                  <span>{currentProject.subtitle}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white tracking-tight leading-tight">
                  {currentProject.title}
                </h3>
                {currentProject.demoType === 'athletix' && currentProject.tagline && (
                  <p className="text-xs sm:text-sm font-mono font-bold text-[#D4FF00] tracking-wide uppercase pt-1">
                    {currentProject.tagline}
                  </p>
                )}
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                {currentProject.overview}
              </p>

              {/* Key Highlights */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted uppercase font-bold tracking-wider">
                  Key Highlights & Capabilities
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {currentProject.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-black/40 p-2.5 rounded-xl border border-white/5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4FF00] shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-muted uppercase font-bold tracking-wider">
                  Technologies Used
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentProject.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-white/10 text-xs font-mono text-white border border-white/10 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onSelectProject(currentProject)}
                  className="px-6 py-3.5 rounded-2xl bg-[#D4FF00] text-[#0b0c10] font-black text-xs uppercase tracking-wider font-heading hover:bg-lime-300 transition-all duration-300 shadow-[0_0_20px_rgba(212,255,0,0.4)] flex items-center gap-2"
                  data-cursor="pointer"
                  data-cursor-text="PREVIEW"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>
                    {currentProject.demoType === 'ai-trade-helper'
                      ? 'View Project'
                      : currentProject.demoType === 'agrione'
                      ? 'View Project'
                      : currentProject.demoType === 'azi'
                      ? 'View Project'
                      : currentProject.demoType === 'growgen'
                      ? 'View Platform'
                      : currentProject.demoType === 'shadow'
                      ? 'View Assistant'
                      : currentProject.demoType === 'hackverse'
                      ? 'View Academy'
                      : currentProject.demoType === 'edutrack'
                      ? 'View Portal'
                      : currentProject.demoType === 'cybershield'
                      ? 'View Experience'
                      : currentProject.demoType === 'athletix'
                      ? 'View Project'
                      : currentProject.demoType === 'fruit-elemental-shift'
                      ? 'Project Details'
                      : 'View Websites'}
                  </span>
                </button>

                {currentProject.githubUrl && (
                  <a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider font-heading transition-colors border border-white/15 flex items-center gap-2"
                    data-cursor="pointer"
                  >
                    <Github className="w-4 h-4 text-white" />
                    <span>GitHub Repository</span>
                  </a>
                )}

                {currentProject.liveUrl && currentProject.liveUrl !== '#' && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-2xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 font-bold text-xs uppercase tracking-wider font-heading transition-all duration-200 border border-cyan-500/35 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:border-cyan-400"
                    data-cursor="pointer"
                  >
                    <ExternalLink className="w-4 h-4 text-cyan-400" />
                    <span>Live Demo</span>
                  </a>
                )}

                {currentProject.demoType === 'azi' && (
                  <button
                    onClick={onOpenAzi}
                    className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider font-heading transition-colors border border-white/15 flex items-center gap-2"
                    data-cursor="pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4FF00]" />
                    <span>Test AZI Live</span>
                  </button>
                )}
              </div>

            </div>

            {/* Right Interactive Visual Image Frame */}
            <div className="lg:col-span-6">
              <TiltCard className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black group">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={currentProject.image}
                    alt={currentProject.title}
                    className="project-card-img w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                  <button
                    onClick={() => onSelectProject(currentProject)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="p-4 rounded-full bg-[#D4FF00] text-[#0b0c10] shadow-[0_0_30px_#D4FF00] font-bold text-xs flex items-center gap-2 uppercase tracking-wider">
                      <Play className="w-4 h-4 fill-current" />
                      <span>Interactive Demo</span>
                    </div>
                  </button>
                </div>
              </TiltCard>
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Statistics Overview & Key Metrics Section */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/20">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black font-heading text-white uppercase tracking-wider flex items-center gap-2">
                  <span>KEY METRICS & TRACK RECORD</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Summary of builds, engineering experience, and technical capabilities
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-emerald-400 w-fit">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>ACTIVE DEVELOPMENT • 2026</span>
            </div>
          </div>

          {/* 4-Card Metrics Grid */}
          <div ref={metricsGridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
            {KEY_METRICS.map((metric, idx) => {
              const IconComp = metric.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className={`metric-card-item glass-panel p-5 sm:p-6 rounded-2xl border ${metric.border} bg-[#12141a]/80 flex flex-col justify-between space-y-3 relative overflow-hidden group transition-colors duration-300 shadow-lg will-change-transform cursor-pointer`}
                >
                  {/* Subtle Top Accent (Blur-Free) */}
                  <div
                    className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-15 pointer-events-none transition-opacity group-hover:opacity-30"
                    style={{ background: `radial-gradient(circle, ${metric.accent}, transparent 70%)` }}
                  />

                  {/* Header: Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className="p-2.5 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 duration-200"
                      style={{
                        backgroundColor: `${metric.accent}15`,
                        borderColor: `${metric.accent}30`,
                        color: metric.accent,
                      }}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${metric.badgeClass}`}>
                      {metric.badge}
                    </span>
                  </div>

                  {/* Value & Label */}
                  <div className="space-y-1 pt-1">
                    <span
                      className="text-3xl sm:text-4xl font-black font-heading tracking-tight block drop-shadow-sm transition-transform group-hover:translate-x-0.5"
                      style={{ color: metric.accent }}
                    >
                      {metric.value}
                    </span>
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
                      {metric.label}
                    </span>
                  </div>

                  {/* Micro Detail */}
                  <p className="text-[11px] text-slate-400 font-sans border-t border-white/10 pt-2.5 leading-snug">
                    {metric.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* All Project Cards Grid Header & Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D4FF00]" />
              <h3 className="text-xl font-black font-heading text-white uppercase tracking-wider">
                ALL PROJECT CARDS
              </h3>
            </div>
            
            {/* Interactive Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Projects', count: PROJECTS.length },
                { id: 'ai', label: 'AI & Machine Learning', count: PROJECTS.filter(p => p.category === 'ai' || p.category === 'fintech' || p.category === 'agritech').length },
                { id: 'fintech', label: 'FinTech', count: PROJECTS.filter(p => p.category === 'fintech').length },
                { id: 'agritech', label: 'AgriTech', count: PROJECTS.filter(p => p.category === 'agritech').length },
                { id: 'web', label: 'Web & Systems', count: PROJECTS.filter(p => p.category === 'web' || p.category === 'software').length },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilterCategory(cat.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all duration-200 flex items-center gap-1.5 border ${
                    filterCategory === cat.id
                      ? 'bg-[#D4FF00] text-[#0b0c10] border-[#D4FF00] shadow-[0_0_15px_rgba(212,255,0,0.3)]'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                  data-cursor="pointer"
                >
                  <span>{cat.label}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    filterCategory === cat.id ? 'bg-black/20 text-black' : 'bg-white/10 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <motion.div
            variants={cardsContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1, margin: "0px 0px -60px 0px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ perspective: 1200 }}
          >
            {PROJECTS.filter((p) => {
              if (filterCategory === 'all') return true;
              if (filterCategory === 'ai') return p.category === 'ai' || p.category === 'fintech' || p.category === 'agritech';
              if (filterCategory === 'fintech') return p.category === 'fintech';
              if (filterCategory === 'agritech') return p.category === 'agritech';
              if (filterCategory === 'web') return p.category === 'web' || p.category === 'software';
              return true;
            }).map((project, idx) => (
              <motion.div
                key={project.id}
                variants={cardItemVariants}
                onMouseEnter={handleCardMouseEnter}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => {
                  const globalIdx = PROJECTS.findIndex(p => p.id === project.id);
                  if (globalIdx !== -1) setActiveIndex(globalIdx);
                  onSelectProject(project);
                }}
                className="project-grid-card relative overflow-hidden glass-panel p-5 rounded-2xl border border-white/15 bg-[#12141a] cursor-pointer flex flex-col justify-between space-y-4 will-change-transform [transform-style:preserve-3d] transition-colors duration-300"
                data-cursor="pointer"
                data-cursor-text="EXPLORE"
              >
                {/* Dynamic 3D Specular Glare Sheen */}
                <div
                  className="project-card-glare pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(212,255,0,0.22),transparent_65%)]"
                  style={{ zIndex: 1 }}
                />

                <div className="space-y-3 relative z-10 [transform-style:preserve-3d]">
                  {/* Card Thumbnail Frame with 3D Float Depth */}
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/10 [transform:translateZ(24px)] transition-transform duration-300 shadow-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-card-img w-full h-full object-cover will-change-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-black/90 text-[10px] font-mono text-[#D4FF00] border border-[#D4FF00]/40 font-bold shadow-md">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Card Info with 3D Lift */}
                  <div className="space-y-1.5 pt-1 [transform:translateZ(28px)]">
                    <div className="flex items-center gap-2">
                      <span className={`project-card-badge inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase transition-all duration-200 ${
                        project.category === 'fintech'
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                          : project.category === 'agritech'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/20'
                      }`}>
                        {project.demoType === 'athletix'
                          ? 'MULTI-SPORT PLATFORM'
                          : project.category === 'fintech'
                          ? 'AI & FINTECH'
                          : project.category === 'agritech'
                          ? 'AI & AGRITECH'
                          : project.category}
                      </span>
                      {project.githubUrl && (
                        <span className="text-[10px] font-mono text-slate-500">
                          • Repo Available
                        </span>
                      )}
                    </div>
                    <h4 className="text-lg font-black font-heading text-white tracking-tight leading-snug line-clamp-1 group-hover:text-[#D4FF00] transition-colors">
                      {project.title.replace('—', '•')}
                    </h4>
                    {project.demoType === 'athletix' && project.tagline && (
                      <p className="text-[11px] font-mono font-semibold text-[#D4FF00]/90 truncate">
                        {project.tagline}
                      </p>
                    )}
                    <p className="text-xs text-slate-400 line-clamp-2 font-sans leading-relaxed">
                      {project.overview}
                    </p>
                    {project.demoType === 'athletix' && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {['Student', 'Athlete', 'Organizer', 'Admin'].map((role) => (
                          <span
                            key={role}
                            className="px-1.5 py-0.5 rounded bg-[#D4FF00]/10 border border-[#D4FF00]/25 text-[9px] font-mono font-bold text-[#D4FF00] uppercase"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Tech Tags & CTA with 3D Layering */}
                <div className="space-y-3 pt-2 border-t border-white/10 relative z-10 [transform:translateZ(22px)]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, project.demoType === 'athletix' ? 4 : 3).map((tech, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-slate-300 border border-white/5">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > (project.demoType === 'athletix' ? 4 : 3) && (
                      <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-slate-400 border border-white/5">
                        +{project.techStack.length - (project.demoType === 'athletix' ? 4 : 3)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#D4FF00] group">
                    <span className="flex items-center gap-1.5">
                      <Play className="w-3 h-3 fill-current" />
                      <span>{project.demoType === 'athletix' ? 'VIEW PROJECT' : 'EXPLORE PROJECT'}</span>
                    </span>
                    <ExternalLink className="project-card-arrow w-3.5 h-3.5 opacity-80 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

