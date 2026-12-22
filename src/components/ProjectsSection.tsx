import { ArrowRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="border-b border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-safelight">
                01 · SELECTED WORK
              </p>
              <h2 className="mt-2 font-serif text-4xl leading-none text-ink sm:text-5xl">
                Engineering <span className="italic text-amber-safelight">&amp;</span> Research
              </h2>
            </div>
            <p className="max-w-sm font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Select any project to inspect architecture &amp; empirical details
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-7">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <SpotlightCard
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Open technical contact sheet for ${project.title}`}
                className="cursor-pointer overflow-hidden rounded-[3px] border border-hairline bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-amber-safelight hover:bg-elevated/75 sm:p-8"
              >
                {/* Expanding top edge film tab */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px left-6 h-[2px] w-10 bg-hairline transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-28 group-hover:bg-amber-safelight"
                />

                {/* Header metadata row */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="inline-flex items-center gap-1.5 text-amber-safelight transition-transform duration-300 group-hover:translate-x-0.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-amber-safelight/60 transition-colors duration-300 group-hover:bg-vermilion-safelight"
                        aria-hidden="true"
                      />
                      {project.frame}
                    </span>
                    <span className="text-hairline" aria-hidden="true">
                      /
                    </span>
                    <span className="text-muted">{project.context}</span>
                    <span className="text-hairline" aria-hidden="true">
                      /
                    </span>
                    <span className="text-muted">{project.year}</span>
                  </div>

                  {/* Dual sliding arrow film-advance indicator */}
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-amber-safelight">
                    <span>View Details</span>
                    <span
                      className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5" />
                      <ArrowRight className="absolute h-3.5 w-3.5 -translate-x-5 text-amber-safelight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
                    </span>
                  </span>
                </div>

                {/* Title & summary */}
                <h3 className="relative z-10 mt-4 font-serif text-3xl leading-[1.08] text-ink sm:text-[2.35rem]">
                  {project.title}
                </h3>
                <p className="relative z-10 mt-3 max-w-3xl font-sans text-[15px] leading-relaxed text-muted">
                  {project.summary}
                </p>

                {/* Metrics callouts with tactile hover lift & top sweep */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="relative z-10 mt-6 grid grid-cols-1 gap-3 border-t border-hairline pt-6 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="group/stat relative overflow-hidden rounded-[2px] border border-hairline bg-canvas/80 px-4 py-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-amber-safelight/80 hover:bg-canvas"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-amber-safelight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/stat:scale-x-100"
                        />
                        <p className="font-mono text-lg font-medium tracking-tight text-amber-safelight sm:text-xl">
                          {metric.value}
                        </p>
                        <p className="mt-1 font-sans text-xs leading-snug text-muted">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Structured highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="relative z-10 mt-6 space-y-2.5 border-t border-hairline pt-5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="group/item flex items-start gap-3 font-sans text-sm leading-relaxed text-ink/85 transition-transform duration-200 hover:translate-x-1"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-safelight/80 transition-transform duration-200 group-hover/item:scale-125 group-hover/item:bg-amber-safelight"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tech stack tags with tactile lift */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2 border-t border-hairline pt-5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-[2px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-safelight/70 hover:text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
