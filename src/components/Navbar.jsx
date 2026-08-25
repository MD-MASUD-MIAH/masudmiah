import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { useCursor } from '../context/CursorContext';
import { Menu, X, Download } from 'lucide-react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'STACK', href: '#stack' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'ABOUT', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const resumeUrl = "https://drive.google.com/file/d/1hlLg2AcwnXa715e0qFNx7h_ssThn4bzN/view?usp=drive_link";

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-0 py-4">
      <div className="mx-auto w-11/12">
        <nav className="glass-nav rounded-[6px] px-6 py-3 flex items-center justify-between transition-all duration-300 shadow-sm border border-[#454545]/15 bg-white/90 backdrop-blur-xl">
          {/* Logo & Brand Image */}
          <a
            href="#"
            className="group flex items-center gap-3"
            onMouseEnter={() => setCursor({ text: 'MASUD', variant: 'hover' })}
            onMouseLeave={resetCursor}
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-[6px] bg-[#454545]/5 border border-[#454545]/20 overflow-hidden shadow-sm group-hover:border-[#454545] transition-colors">
              {portfolioData.personalInfo.logoImg ? (
                <img
                  src={portfolioData.personalInfo.logoImg}
                  alt="Masud Logo"
                  className="h-7 w-7 object-contain"
                />
              ) : (
                <span className="font-display text-sm font-bold text-[#454545]">
                  {portfolioData.personalInfo.shortName}
                </span>
              )}
            </div>

            <div className="flex flex-col">
              <span className="font-display text-base font-extrabold tracking-tight text-[#1A1A1A] group-hover:text-[#454545] transition-colors">
                Masud
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[#666666] uppercase font-semibold">
                WEB DEVELOPER
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 font-mono text-xs font-semibold tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-[#555555] hover:text-[#454545] transition-colors py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#454545] hover:after:w-full after:transition-all font-bold"
                onMouseEnter={() => setCursor({ text: 'GO', variant: 'hover' })}
                onMouseLeave={resetCursor}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Resume Download Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-[6px] bg-[#454545] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-[#1A1A1A]"
              onMouseEnter={() => setCursor({ text: 'RESUME', variant: 'hover' })}
              onMouseLeave={resetCursor}
            >
              <Download className="h-3.5 w-3.5" />
              <span>RESUME</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#454545]/20 bg-[#454545]/5 text-[#1A1A1A]"
            aria-label="Toggle Mobile Navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 glass-card rounded-[6px] p-6 border border-[#454545]/20 bg-white/95 backdrop-blur-xl animate-in slide-in-from-top-4 shadow-lg">
            <div className="flex flex-col gap-4 font-mono text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[#1A1A1A] hover:text-[#454545] py-2 border-b border-[#454545]/10 font-bold"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#454545] px-5 py-3 font-mono text-xs font-bold uppercase text-white shadow-md"
              >
                <Download className="h-4 w-4" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
