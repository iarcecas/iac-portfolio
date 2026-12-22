import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Cpu, Github, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/profile';
import type { Project } from '../data/projects';
import { DARKROOM_EASE } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface HeroProps {
  projects: Project[];
  onInspectProject: (project: Project) => void;
}

const SPROCKETS = Array.from({ length: 14 }, (_, idx) => idx);

const TELEMETRY_READOUTS: Record<
  string,
  { primary: string; secondary: string; needleOffset: number }
> = {
  default: {
    primary: 'PYTHON · TS · NEXT.JS · LANGGRAPH',
    secondary: 'AI / WEB',
    needleOffset: 0,
  },
  '0': {
    primary: '270 TRIALS · -53.7% API COST',
    secondary: 'OLLAMA · 4-BIT',
    needleOffset: -42,
  },
  '1': {
    primary: 'AODA · PIPEDA · CASL · NEON PG',
    secondary: 'TEAM OF 4',
    needleOffset: 6,
  },
  education: {
    primary: "HONOURS CS (AI) · DEAN'S LIST",
    secondary: 'CLASS 2027',
    needleOffset: 44,
  },
};

export function Hero({ projects, onInspectProject }: HeroProps) {
  const [hoveredSlot, setHoveredSlot] = useState<string>('default');
  const activeTelemetry = TELEMETRY_READOUTS[hoveredSlot] ?? TELEMETRY_READOUTS.default;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline bg-canvas py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle optical alignment grid + warm enlarger safelight aura */}
      <div
        aria-hidden="true"
        className="darkroom-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />
      <div aria-hidden="true" className="safelight-aura pointer-events-none absolute inset-0" />

      {/* Optical corner registration ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto hidden max-w-6xl px-5 sm:px-8 lg:block"
      >
        <span className="absolute left-8 top-6 h-4 w-4 border-l border-t border-hairline" />
        <span className="absolute right-8 top-6 h-4 w-4 border-r border-t border-hairline" />
        <span className="absolute bottom-6 left-8 h-4 w-4 border-b border-l border-hairline" />
        <span className="absolute bottom-6 right-8 h-4 w-4 border-b border-r border-hairline" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: DARKROOM_EASE }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-[2px] border border-hairline bg-surface/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-amber-safelight sm:text-[11px]"
          >
            <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
              <span className="animate-safelight-ping absolute inline-flex h-full w-full rounded-full bg-vermilion-safelight" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-vermilion-safelight" />
            </span>
            <span>{profile.microLabel}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: DARKROOM_EASE }}
            className="font-serif text-[clamp(3.35rem,7.5vw,5.85rem)] leading-[0.94] tracking-[-0.015em] text-ink"
          >
            Ignacio <span className="italic text-amber-safelight">Arce</span> Castro
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: DARKROOM_EASE }}
            className="mt-5 font-sans text-lg font-medium tracking-[-0.01em] text-ink/90 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: DARKROOM_EASE }}
            className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-muted sm:text-base"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: DARKROOM_EASE }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            {/* Primary button with horizontal shutter-fill sweep */}
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-[2px] border border-amber-safelight bg-amber-safelight/10 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink transition-colors duration-300 hover:text-on-accent"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-amber-safelight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              />
              <span className="relative z-10">View Projects</span>
              <ArrowDownRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="link-wipe group font-mono text-[11px] uppercase tracking-[0.14em] text-ink hover:text-amber-safelight"
            >
              <Mail className="h-3.5 w-3.5 text-amber-safelight transition-transform duration-300 group-hover:scale-110" />
              <span>Get in Touch</span>
            </a>

            <div className="flex items-center gap-2.5 border-l border-hairline pl-5">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline bg-surface text-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-amber-safelight hover:bg-elevated hover:text-amber-safelight"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline bg-surface text-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-amber-safelight hover:bg-elevated hover:text-amber-safelight"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right kinetic Engineering Dossier card (keeps moving sprocket tracks & analog feel) */}
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: DARKROOM_EASE }}
          aria-label="Engineering dossier index"
          className="lg:col-span-5 lg:mt-1"
        >
          <SpotlightCard
            onMouseLeave={() => setHoveredSlot('default')}
            className="overflow-hidden rounded-[3px] border border-hairline bg-surface/95 transition-colors duration-300 hover:border-amber-safelight/80"
          >
            {/* Continuously advancing top perforation rail */}
            <div
              className="overflow-hidden border-b border-hairline bg-strip py-2"
              aria-hidden="true"
            >
              <div className="animate-sprocket-slow">
                {[0, 1].map((dup) => (
                  <div key={`ht-${dup}`} className="flex shrink-0 items-center gap-4 pr-4">
                    {SPROCKETS.map((tick) => (
                      <span
                        key={`t-${dup}-${tick}`}
                        className="h-2 w-3 shrink-0 rounded-[1px] border border-hairline bg-canvas"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-hairline pb-3.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Cpu className="h-4 w-4 shrink-0 text-amber-safelight" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-amber-safelight">
                      DOSSIER · 2026
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                      AI SYSTEMS · FULL-STACK
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[2px] border border-hairline bg-elevated px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                  <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                    <span className="animate-safelight-ping absolute inline-flex h-full w-full rounded-full bg-vermilion-safelight" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-vermilion-safelight" />
                  </span>
                  OPEN TO ROLES
                </span>
              </div>

              {/* Engineering & education ledger rows */}
              <div className="divide-y divide-hairline">
                {projects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => setHoveredSlot(String(idx))}
                    onFocus={() => setHoveredSlot(String(idx))}
                    onClick={() => onInspectProject(project)}
                    className="group/row -mx-2 flex w-[calc(100%+1rem)] items-start justify-between gap-4 rounded-[2px] px-2 py-3.5 text-left transition-all duration-200 hover:bg-elevated/80"
                  >
                    <div className="min-w-0">
                      <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-amber-safelight transition-transform duration-300 group-hover/row:translate-x-0.5">
                        {project.frame} · {project.year}
                      </span>
                      <p className="mt-0.5 truncate font-sans text-[13px] font-medium text-ink transition-colors group-hover/row:text-amber-safelight">
                        {project.title}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted transition-all duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-amber-safelight" />
                  </button>
                ))}

                <a
                  href="#about"
                  onMouseEnter={() => setHoveredSlot('education')}
                  onFocus={() => setHoveredSlot('education')}
                  className="group/row -mx-2 flex items-start justify-between gap-4 rounded-[2px] px-2 py-3.5 transition-all duration-200 hover:bg-elevated/80"
                >
                  <div className="min-w-0">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-amber-safelight transition-transform duration-300 group-hover/row:translate-x-0.5">
                      EDU 01 · EDUCATION &amp; STACK
                    </span>
                    <p className="mt-0.5 truncate font-sans text-[13px] font-medium text-ink transition-colors group-hover/row:text-amber-safelight">
                      U of Guelph · B.Comp CS (AI)
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors group-hover/row:text-ink">
                    DEAN&rsquo;S LIST
                  </span>
                </a>
              </div>

              {/* Live spring-animated engineering telemetry bar */}
              <div className="mt-3 rounded-[2px] border border-hairline bg-canvas/85 px-3 py-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="truncate text-amber-safelight">{activeTelemetry.primary}</span>
                  <span className="shrink-0 text-muted">{activeTelemetry.secondary}</span>
                </div>

                <div
                  className="relative mt-2 flex items-center justify-between border-t border-hairline/70 pt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80"
                  aria-hidden="true"
                >
                  <span>AI</span>
                  <span>·</span>
                  <span>WEB</span>
                  <span>·</span>
                  <span className="text-ink">DATA</span>
                  <span>·</span>
                  <span>CLOUD</span>

                  <motion.span
                    animate={{ x: activeTelemetry.needleOffset }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className={`pointer-events-none absolute -top-[3px] left-1/2 -ml-[3px] h-1.5 w-1.5 rounded-full bg-amber-safelight shadow-[0_0_8px_rgb(var(--accent-amber)/0.8)] ${
                      hoveredSlot === 'default' ? 'animate-meter-scan' : ''
                    }`}
                  />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                <span>{profile.location}</span>
                <span>B.COMP CS (AI) · 2027</span>
              </div>
            </div>

            {/* Continuously advancing bottom perforation rail */}
            <div
              className="overflow-hidden border-t border-hairline bg-strip py-2"
              aria-hidden="true"
            >
              <div className="animate-sprocket-reverse">
                {[0, 1].map((dup) => (
                  <div key={`hb-${dup}`} className="flex shrink-0 items-center gap-4 pr-4">
                    {SPROCKETS.map((tick) => (
                      <span
                        key={`b-${dup}-${tick}`}
                        className="h-2 w-3 shrink-0 rounded-[1px] border border-hairline bg-canvas"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.aside>
      </div>
    </section>
  );
}
