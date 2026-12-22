import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { FilmStripMarquee } from './components/FilmStripMarquee';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhotographySection } from './components/PhotographySection';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ProjectsSection } from './components/ProjectsSection';
import { projects, type Project } from './data/projects';
import rawPhotos from './generated/photos.json';
import { useTheme } from './hooks/useTheme';
import type { PhotoItem } from './types/photo';

const photos = rawPhotos as PhotoItem[];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink">
        {/* Fixed subtle SVG film grain overlay */}
        <div className="film-grain" aria-hidden="true" />

        <Navbar />

        <main>
          <Hero
            projects={projects}
            onInspectProject={(project) => setSelectedProject(project)}
          />
          <FilmStripMarquee />
          <ProjectsSection
            projects={projects}
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <AboutSection />
          <PhotographySection photos={photos} />
          <ContactFooter
            themePreference={preference}
            resolvedTheme={resolvedTheme}
            onChangeTheme={setPreference}
          />
        </main>

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
