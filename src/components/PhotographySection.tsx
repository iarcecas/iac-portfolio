import { ArrowUpRight, Camera, Image as ImageIcon } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '../data/profile';
import type { PhotoItem } from '../types/photo';
import { LiquidGlassCard } from './LiquidGlassCard';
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

function getTargetRowHeight(containerWidth: number): number {
  if (containerWidth < 560) return 220;
  if (containerWidth < 900) return 270;
  return 320;
}

function getGap(containerWidth: number): number {
  return containerWidth < 640 ? 10 : 14;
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
    <section id="photography" className="relative py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-mist/60 px-3.5 py-1 text-xs font-semibold text-brand dark:border-brand/25 dark:bg-mist/50">
                <Camera className="h-3.5 w-3.5" />
                <span>Outside of Code</span>
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Photography
              </h2>
              <p className="mt-2 font-mono text-xs text-muted">
                {profile.gearColophon} ·{' '}
                <a
                  href={profile.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
                >
                  {profile.instagramHandle}
                </a>
              </p>
            </div>

            {photos.length > 0 && (
              <span className="rounded-full bg-pearl px-3.5 py-1 font-mono text-xs text-muted dark:bg-white/10">
                {photos.length} photos · newest first
              </span>
            )}
          </div>
        </Reveal>

        {photos.length === 0 ? (
          <Reveal delay={0.06}>
            <LiquidGlassCard hoverLift={false} className="rounded-[28px] p-6 sm:p-7">
              <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {['Landscape & City', 'Street & Light', '35mm Archive'].map((label, idx) => (
                  <div
                    key={label}
                    className="group flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/15 bg-pearl/55 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:hover:border-brand/40 dark:hover:bg-white/10"
                  >
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                        idx === 0
                          ? 'bg-mist/85 text-brand dark:bg-mist/60'
                          : idx === 1
                            ? 'bg-pearl text-ink dark:bg-white/10'
                            : 'bg-brand-solid/12 text-brand dark:bg-brand-solid/40 dark:text-white'
                      }`}
                    >
                      <ImageIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-muted group-hover:text-ink">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="relative z-10 mt-6 flex flex-col justify-between gap-4 border-t border-ink/10 pt-5 dark:border-white/10 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-muted">
                  Drop <code className="font-mono font-semibold text-brand">.jpg</code> files into{' '}
                  <code className="font-mono font-semibold text-brand">public/photos/</code> and
                  rebuild to automatically render a natural-aspect-ratio gallery with EXIF metadata.
                </p>

                <a
                  href={profile.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass liquid-glass-hover group inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-ink hover:-translate-y-0.5 hover:text-brand"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </LiquidGlassCard>
          </Reveal>
        ) : (
          /* Dynamic justified-row photo wall */
          <div ref={containerRef} className="w-full space-y-[10px] sm:space-y-[14px]">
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
                      className="group relative shrink-0 overflow-hidden rounded-2xl border border-ink/10 bg-pearl text-left shadow-md transition-all duration-300 hover:border-brand/50 hover:shadow-xl focus-visible:border-brand dark:border-white/15 dark:bg-white/5"
                    >
                      {!isLoaded && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 animate-pulse bg-pearl dark:bg-white/10"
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
                        className={`h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                          isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      {/* Floating frosted-glass EXIF caption bar on hover */}
                      <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 flex translate-y-4 items-center justify-between gap-2 rounded-full border border-white/25 bg-slate-950/70 px-3.5 py-1.5 opacity-0 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                        <span className="shrink-0 font-mono text-[10px] font-semibold text-sky-300">
                          {frameNumber}
                        </span>
                        <span className="truncate font-mono text-[10px] text-white/90">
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
