import { ArrowUpRight, Crosshair, Film } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '../data/profile';
import type { PhotoItem } from '../types/photo';
import { PhotoLightbox } from './PhotoLightbox';
import { Reveal } from './Reveal';

interface PhotographySectionProps {
  photos: PhotoItem[];
}

interface ComputedTile {
  photo: PhotoItem;
  index: number;
  width: number;
  height: number;
}

const EMPTY_SPROCKETS = Array.from({ length: 24 }, (_, idx) => idx);
const EMPTY_FRAMES = [
  { code: '01A', label: '35MM · FILM' },
  { code: '02A', label: 'DIGITAL' },
  { code: '03A', label: 'CONTACT SHEET' },
];

function getTargetRowHeight(containerWidth: number): number {
  if (containerWidth < 560) return 220;
  if (containerWidth < 900) return 270;
  return 320;
}

function getGap(containerWidth: number): number {
  return containerWidth < 640 ? 10 : 12;
}

function buildJustifiedRows(photos: PhotoItem[], containerWidth: number): ComputedTile[][] {
  if (photos.length === 0 || containerWidth <= 0) return [];

  const targetHeight = getTargetRowHeight(containerWidth);
  const gap = getGap(containerWidth);
  const rows: ComputedTile[][] = [];

  let currentRow: { photo: PhotoItem; index: number }[] = [];
  let aspectSum = 0;

  photos.forEach((photo, index) => {
    const safeRatio =
      Number.isFinite(photo.aspectRatio) && photo.aspectRatio > 0 ? photo.aspectRatio : 1.5;

    currentRow.push({ photo, index });
    aspectSum += safeRatio;

    const totalGapWidth = gap * Math.max(0, currentRow.length - 1);
    const projectedRowWidth = aspectSum * targetHeight + totalGapWidth;

    if (projectedRowWidth >= containerWidth) {
      const exactRowHeight = Math.max(120, (containerWidth - totalGapWidth) / aspectSum);
      rows.push(
        currentRow.map((item) => {
          const itemRatio =
            Number.isFinite(item.photo.aspectRatio) && item.photo.aspectRatio > 0
              ? item.photo.aspectRatio
              : 1.5;
          return {
            photo: item.photo,
            index: item.index,
            width: itemRatio * exactRowHeight,
            height: exactRowHeight,
          };
        }),
      );
      currentRow = [];
      aspectSum = 0;
    }
  });

  if (currentRow.length > 0) {
    const totalGapWidth = gap * Math.max(0, currentRow.length - 1);
    const naturalTotalWidth = aspectSum * targetHeight + totalGapWidth;
    const scaleDown =
      naturalTotalWidth > containerWidth
        ? (containerWidth - totalGapWidth) / (aspectSum * targetHeight)
        : 1;
    const rowHeight = targetHeight * scaleDown;

    rows.push(
      currentRow.map((item) => {
        const itemRatio =
          Number.isFinite(item.photo.aspectRatio) && item.photo.aspectRatio > 0
            ? item.photo.aspectRatio
            : 1.5;
        return {
          photo: item.photo,
          index: item.index,
          width: itemRatio * rowHeight,
          height: rowHeight,
        };
      }),
    );
  }

  return rows;
}

function formatExifLine(photo: PhotoItem): string {
  const parts = [
    photo.exif.camera,
    photo.exif.focalLength,
    photo.exif.aperture,
    photo.exif.shutter,
    photo.exif.iso,
  ].filter((item): item is string => Boolean(item));
  if (parts.length > 0) return parts.join(' · ');
  if (photo.exif.dateTaken) return photo.exif.dateTaken;
  return `${photo.width} × ${photo.height}`;
}

export function PhotographySection({ photos }: PhotographySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateWidth = () => {
      setContainerWidth(Math.floor(element.getBoundingClientRect().width));
    };

    updateWidth();

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setContainerWidth(Math.floor(entry.contentRect.width));
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [photos.length]);

  const rows = useMemo(
    () => buildJustifiedRows(photos, containerWidth),
    [photos, containerWidth],
  );
  const gap = getGap(containerWidth);

  return (
    <section id="photography" className="border-b border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-8 border-b border-hairline pb-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-safelight">
                  03 · BEYOND THE CODE
                </p>
                <h2 className="mt-2 font-serif text-3xl leading-none text-ink sm:text-4xl">
                  Photography
                </h2>
              </div>

              {photos.length > 0 && (
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {String(photos.length).padStart(2, '0')} FRAMES · NEWEST FIRST
                </p>
              )}
            </div>

            {/* Subtle single-line gear colophon */}
            <p className="mt-3 font-mono text-[11px] tracking-[0.06em] text-muted">
              {profile.gearColophon} ·{' '}
              <a
                href={profile.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-wipe text-amber-safelight hover:text-ink"
              >
                {profile.instagramHandle}
              </a>
            </p>
          </div>
        </Reveal>

        {photos.length === 0 ? (
          /* Compact, understated contact-sheet empty state */
          <Reveal delay={0.06}>
            <div className="overflow-hidden rounded-[3px] border border-hairline bg-surface">
              {/* Subtle moving top film sprocket rail */}
              <div
                className="overflow-hidden border-b border-hairline bg-strip py-1.5"
                aria-hidden="true"
              >
                <div className="animate-sprocket-slow">
                  {[0, 1].map((dup) => (
                    <div key={`et-${dup}`} className="flex shrink-0 items-center gap-5 pr-5">
                      {EMPTY_SPROCKETS.map((idx) => (
                        <span
                          key={`et-${dup}-${idx}`}
                          className="h-1.5 w-3 shrink-0 rounded-[1px] border border-hairline bg-canvas"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  {EMPTY_FRAMES.map((frame) => (
                    <div
                      key={frame.code}
                      className="group relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-[2px] border border-dashed border-hairline bg-canvas/70 p-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-solid hover:border-amber-safelight hover:bg-canvas"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-safelight/85">
                        FRAME {frame.code}
                      </span>

                      <div className="relative flex items-center justify-center">
                        <Film
                          className="h-5 w-5 text-hairline transition-all duration-300 group-hover:scale-75 group-hover:opacity-0"
                          aria-hidden="true"
                        />
                        <Crosshair
                          className="absolute h-5 w-5 scale-75 text-amber-safelight opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </div>

                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/75">
                        {frame.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center">
                  <p className="font-mono text-[11px] leading-relaxed text-muted">
                    Gallery auto-populates from <code className="text-amber-safelight">public/photos/</code>{' '}
                    (drop <code className="text-amber-safelight">.jpg</code> files &amp; rebuild).
                  </p>

                  <a
                    href={profile.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 items-center gap-2 rounded-[2px] border border-hairline bg-elevated px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-safelight hover:text-amber-safelight"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          /* Dynamic justified-row photo wall */
          <div ref={containerRef} className="w-full space-y-[10px] sm:space-y-[12px]">
            {rows.map((row, rowIndex) => (
              <div
                key={`row-${rowIndex}`}
                className="flex items-stretch"
                style={{ gap: `${gap}px` }}
              >
                {row.map((tile) => {
                  const isLoaded = Boolean(loadedIds[tile.photo.id]);
                  const frameNumber = String(tile.index + 1).padStart(2, '0');
                  const exifLine = formatExifLine(tile.photo);

                  return (
                    <button
                      key={tile.photo.id}
                      type="button"
                      onClick={() => setActiveIndex(tile.index)}
                      aria-label={`Open photograph ${frameNumber}: ${tile.photo.alt}`}
                      style={{
                        width: `${tile.width}px`,
                        height: `${tile.height}px`,
                      }}
                      className="group relative shrink-0 overflow-hidden rounded-[2px] border border-hairline bg-surface text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-amber-safelight focus-visible:border-amber-safelight"
                    >
                      {!isLoaded && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 animate-pulse bg-elevated"
                        />
                      )}

                      <img
                        src={tile.photo.src}
                        alt={tile.photo.alt}
                        loading="lazy"
                        decoding="async"
                        onLoad={() =>
                          setLoadedIds((prev) =>
                            prev[tile.photo.id] ? prev : { ...prev, [tile.photo.id]: true },
                          )
                        }
                        className={`h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                          isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-[#D99B3E] opacity-0 transition-all duration-300 group-hover:left-2 group-hover:top-2 group-hover:opacity-90"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-[#D99B3E] opacity-0 transition-all duration-300 group-hover:right-2 group-hover:top-2 group-hover:opacity-90"
                      />

                      {/* Sleek slide-up EXIF strip on hover */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between gap-2 border-t border-[#2F2A24]/90 bg-[#11100E]/92 px-3 py-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D99B3E]">
                          {frameNumber}A
                        </span>
                        <span className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-[#EDE7DC]/90">
                          {exifLine}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      <PhotoLightbox
        photos={photos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </section>
  );
}
