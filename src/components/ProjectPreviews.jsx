import React from 'react';

export function ProjectPreviews({ type, project }) {
  const heroImage = project?.image || (project?.screenshots && project.screenshots[0]);

  if (heroImage) {
    return (
      <div className="relative w-full h-full min-h-[200px] rounded-[6px] overflow-hidden bg-[#F0F1F3] border border-[#454545]/15 group-hover:border-[#454545] transition-all duration-500">
        <img
          src={heroImage}
          alt={project.title}
          className="w-full h-full object-cover object-top transform-gpu group-hover:scale-105 transition-transform duration-700 opacity-95 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[200px] rounded-[6px] bg-[#F0F1F3] border border-[#454545]/15 flex items-center justify-center p-6">
      <div className="font-mono text-xs text-[#454545]">
        [PROJECT PREVIEW: {project?.title}]
      </div>
    </div>
  );
}

export const ProjectPreview = ProjectPreviews;
