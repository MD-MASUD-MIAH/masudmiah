import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreviews';
import { useCursor } from '../context/CursorContext';
import { Layers, ArrowUpRight, Award } from 'lucide-react';

export function FeaturedProjects({ onSelectProject }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <section id="projects" className="relative py-28 px-0 w-11/12 mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="mb-16 border-b border-[#454545]/15 pb-8"
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#454545] uppercase tracking-widest mb-3">
          <Layers className="h-4 w-4" />
          <span>FEATURED SHOWCASE</span>
        </div>
        <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1A1A1A] tracking-tight">
          SELECTED WORKS
        </h2>
      </motion.div>

      {/* Projects Grid: 3 Cards in 1 Row on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {portfolioData.projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            onClick={() => onSelectProject(project)}
            onMouseEnter={() => setCursor({ text: 'VIEW WORK', variant: 'hover' })}
            onMouseLeave={resetCursor}
            className="group relative glass-card rounded-[6px] p-5 transition-all duration-300 border border-[#454545]/15 hover:border-[#454545] cursor-pointer flex flex-col justify-between overflow-hidden transform-gpu bg-white hover:-translate-y-1.5 shadow-sm hover:shadow-md"
          >
            {/* Top Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#454545]" />

            <div>
              {/* Media Preview Box (Single Clean Image per Card) */}
              <div className="h-52 w-full mb-5 rounded-[6px] overflow-hidden border border-[#454545]/10">
                <ProjectPreview project={project} type={project.previewType} color="#454545" />
              </div>

              {/* Meta Header: Category & Year */}
              <div className="flex items-center justify-between font-mono text-xs text-[#666666] mb-2.5">
                <span className="flex items-center gap-2 truncate">
                  <span className="h-2 w-2 rounded-full shrink-0 bg-[#454545]" />
                  <span className="truncate">{project.category}</span>
                </span>
                <span className="shrink-0">{project.year}</span>
              </div>

              {/* Title & Arrow */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#1A1A1A] group-hover:text-[#454545] transition-colors leading-snug">
                  {project.title}
                </h3>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#454545]/5 border border-[#454545]/15 group-hover:border-[#454545] group-hover:bg-[#454545] group-hover:text-white transition-all duration-300">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              {/* Summary */}
              <p className="mt-2 text-xs text-[#555555] line-clamp-2 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Bottom Row: Tags & Metrics */}
            <div className="mt-6 pt-4 border-t border-[#454545]/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                {project.tags.slice(0, 3).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="font-mono text-[9px] px-2 py-0.5 rounded-[6px] bg-[#454545]/5 border border-[#454545]/10 text-[#454545]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Award / Metric Badge */}
              <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#454545]">
                <Award className="h-3 w-3 text-[#454545]" />
                <span>{Object.values(project.metrics)[0]}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
