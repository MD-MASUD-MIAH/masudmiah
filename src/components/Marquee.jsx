import React from 'react';
import { portfolioData } from '../data/portfolioData';

export function Marquee() {
  const items = portfolioData.marqueeItems;
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="relative py-12 overflow-hidden bg-white/50 backdrop-blur-md border-y border-[#454545]/15 my-12">
      {/* Top Track (Moving Left) */}
      <div className="flex whitespace-nowrap animate-marquee-left">
        {duplicatedItems.map((item, idx) => (
          <div
            key={`left-${idx}`}
            className="inline-flex items-center gap-8 px-6 font-display text-xl sm:text-3xl font-extrabold tracking-tight text-[#1A1A1A]"
          >
            <span>{item}</span>
            <span className="h-2 w-2 rounded-full bg-[#454545]" />
          </div>
        ))}
      </div>

      {/* Bottom Track (Moving Right) */}
      <div className="flex whitespace-nowrap animate-marquee-right mt-4">
        {duplicatedItems.map((item, idx) => (
          <div
            key={`right-${idx}`}
            className="inline-flex items-center gap-8 px-6 font-mono text-sm sm:text-lg font-bold tracking-widest text-[#666666] uppercase"
          >
            <span>{item}</span>
            <span className="text-[#454545] font-bold">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
