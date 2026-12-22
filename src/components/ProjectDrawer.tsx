import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Project } from '../data/projects';
import { DARKROOM_EASE } from './Reveal';

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: DARKROOM_EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-[#11100E]/65 backdrop-blur-[2px] dark:bg-[#11100E]/80"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: DARKROOM_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-hairline bg-surface"
          >
            {/* Top ledger bar */}
            <div className="flex items-center justify-between border-b border-hairline bg-strip px-6 py-4">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-vermilion-safelight"
                  aria-hidden="true"
                />
                <span className="text-amber-safelight">TECHNICAL OVERVIEW</span>
                <span className="text-hairline" aria-hidden="true">
                  ·
                </span>
                <span className="text-muted">{project.frame}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close technical contact sheet"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-hairline bg-surface text-muted transition-colors hover:border-amber-safelight hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {project.context} · {project.year}
              </p>

              <h2
                id="project-drawer-title"
                className="mt-2.5 font-serif text-3xl leading-[1.08] text-ink sm:text-4xl"
              >
                {project.title}
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3 border-y border-hairline py-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Role
                  </p>
                  <p className="mt-1 font-sans text-sm text-ink">{project.role}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    Reference
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-amber-safelight">
                    {project.frame} · {project.year}
                  </p>
                </div>
              </div>

              {/* Overview */}
              <div className="mt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                  Overview
                </h3>
                <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-ink/90">
                  {project.details}
                </p>
              </div>

              {/* Metrics */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                    Empirical Results
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="rounded-[2px] border border-hairline bg-canvas p-3.5"
                      >
                        <p className="font-mono text-base font-medium text-amber-safelight">
                          {metric.value}
                        </p>
                        <p className="mt-1 font-sans text-xs leading-snug text-muted">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-7">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                    Delivery Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-sans text-sm leading-relaxed text-ink/85"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-safelight"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Architecture notes */}
              <div className="mt-7">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                  Architecture &amp; Methodology
                </h3>
                <ul className="mt-3 divide-y divide-hairline border border-hairline bg-canvas/65">
                  {project.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 px-4 py-3 font-sans text-sm leading-relaxed text-ink/85"
                    >
                      <span className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-amber-safelight">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-7">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                  Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-hairline bg-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Conditional links — only rendered if URLs exist */}
              {(project.repoUrl || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[2px] border border-hairline bg-elevated px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-amber-safelight hover:text-amber-safelight"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[2px] border border-amber-safelight bg-amber-safelight/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-amber-safelight hover:text-on-accent"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
