import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { useCursor } from '../context/CursorContext';
import { Sparkles, Check, ArrowRight } from 'lucide-react';

export function Services() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <section id="services" className="relative py-28 px-0 w-11/12 mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="mb-20"
      >
        <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#454545] uppercase tracking-widest mb-3">
          <Sparkles className="h-4 w-4" />
          <span>WHAT I OFFER & DELIVER</span>
        </div>
        <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1A1A1A] tracking-tight">
          SERVICES & SOLUTIONS
        </h2>
        <p className="mt-4 max-w-xl text-base text-[#666666] font-sans">
          High-quality full-stack web development services tailored for modern applications, e-commerce, and enterprise APIs.
        </p>
      </motion.div>

      {/* Overlapping Sticky Stacked Cards */}
      <div className="space-y-12 relative">
        {portfolioData.services.map((service, idx) => (
          <motion.div
            key={service.number}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="sticky top-28 glass-card rounded-[6px] p-8 sm:p-12 border border-[#454545]/20 shadow-lg transition-transform duration-300 overflow-hidden transform-gpu bg-white"
            style={{
              zIndex: idx + 10,
            }}
            onMouseEnter={() => setCursor({ text: 'SERVICE', variant: 'hover' })}
            onMouseLeave={resetCursor}
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Number & Tag */}
              <div className="lg:col-span-4 flex flex-col justify-between h-full border-b lg:border-b-0 lg:border-r border-[#454545]/15 pb-6 lg:pb-0 lg:pr-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-6xl sm:text-7xl font-extrabold text-[#454545]">
                      {service.number}
                    </span>
                    <span className="font-mono text-[10px] font-bold px-3 py-1 rounded-[6px] border border-[#454545]/20 bg-[#454545]/10 text-[#454545] uppercase tracking-widest">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-[#666666]">
                    {service.subtitle}
                  </p>
                </div>

                <div className="mt-8 hidden lg:block">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:text-[#454545] transition-colors"
                  >
                    <span>CONTACT ME</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Description & Deliverables */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <p className="text-base sm:text-lg text-[#333333] leading-relaxed font-sans">
                  {service.description}
                </p>

                <div className="mt-8 pt-6 border-t border-[#454545]/15">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#666666] mb-4">
                    KEY DELIVERABLES & OUTCOMES:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.deliverables.map((item, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-center gap-3 rounded-[6px] bg-[#F8F9FA] p-3 border border-[#454545]/15 font-sans text-xs text-[#1A1A1A]"
                      >
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[#454545] text-white">
                          <Check className="h-3 w-3" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
