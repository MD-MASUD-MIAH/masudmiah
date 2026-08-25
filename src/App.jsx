import React, { useState } from 'react';
import bgVideo from './assets/bgvideo.mp4';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechStack } from './components/TechStack';
import { Services } from './components/Services';
import { Marquee } from './components/Marquee';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AboutNarrative } from './components/AboutNarrative';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <CursorProvider>
      <div className="relative min-h-screen text-[#1A1A1A] selection:bg-[#454545] selection:text-white overflow-x-hidden">
        {/* Dedicated Fixed Background Video Layer */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={bgVideo} type="video/mp4" />
          </video>
        </div>

        {/* Interactive Custom Cursor */}
        <CustomCursor />

        {/* Floating Navigation Header */}
        <Navbar />

        {/* Main Section Content Stack */}
        <main className="relative z-10">
          <Hero />
          <TechStack />
          <Services />
          <Marquee />
          <FeaturedProjects onSelectProject={setSelectedProject} />
          <AboutNarrative />
          <ContactFooter />
        </main>

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </CursorProvider>
  );
}

export default App;
