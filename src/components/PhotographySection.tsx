import { ArrowUpRight, Camera, Film, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '../data/profile';
import type { PhotoItem } from '../types/photo';
import { formatPhotoTitle, getHoverMetaLine } from '../utils/photoMeta';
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

interface PhotoTileButtonProps {
  photo: PhotoItem;
  index: number;
  isLoaded: boolean;
  onLoaded: (id: string) => void;
  onOpen: (index: number) => void;
  compactCaption?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

function PhotoTileButton({
  photo,
  index,
  isLoaded,
  onLoaded,
  onOpen,
  compactCaption = false,
  className = '',
  style,
}: PhotoTileButtonProps) {
  const frameNumber = String(index + 1).padStart(2, '0');
  const title = formatPhotoTitle(photo);
  const metaLine = getHoverMetaLine(photo);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open photograph ${frameNumber}: ${title}`}
      style={style}
      className={`group relative overflow-hidden rounded-2xl border border-ink/10 bg-pearl text-left shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-brand/50 hover:shadow-lg focus-visible:border-brand dark:border-white/15 dark:bg-white/5 ${className}`}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-pearl dark:bg-white/10"
        />
      )}

      <img
        src={photo.src}
        alt={title}
        loading="lazy"
        decoding="async"
        onLoad={() => onLoaded(photo.id)}
        className={`h-full w-full object-cover object-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Subtle top-right expand affordance on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-slate-950/55 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>

      {/* Floating frosted-glass caption & camera metadata bar */}
      {compactCaption ? (
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 translate-y-3 rounded-2xl border border-white/25 bg-slate-950/75 px-3 py-2 opacity-0 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 font-mono text-[10px] font-semibold text-sky-300">
              {frameNumber}
            </span>
            <span className="truncate text-xs font-medium text-white">{title}</span>
          </div>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 font-mono text-[10px] leading-snug text-white/85">
            {metaLine}
          </p>
        </div>
      ) : (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-3 flex-wrap items-center justify-between gap-x-4 gap-y-0.5 rounded-2xl border border-white/25 bg-slate-950/75 px-4 py-2 opacity-0 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:rounded-full">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 font-mono text-[10px] font-semibold text-sky-300">
              {frameNumber}
            </span>
            <span className="truncate text-xs font-medium text-white">{title}</span>
          </div>
          <span className="font-mono text-[10px] text-white/85">{metaLine}</span>
        </div>
      )}
    </button>
  );
}

export function PhotographySection({ photos }: PhotographySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loadedIds, setLoadedIds] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleLoaded = (id: string) => {
    setLoadedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Detect the balanced showcase layout: exactly 1 panoramic/wide photo + 2 vertical photos
  const showcaseLayout = useMemo(() => {
    if (photos.length !== 3) return null;
    const pano = photos.find((p) => p.aspectRatio >= 1.8);
    const verticals = photos.filter((p) => p.aspectRatio < 1);
    if (!pano || verticals.length !== 2) return null;
    return {
      pano,
      verticals,
      orderedPhotos: [pano, verticals[0], verticals[1]],
    };
  }, [photos]);

  const orderedPhotos = showcaseLayout ? showcaseLayout.orderedPhotos : photos;

  useEffect(() => {
    if (showcaseLayout) return;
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
  }, [showcaseLayout, photos.length]);

  const rows = useMemo(
    () => (showcaseLayout ? [] : buildJustifiedRows(orderedPhotos, containerWidth)),
    [showcaseLayout, orderedPhotos, containerWidth],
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
                {photos.length} frames · click to expand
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
        ) : showcaseLayout ? (
          /* Balanced Liquid Glass Bento Showcase: Full-width Panorama + 2 Matched Vertical Frames + Glass Info Card */
          <Reveal delay={0.06}>
            <LiquidGlassCard hoverLift={false} className="rounded-[28px] p-3.5 sm:p-5">
              <div className="space-y-3.5 sm:space-y-4">
                {/* Row 1: Full-width sweeping panoramic frame (stitched from Lumix GX85 shots) */}
                <PhotoTileButton
                  photo={showcaseLayout.pano}
                  index={0}
                  isLoaded={Boolean(loadedIds[showcaseLayout.pano.id])}
                  onLoaded={handleLoaded}
                  onOpen={setActiveIndex}
                  className="block w-full"
                  style={{ aspectRatio: String(showcaseLayout.pano.aspectRatio) }}
                />

                {/* Row 2: Two matched vertical 3:4 frames + companion Liquid Glass editorial tile */}
                <div className="grid grid-cols-2 items-stretch gap-3.5 lg:grid-cols-3 lg:gap-4">
                  {showcaseLayout.verticals.map((photo, idx) => (
                    <PhotoTileButton
                      key={photo.id}
                      photo={photo}
                      index={idx + 1}
                      isLoaded={Boolean(loadedIds[photo.id])}
                      onLoaded={handleLoaded}
                      onOpen={setActiveIndex}
                      compactCaption
                      className="aspect-[3/4] h-full w-full"
                    />
                  ))}

                  {/* Companion frosted glass gear & archive card aligned flush with the vertical frames */}
                  <div className="col-span-2 flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-gradient-to-b from-white/90 to-pearl/80 p-5 shadow-sm dark:border-white/15 dark:from-white/10 dark:to-white/5 lg:col-span-1 lg:p-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-mist/80 px-3 py-1 text-[11px] font-semibold text-brand dark:bg-mist/60">
                        <Film className="h-3 w-3" aria-hidden="true" />
                        <span>Film &amp; Digital</span>
                      </span>

                      <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-ink">
                        Field Notes
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                        A small selection pairing a stitched panorama with vertical frames — click
                        any image to view full resolution and camera settings.
                      </p>

                      <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-ink/10 pt-4 text-xs dark:border-white/10 sm:grid-cols-2 lg:grid-cols-1">
                        <div className="flex items-center justify-between gap-3">
                          <dt className="shrink-0 text-muted">Digital</dt>
                          <dd className="whitespace-nowrap font-mono text-[11px] font-medium text-ink">
                            Lumix GX85
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <dt className="shrink-0 text-muted">35mm Film</dt>
                          <dd className="whitespace-nowrap font-mono text-[11px] font-medium text-ink">
                            Canon AL-1 (35mm)
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <dt className="shrink-0 text-muted">Stock</dt>
                          <dd className="whitespace-nowrap font-mono text-[11px] font-medium text-ink">
                            Kodak Gold 200
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <dt className="shrink-0 text-muted">Frames</dt>
                          <dd className="whitespace-nowrap font-mono text-[11px] font-medium text-brand">
                            01 Pano · 02 Vertical
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <a
                      href={profile.links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-liquid-primary group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold sm:w-auto lg:w-full"
                    >
                      <span>More on {profile.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </LiquidGlassCard>
          </Reveal>
        ) : (
          /* Fallback dynamic justified-row photo wall inside matching Liquid Glass frame */
          <Reveal delay={0.06}>
            <LiquidGlassCard hoverLift={false} className="rounded-[28px] p-3.5 sm:p-5">
              <div ref={containerRef} className="w-full space-y-[10px] sm:space-y-[14px]">
                {rows.map((row, rowIndex) => (
                  <div
                    key={`row-${rowIndex}`}
                    className="flex items-stretch"
                    style={{ gap: `${gap}px` }}
                  >
                    {row.map((tile) => (
                      <PhotoTileButton
                        key={tile.photo.id}
                        photo={tile.photo}
                        index={tile.index}
                        isLoaded={Boolean(loadedIds[tile.photo.id])}
                        onLoaded={handleLoaded}
                        onOpen={setActiveIndex}
                        compactCaption={tile.width < 420}
                        className="shrink-0"
                        style={{
                          width: `${tile.width}px`,
                          height: `${tile.height}px`,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </Reveal>
        )}
      </div>

      <PhotoLightbox
        photos={orderedPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </section>
  );
}
