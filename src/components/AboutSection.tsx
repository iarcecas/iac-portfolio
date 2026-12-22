import { profile } from '../data/profile';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 border-b border-hairline pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-safelight">
              02 · PROFILE &amp; STACK
            </p>
            <h2 className="mt-2 font-serif text-4xl leading-none text-ink sm:text-5xl">
              Education <span className="italic text-amber-safelight">&amp;</span> Technical Index
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial bio & education timeline */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="space-y-4 font-sans text-[15px] leading-relaxed text-ink/85 sm:text-base">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                  Education
                </h3>
                <ol className="relative mt-4 space-y-4 border-l border-hairline pl-5">
                  {profile.education.map((entry) => (
                    <li key={entry.institution} className="group relative">
                      {/* Timeline node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-6 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-amber-safelight bg-canvas transition-transform duration-300 group-hover:scale-125 group-hover:bg-amber-safelight"
                      />

                      <div className="rounded-[3px] border border-hairline bg-surface p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-amber-safelight/80 hover:bg-elevated/60">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                          <span className="text-amber-safelight">{entry.frame}</span>
                          <span className="text-muted">{entry.period}</span>
                        </div>
                        <p className="mt-2 font-serif text-2xl leading-tight text-ink">
                          {entry.institution}
                        </p>
                        <p className="mt-1 font-sans text-sm text-ink/90">
                          {entry.credential}
                        </p>
                        <p className="mt-1 font-sans text-xs text-muted">{entry.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>

          {/* Categorized Technical Index — crisp interactive mono tags, no progress bars */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-amber-safelight">
                Technical Index
              </h3>
              <div className="mt-4 space-y-5">
                {profile.technicalIndex.map((category, idx) => (
                  <SpotlightCard
                    key={category.label}
                    showCorners={false}
                    className="rounded-[3px] border border-hairline bg-surface p-5 transition-colors duration-300 hover:border-amber-safelight/70"
                  >
                    <div className="relative z-10 mb-3.5 flex items-center justify-between border-b border-hairline pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-muted">{category.label}</span>
                      <span className="text-amber-safelight/80">
                        IDX 0{idx + 1} · {String(category.items.length).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="relative z-10 flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className="group/tag inline-flex items-center gap-1.5 rounded-[2px] border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-ink transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-amber-safelight hover:bg-amber-safelight/10"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-hairline transition-colors duration-200 group-hover/tag:bg-amber-safelight"
                          />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
