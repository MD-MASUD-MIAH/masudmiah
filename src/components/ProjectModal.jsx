import React, { useEffect } from 'react';
import { useCursor } from '../context/CursorContext';
import { IconGithub } from './SocialIcons';
import { X, ExternalLink, Sparkles, CheckCircle2, Rocket, AlertTriangle, Image as ImageIcon } from 'lucide-react';

export function ProjectModal({ project, onClose }) {
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-4xl glass-card rounded-[6px] border border-[#454545]/30 bg-white p-6 sm:p-10 shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#454545]/20 bg-[#454545]/5 text-[#1A1A1A] hover:bg-[#454545] hover:text-white transition-all"
          onMouseEnter={() => setCursor({ text: 'CLOSE', variant: 'hover' })}
          onMouseLeave={resetCursor}
          aria-label="Close Modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top Header & Title */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-[6px] bg-[#454545]/10 text-[#454545] border border-[#454545]/20">
            {project.category}
          </span>
          <span className="font-mono text-xs text-[#666666]">
            Year: {project.year}
          </span>
        </div>

        <h3 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1A1A1A]">
          {project.title}
        </h3>

        {/* Project Screenshots Gallery */}
        {project.screenshots && project.screenshots.length > 0 ? (
          <div className="mt-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[#454545] font-bold uppercase tracking-widest mb-3">
              <ImageIcon className="h-4 w-4" />
              <span>PROJECT SCREENSHOT GALLERY ({project.screenshots.length} VIEWS)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((img, idx) => (
                <div key={idx} className="relative rounded-[6px] overflow-hidden border border-[#454545]/20 aspect-video bg-[#F0F1F3] group">
                  <img
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-[4px] bg-white/90 font-mono text-[10px] text-[#454545] border border-[#454545]/20 font-bold">
                    VIEW 0{idx + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : project.image && (
          <div className="mt-6 relative rounded-[6px] overflow-hidden border border-[#454545]/20 aspect-video bg-[#F0F1F3]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        {/* Description */}
        <p className="mt-6 text-base sm:text-lg text-[#333333] leading-relaxed font-sans">
          {project.description}
        </p>

        {/* Features List */}
        {project.features && project.features.length > 0 && (
          <div className="mt-8 pt-6 border-t border-[#454545]/15">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#454545] mb-4">
              <Sparkles className="h-4 w-4" />
              <span>KEY FEATURES & FUNCTIONALITY</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-[6px] bg-[#F8F9FA] p-3 border border-[#454545]/15 font-sans text-xs text-[#1A1A1A]"
                >
                  <span className="text-base">{feat.icon}</span>
                  <span>{feat.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Challenges Overcome */}
        {project.challenges && project.challenges.length > 0 && (
          <div className="mt-6 pt-6 border-t border-[#454545]/15">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#454545] mb-4">
              <AlertTriangle className="h-4 w-4 text-[#454545]" />
              <span>KEY ENGINEERING CHALLENGES OVERCOME</span>
            </h4>
            <ul className="space-y-2 font-sans text-xs text-[#444444]">
              {project.challenges.map((challenge, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#454545] shrink-0" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Future Plans */}
        {project.futurePlans && project.futurePlans.length > 0 && (
          <div className="mt-6 pt-6 border-t border-[#454545]/15">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#666666] mb-4">
              <Rocket className="h-4 w-4 text-[#454545]" />
              <span>FUTURE ROADMAP & EXPANSION</span>
            </h4>
            <ul className="space-y-2 font-sans text-xs text-[#666666]">
              {project.futurePlans.map((plan, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#454545] shrink-0" />
                  <span>{plan}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags Grid */}
        <div className="mt-8 pt-6 border-t border-[#454545]/15 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-3 py-1 rounded-[6px] bg-[#454545]/5 border border-[#454545]/15 text-[#454545]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Links Footer */}
        <div className="mt-8 pt-6 border-t border-[#454545]/15 flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-[6px] bg-[#454545] px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white shadow-md transition-all hover:bg-[#1A1A1A]"
              onMouseEnter={() => setCursor({ text: 'LIVE', variant: 'hover' })}
              onMouseLeave={resetCursor}
            >
              <span>VISIT LIVE DEMO</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#454545]/20 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#454545] hover:border-[#454545] hover:bg-[#454545] hover:text-white transition-all shadow-sm"
              onMouseEnter={() => setCursor({ text: 'CODE', variant: 'hover' })}
              onMouseLeave={resetCursor}
            >
              <IconGithub className="h-4 w-4" />
              <span>VIEW SOURCE CODE</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
