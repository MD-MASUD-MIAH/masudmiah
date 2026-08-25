import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { useCursor } from '../context/CursorContext';
import { User, GraduationCap, Quote } from 'lucide-react';

export function AboutNarrative() {
  const { setCursor, resetCursor } = useCursor();
  const info = portfolioData.personalInfo;
  const education = portfolioData.education;

  return (
    <section id="about" className="relative py-28 px-0 w-11/12 mx-auto">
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
            <User className="h-4 w-4" />
            <span>PERSONAL NARRATIVE & QUALIFICATIONS</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1A1A1A] tracking-tight">
            ABOUT <span className="text-[#454545]">ME</span>
          </h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Stylized Portrait Container & Ben Stokes Quote */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 relative space-y-8"
        >
          {/* Portrait Container (Clean image with NO bottom gradient overlay!) */}
          <div
            className="group relative glass-card rounded-[6px] p-3 border border-[#454545]/20 overflow-hidden shadow-md transition-all duration-300 hover:border-[#454545] bg-white"
            onMouseEnter={() => setCursor({ text: 'MASUD', variant: 'hover' })}
            onMouseLeave={resetCursor}
          >
            <div className="relative aspect-[4/5] rounded-[6px] overflow-hidden bg-[#F0F1F3] border border-[#454545]/10 flex flex-col justify-end p-6">
              <img
                src={info.portraitImg}
                alt={info.name}
                className="absolute inset-0 w-full h-full object-cover object-top opacity-100 group-hover:scale-105 transition-transform duration-500"
              />

              {/* Overlay Info Box */}
              <div className="relative z-20 bg-white/90 backdrop-blur-md p-4 rounded-[6px] border border-[#454545]/20 shadow-sm">
                <div className="font-mono text-xs text-[#454545] font-bold uppercase tracking-widest mb-1">
                  FULL STACK DEVELOPER
                </div>
                <div className="font-display text-2xl font-extrabold text-[#1A1A1A]">
                  {info.name}
                </div>
                <div className="font-mono text-xs text-[#666666] mt-0.5">
                  {info.location}
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute top-6 right-6 z-30 rounded-[6px] glass-card px-4 py-2 border border-[#454545]/20 text-[#454545] font-mono text-[10px] font-bold uppercase tracking-wider animate-float bg-white/95 backdrop-blur-md shadow-sm">
              ⚡ 629+ COMMITS
            </div>
          </div>

          {/* Inspirational Quote Card */}
          <div className="glass-card rounded-[6px] p-6 border border-[#454545]/20 bg-[#454545]/5 relative overflow-hidden shadow-sm">
            <Quote className="h-8 w-8 text-[#454545]/30 mb-3" />
            <p className="font-display text-base font-bold text-[#454545] italic leading-relaxed">
              "{info.quote}"
            </p>
          </div>
        </motion.div>

        {/* Right Column: Bio Text & Academic Qualifications Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col justify-between space-y-12"
        >
          {/* Bio Text */}
          <div className="space-y-5 text-base sm:text-lg text-[#333333] leading-relaxed font-sans">
            <p>
              I am <strong className="text-[#1A1A1A] font-bold">Masud</strong>, a developer passionate about transforming curiosity into creation. I started coding by building <strong className="text-[#454545] font-bold">real projects</strong> and have grown by constantly embracing new technologies. I love creating interactive web applications that solve problems and deliver exceptional user experiences.
            </p>

            <p className="pt-2">
              My drive is fueled by a simple, powerful dream: to create a moment where my <strong className="text-[#1A1A1A] font-bold">struggle, determination, and success</strong> make people rise to their feet in applause—just like they did for cricket legend <strong className="text-[#454545] font-bold">Ben Stokes</strong>.
            </p>

            <p>
              His 135 not out in the 2019 Ashes at Headingley, fighting solo to seal an impossible victory, taught me that <strong className="text-[#454545] font-bold">pressure can't break you if you believe in yourself</strong>. That innings is my mindset: <strong className="text-[#1A1A1A] font-bold">never give up, stay focused, and finish strong</strong>.
            </p>
          </div>

          {/* Academic Qualifications Section */}
          <div className="pt-8 border-t border-[#454545]/15">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#454545] uppercase tracking-widest mb-8">
              <GraduationCap className="h-4 w-4" />
              <span>ACADEMIC QUALIFICATIONS</span>
            </div>

            {/* Vertical Timeline */}
            <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#454545]/30">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Node Bullet */}
                  <span className="absolute -left-[23px] top-2 h-4 w-4 rounded-full bg-white border-2 border-[#454545] shadow-sm group-hover:scale-125 transition-transform" />

                  <div className="glass-card rounded-[6px] p-5 border border-[#454545]/15 group-hover:border-[#454545] transition-all duration-300 transform-gpu group-hover:-translate-y-1 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-display text-xl font-bold text-[#1A1A1A] group-hover:text-[#454545] transition-colors">
                        {edu.degree}
                      </h4>
                      <span className="font-mono text-xs px-3 py-1 rounded-[6px] bg-[#454545]/10 text-[#454545] border border-[#454545]/20 font-bold">
                        {edu.period}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-[#454545] font-semibold mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
