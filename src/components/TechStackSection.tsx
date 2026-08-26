import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TECH_STACK } from '../data';
import { TechItem } from '../types';
import { 
  FileCode, Coffee, Code2, Layout, Paintbrush, Database, 
  Atom, Server, Sparkles, Box, Cpu, Bot, Network, Mic, 
  HardDrive, GitBranch, Terminal, Cloud, Search, Layers 
} from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Languages', 'Web & Frameworks', 'AI & APIs', 'Databases & Tools'];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileCode': return <FileCode className="w-5 h-5 text-[#D4FF00]" />;
      case 'Coffee': return <Coffee className="w-5 h-5 text-[#D4FF00]" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-[#D4FF00]" />;
      case 'Layout': return <Layout className="w-5 h-5 text-[#D4FF00]" />;
      case 'Paintbrush': return <Paintbrush className="w-5 h-5 text-[#D4FF00]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#D4FF00]" />;
      case 'Atom': return <Atom className="w-5 h-5 text-[#D4FF00]" />;
      case 'Server': return <Server className="w-5 h-5 text-[#D4FF00]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#D4FF00]" />;
      case 'Box': return <Box className="w-5 h-5 text-[#D4FF00]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#D4FF00]" />;
      case 'Bot': return <Bot className="w-5 h-5 text-[#D4FF00]" />;
      case 'Network': return <Network className="w-5 h-5 text-[#D4FF00]" />;
      case 'Mic': return <Mic className="w-5 h-5 text-[#D4FF00]" />;
      case 'HardDrive': return <HardDrive className="w-5 h-5 text-[#D4FF00]" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-[#D4FF00]" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-[#D4FF00]" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-[#D4FF00]" />;
      default: return <Code2 className="w-5 h-5 text-[#D4FF00]" />;
    }
  };

  const filteredTech = TECH_STACK.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="tech-stack" className="py-24 relative bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#D4FF00] uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>SKILLS & TECHNOLOGIES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase">
            MY TECH <span className="text-[#D4FF00]">STACK</span>
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl font-sans">
            Languages, frameworks, database systems, and AI APIs I build with every day.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#D4FF00] text-[#0b0c10] shadow-[0_0_15px_rgba(212,255,0,0.4)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill or API..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4FF00] font-mono transition-colors"
            />
          </div>

        </div>

        {/* Tech Grid Cards */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {filteredTech.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.name}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D4FF00]/50 hover:bg-[#181b22] transition-all duration-300 space-y-3 group shadow-lg"
              data-cursor="pointer"
              data-cursor-text={item.name}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 group-hover:bg-[#D4FF00]/10 transition-colors">
                  {getIcon(item.icon)}
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/10 text-slate-300 group-hover:text-[#D4FF00]">
                  {item.tag}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold font-heading text-white group-hover:text-[#D4FF00] transition-colors">
                  {item.name}
                </h3>
                <span className="text-[11px] text-muted font-mono block">
                  {item.category}
                </span>
              </div>

              {/* Progress Meter Bar */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[10px] font-mono text-muted">
                  <span>Proficiency</span>
                  <span className="text-[#D4FF00] font-bold">{item.level}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.level}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-lime-400 to-[#D4FF00] rounded-full shadow-[0_0_8px_#D4FF00]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredTech.length === 0 && (
          <div className="text-center py-12 text-slate-400 font-mono text-sm">
            No technologies match "{searchQuery}". Try searching for Python, React, or AI.
          </div>
        )}

      </div>
    </section>
  );
};
