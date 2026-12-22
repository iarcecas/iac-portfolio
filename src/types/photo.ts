export interface PhotoExif {
  camera?: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutter?: string;
  iso?: string;
  dateTaken?: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  filename: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: number;
  sortTimestamp: number;
  exif: PhotoExif;
}
