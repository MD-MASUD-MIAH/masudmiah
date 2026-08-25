import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { useCursor } from '../context/CursorContext';
import { IconFigma } from './SocialIcons';
import {
  Atom,
  Globe,
  Server,
  Database,
  Palette,
  Cpu,
  ShoppingBag,
  Sparkles,
  Layers,
  CheckCircle2,
  Code,
  GitBranch,
  Zap
} from 'lucide-react';

const iconMap = {
  Atom,
  Globe,
  Server,
  Database,
  Palette,
  Cpu,
  ShoppingBag,
  Sparkles,
  Layers,
  Code,
  GitBranch,
  Zap,
  Figma: IconFigma,
};

export function TechStack() {
  const { setCursor, resetCursor } = useCursor();
  const [selectedTech, setSelectedTech] = useState(portfolioData.techStack[0]);

  return (
    <section id="stack" className="relative py-28 px-0 w-11/12 mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#454545]/15 pb-8"
      >
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#454545] uppercase tracking-widest mb-3">
            <Layers className="h-4 w-4" />
            <span>TECHNICAL SKILLS & TOOLKIT</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1A1A1A] tracking-tight">
            MY TECH STACK & TOOLS
          </h2>
        </div>
        <p className="mt-4 md:mt-0 max-w-md text-sm text-[#666666] font-mono leading-relaxed">
          Interactive breakdown of my core technical stack, featuring Figma UI/UX, Shopify Liquid, React, MERN stack, Firebase, and web tools.
        </p>
      </motion.div>

      {/* Grid of Floating Tech Badges with Scroll Animation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioData.techStack.map((tech, idx) => {
          const IconComponent = iconMap[tech.iconName] || Layers;
          const isSelected = selectedTech?.id === tech.id;

          return (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setSelectedTech(tech)}
              onMouseEnter={() => setCursor({ text: 'INSPECT', variant: 'hover' })}
              onMouseLeave={resetCursor}
              className={`group relative glass-card rounded-[6px] p-6 transition-all duration-300 cursor-pointer border transform-gpu bg-white ${
                isSelected
                  ? 'border-[#454545] shadow-lg -translate-y-2'
                  : 'border-[#454545]/15 hover:border-[#454545]/40 hover:-translate-y-2'
              }`}
            >
              {/* Top Row: Icon & Level Tag */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#454545]/15 bg-[#454545]/5 text-[#454545] transition-all duration-300 group-hover:scale-105">
                  <IconComponent className="h-6 w-6" />
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-[6px] border border-[#454545]/15 bg-[#454545]/5 text-[#666666] group-hover:text-[#454545] group-hover:border-[#454545]/40">
                  {tech.level}
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="font-display text-2xl font-bold text-[#1A1A1A] group-hover:text-[#454545] transition-colors">
                {tech.name}
              </h3>
              <p className="font-mono text-xs text-[#666666] mt-1">
                {tech.category}
              </p>

              {/* Description */}
              <p className="mt-4 text-xs text-[#444444] leading-relaxed font-sans">
                {tech.description}
              </p>

              {/* Bottom Indicator */}
              <div className="mt-6 pt-4 border-t border-[#454545]/10 flex items-center justify-between font-mono text-[10px] text-[#666666]">
                <span className="flex items-center gap-1.5">
                  <Code className="h-3 w-3 text-[#454545]" /> CORE TOOL
                </span>
                <span className="text-[#454545] group-hover:underline">CLICK TO EXPAND</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Tech Inspector Panel */}
      {selectedTech && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-12 glass-card rounded-[6px] p-8 border border-[#454545]/20 bg-white relative overflow-hidden shadow-md"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-[6px] border border-[#454545]/20 bg-[#454545]/10 text-[#454545]">
                {React.createElement(iconMap[selectedTech.iconName] || Layers, { className: 'h-7 w-7' })}
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h4 className="font-display text-3xl font-bold text-[#1A1A1A]">{selectedTech.name}</h4>
                  <span className="font-mono text-xs px-3 py-1 rounded-[6px] bg-[#454545]/10 text-[#454545] border border-[#454545]/20 font-bold">
                    CORE PRODUCTION TOOL
                  </span>
                </div>
                <p className="font-mono text-xs text-[#666666] mt-1">{selectedTech.category} — Mastery Level: {selectedTech.level}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
              <div className="flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#454545]/5 border border-[#454545]/15 text-[#1A1A1A]">
                <CheckCircle2 className="h-4 w-4 text-[#454545]" />
                <span>Production Ready</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-[6px] bg-[#454545]/5 border border-[#454545]/15 text-[#1A1A1A]">
                <CheckCircle2 className="h-4 w-4 text-[#454545]" />
                <span>Best Engineering Practices</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
