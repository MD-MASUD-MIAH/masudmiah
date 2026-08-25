import React from 'react';

export function NoiseGrain() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden opacity-[0.025] will-change-transform">
      {/* SVG Noise Grain Filter - 1 octave for ultra-high FPS GPU performance */}
      <svg className="h-full w-full">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="1"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}

export function AmbientOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden will-change-transform">
      {/* Optimized Ambient Neon Glow Orbs */}
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-[6px] bg-[#00FFA8]/[0.05] blur-[100px] transform-gpu" />
      <div className="absolute top-1/3 -right-40 h-[550px] w-[550px] rounded-[6px] bg-[#00E5FF]/[0.04] blur-[110px] transform-gpu" />
      <div className="absolute -bottom-40 left-1/4 h-[500px] w-[500px] rounded-[6px] bg-[#FFB800]/[0.03] blur-[100px] transform-gpu" />
    </div>
  );
}
