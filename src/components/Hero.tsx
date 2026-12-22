import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { profile } from '../data/profile';
import type { Project } from '../data/projects';
import { DARKROOM_EASE } from './Reveal';

interface HeroProps {
  projects: Project[];
  onInspectProject: (project: Project) => void;
}

type ShowcaseTab = 'ai' | 'fullstack' | 'education';

const SHOWCASE_TABS: { id: ShowcaseTab; label: string; icon: typeof Cpu }[] = [
  { id: 'ai', label: 'AI Research', icon: Cpu },
  { id: 'fullstack', label: 'Full-Stack', icon: Layers },
  { id: 'education', label: 'Education', icon: GraduationCap },
];

export function Hero({ projects, onInspectProject }: HeroProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('ai');

  // Interactive 3D tilt motion values for the right-side Liquid Glass card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleTiltMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    event.currentTarget.style.setProperty('--glass-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--glass-y', `${event.clientY - rect.top}px`);
  };

  const handleTiltReset = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="top" className="relative pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: DARKROOM_EASE }}
            className="liquid-glass mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-ink"
          >
            <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
              <span className="animate-soft-pulse absolute inline-flex h-full w-full rounded-full bg-brand" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            <span>Open to New Grad SWE &amp; AI Roles</span>
            <span className="text-muted/50" aria-hidden="true">
              ·
            </span>
            <span className="text-muted">{profile.location}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.06, ease: DARKROOM_EASE }}
            className="font-display text-[clamp(2.85rem,6.2vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
          >
            Ignacio <span className="text-gradient-brand">Arce</span> Castro
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: DARKROOM_EASE }}
            className="mt-5 text-lg font-medium tracking-[-0.01em] text-ink/90 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: DARKROOM_EASE }}
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: DARKROOM_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="btn-liquid-primary group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="liquid-glass liquid-glass-hover group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-ink hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4 text-brand" />
              <span>Get in Touch</span>
            </a>

            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="liquid-glass liquid-glass-hover inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-transform hover:-translate-y-1 hover:text-brand"
              >
                <Github className="h-[18px] w-[18px]" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="liquid-glass liquid-glass-hover inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-transform hover:-translate-y-1 hover:text-brand"
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right interactive 3D-Tilt Liquid Glass Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: DARKROOM_EASE }}
          className="relative lg:col-span-5"
          style={{ perspective: 1000 }}
        >
          {/* Floating glass chips */}
          <div
            aria-hidden="true"
            className="animate-chip-bob liquid-glass pointer-events-none absolute -right-2 -top-5 z-20 hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand" />
            <span>Dean&rsquo;s Honour List</span>
          </div>

          <div
            aria-hidden="true"
            className="animate-chip-bob-delayed liquid-glass pointer-events-none absolute -bottom-7 left-5 z-20 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-ink sm:inline-flex"
          >
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="font-mono text-[11px]">B.Comp CS (AI) &rsquo;27</span>
          </div>

          {/* 3D Tilt Liquid Glass Showcase Card */}
          <motion.div
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltReset}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="liquid-glass glass-specular liquid-glass-hover relative rounded-[28px] p-5 sm:p-6"
          >
            {/* Interactive segmented Liquid Glass tabs */}
            <div
              role="tablist"
              aria-label="Highlight overview"
              className="flex items-center gap-1 rounded-full border border-ink/10 bg-pearl/75 p-1 dark:border-white/10 dark:bg-black/25"
            >
              {SHOWCASE_TABS.map(({ id, label, icon: Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(id)}
                    className={`relative flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-medium transition-colors sm:text-xs ${
                      isActive ? 'text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-showcase-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="bg-gradient-brand absolute inset-0 rounded-full shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic animated tab content */}
            <div className="mt-5 min-h-[245px] pb-2">
              <AnimatePresence mode="wait">
                {activeTab === 'ai' && (
                  <motion.div
                    key="tab-ai"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: DARKROOM_EASE }}
                  >
                    <span className="inline-flex rounded-full bg-mist/80 px-3 py-1 text-[11px] font-semibold text-brand dark:bg-mist/60 dark:text-brand">
                      CIS*4900 · Senior Capstone Research
                    </span>
                    <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-ink sm:text-[1.35rem]">
                      Hybrid Cloud-Local Multi-Agent LLM Orchestration
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      Benchmarking cloud LLMs against 4-bit local{' '}
                      <code className="font-mono text-ink">gemma3</code> on consumer hardware with
                      CodeCarbon tracking.
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <div className="rounded-2xl border border-ink/5 bg-gradient-to-b from-white/90 to-pearl/80 p-3 dark:border-white/10 dark:from-white/10 dark:to-white/5">
                        <p className="text-gradient-brand font-mono text-base font-semibold">270</p>
                        <p className="mt-0.5 text-[10px] leading-tight text-muted">Trials run</p>
                      </div>
                      <div className="rounded-2xl border border-ink/5 bg-gradient-to-b from-white/90 to-pearl/80 p-3 dark:border-white/10 dark:from-white/10 dark:to-white/5">
                        <p className="text-gradient-brand font-mono text-base font-semibold">-53.7%</p>
                        <p className="mt-0.5 text-[10px] leading-tight text-muted">Max API cost</p>
                      </div>
                      <div className="rounded-2xl border border-ink/5 bg-gradient-to-b from-white/90 to-pearl/80 p-3 dark:border-white/10 dark:from-white/10 dark:to-white/5">
                        <p className="text-gradient-brand font-mono text-base font-semibold">56.7%</p>
                        <p className="mt-0.5 text-[10px] leading-tight text-muted">Exact accuracy</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => projects[0] && onInspectProject(projects[0])}
                      className="group mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition-opacity hover:opacity-80"
                    >
                      <span>Inspect architecture &amp; benchmarks</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                )}

                {activeTab === 'fullstack' && (
                  <motion.div
                    key="tab-fullstack"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: DARKROOM_EASE }}
                  >
                    <span className="inline-flex rounded-full bg-mist/80 px-3 py-1 text-[11px] font-semibold text-brand dark:bg-mist/60">
                      CIS*3750 · Community-Engaged Engineering
                    </span>
                    <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-ink sm:text-[1.35rem]">
                      Volunteer Management Platform — United Way
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      Built in a 4-person engineering team with live stakeholder usability testing
                      and full regulatory compliance.
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {['AODA', 'PIPEDA', 'CASL', 'Next.js', 'PostgreSQL (Neon)', 'Figma'].map(
                        (badge) => (
                          <span
                            key={badge}
                            className="rounded-full border border-ink/10 bg-pearl/80 px-3 py-1 font-mono text-[11px] text-ink dark:border-white/15 dark:bg-white/5"
                          >
                            {badge}
                          </span>
                        ),
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => projects[1] && onInspectProject(projects[1])}
                      className="group mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand transition-opacity hover:opacity-80"
                    >
                      <span>Inspect delivery &amp; workflows</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                )}

                {activeTab === 'education' && (
                  <motion.div
                    key="tab-education"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: DARKROOM_EASE }}
                    className="space-y-3"
                  >
                    <div className="rounded-2xl border border-ink/5 bg-gradient-to-b from-white/90 to-pearl/80 p-3.5 dark:border-white/10 dark:from-white/10 dark:to-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-base font-semibold text-ink">University of Guelph</p>
                        <span className="font-mono text-[10px] font-semibold text-brand">2027</span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-ink/90">
                        B.Comp (Honours), Computer Science — AI Specialization
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">Dean&rsquo;s Honour List</p>
                    </div>

                    <div className="rounded-2xl border border-ink/5 bg-gradient-to-b from-white/90 to-pearl/80 p-3.5 dark:border-white/10 dark:from-white/10 dark:to-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-base font-semibold text-ink">Centennial College</p>
                        <span className="font-mono text-[10px] font-medium text-muted">
                          2022–2025
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-ink/90">
                        Advanced Diploma with Honours, Software Engineering Technology
                      </p>
                    </div>

                    <a
                      href="#about"
                      className="group inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-brand transition-opacity hover:opacity-80"
                    >
                      <span>Explore full technical stack</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
