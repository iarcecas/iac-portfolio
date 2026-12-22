import { AnimatePresence, motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { profile } from '../data/profile';
import { LiquidGlassCard } from './LiquidGlassCard';
import { DARKROOM_EASE, Reveal } from './Reveal';

type StackFilter = 'All' | 'Languages' | 'Frameworks & Data' | 'AI & Infrastructure';

const FILTER_OPTIONS: StackFilter[] = [
  'All',
  'Languages',
  'Frameworks & Data',
  'AI & Infrastructure',
];

const CATEGORY_TINT: Record<string, string> = {
  Languages:
    'border-brand/25 bg-mist/70 text-ink hover:border-brand/60 hover:bg-mist dark:border-brand/30 dark:bg-mist/50 dark:hover:bg-mist/80',
  'Frameworks & Data':
    'border-ink/12 bg-white/85 text-ink hover:border-brand/45 hover:bg-pearl dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10',
  'AI & Infrastructure':
    'border-slate-300/80 bg-pearl/90 text-ink hover:border-brand/50 hover:bg-mist/50 dark:border-white/15 dark:bg-slate-800/70 dark:hover:bg-slate-700/70',
};

export function AboutSection() {
  const [activeFilter, setActiveFilter] = useState<StackFilter>('All');

  const visibleSkills = useMemo(() => {
    const all = profile.technicalIndex.flatMap((category) =>
      category.items.map((item) => ({
        name: item,
        category: category.label,
      })),
    );
    if (activeFilter === 'All') return all;
    return all.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="about" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-mist/60 px-3.5 py-1 text-xs font-semibold tracking-wide text-brand dark:border-brand/25 dark:bg-mist/50">
              Profile &amp; Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Education &amp; <span className="text-gradient-brand">Technical Skills</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bio & Education */}
          <div className="space-y-6 lg:col-span-6">
            <Reveal>
              <LiquidGlassCard hoverLift={false} className="rounded-[28px] p-6 sm:p-7">
                <div className="relative z-10 space-y-4 text-[15px] leading-relaxed text-ink/90 sm:text-base">
                  {profile.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </LiquidGlassCard>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-4">
                {profile.education.map((entry, idx) => (
                  <LiquidGlassCard
                    key={entry.institution}
                    className="rounded-[24px] p-5 sm:p-6"
                  >
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                            idx === 0
                              ? 'bg-gradient-brand text-white shadow-sm'
                              : 'bg-mist/85 text-brand dark:bg-mist/55'
                          }`}
                        >
                          {idx === 0 ? (
                            <GraduationCap className="h-5 w-5" />
                          ) : (
                            <Award className="h-5 w-5" />
                          )}
                        </span>
                        <div>
                          <p className="font-display text-xl font-semibold leading-tight text-ink">
                            {entry.institution}
                          </p>
                          <p className="mt-1 text-sm font-medium text-ink/90">
                            {entry.credential}
                          </p>
                          <p className="mt-1 text-xs text-muted">{entry.detail}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-pearl px-3 py-1 font-mono text-[11px] font-medium text-muted dark:bg-white/10 dark:text-ink/80">
                        {entry.period}
                      </span>
                    </div>
                  </LiquidGlassCard>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Interactive Filterable Technical Skills Glass Card */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1} className="h-full">
              <LiquidGlassCard
                hoverLift={false}
                className="flex h-full flex-col rounded-[28px] p-6 sm:p-7"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-ink">Technical Toolkit</h3>
                    <span className="rounded-full bg-pearl px-3 py-1 font-mono text-xs text-muted dark:bg-white/10">
                      {visibleSkills.length} technologies
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted">
                    Filter by domain to explore the languages, frameworks, and AI tools I build
                    with.
                  </p>

                  {/* Interactive Liquid Glass category filter tabs */}
                  <div
                    role="tablist"
                    aria-label="Filter technical skills"
                    className="mt-5 flex flex-wrap gap-1.5 rounded-2xl border border-ink/10 bg-pearl/75 p-1.5 dark:border-white/10 dark:bg-black/25"
                  >
                    {FILTER_OPTIONS.map((filter) => {
                      const isActive = activeFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveFilter(filter)}
                          className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                            isActive ? 'text-white' : 'text-muted hover:text-ink'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="skills-filter-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="bg-gradient-brand absolute inset-0 rounded-xl shadow-sm"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{filter}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated spring-rearranging skill pills */}
                  <motion.div layout className="mt-6 flex flex-wrap gap-2.5">
                    <AnimatePresence mode="popLayout">
                      {visibleSkills.map((skill) => (
                        <motion.span
                          key={`${skill.category}-${skill.name}`}
                          layout
                          initial={{ opacity: 0, scale: 0.88 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.88 }}
                          whileHover={{ y: -3, scale: 1.04 }}
                          transition={{
                            layout: { type: 'spring', stiffness: 360, damping: 28 },
                            duration: 0.22,
                            ease: DARKROOM_EASE,
                          }}
                          className={`inline-flex cursor-default items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-xs font-medium shadow-sm transition-colors ${
                            CATEGORY_TINT[skill.category] ??
                            'border-ink/10 bg-white/80 text-ink'
                          }`}
                        >
                          <span>{skill.name}</span>
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  {/* Category legend */}
                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-5 text-[11px] text-muted dark:border-white/10">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-brand-solid" />
                      Languages
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full border border-ink/20 bg-white dark:bg-white/25" />
                      Frameworks &amp; Data
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400/75" />
                      AI &amp; Infrastructure
                    </span>
                  </div>
                </div>
              </LiquidGlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
