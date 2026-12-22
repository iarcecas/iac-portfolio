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
          className="fixed inset-0 z-50 flex flex-col bg-[#11100E]/96 backdrop-blur-sm"
        >
          {/* Top metadata bar */}
          <div className="flex items-center justify-between border-b border-[#2F2A24] px-5 py-3.5 sm:px-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#D99B3E]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="text-[#2F2A24]" aria-hidden="true">
                |
              </span>
              <span className="hidden max-w-[320px] truncate text-[#9A9082] sm:inline">
                {activePhoto.alt}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#2F2A24] bg-[#191714] text-[#9A9082] transition-colors hover:border-[#D99B3E] hover:text-[#EDE7DC]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main high-res stage */}
          <div
            onClick={onClose}
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-14"
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
                }}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2F2A24] bg-[#191714]/90 text-[#EDE7DC] transition-colors hover:border-[#D99B3E] hover:text-[#D99B3E] sm:left-5"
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
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.25, ease: DARKROOM_EASE }}
                className="max-h-[calc(100vh-11rem)] max-w-full rounded-[2px] border border-[#2F2A24] bg-[#191714] object-contain"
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
                className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#2F2A24] bg-[#191714]/90 text-[#EDE7DC] transition-colors hover:border-[#D99B3E] hover:text-[#D99B3E] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom EXIF strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2F2A24] bg-[#151310] px-5 py-3 sm:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9082]">
              {exifEntries.length > 0 ? (
                exifEntries.map((entry, idx) => (
                  <span key={`${entry}-${idx}`} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span className="text-[#2F2A24]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span className="text-[#EDE7DC]/90">{entry}</span>
                  </span>
                ))
              ) : (
                <span>
                  {activePhoto.width} × {activePhoto.height}px
                </span>
              )}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9082]">
              ESC to close · ← → to navigate
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
