import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { PhotoItem } from '../types/photo';
import { DARKROOM_EASE } from './Reveal';

interface PhotoLightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  const exifEntries = activePhoto
    ? [
        activePhoto.exif.camera,
        activePhoto.exif.lens,
        activePhoto.exif.focalLength,
        activePhoto.exif.aperture,
        activePhoto.exif.shutter,
        activePhoto.exif.iso,
        activePhoto.exif.dateTaken,
      ].filter((value): value is string => Boolean(value))
    : [];

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: DARKROOM_EASE }}
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing photograph ${activeIndex + 1} of ${photos.length}`}
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/88 backdrop-blur-xl"
        >
          {/* Top floating bar */}
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 font-mono text-xs text-white backdrop-blur-md">
              <span className="text-sky-300">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="hidden max-w-[300px] truncate text-white/80 sm:inline">
                {activePhoto.alt}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-brand-solid"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* High-res image stage */}
          <div
            onClick={onClose}
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-16"
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-brand-solid sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                onClick={(event) => event.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: DARKROOM_EASE }}
                className="max-h-[calc(100vh-11rem)] max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
            </AnimatePresence>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onChangeIndex((activeIndex + 1) % photos.length);
                }}
                aria-label="Next photograph"
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-brand-solid sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom frosted EXIF caption pill */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 font-mono text-[11px] text-white/90 backdrop-blur-md">
              {exifEntries.length > 0 ? (
                exifEntries.map((entry, idx) => (
                  <span key={`${entry}-${idx}`} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span className="text-white/35" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{entry}</span>
                  </span>
                ))
              ) : (
                <span>
                  {activePhoto.width} × {activePhoto.height}px
                </span>
              )}
            </div>

            <span className="font-mono text-[11px] text-white/60">
              ESC to close · ← → to navigate
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
