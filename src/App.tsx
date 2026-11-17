import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { TechStackSection } from './components/TechStackSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { AziChatModal } from './components/AziChatModal';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SectionDivider } from './components/SectionDivider';
import { QuickActions } from './components/QuickActions';
import { Project } from './types';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'dark' | 'light') || 'dark';
  });

  const [isAziOpen, setIsAziOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // GSAP ScrollTrigger Setup for Crisp Staggered Entrance Animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sectionIds = ['services', 'about', 'tech-stack', 'projects', 'contact'];

    sectionIds.forEach((id) => {
      const sectionEl = document.getElementById(id);
      if (!sectionEl) return;

      // Inner Elements Staggered Reveal on Viewport Entrance (no blur)
      const revealChildren = sectionEl.querySelectorAll('.gsap-reveal');
      if (revealChildren.length > 0) {
        gsap.fromTo(
          revealChildren,
          {
            opacity: 0,
            y: 40,
            scale: 0.97,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen relative selection:bg-[#D4FF00] selection:text-[#0b0c10] overflow-x-hidden">
      {/* Top Viewport Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Custom Interactive Cursor */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenAzi={() => setIsAziOpen(true)}
      />

      {/* Main Page Layout */}
      <main id="main-content">
        <HeroSection
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenAzi={() => setIsAziOpen(true)}
        />

        <SectionDivider
          variant="wave"
          accentColor="#D4FF00"
          secondaryColor="#22d3ee"
          label="SERVICES & CAPABILITIES"
        />

        <ServicesSection />

        <SectionDivider
          variant="cyber-line"
          accentColor="#22d3ee"
          secondaryColor="#34d399"
          label="DEVELOPER PROFILE"
        />

        <AboutSection />

        <SectionDivider
          variant="circuit-wave"
          accentColor="#34d399"
          secondaryColor="#D4FF00"
          label="CORE TOOLCHAIN"
        />

        <TechStackSection />

        <SectionDivider
          variant="gradient-beam"
          accentColor="#c084fc"
          secondaryColor="#D4FF00"
          label="PORTFOLIO BUILDS"
        />

        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenAzi={() => setIsAziOpen(true)}
        />

        <SectionDivider
          variant="wave"
          accentColor="#D4FF00"
          secondaryColor="#c084fc"
          label="CONNECT & COLLABORATE"
          flip={true}
        />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Actions (visible after scrolling past Hero) */}
      <QuickActions
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenAzi={() => setIsAziOpen(true)}
      />

      {/* Interactive Modals */}
      <AziChatModal
        isOpen={isAziOpen}
        onClose={() => setIsAziOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ProjectDetailModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenAzi={() => {
          setSelectedProject(null);
          setIsAziOpen(true);
        }}
      />
    </div>
  );
}
