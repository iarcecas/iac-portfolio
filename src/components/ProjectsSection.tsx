import { ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import type { Project } from '../data/projects';
import { LiquidGlassCard } from './LiquidGlassCard';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-mist/60 px-3.5 py-1 text-xs font-semibold tracking-wide text-brand dark:border-brand/25 dark:bg-mist/50">
                Selected Work
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
                Engineering &amp; <span className="text-gradient-brand">Research</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              Click any project to explore its system architecture, methodology, and empirical
              results.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <LiquidGlassCard
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`View technical details for ${project.title}`}
                className="group cursor-pointer rounded-[28px] p-6 sm:p-8"
              >
                {/* Header badges & action pill */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-mist/75 px-3 py-1 text-xs font-semibold text-brand dark:bg-mist/55">
                      {project.context}
                    </span>
                    <span className="rounded-full bg-pearl px-3 py-1 font-mono text-xs font-medium text-muted dark:bg-white/10 dark:text-ink/80">
                      {project.year}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand dark:border-white/15 dark:bg-white/10"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand transition-all duration-300 group-hover:bg-brand-solid group-hover:text-white dark:border-white/15 dark:bg-white/10 dark:group-hover:bg-brand-solid dark:group-hover:text-white">
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>

                {/* Title & summary */}
                <h3 className="relative z-10 mt-5 font-display text-2xl font-semibold leading-[1.2] text-ink sm:text-[1.85rem]">
                  {project.title}
                </h3>
                <p className="relative z-10 mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {project.summary}
                </p>

                {/* Interactive frosted metric tiles */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="relative z-10 mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="rounded-2xl border border-ink/5 bg-gradient-to-b from-white/95 to-pearl/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white dark:border-white/10 dark:from-white/10 dark:to-white/5 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-brand/35 dark:hover:bg-white/10"
                      >
                        <p className="text-gradient-brand font-mono text-xl font-semibold tracking-tight sm:text-2xl">
                          {metric.value}
                        </p>
                        <p className="mt-1.5 text-xs leading-snug text-muted">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Structured highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="relative z-10 mt-6 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tech stack pills */}
                <div className="relative z-10 mt-7 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-5 dark:border-white/10">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/10 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-mist/60 dark:border-white/15 dark:bg-white/5 dark:hover:border-brand/40 dark:hover:bg-mist/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </LiquidGlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
