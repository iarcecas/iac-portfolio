import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import exifr from 'exifr';
import * as imageSizePkg from 'image-size';

const imageSize = imageSizePkg.imageSize ?? imageSizePkg.default;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PHOTOS_DIR = path.join(ROOT_DIR, 'public', 'photos');
const OUTPUT_DIR = path.join(ROOT_DIR, 'src', 'generated');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'photos.json');

const IMAGE_EXT_RE = /\.jpe?g$/i;
const ROTATED_ORIENTATIONS = new Set([5, 6, 7, 8]);

function formatShutterSpeed(exposureTime) {
  if (typeof exposureTime !== 'number' || !Number.isFinite(exposureTime) || exposureTime <= 0) {
    return undefined;
  }
  if (exposureTime >= 1) {
    return `${Number.isInteger(exposureTime) ? exposureTime : exposureTime.toFixed(1)}s`;
  }
  const denom = Math.round(1 / exposureTime);
  if (denom <= 0) return undefined;
  return `1/${denom}s`;
}

function formatAperture(fNumber) {
  if (typeof fNumber !== 'number' || !Number.isFinite(fNumber) || fNumber <= 0) {
    return undefined;
  }
  const rounded = Number.isInteger(fNumber) ? fNumber.toString() : fNumber.toFixed(1).replace(/\.0$/, '');
  return `f/${rounded}`;
}

function formatFocalLength(focalLength) {
  if (typeof focalLength !== 'number' || !Number.isFinite(focalLength) || focalLength <= 0) {
    return undefined;
  }
  return `${Math.round(focalLength)}mm`;
}

function formatCamera(make, model) {
  const cleanMake = typeof make === 'string' ? make.trim() : '';
  const cleanModel = typeof model === 'string' ? model.trim() : '';
  if (!cleanMake && !cleanModel) return undefined;
  if (!cleanModel) return cleanMake;
  if (!cleanMake) return cleanModel;
  if (cleanModel.toLowerCase().startsWith(cleanMake.toLowerCase())) {
    return cleanModel;
  }
  return `${cleanMake} ${cleanModel}`;
}

function parseExifDate(value) {
  if (!value) return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    // EXIF format: "YYYY:MM:DD HH:MM:SS"
    const normalized = trimmed.replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3').replace(' ', 'T');
    const parsed = new Date(normalized);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return null;
}

function formatDateTaken(date) {
  if (!date) return undefined;
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function makeAltText(filename) {
  const base = filename.replace(IMAGE_EXT_RE, '');
  const cleaned = base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned || 'Photograph by Ignacio Arce Castro';
}

function buildExifObject(rawExif, parsedDate) {
  const exif = {};

  const camera = formatCamera(rawExif?.Make, rawExif?.Model);
  if (camera) exif.camera = camera;

  if (typeof rawExif?.LensModel === 'string' && rawExif.LensModel.trim()) {
    exif.lens = rawExif.LensModel.trim();
  }

  const focalLength = formatFocalLength(rawExif?.FocalLength);
  if (focalLength) exif.focalLength = focalLength;

  const aperture = formatAperture(rawExif?.FNumber);
  if (aperture) exif.aperture = aperture;

  const shutter = formatShutterSpeed(rawExif?.ExposureTime);
  if (shutter) exif.shutter = shutter;

  if (typeof rawExif?.ISO === 'number' && Number.isFinite(rawExif.ISO) && rawExif.ISO > 0) {
    exif.iso = `ISO ${Math.round(rawExif.ISO)}`;
  } else if (Array.isArray(rawExif?.ISO) && typeof rawExif.ISO[0] === 'number' && rawExif.ISO[0] > 0) {
    exif.iso = `ISO ${Math.round(rawExif.ISO[0])}`;
  }

  const dateTaken = formatDateTaken(parsedDate);
  if (dateTaken) exif.dateTaken = dateTaken;

  return exif;
}

async function generateGallery() {
  await fs.mkdir(PHOTOS_DIR, { recursive: true });
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const entries = await fs.readdir(PHOTOS_DIR, { withFileTypes: true });
  const imageFiles = entries
    .filter((entry) => entry.isFile() && IMAGE_EXT_RE.test(entry.name))
    .map((entry) => entry.name);

  if (imageFiles.length === 0) {
    await fs.writeFile(OUTPUT_FILE, '[]\n', 'utf8');
    console.log('[gallery] No JPG files found in public/photos/ — wrote empty manifest to src/generated/photos.json.');
    return;
  }

  const photos = [];

  for (const filename of imageFiles) {
    const fullPath = path.join(PHOTOS_DIR, filename);

    try {
      const [buffer, stats] = await Promise.all([fs.readFile(fullPath), fs.stat(fullPath)]);

      const dimensions = imageSize(buffer);
      if (!dimensions?.width || !dimensions?.height) {
        console.warn(`[gallery] Skipping ${filename}: could not determine image dimensions.`);
        continue;
      }

      let rawExif = {};
      try {
        const parsed = await exifr.parse(buffer, {
          pick: [
            'Orientation',
            'DateTimeOriginal',
            'Make',
            'Model',
            'LensModel',
            'FocalLength',
            'FNumber',
            'ExposureTime',
            'ISO',
          ],
          translateValues: false,
        });
        if (parsed && typeof parsed === 'object') {
          rawExif = parsed;
        }
      } catch {
        // Stripped or non-standard EXIF metadata is expected on edited/scanned JPGs.
        rawExif = {};
      }

      let { width, height } = dimensions;
      const orientation = Number(rawExif?.Orientation);
      if (ROTATED_ORIENTATIONS.has(orientation)) {
        [width, height] = [height, width];
      }

      const aspectRatio = Number((width / height).toFixed(4));
      const parsedDate = parseExifDate(rawExif?.DateTimeOriginal);
      const sortTimestamp = parsedDate ? parsedDate.getTime() : Math.round(stats.mtimeMs);
      const exif = buildExifObject(rawExif, parsedDate);

      photos.push({
        id: filename,
        src: encodeURI(`/photos/${filename}`).replace(/#/g, '%23'),
        filename,
        alt: makeAltText(filename),
        width,
        height,
        aspectRatio,
        sortTimestamp,
        exif,
      });
    } catch (error) {
      console.warn(`[gallery] Failed to process ${filename}:`, error instanceof Error ? error.message : error);
    }
  }

  photos.sort((a, b) => {
    if (b.sortTimestamp !== a.sortTimestamp) {
      return b.sortTimestamp - a.sortTimestamp;
    }
    return b.filename.localeCompare(a.filename);
  });

  await fs.writeFile(OUTPUT_FILE, `${JSON.stringify(photos, null, 2)}\n`, 'utf8');
  console.log(`[gallery] Generated src/generated/photos.json with ${photos.length} photo(s).`);
}

generateGallery().catch((error) => {
  console.error('[gallery] Error generating gallery manifest:', error);
  process.exitCode = 1;
});
