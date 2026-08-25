import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { useTiltEffect } from '../hooks/useTiltEffect';
import { useMagnetic } from '../hooks/useMagnetic';
import { useCursor } from '../context/CursorContext';
import { IconGithub, IconLinkedin, IconWhatsapp } from './SocialIcons';
import { ArrowDownRight, Code2, ShieldCheck, Sparkles, Terminal, Download } from 'lucide-react';

export function Hero() {
  const { tilt } = useTiltEffect(1.0);
  const { ref: ctaRef, position: ctaPos } = useMagnetic(0.3);
  const { setCursor, resetCursor } = useCursor();

  // Role Typewriter Sequence Loop
  const titles = portfolioData.personalInfo.animatedTitles;
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const resumeUrl = "https://drive.google.com/file/d/1hlLg2AcwnXa715e0qFNx7h_ssThn4bzN/view?usp=drive_link";

  useEffect(() => {
    let timeoutId;
    const fullText = titles[currentTitleIdx];
    const typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === fullText) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timeoutId = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? fullText.substring(0, displayedText.length - 1)
            : fullText.substring(0, displayedText.length + 1)
        );
      }, typeSpeed);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, currentTitleIdx, titles]);

  return (
    <section className="relative min-h-screen pt-36 pb-20 px-0 flex items-center justify-center overflow-hidden">
      <div className="relative z-10 mx-auto w-11/12 flex flex-col items-center text-center">
        {/* Header Tag */}
        <div
          className="mb-8 inline-flex items-center gap-3 rounded-[6px] border border-[#454545]/20 bg-white/80 px-4 py-1.5 backdrop-blur-md shadow-sm animate-float transform-gpu"
          style={{
            transform: `translate3d(${tilt.rotateY * 2}px, ${tilt.rotateX * 2}px, 0px)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <Code2 className="h-4 w-4 text-[#454545]" />
          <span className="font-mono text-xs font-semibold tracking-widest text-[#454545] uppercase">
            WEB & MERN DEVELOPER
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#454545] animate-ping" />
        </div>

        {/* Main Title & Typewriter Sequence */}
        <div
          className="relative w-full max-w-5xl transition-transform duration-100 ease-out transform-gpu"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          }}
        >
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-[#1A1A1A] leading-[0.9]">
            HI, I'M <br />
            <span className="relative inline-block text-[#454545]">
              {portfolioData.personalInfo.name.toUpperCase()}
            </span>
          </h1>

          {/* Typewriter Sequence Subheading */}
          <div className="mt-4 font-mono text-xl sm:text-3xl md:text-4xl font-bold text-[#454545] h-12 flex items-center justify-center">
            <span>{displayedText}</span>
            <span className="ml-1 inline-block h-7 w-0.5 bg-[#454545] animate-pulse" />
          </div>

          {/* Floating Badges */}
          <div
            className="hidden lg:block absolute -top-8 -left-8 rounded-[6px] glass-card px-4 py-2 border border-[#454545]/20 shadow-md text-left animate-drift-slow transform-gpu bg-white"
            onMouseEnter={() => setCursor({ text: 'SPEED', variant: 'hover' })}
            onMouseLeave={resetCursor}
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#454545]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>HIGH PERFORMANCE</span>
            </div>
            <div className="font-display text-xs font-bold text-[#1A1A1A] mt-0.5">
              25+ Projects Shipped
            </div>
          </div>

          <div
            className="hidden lg:block absolute -bottom-6 -right-8 rounded-[6px] glass-card px-4 py-2 border border-[#454545]/20 shadow-md text-left animate-drift-reverse transform-gpu bg-white"
            onMouseEnter={() => setCursor({ text: 'COMMITS', variant: 'hover' })}
            onMouseLeave={resetCursor}
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#454545]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>629+ CONTRIBUTIONS</span>
            </div>
            <div className="font-display text-xs font-bold text-[#1A1A1A] mt-0.5">
              Clean Code & Best Practices
            </div>
          </div>
        </div>

        {/* Bio Tagline */}
        <p className="mt-8 max-w-2xl text-base sm:text-lg text-[#555555] font-normal leading-relaxed font-sans">
          {portfolioData.personalInfo.tagline}
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          {/* Main CTA */}
          <div ref={ctaRef} style={{ transform: `translate3d(${ctaPos.x}px, ${ctaPos.y}px, 0px)` }}>
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 rounded-[6px] bg-[#454545] px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:bg-[#1A1A1A]"
              onMouseEnter={() => setCursor({ text: 'WORK', variant: 'hover' })}
              onMouseLeave={resetCursor}
            >
              <span>EXPLORE MY PROJECTS</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>

          {/* Download Resume Link */}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-[6px] border border-[#454545]/30 bg-white px-7 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#454545] backdrop-blur-md shadow-sm transition-all duration-300 hover:bg-[#454545] hover:text-white"
            onMouseEnter={() => setCursor({ text: 'RESUME', variant: 'hover' })}
            onMouseLeave={resetCursor}
          >
            <Download className="h-4 w-4" />
            <span>DOWNLOAD RESUME</span>
          </a>

          {/* Social Quick Buttons */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.linkedin.com/in/mdmasudmiah66"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#454545]/20 bg-white text-[#454545] hover:border-[#454545] hover:bg-[#454545] hover:text-white transition-all shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <IconLinkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/MD-MASUD-MIAH"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#454545]/20 bg-white text-[#454545] hover:border-[#454545] hover:bg-[#454545] hover:text-white transition-all shadow-sm"
              aria-label="GitHub Profile"
            >
              <IconGithub className="h-5 w-5" />
            </a>
            <a
              href="https://wa.me/8801764091069"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-[6px] border border-[#454545]/20 bg-white text-[#454545] hover:border-[#454545] hover:bg-[#454545] hover:text-white transition-all shadow-sm"
              aria-label="WhatsApp Contact"
            >
              <IconWhatsapp className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Real Stats Metrics Strip */}
        <div className="mt-20 grid grid-cols-3 gap-4 w-full max-w-4xl pt-8 border-t border-[#454545]/15">
          {portfolioData.personalInfo.stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-[6px] p-4 text-center border border-[#454545]/15 bg-white transition-all duration-300"
            >
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#454545]">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
