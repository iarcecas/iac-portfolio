const ENGINEERING_STRIP_ITEMS = [
  { code: '01A', label: 'HYBRID LLM ORCHESTRATION', meta: '270 TRIALS' },
  { code: '02A', label: '33.7%–53.7% COST REDUCTION', meta: 'LOCAL 4-BIT' },
  { code: '03A', label: 'LANGGRAPH · PYDANTIC V2', meta: 'OLLAMA · CODECARBON' },
  { code: '04A', label: 'UNITED WAY PLATFORM', meta: 'AODA · PIPEDA · CASL' },
  { code: '05A', label: 'TYPESCRIPT · NEXT.JS · REACT', meta: 'POSTGRESQL (NEON)' },
  { code: '06A', label: 'UNIVERSITY OF GUELPH', meta: "DEAN'S HONOUR LIST" },
  { code: '07A', label: 'PYTHON · C# (.NET 8) · JAVA', meta: 'DOCKER · AWS · AZURE' },
  { code: '08A', label: '35MM FILM ARCHIVE', meta: 'OFF-HOURS' },
];

const SPROCKETS = Array.from({ length: 28 }, (_, idx) => idx);

export function FilmStripMarquee() {
  return (
    <div
      aria-label="Engineering capabilities and highlights strip"
      className="film-strip-hover relative overflow-hidden border-b border-hairline bg-strip select-none"
    >
      {/* Subtle edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-strip to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-strip to-transparent sm:w-20"
      />

      {/* Top continuous moving sprocket rail */}
      <div className="border-b border-hairline/80 py-1.5" aria-hidden="true">
        <div className="animate-sprocket-slow">
          {[0, 1].map((dup) => (
            <div key={`top-${dup}`} className="flex shrink-0 items-center gap-5 pr-5">
              {SPROCKETS.map((idx) => (
                <span
                  key={`t-${dup}-${idx}`}
                  className="h-2 w-3.5 shrink-0 rounded-[1.5px] border border-hairline bg-canvas"
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main advancing engineering highlights strip */}
      <div className="py-2.5">
        <div className="animate-film-marquee">
          {[0, 1].map((dup) => (
            <div key={`frames-${dup}`} className="flex shrink-0 items-stretch">
              {ENGINEERING_STRIP_ITEMS.map((item) => (
                <div
                  key={`${dup}-${item.code}`}
                  className="group flex shrink-0 items-center gap-4 border-r border-hairline/80 px-6 py-1 transition-colors duration-300 hover:bg-amber-safelight/10"
                >
                  <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-amber-safelight transition-transform duration-300 group-hover:translate-x-0.5">
                    ▸ {item.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-amber-safelight">
                    {item.label}
                  </span>
                  <span className="rounded-[2px] border border-hairline bg-canvas/75 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:border-amber-safelight/60 group-hover:text-ink">
                    {item.meta}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom continuous moving sprocket rail */}
      <div className="border-t border-hairline/80 py-1.5" aria-hidden="true">
        <div className="animate-sprocket-slow">
          {[0, 1].map((dup) => (
            <div key={`bot-${dup}`} className="flex shrink-0 items-center gap-5 pr-5">
              {SPROCKETS.map((idx) => (
                <span
                  key={`b-${dup}-${idx}`}
                  className="h-2 w-3.5 shrink-0 rounded-[1px] border border-hairline bg-canvas"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
