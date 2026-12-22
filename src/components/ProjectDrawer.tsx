import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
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
          className="fixed inset-0 z-50 flex justify-end p-2 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          {/* Soft frosted backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: DARKROOM_EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/35 backdrop-blur-md dark:bg-black/65"
          />

          {/* Floating Liquid Glass Sheet */}
          <motion.div
            initial={{ x: '105%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '105%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            className="liquid-glass-strong relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden rounded-[28px]"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Technical Overview
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/80 text-ink transition-transform hover:scale-105 hover:text-brand dark:border-white/15 dark:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-mist/80 px-3 py-1 text-xs font-semibold text-brand dark:bg-mist/55">
                  {project.context}
                </span>
                <span className="rounded-full bg-pearl px-3 py-1 font-mono text-xs font-medium text-muted dark:bg-white/10 dark:text-ink/80">
                  {project.year}
                </span>
              </div>

              <h2
                id="project-drawer-title"
                className="mt-4 font-display text-2xl font-semibold leading-[1.18] text-ink sm:text-3xl"
              >
                {project.title}
              </h2>

              <div className="mt-5 rounded-2xl border border-ink/5 bg-pearl/70 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Role
                </p>
                <p className="mt-1 text-sm font-medium text-ink">{project.role}</p>
              </div>

              {/* Overview */}
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Overview
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink/90">
                  {project.details}
                </p>
              </div>

              {/* Empirical Results */}
              {project.metrics && project.metrics.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Empirical Results
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="rounded-2xl border border-ink/5 bg-pearl/70 p-3.5 dark:border-white/10 dark:bg-white/5"
                      >
                        <p className="text-gradient-brand font-mono text-base font-semibold">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-muted">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-7">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Delivery Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Architecture */}
              <div className="mt-7">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Architecture &amp; Methodology
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 rounded-2xl border border-ink/5 bg-pearl/65 px-4 py-3 text-sm leading-relaxed text-ink/90 dark:border-white/10 dark:bg-white/5"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mist font-mono text-[10px] font-semibold text-brand dark:bg-mist/60">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-7">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-brand">
                  Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ink/10 bg-white/80 px-3 py-1 font-mono text-xs text-ink dark:border-white/15 dark:bg-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Conditional links */}
              {(project.repoUrl || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6 dark:border-white/10">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-ink hover:text-brand"
                    >
                      <Github className="h-4 w-4" />
                      <span>Source Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-liquid-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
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
