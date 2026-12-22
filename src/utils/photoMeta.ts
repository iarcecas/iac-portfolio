import type { PhotoItem } from '../types/photo';

const SCANNER_RE = /noritsu|frontier|ez controller|sp-\d+/i;

interface PhotoMetaOverride {
  title?: string;
  camera?: string;
  focalLength?: string;
  note?: string;
}

const PHOTO_OVERRIDES: Record<string, PhotoMetaOverride> = {
  'caminito_rey.jpg': {
    title: 'Caminito del Rey',
    camera: 'Canon AL-1',
    focalLength: '35mm',
  },
  'malaga_pano.jpg': {
    title: 'Málaga Panorama',
    note: 'Stitched panorama',
  },
  'nerja_beach.jpg': {
    title: 'Nerja Beach',
  },
};

export function formatPhotoTitle(photo: PhotoItem): string {
  const override = PHOTO_OVERRIDES[photo.filename]?.title;
  if (override) return override;
  return photo.alt
    .trim()
    .split(/\s+/)
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ''))
    .join(' ');
}

export function getDisplayCamera(photo: PhotoItem): string | undefined {
  const override = PHOTO_OVERRIDES[photo.filename]?.camera;
  if (override) return override;

  const raw = photo.exif.camera?.trim();
  if (!raw || SCANNER_RE.test(raw)) return undefined;

  if (/panasonic\s+dmc-?gx85/i.test(raw)) {
    return 'Lumix GX85';
  }
  return raw;
}

export function getPhotoNote(photo: PhotoItem): string | undefined {
  return PHOTO_OVERRIDES[photo.filename]?.note;
}

export function getHoverMetaLine(photo: PhotoItem): string {
  const override = PHOTO_OVERRIDES[photo.filename];
  const camera = getDisplayCamera(photo);
  const focalLength = override?.focalLength ?? photo.exif.focalLength;

  const parts = [
    camera,
    override?.note,
    focalLength,
    photo.exif.aperture,
    photo.exif.shutter,
  ].filter((item): item is string => Boolean(item));

  if (parts.length > 0) return parts.join(' · ');
  if (photo.exif.dateTaken) return photo.exif.dateTaken;
  return `${photo.width} × ${photo.height}`;
}

export function getLightboxMetaEntries(photo: PhotoItem): string[] {
  const override = PHOTO_OVERRIDES[photo.filename];
  const camera = getDisplayCamera(photo);
  const focalLength = override?.focalLength ?? photo.exif.focalLength;

  return [
    camera,
    override?.note,
    photo.exif.lens,
    focalLength,
    photo.exif.aperture,
    photo.exif.shutter,
    photo.exif.dateTaken,
  ].filter((item): item is string => Boolean(item));
}
